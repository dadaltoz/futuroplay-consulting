"""Fotos de todas as telas do painel (para conferir o visual). Uso: python3 tour.py [prefixo] [largura]
Fotos em saida_tour/."""
import pathlib, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_squad.py').read_text(); pre = src[:src.index('falhas = []')]
g = {'__file__': str(BASE / 'teste_squad.py')}; exec(pre, g); OUT = g['OUT']
SAI = BASE / 'saida_tour'; SAI.mkdir(exist_ok=True)
pref = sys.argv[1] if len(sys.argv) > 1 else 'a'; larg = int(sys.argv[2]) if len(sys.argv) > 2 else 1440
TELAS = ['inicio', 'e-exemplo', 'sv-ex-logistica', 'sg-ex-logistica', 'so-ex-logistica', 's-ex-logistica', 'sr-ex-logistica', 'ck-exemplo', 'ia', 'biblioteca', 'sinais', 'feedback', 'ajustes', 'reunioes', 'planilha', 'fabrica']
if len(sys.argv) > 3: TELAS = sys.argv[3].split(',')
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    for tema in (['light', 'dark'] if '--escuro' in sys.argv else ['light']):
        ctx = nav.new_context(viewport={'width': larg, 'height': 900}, color_scheme=tema); ctx.add_init_script(g['falso'])
        ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort())
        pg = ctx.new_page(); erros = []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        pg.goto((OUT / 'pagina.html').as_uri() + '#inicio'); pg.wait_for_timeout(3000)
        for t in TELAS:
            pg.evaluate(f"location.hash = '{t}'"); pg.wait_for_timeout(1500 if t == 'inicio' else 700)
            pg.screenshot(path=str(SAI / f'{pref}-{tema[0]}-{t}.png'))
        print('erros:', erros[:5])
    nav.close()
