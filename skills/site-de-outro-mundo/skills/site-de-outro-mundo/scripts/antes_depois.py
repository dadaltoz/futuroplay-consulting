#!/usr/bin/env python3
"""Monta a página "antes e depois": prints do site antigo e da prévia nova, lado a lado, no computador e no celular.

Uso:
    python antes_depois.py <link-do-site-antigo> <arquivo-ou-url-da-previa> <pasta-de-saida> [--abas inicio,cardapio,...]

Gera <pasta>/antes-depois.html (arquivo único, imagens embutidas) e os prints em <pasta>/prints/.
--abas: hashes da prévia a fotografar além do início (ex.: cardapio,contato), ou páginas, num site com
       várias páginas (ex.: pedras.html,contato.html). O site antigo é fotografado só na página inicial,
a menos que você passe --paginas-antigas com links separados por vírgula.
"""
import argparse, asyncio, base64, html
from pathlib import Path
from playwright.async_api import async_playwright

TELAS = {'computador': {'width': 1366, 'height': 860}, 'celular': {'width': 390, 'height': 844}}


def destino_da_aba(nova, aba):
    """Aba de página única vira #aba; em site com várias páginas, 'pedras.html' vira o endereço dessa página."""
    if not aba:
        return nova
    if aba.endswith('.html') or aba.startswith('/'):
        from urllib.parse import urljoin
        return urljoin(nova if nova.endswith('/') or nova.endswith('.html') else nova + '/', aba)
    return nova + '#' + aba


async def fotografar(pg, url, arquivo):
    await pg.goto(url, wait_until='load')
    await pg.wait_for_timeout(1800)
    await pg.screenshot(path=str(arquivo), type='jpeg', quality=72)


async def main(a):
    saida = Path(a.saida); (saida / 'prints').mkdir(parents=True, exist_ok=True)
    nova = a.previa if a.previa.startswith(('http://', 'https://', 'file://')) else Path(a.previa).resolve().as_uri()
    antigas = [a.antigo] + [x for x in (a.paginas_antigas or '').split(',') if x]
    abas = [''] + [x for x in (a.abas or '').split(',') if x]
    pares = []
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        for tela, vp in TELAS.items():
            pg = await nav.new_page(viewport=vp)
            for i, url in enumerate(antigas):
                f = saida / 'prints' / f'antes-{tela}-{i}.jpg'
                try:
                    await fotografar(pg, url, f)
                except Exception as e:
                    print('não abriu o site antigo:', url, e)
                    f = None
                g = saida / 'prints' / f'depois-{tela}-{i}.jpg'
                destino = destino_da_aba(nova, abas[i] if i < len(abas) else '')
                await fotografar(pg, destino, g)
                pares.append((tela, url, f, destino, g))
            # abas da prévia que não têm par antigo
            for j in range(len(antigas), len(abas)):
                g = saida / 'prints' / f'depois-{tela}-{j}.jpg'
                await fotografar(pg, destino_da_aba(nova, abas[j]), g)
                pares.append((tela, '', None, destino_da_aba(nova, abas[j]), g))
            await pg.close()
        await nav.close()

    def img(f):
        if not f or not Path(f).exists():
            return '<div class="sem">sem print</div>'
        return f'<img src="data:image/jpeg;base64,{base64.b64encode(Path(f).read_bytes()).decode()}" alt="">'

    linhas = ''.join(f"""<section class="par {tela}"><h2>{'Computador' if tela == 'computador' else 'Celular'}</h2>
      <div class="lado"><figure><figcaption>Antes · {html.escape(u or 'sem página equivalente')}</figcaption>{img(f)}</figure>
      <figure><figcaption>Depois · {html.escape(d.split('#', 1)[1] if '#' in d else 'início')}</figcaption>{img(g)}</figure></div></section>"""
                     for tela, u, f, d, g in pares)
    pagina = f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Antes e depois · Proposta Real Forte Lab</title>
<style>body{{margin:0;font-family:system-ui,sans-serif;background:#f2f4f8;color:#0b1730}}header{{padding:28px 24px 8px;max-width:1300px;margin:0 auto}}
h1{{margin:0;font-size:28px}}p{{color:#55657a}}.par{{max-width:1300px;margin:0 auto;padding:12px 24px 28px}}h2{{font-size:16px}}
.lado{{display:grid;grid-template-columns:1fr 1fr;gap:16px}}.celular .lado{{max-width:820px}}figure{{margin:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 8px 24px -12px rgba(0,0,0,.25)}}
figcaption{{font-size:12.5px;font-weight:600;padding:10px 12px;color:#55657a;overflow-wrap:anywhere}}img{{display:block;width:100%}}.sem{{padding:40px;text-align:center;color:#999}}
footer{{text-align:center;padding:24px;font-size:13px;color:#55657a}}@media(max-width:700px){{.lado{{grid-template-columns:1fr}}}}</style></head>
<body><header><h1>Antes e depois</h1><p>Site antigo: {html.escape(a.antigo)}. Prévia privada, ainda não publicada.</p></header>{linhas}
<footer>Proposta · Real Forte Lab</footer></body></html>"""
    (saida / 'antes-depois.html').write_text(pagina, encoding='utf8')
    print('pronto:', saida / 'antes-depois.html')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('antigo'); ap.add_argument('previa'); ap.add_argument('saida')
    ap.add_argument('--abas', default=''); ap.add_argument('--paginas-antigas', default='')
    asyncio.run(main(ap.parse_args()))
