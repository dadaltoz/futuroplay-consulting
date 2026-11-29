"""Teste do escritório 3D (Realfort Squad): monta, tira fotos de várias câmeras e confere o básico.

Uso:  python3 teste_escritorio.py ../dist/real-forte-sistema.html [fotos|tudo]
- fotos: só as fotos (visão geral, cápsulas, salas, Central, celular)
- tudo:  fotos + robôs andando sem atravessar móvel + cliques + privacidade na apresentação
As fotos ficam em testes/saida_escritorio/.
"""
import base64, json, pathlib, sys, glob, math
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent; HTML = pathlib.Path(sys.argv[1]); MODO = sys.argv[2] if len(sys.argv) > 2 else 'tudo'
SEM = {}
for f in glob.glob(str(BASE / 'dados' / 'vivo/*/*.json')):
    p = pathlib.Path(f); SEM[f'{p.parent.name}/{p.stem}'] = json.loads(p.read_text())
R = lambda d: {k: {'r': v} for k, v in d.items()}
SEM['setores/ex-logistica']['diagnostico'] = {'respostas': R({'logistica1': 'nao', 'logistica2': 'parte', 'logistica3': 'sim', 'logistica4': 'parte', 'logistica5': 'sim'})}
SEM['setores/ex-comercial']['diagnostico'] = {'respostas': R({'comercial1': 'sim', 'comercial2': 'parte', 'comercial3': 'sim'})}
SEM['setores/ex-financeiro']['diagnostico'] = {'respostas': R({f'financeiro{i}': 'sim' for i in range(1, 11)})}
for sid, nome in [('ex-marketing', 'Marketing'), ('ex-rh', 'Recursos Humanos'), ('ex-diretoria', 'Diretoria'), ('ex-ti', 'Tecnologia')]:
    SEM['setores/' + sid] = {'empresaId': 'exemplo', 'nome': nome, 'responsavel': 'Teste'}
SEM['empresas/exemplo']['logo'] = 'data:image/png;base64,' + base64.b64encode((BASE / 'dados' / 'logo/escura-recorte.png').read_bytes()).decode()
SEM['empresas/outra'] = {'nome': 'Outro Cliente Secreto', 'segmento': 'Indústria', 'cidade': 'Serra/ES'}
SEM['setores/outra-prod'] = {'empresaId': 'outra', 'nome': 'Produção Secreta', 'responsavel': 'X'}
OUT = BASE / 'saida_escritorio'; OUT.mkdir(exist_ok=True)
(OUT / 'pagina.html').write_text("<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><style>body{margin:0}[hidden]{display:none!important}</style></head><body>" + HTML.read_text() + "</body></html>")
falso = (BASE / 'olhar.py').read_text().split('falso = """', 1)[1].split('""" %', 1)[0] % json.dumps(SEM)
erros = []
def rotas(ctx):
    ctx.route('https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js', lambda r: r.fulfill(path=str(BASE / 'node_modules/three/build/three.min.js'), content_type='application/javascript'))
    ctx.route('https://cdn.jsdelivr.net/npm/jspdf**', lambda r: r.abort()); ctx.route('https://cdn.jsdelivr.net/npm/pptx**', lambda r: r.abort()); ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
def camera(pg, alvo, raio, theta, phi, espera=900):
    pg.evaluate(f"(() => {{ CAM.alvo.set({alvo[0]}, {alvo[1]}, {alvo[2]}); CAM.raio = {raio}; CAM.theta = {theta}; CAM.phi = {phi}; posicionarCamera(); }})()")
    pg.wait_for_timeout(espera)
