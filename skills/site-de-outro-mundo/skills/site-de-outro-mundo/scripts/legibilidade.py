#!/usr/bin/env python3
"""
LEGIBILIDADE DA LETRA · skill "site de outro mundo" (pedido do Lucas, 18/12/2026: "as questões da letra
têm que ser revisadas SEMPRE")
Rola cada aba no computador e no celular. Em cada parada tira dois prints: um normal e outro com TODO o
texto transparente. Assim mede a cor de cada letra contra os pixels REAIS atrás dela (foto, vídeo, canvas,
degradê, fundo que muda com a rolagem), coisa que a leitura do CSS sozinha não pega.
Regra: texto comum precisa de 4,5:1; texto grande (24 px, ou 18,66 px em negrito) precisa de 3:1.
Conta o percentil 20 do fundo: se um quinto da caixa da letra já fica abaixo do mínimo, a letra está sumindo.

Uso:  python legibilidade.py http://localhost:4173 projetos/empresa/conferencia/legibilidade [abas] [passo]
      abas  = lista separada por vírgula, ex.: index,pedras,contato  (padrão: todas as .html da raiz do site)
      passo = fração da altura da tela por parada (padrão 0.6; use 0.25 em seção presa que muda de cor)
Sai:  relatorio.md (cada trecho abaixo do mínimo, do pior para o melhor) e recortes/*.png (onde está).
      Meta: ZERO trechos. Saída com código 1 se houver algum.
Ignora: letra coberta por outra camada ou que passa por baixo de barra fixa, letra esmaecendo de propósito
(opacidade abaixo de 0,5: é transição; o print do fim dela é que conta) e texto só para leitor de tela.
A sombra de leitura (text-shadow) entra na medição: ela fica no print sem texto, como fica para quem lê.
"""
import sys, os, re, io, json, pathlib, urllib.request
try:
    from playwright.sync_api import sync_playwright
    from PIL import Image, ImageDraw
    import numpy as np
except ImportError:
    sys.exit("Falta Playwright, Pillow ou NumPy:  pip install playwright pillow numpy")

COLETA = r"""() => {
  const res = [];
  const opac = el => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return 0; o *= parseFloat(cs.opacity); } return o; };
  // escondido de propósito (só para leitor de tela): clip, clip-path ou caixa de 1 px com overflow escondido
  const escondido = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      if ((cs.clip && cs.clip !== 'auto') || /inset\(50%/.test(cs.clipPath) || (cs.overflow !== 'visible' && (r.width <= 2 || r.height <= 2))) return true; } return false; };
  const dentro = (el, topo) => topo && (el === topo || el.contains(topo) || topo.contains(el));
  // camadas fixas (cabeçalho, barra do polegar): letra que passa por baixo delas não conta
  const fixas = [...document.querySelectorAll('body *')].filter(e => { const p = getComputedStyle(e).position; return p === 'fixed'; })
    .map(e => ({ e, r: e.getBoundingClientRect() })).filter(f => f.r.width > 0 && f.r.height > 0);
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let t;
  while ((t = w.nextNode())) {
    const txt = t.textContent.trim(); if (!txt) continue;
    const el = t.parentElement; if (!el || ['SCRIPT','STYLE','NOSCRIPT','TEMPLATE'].includes(el.tagName)) continue;
    const cs = getComputedStyle(el); const o = opac(el);
    if (o < 0.05 || escondido(el)) continue;
    if (o < 0.5) { window.__emTransicao = (window.__emTransicao || 0) + 1; continue; }   // esmaecendo de propósito: conta à parte
    const r = document.createRange(); r.selectNodeContents(t);
    for (const q of r.getClientRects()) {
      if (q.width < 4 || q.height < 6) continue;
      if (q.bottom < 0 || q.top > innerHeight || q.right < 0 || q.left > innerWidth) continue;
      // cinco pontos ao longo da linha: se dois ou mais estão cobertos por outra camada, não conta
      let cobertos = 0;
      for (const f of [.1, .3, .5, .7, .9]) {
        const x = Math.min(innerWidth - 1, Math.max(0, q.left + q.width * f)), y = Math.min(innerHeight - 1, Math.max(0, q.top + q.height / 2));
        if (!dentro(el, document.elementFromPoint(x, y))) cobertos++;
      }
      if (cobertos >= 2) continue;
      if (fixas.some(f => !f.e.contains(el) && q.right > f.r.left && q.left < f.r.right && q.bottom > f.r.top && q.top < f.r.bottom)) continue;
      const fill = cs.webkitTextFillColor;
      res.push({ txt: txt.slice(0, 70), tag: el.tagName.toLowerCase(), cls: (typeof el.className === 'string' ? el.className : '').slice(0, 40),
        cor: fill && fill !== cs.color && !/,\s*0\)$/.test(fill) ? fill : cs.color,
        tam: parseFloat(cs.fontSize), peso: parseInt(cs.fontWeight) || 400, opac: o,
        x: q.left, y: q.top, w: q.width, h: q.height });
    }
  }
  return res;
}"""
SEM_TEXTO = ("*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;"
             "transition:none!important;text-decoration-color:transparent!important;caret-color:transparent!important}")

