#!/usr/bin/env python3
"""Testa os links de uma prévia: âncoras internas (#aba), botões com href e links externos.

Uso:
    python testar_links.py <arquivo-ou-url-da-previa> [saida.json]

Devolve uma lista no formato do campo previa.links da missão:
    [{"texto": "...", "ok": true, "nota": "..."}]
Abre a página no Chromium (Playwright), clica nas abas internas e confere que cada destino existe.
Links externos: pede o cabeçalho (HEAD/GET) e anota o status. Nada é enviado a formulário nenhum.
"""
import asyncio, json, sys, urllib.request
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.async_api import async_playwright


def status_externo(url):
    try:
        req = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0 (Pixel testar_links)'})
        with urllib.request.urlopen(req, timeout=12) as r:
            return r.status, ''
    except Exception as e:  # alguns sites recusam HEAD: tenta GET
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Pixel testar_links)'})
            with urllib.request.urlopen(req, timeout=12) as r:
                return r.status, ''
        except Exception as e2:
            return 0, str(e2)[:120]


async def main(alvo, saida):
    url = alvo if alvo.startswith(('http://', 'https://', 'file://')) else Path(alvo).resolve().as_uri()
    resultado = []
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        pg = await nav.new_page(viewport={'width': 1366, 'height': 900})
        erros = []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        await pg.goto(url, wait_until='load')
        await pg.wait_for_timeout(1500)
        links = await pg.evaluate("""() => [...document.querySelectorAll('a[href]')].map(a => ({
            href: a.getAttribute('href'), texto: (a.innerText || a.getAttribute('aria-label') || a.getAttribute('href')).trim().slice(0, 60) }))""")
        vistos = set()
        for l in links:
            l['texto'] = ' '.join(l['texto'].split())[:60]   # texto do link numa linha só
            h = l['href']
            if not h or h in vistos:
                continue
            vistos.add(h)
            if h.startswith('#'):
                # aba interna (#cardapio, #cardapio/item) ou âncora de seção
                await pg.evaluate(f"location.hash = {json.dumps(h)}")
                await pg.wait_for_timeout(500)
                ok = await pg.evaluate("""(h) => {
                    const id = h.slice(1).split('/')[0];
                    const visivel = (el) => !!el && el.getClientRects().length > 0 && !el.closest('[hidden]');
                    return visivel(document.getElementById(id)) || visivel(document.querySelector(`[data-pagina="${id}"]`)) || id === '' || id === 'inicio';
                }""", h)
                resultado.append({'texto': f"{l['texto']} ({h})", 'ok': bool(ok), 'nota': '' if ok else 'o destino não aparece'})
            elif h.startswith(('mailto:', 'tel:')):
                resultado.append({'texto': f"{l['texto']} ({h})", 'ok': True, 'nota': 'contato (não testado ao vivo)'})
            elif h.startswith(('http://', 'https://')):
                st, erro = status_externo(h)
                # Proxy da sessão recusou o túnel: o link não foi testado, não está quebrado
                if not st and 'Tunnel connection failed' in str(erro):
                    erro = 'não testável daqui: a rede desta sessão bloqueia o endereço'
                resultado.append({'texto': f"{l['texto']} ({h})", 'ok': 200 <= st < 400, 'nota': f'status {st}' if st else erro})
            elif url.startswith(('http://', 'https://')):
                # site com várias páginas (/pedras.html#gaya): abre o endereço e confere o destino
                destino = urljoin(pg.url, h)
                pg2 = await nav.new_page()
                try:
                    resp = await pg2.goto(destino, wait_until='load')
                    st = resp.status if resp else 0
                    frag = urlparse(destino).fragment
                    tem = True if not frag else await pg2.evaluate("(id) => !!document.getElementById(id)", frag)
                    ok = 200 <= st < 400 and tem
                    nota = f'status {st}' + ('' if tem else f' · o destino #{frag} não existe')
                except Exception as e:
                    ok, nota = False, str(e)[:120]
                await pg2.close()
                resultado.append({'texto': f"{l['texto']} ({h})", 'ok': ok, 'nota': nota})
            else:
                resultado.append({'texto': f"{l['texto']} ({h})", 'ok': False, 'nota': 'link relativo: confira se o arquivo existe'})
        if erros:
            resultado.append({'texto': 'Erros de JavaScript na página', 'ok': False, 'nota': '; '.join(erros[:3])[:200]})
        await nav.close()
    texto = json.dumps(resultado, ensure_ascii=False, indent=2)
    if saida:
        Path(saida).write_text(texto, encoding='utf8')
    print(texto)
    ruins = [r for r in resultado if not r['ok']]
    print(f"\n{len(resultado)} links testados, {len(ruins)} com problema.", file=sys.stderr)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    asyncio.run(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else ''))