FOTOS = [
    ('01-geral', None, 0, 0, 0),              # a câmera fixa do hub (a única que o Lucas vê)
    ('05-atlas', (0, 1.1, 0.2), 9, 0, 0.85),  # de perto, só para conferir o acabamento (o app não deixa aproximar)
]
with sync_playwright() as p:
    exe = '/opt/pw-browsers/chromium' if pathlib.Path('/opt/pw-browsers/chromium').exists() else None   # navegador já instalado na máquina, se houver
    nav = p.chromium.launch(executable_path=exe, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}); ctx.add_init_script(falso); rotas(ctx)
    pg = ctx.new_page()
    pg.on('console', lambda m: erros.append(f'{m.type}: {m.text}') if m.type in ('error', 'warning') and 'ERR_' not in m.text else None)
    pg.on('pageerror', lambda e: erros.append(f'pageerror: {e}'))
    U = (OUT / 'pagina.html').as_uri()
    pg.goto(U + '#inicio'); pg.wait_for_timeout(9000)
    print('3D:', pg.evaluate('campoDisponivel()'), '| iniciado:', pg.evaluate('CAMPO.iniciado'), '| pós:', pg.evaluate('POS.ativo'), '| salas:', pg.evaluate('CAMPO.salas && [...CAMPO.salas.keys()]'))
    print('desenhos por quadro:', pg.evaluate('CAMPO.renderer.info.render.calls'), '| triângulos:', pg.evaluate('CAMPO.renderer.info.render.triangles'))
    for nome, alvo, raio, th, ph in FOTOS:
        if alvo is None: pg.evaluate("enquadrarHub()"); pg.wait_for_timeout(900)
        else: camera(pg, alvo, raio, th, ph)
        pg.screenshot(path=str(OUT / f'{nome}.png'), timeout=120000)
    pg.evaluate("enquadrarHub()")
    print('câmera fixa: arrastar e rolar não mexem:', pg.evaluate("(() => { const a = CAMPO.camera.position.clone(); const el = CAMPO.el, r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; el.dispatchEvent(new WheelEvent('wheel', { deltaY: 400, clientX: x, clientY: y, bubbles: true })); ['pointerdown', 'pointermove', 'pointerup'].forEach((tp, i) => el.dispatchEvent(new PointerEvent(tp, { clientX: x + i * 120, clientY: y + i * 60, bubbles: true, pointerId: 1 }))); return CAMPO.camera.position.distanceTo(a) < 1e-6; })()"))
    if MODO == 'tudo':
        # o relógio do 3D anda devagar sem placa de vídeo: aqui ele é acelerado (só no teste)
        pg.evaluate("window.__acelera = setInterval(() => { CAMPO.t += 0.05; passoDosRobos(CAMPO.t, 0.05); }, 25)")
        pg.evaluate("recentrarCampo()"); pg.wait_for_timeout(1000)
        fora = pg.evaluate("""(() => { const f = []; for (let k = 0; k < 1200; k++) { CAMPO.t += 0.05; passoDosRobos(CAMPO.t, 0.05);
          if (k % 10 === 0) CAMPO.robos.forEach(r => { if (r.id !== 'atlas' && r.caminho && r.i < r.caminho.length - 1 && !(r.voos && r.voos.has(r.i)) && !livreEm(r.g.position.x, r.g.position.z) && Math.hypot(r.g.position.x - r.caminho[0][0], r.g.position.z - r.caminho[0][1]) > 0.7 && Math.hypot(r.g.position.x - r.caminho.at(-1)[0], r.g.position.z - r.caminho.at(-1)[1]) > 0.7) f.push(r.id + '@' + r.g.position.x.toFixed(1) + ',' + r.g.position.z.toFixed(1)); }); } return f; })()""")
        print('andando dentro de móvel (longe da saída e da chegada, que ficam encostadas no móvel):', len(fora), fora[:8])
        print('atividades:', pg.evaluate("[...CAMPO.robos.values()].map(r => r.id + ':' + textoDoEstado(r))"))
        pg.screenshot(path=str(OUT / '10-vida.png'), timeout=120000)
        # Time de IA
        pg.click('[data-sq="time"]'); pg.wait_for_timeout(700); pg.click('.sq-ag[data-id="sherlock"]'); pg.wait_for_timeout(700)
        print('folha do time:', pg.evaluate("document.querySelector('.sq-folha h3').textContent"))
        pg.screenshot(path=str(OUT / '11-time.png'), timeout=120000)
        pg.click('[data-sq="fecharFolha"]'); pg.wait_for_timeout(500)
        # Dynamic Island: abrir, todos olham, pedido ao Sherlock (resposta real do painel)
        pg.click('.sq-ilha'); pg.wait_for_timeout(900)
        print('ilha aberta:', pg.evaluate("CAMPO.ilha.dataset.estado"), '| robôs:', pg.evaluate("[...CAMPO.robos.values()].map(r => estadoDoRobo(r))[2]"))
        pg.screenshot(path=str(OUT / '15-ilha-aberta.png'), timeout=120000)
        pg.fill('.sq-ilha input', 'Sherlock, qual o maior gargalo da empresa?'); pg.press('.sq-ilha input', 'Enter'); pg.wait_for_timeout(1500)
        print('ilha:', pg.evaluate("CAMPO.ilha.dataset.estado"), '| chamados:', pg.evaluate("CAMPO.pedido && CAMPO.pedido.agentes"))
        pg.screenshot(path=str(OUT / '16-delegado.png'), timeout=120000)
        pg.wait_for_timeout(3500); pg.screenshot(path=str(OUT / '16b-executando.png'), timeout=120000)
        pg.wait_for_timeout(9000)
        print('Sherlock:', pg.evaluate("CAMPO.robos.get('sherlock').tarefa && CAMPO.robos.get('sherlock').tarefa.etapa"), '| ilha:', pg.evaluate("CAMPO.ilha.dataset.estado"), '|', pg.evaluate("CAMPO.resultado && CAMPO.resultado.texto"))
        pg.screenshot(path=str(OUT / '17-concluido.png'), timeout=120000)
        pg.evaluate("abrirPainel('sherlock')"); pg.wait_for_timeout(900)
        print('painel:', pg.evaluate("UI_SQ.painel"), pg.evaluate("document.querySelector('.sq-painel h3').textContent"))
        pg.screenshot(path=str(OUT / '18-painel.png'), timeout=120000)
        pg.click('[data-sq="fecharPainel"]'); pg.wait_for_timeout(400)
        if pg.locator('[data-sq="fecharResultado"]').count(): pg.click('[data-sq="fecharResultado"]')
        pg.click('.sq-ilha'); pg.fill('.sq-ilha input', 'faça um post bonito para o instagram'); pg.press('.sq-ilha input', 'Enter'); pg.wait_for_timeout(13000)
        print('Pixel:', pg.evaluate("CAMPO.robos.get('pixel').tarefa && CAMPO.robos.get('pixel').tarefa.etapa"), '| ilha:', pg.evaluate("CAMPO.ilha.dataset.estado"))
        pg.screenshot(path=str(OUT / '19-aguardando.png'), timeout=120000)
        # trocar de empresa pela pílula e ver os setores
        pg.click('[data-sq="empresas"]'); pg.wait_for_timeout(400); pg.screenshot(path=str(OUT / '20-empresas.png'), timeout=120000)
        pg.click('[data-sq="escolher"][data-id="exemplo"]'); pg.wait_for_timeout(2500)
        print('módulos:', pg.evaluate('[...CAMPO.salas.keys()]'))
        pg.click('[data-sq="setores"]'); pg.wait_for_timeout(600); pg.click('[data-sq="setor"][data-id="ex-logistica"]'); pg.wait_for_timeout(1500)
        pg.screenshot(path=str(OUT / '21-setores.png'), timeout=120000)
        print('setor aberto:', pg.evaluate("UI_SQ.setorAberto"), '| link:', pg.evaluate("document.querySelector('.sq-mod.aberto a').getAttribute('href')"))
        # apresentação: só a empresa apresentada, sem a interface
        pg.evaluate("location.hash = 'ap-exemplo'"); pg.wait_for_timeout(2500)
        print('apresentação:', pg.evaluate('CAMPO.ap'), '| "Secreto" visível:', pg.evaluate("[...document.querySelectorAll('body *')].filter(e => e.offsetParent !== null && e.children.length === 0 && /Secreto/.test(e.textContent)).length"))
        pg.screenshot(path=str(OUT / '13-apresentacao.png'), timeout=120000)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(800); print('Esc volta para:', pg.evaluate('location.hash'))
        pg.evaluate("clearInterval(window.__acelera)")
    # celular
    pm = nav.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True); pm.add_init_script(falso); rotas(pm)
    qm = pm.new_page(); qm.on('pageerror', lambda e: erros.append(f'pageerror cel: {e}'))
    qm.goto(U + '#inicio'); qm.wait_for_timeout(9000); qm.evaluate("enquadrarHub()"); qm.wait_for_timeout(800)
    qm.screenshot(path=str(OUT / '20-celular.png'), timeout=120000)
    print('celular largura:', qm.evaluate('document.documentElement.scrollWidth'))
    nav.close()
print('ERROS:', *erros[:20], sep='\n  ') if erros else print('sem erros')