def rgba(s):
    n = [float(v) for v in re.findall(r'[\d.]+', s)]
    return n[:3], (n[3] if len(n) > 3 else 1.0)

def lum(rgb):
    c = np.asarray(rgb, dtype=float) / 255
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return c[..., 0] * 0.2126 + c[..., 1] * 0.7152 + c[..., 2] * 0.0722

def medir(caixa, fundo_img):
    H, W, _ = fundo_img.shape
    x0, y0 = max(0, int(caixa['x'])), max(0, int(caixa['y']))
    x1, y1 = min(W, int(caixa['x'] + caixa['w'])), min(H, int(caixa['y'] + caixa['h']))
    if x1 - x0 < 3 or y1 - y0 < 3: return None
    fundo = fundo_img[y0:y1, x0:x1].reshape(-1, 3)
    rgb, a = rgba(caixa['cor']); a *= caixa['opac']
    letra = np.asarray(rgb) * a + fundo * (1 - a)          # letra translúcida se mistura ao fundo
    L1, L2 = lum(letra), lum(fundo)
    cr = (np.maximum(L1, L2) + 0.05) / (np.minimum(L1, L2) + 0.05)
    return float(np.percentile(cr, 20)), (x0, y0, x1, y1)

def abas_do_site(base):
    try:
        html = urllib.request.urlopen(base, timeout=10).read().decode('utf-8', 'ignore')
        achadas = sorted(set(re.findall(r'href="/?([a-z0-9\-]+)\.html', html)))
        return ['index'] + [a for a in achadas if a != 'index']
    except Exception:
        return ['index']

