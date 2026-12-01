"""Teste dos perfis com senha (pedido do Lucas: Lucas 100, Wanderley 200, Felipe 300).
Confere: a portaria cobre o Lab; senha errada sacode e não entra; certa entra; F5 na mesma aba não pede de novo;
fotinha e nome no alto da barra; nome completo nos relatórios (nomeConsultor); editar perfil (emoji, cor, nome);
trocar a senha (pede a atual); trocar de perfil; "Perfis do Lab" só para quem cuida (Lucas).
Uso: python3 teste_perfis.py   (fotos em saida_perfis/)"""
import pathlib, sys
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
    ctx.add_init_script("window.__semPerfil = true;"); ctx.add_init_script(g['falso'])
    ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort())
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'pagina.html').as_uri() + '#e-exemplo'); pg.wait_for_timeout(2500)
    nomes = pg.evaluate("[...document.querySelectorAll('.portaria-perfil b')].map(b => b.textContent)")
    confere(nomes == ['Lucas', 'Wanderley', 'Filipe'], f'portaria cobre o Lab com os 3 perfis: {nomes}')
    pg.screenshot(path=str(FOTOS / '01-perfis.png'))
    pg.click('[data-perfil="wanderley"]'); pg.wait_for_timeout(400)
    for k in '123': pg.click(f'[data-tecla="{k}"]')
    pg.wait_for_timeout(250)
    confere(pg.evaluate("document.getElementById('pin-pontos').classList.contains('errado')") and 'incorreta' in pg.inner_text('#portaria-msg'), 'senha errada: os pontos sacodem e não entra')
    pg.screenshot(path=str(FOTOS / '02-senha-errada.png'))
    pg.wait_for_timeout(800)
    pg.keyboard.type('200'); pg.wait_for_timeout(1200)
    confere(not pg.evaluate("!!document.getElementById('portaria')") and pg.evaluate("PERFIL.atual") == 'wanderley', 'senha certa (pelo teclado): entra como Wanderley')
    confere('Wanderley' in pg.inner_text('.perfil-chip') and pg.evaluate("nomeConsultor()") == 'Wanderley', 'fotinha e nome no alto da barra; o relatório sai com o nome dele')
    pg.screenshot(path=str(FOTOS / '03-dentro.png'))
    pg.reload(); pg.wait_for_timeout(2200)
    confere(not pg.evaluate("!!document.querySelector('#portaria:not(.saindo)')") and pg.evaluate("PERFIL.atual") == 'wanderley', 'F5 na mesma aba: não pede a senha de novo')
    # editar perfil
    pg.click('.perfil-chip'); pg.wait_for_timeout(300)
    confere(pg.evaluate("!document.querySelector('[data-pm=\"gerenciar\"]')"), 'Wanderley não vê "Perfis do Lab" (só quem cuida)')
    pg.screenshot(path=str(FOTOS / '04-menu.png'))
    pg.click('[data-pm="editar"]'); pg.wait_for_timeout(400)
    # foto do computador pelo círculo grande
    from PIL import Image; im = Image.new('RGB', (600, 400), (217, 104, 26)); im.save(FOTOS / 'foto.jpg')
    pg.set_input_files('#pf-foto-topo', str(FOTOS / 'foto.jpg')); pg.wait_for_timeout(600)
    confere(pg.evaluate("PERFIL.editando.avatar.tipo") == 'foto' and pg.evaluate("PERFIL.editando.avatar.valor").startswith('data:image/jpeg'), 'foto do computador: tocar na fotinha abre o arquivo e ela entra recortada')
    pg.screenshot(path=str(FOTOS / '05a-foto.png'))
    pg.click('[data-pf-aba="emoji"]'); pg.wait_for_timeout(200)
    pg.click('[data-pf-emoji="😎"]'); pg.click('[data-pf-cor="#CFE8FB"]'); pg.wait_for_timeout(200)
    pg.fill('#pf-completo', 'Wanderley Dadalto'); pg.fill('#pf-funcao', 'Sócio')
    pg.fill('#pf-atual', '200'); pg.fill('#pf-nova', '2468'); pg.fill('#pf-repete', '2468')
    pg.screenshot(path=str(FOTOS / '05-editar.png'))
    pg.click('#pf-salvar'); pg.wait_for_timeout(900)
    w = pg.evaluate("S.config.perfis.find(x => x.id === 'wanderley')")
    confere(w['avatar'] == {'tipo': 'emoji', 'valor': '😎'} and w['cor'] == '#CFE8FB' and w['pinTam'] == 4 and w['pin'] != '5971492e647a9afbb227a12c5adc0aefbbb1d693abd77015369bad53b07e8c8d', 'perfil salvo: emoji, cor, senha nova de 4 números (só o resumo guardado)')
    confere(pg.evaluate("nomeConsultor()") == 'Wanderley Dadalto' and '😎' in pg.inner_text('.perfil-chip'), 'nome completo vai nos relatórios; fotinha nova na barra')
    confere('2468' not in pg.evaluate("JSON.stringify(S.config.perfis)"), 'a senha não fica guardada aberta')
    # trocar de perfil
    pg.click('.perfil-chip'); pg.click('[data-pm="trocar"]'); pg.wait_for_timeout(500)
    confere(pg.evaluate("!!document.getElementById('portaria')") and 'último' in pg.inner_text('#portaria').lower(), 'trocar de perfil: volta à portaria, com o último acesso marcado')
    pg.screenshot(path=str(FOTOS / '06-trocar.png'))
    pg.click('[data-perfil="lucas"]'); pg.wait_for_timeout(300); pg.keyboard.type('100'); pg.wait_for_timeout(1200)
    confere(pg.evaluate("PERFIL.atual") == 'lucas' and pg.evaluate("nomeConsultor()") == 'Lucas Smarssaro Dadalto', 'Lucas entra; o relatório usa o nome completo dos Ajustes')
    pg.click('.perfil-chip'); pg.wait_for_timeout(200); pg.click('[data-pm="gerenciar"]'); pg.wait_for_timeout(400)
    confere(pg.evaluate("document.querySelectorAll('.pf-pessoa').length") == 3, 'Lucas vê "Perfis do Lab" com os 3')
    pg.screenshot(path=str(FOTOS / '07-gerenciar.png'))
    confere(not erros, f'sem erro na página {erros[:3]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
