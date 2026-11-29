"""Portão 2: foto da prova visual do Builder (estação + robô) no padrão novo, sem o resto do hub.
Uso: python3 prova_builder.py [elevacao giro zoom] ...   (ex.: 50 -18 1  e  50 -18 2.2)
Salva em saida_escritorio/prova-<elevacao>-<giro>-<zoom>.png na resolução do app (1300x820, 2x)."""
import pathlib, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent; OUT = BASE / 'saida_escritorio'; OUT.mkdir(exist_ok=True)
html = (BASE.parent / 'dist' / 'real-forte-sistema.html').read_text()
three = (BASE / 'node_modules' / 'three' / 'build' / 'three.min.js').read_text()
# só o script do escritório (o painel inteiro não é preciso para a prova)
import re
esc = [s for s in re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>', html, re.S) if 'montarEstacaoBuilder' in s][0]
pagina = OUT / 'prova.html'
pagina.write_text('<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;background:#ece9e4}#v{position:fixed;inset:0}</style><div id="v"></div><script>' + three + '</script><script>' + esc + '</script>')
args = sys.argv[1:] or ['50', '-18', '1']
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for k in range(0, len(args), 3):
        el, gi, zo = args[k:k + 3]
        pg = nav.new_page(viewport={'width': 1300, 'height': 820}, device_scale_factor=2)
        pg.on('pageerror', lambda e: print('PAGEERROR', e)); pg.on('console', lambda m: print('CONSOLE', m.text[:300]) if m.type in ('error', 'warning') else None)
        pg.goto(pagina.as_uri()); pg.evaluate(f"window.P = provaDoBuilder(document.getElementById('v'), {{ elevacao: {el}, giro: {gi}, zoom: {zo} }})")
        pg.wait_for_timeout(4000); pg.evaluate("P.parar(); P.renderer.render(P.cena, P.cam)")
        nome = OUT / f'prova-{el}-{gi}-{zo}.png'; pg.screenshot(path=str(nome), timeout=180000); print('foto:', nome); pg.close()
    nav.close()