def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    base, saida = sys.argv[1].rstrip('/'), pathlib.Path(sys.argv[2])
    abas = sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] else abas_do_site(base + '/')
    passo_f = float(sys.argv[4]) if len(sys.argv) > 4 else 0.6
    (saida / 'recortes').mkdir(parents=True, exist_ok=True)
    telas = {'computador': dict(viewport={'width': 1440, 'height': 900}),
             'celular': dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)}
    achados = {}
    with sync_playwright() as p:
        nav = p.chromium.launch()
        for nome_tela, cfg in telas.items():
            ctx = nav.new_context(**cfg, device_scale_factor=1, locale='pt-BR')
            for aba in abas:
                pg = ctx.new_page()
                pg.goto(f"{base}/{'' if aba == 'index' else aba + '.html'}", wait_until='networkidle', timeout=60000)
                pg.wait_for_timeout(2500)                           # abertura
                total = pg.evaluate('document.documentElement.scrollHeight')
                altura = cfg['viewport']['height']; passo = max(80, int(altura * passo_f))
                for n, y in enumerate(range(0, total, passo)):
                    pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(1100)
                    caixas = pg.evaluate(COLETA)
                    com_texto = pg.screenshot()
                    h = pg.add_style_tag(content=SEM_TEXTO); pg.wait_for_timeout(150)
                    sem_texto = pg.screenshot()
                    h.evaluate('e => e.remove()')
                    fundo = np.asarray(Image.open(io.BytesIO(sem_texto)).convert('RGB')).astype(float)
                    for c in caixas:
                        m = medir(c, fundo)
                        if not m: continue
                        cr, caixa = m
                        grande = c['tam'] >= 24 or (c['tam'] >= 18.66 and c['peso'] >= 700)
                        minimo = 3.0 if grande else 4.5
                        if cr >= minimo: continue
                        chave = (nome_tela, aba, c['txt'])
                        if chave in achados and achados[chave]['cr'] <= cr: continue
                        # recorte com folga, a letra marcada em vermelho
                        im = Image.open(io.BytesIO(com_texto)).convert('RGB')
                        x0, y0, x1, y1 = caixa
                        r = im.crop((max(0, x0 - 60), max(0, y0 - 40), min(im.width, x1 + 60), min(im.height, y1 + 40)))
                        ImageDraw.Draw(r).rectangle([x0 - max(0, x0 - 60), y0 - max(0, y0 - 40), x1 - max(0, x0 - 60), y1 - max(0, y0 - 40)], outline='red', width=2)
                        arq = f"{nome_tela}-{aba}-{len(achados):03d}.png"; (saida / 'recortes' / arq).parent.mkdir(parents=True, exist_ok=True); r.save(saida / 'recortes' / arq)
                        achados[chave] = dict(cr=round(cr, 2), minimo=minimo, el=f"{c['tag']}.{c['cls']}", cor=c['cor'],
                                              opac=round(c['opac'], 2), tam=c['tam'], rolagem=y, recorte=arq)
                pg.close()
            ctx.close()
        nav.close()
    linhas = ['# Legibilidade da letra', '', f'Site: {base} · abas: {", ".join(abas)} · computador e celular', '',
              f'**{len(achados)} trecho(s) abaixo do mínimo.** Meta: zero.', '']
    if achados:
        linhas += ['| Contraste | Mínimo | Tela | Aba | Texto | Elemento | Cor da letra | Opacidade | Rolagem (px) | Recorte |', '|---|---|---|---|---|---|---|---|---|---|']
        for (tela, aba, txt), v in sorted(achados.items(), key=lambda kv: kv[1]['cr']):
            linhas.append(f"| {v['cr']} | {v['minimo']} | {tela} | {aba} | {txt.replace('|', '/')} | `{v['el']}` | {v['cor']} | {v['opac']} | {v['rolagem']} | recortes/{v['recorte']} |")
        linhas += ['', 'Como corrigir, nesta ordem: 1) a letra herda a cor certa do trecho (botão e campo não herdam sozinhos);',
                   '2) tire a opacidade da letra (texto translúcido perde contraste); 3) sobre foto, uma sombra curta de leitura',
                   'ou um véu no lado do texto; 4) fundo que muda de cor: calcule o fundo para o texto passar, nunca o contrário.',
                   'Olhe cada recorte: letra cortada pela barra fixa ou no meio de uma animação pode ser falso alarme; anote por quê.']
    (saida / 'relatorio.md').write_text('\n'.join(linhas) + '\n', encoding='utf-8')
    print('\n'.join(linhas[:6]))
    for (tela, aba, txt), v in sorted(achados.items(), key=lambda kv: kv[1]['cr']):
        print(f"  {v['cr']:>5} (<{v['minimo']}) {tela:10} {aba:12} {txt[:60]}")
    sys.exit(1 if achados else 0)

if __name__ == '__main__':
    main()
