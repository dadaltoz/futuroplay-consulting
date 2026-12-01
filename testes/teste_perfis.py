"""Teste do perfil SEM senha (pedido do Lucas, 01/12: tirar as senhas e manter o perfil dele para editar).
Confere: nenhuma portaria nem senha; o Lab abre direto no perfil do Lucas; fotinha e nome no alto da barra;
menu do perfil só com "Editar perfil"; o editor não tem campo de senha; editar (emoji, cor, nome, função) salva;
o nome completo vai para os relatórios (nomeConsultor); recarregar continua no Lucas.
Uso: python3 teste_perfis.py   (fotos em saida_perfis/)"""
import pathlib
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_squad.py').read_text(); pre = src[:src.index('falhas = []')]
g = {'__file__': str(BASE / 'teste_squad.py')}; exec(pre, g); OUT = g['OUT']
FOTOS = BASE / 'saida_perfis'; FOTOS.mkdir(exist_ok=True)
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}, device_scale_factor=1)
    # sem a sessão pronta dos outros testes: tem de entrar sozinho no Lucas, sem pedir senha
    ctx.add_init_script("window.__semPerfil = true;"); ctx.add_init_script(g['falso'])
    ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort())
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'pagina.html').as_uri() + '#e-exemplo'); pg.wait_for_timeout(2500)
    confere(not pg.evaluate("!!document.getElementById('portaria')") and not pg.evaluate("!!document.querySelector('input[type=password]')"), 'sem portaria e sem campo de senha')
    confere(pg.evaluate("PERFIL.atual") == 'lucas' and 'Lucas' in pg.inner_text('.perfil-chip'), 'o Lab abre direto no perfil do Lucas, com a fotinha e o nome no alto da barra')
    pg.screenshot(path=str(FOTOS / '01-dentro.png'))
    pg.click('.perfil-chip'); pg.wait_for_timeout(300)
    itens = pg.evaluate("[...document.querySelectorAll('#perfil-menu [data-pm]')].map(b => b.dataset.pm)")
    confere(itens == ['editar'], f'menu do perfil só com "Editar perfil": {itens}')
    pg.click('[data-pm="editar"]'); pg.wait_for_timeout(400)
    confere(not pg.evaluate("!!document.querySelector('#dlg input[type=password]')") and 'Senha' not in pg.inner_text('#dlg'), 'editor do perfil sem a parte de senha')
    pg.click('[data-pf-aba="emoji"]'); pg.wait_for_timeout(200)
    pg.click('[data-pf-emoji]'); pg.click('[data-pf-cor="#CFE8FB"]')
    pg.fill('#pf-completo', 'Lucas Smarssaro Dadalto'); pg.fill('#pf-funcao', 'Consultor')
    pg.screenshot(path=str(FOTOS / '02-editar.png'))
    pg.click('#pf-salvar'); pg.wait_for_timeout(700)
    p0 = pg.evaluate("perfilAtual()")
    confere(p0['avatar']['tipo'] == 'emoji' and p0['cor'] == '#CFE8FB' and p0['funcao'] == 'Consultor', 'editar perfil: emoji, cor e função salvos')
    confere(pg.evaluate("nomeConsultor()") == 'Lucas Smarssaro Dadalto', 'o nome completo vai para os relatórios ("Feito por")')
    pg.reload(); pg.wait_for_timeout(2200)
    confere(pg.evaluate("PERFIL.atual") == 'lucas' and not pg.evaluate("!!document.getElementById('portaria')"), 'recarregar: continua no Lucas, sem pedir nada')
    confere(not erros, f'sem erro na página {erros[:2]}')
    nav.close()
print('\nTUDO CERTO' if not falhas else f'\n{len(falhas)} FALHA(S)')
