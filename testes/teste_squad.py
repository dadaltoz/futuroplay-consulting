"""Teste do Realfort Squad dentro do painel da Real Forte (tela Início).
Uso: python3 teste_squad.py   (usa ../dist/real-forte-sistema.html; fotos em saida_squad/)
Confere: o Squad ocupa o Início e esconde a barra lateral; empresa e setores de verdade; Report gera o PDF de verdade
(prévia com uma imagem por página, Salvar); Sherlock responde com o painel; quem não tem ferramenta avisa;
menu da barra do Mac leva para as telas; voltar ao Início reaproveita o mesmo Squad; apresentação sem outra empresa."""
import base64, json, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
import glob
HTML = BASE.parent / 'dist' / 'real-forte-sistema.html'
OUT = BASE / 'saida_squad'; OUT.mkdir(exist_ok=True)
# dados de teste: os de testes/dados/vivo + uma segunda empresa ("Outro Cliente Secreto") para conferir a privacidade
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
(OUT / 'pagina.html').write_text("<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><style>body{margin:0}[hidden]{display:none!important}</style></head><body>" + HTML.read_text() + "</body></html>")
falso = (BASE / 'olhar.py').read_text().split('falso = """', 1)[1].split('""" %', 1)[0] % json.dumps(SEM)

falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
LOCAIS = {'jspdf@2.5.1/dist/jspdf.umd.min.js': 'jspdf/dist/jspdf.umd.min.js', 'jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js': 'jspdf-autotable/dist/jspdf.plugin.autotable.min.js',
          'pdfjs-dist@3.11.174/build/pdf.min.js': 'pdfjs-dist/build/pdf.min.js', 'pdfjs-dist@3.11.174/build/pdf.worker.min.js': 'pdfjs-dist/build/pdf.worker.min.js',
          'three@0.149.0/build/three.min.js': 'three/build/three.min.js'}
SOMBRA = "document.getElementById('squad-host').shadowRoot"
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}); ctx.add_init_script(falso)
    ctx.route('https://cdn.jsdelivr.net/npm/pptx**', lambda r: r.abort()); ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
    for url, arq in LOCAIS.items():
        ctx.route('https://cdn.jsdelivr.net/npm/' + url, (lambda a: (lambda r: r.fulfill(path=str(BASE / 'node_modules' / a), content_type='application/javascript')))(arq))
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e))); pg.on('console', lambda m: erros.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
    pg.goto((OUT / 'pagina.html').as_uri() + '#inicio'); pg.wait_for_timeout(4000)
    vis = lambda sel: pg.evaluate(f"(() => {{ const e = document.querySelector('{sel}'); return !!(e && e.getClientRects().length); }})()")
    confere(pg.evaluate("!!document.getElementById('squad-host') && !document.getElementById('squad-host').hidden"), 'Início: o Squad está na tela')
    confere(vis('.lado'), 'Início: o Real Forte Lab continua (barra lateral com empresas, Biblioteca, RF Sinais…)')
    confere(pg.evaluate("document.getElementById('squad-host').parentNode.id") == 'squad-lugar', 'o Squad é o painel principal, dentro da tela Início')
    confere(pg.evaluate(f"!{SOMBRA}.querySelector('.barra-menu, .relogio, #menubar')"), 'sem a barra de menu do Mac (não parece um MacBook)')
    confere(pg.evaluate(f"[...{SOMBRA}.querySelectorAll('#etiquetas .etq')].filter(e => e.getClientRects().length).length") == 7, '7 etiquetas de vidro à vista (o Report ganhou a dele; a do Atlas só aparece quando ele tem entrega)')
    confere(pg.evaluate("getComputedStyle(document.getElementById('squad-host').shadowRoot.querySelector('.etq')).backdropFilter").startswith('blur'), 'vidro de verdade (desfoque) nas etiquetas')
    pg.screenshot(path=str(OUT / '01-inicio.png'))
    # empresa: escolhe a Distribuidora Exemplo pelo menu do topo
    pg.click('#btCliente'); pg.wait_for_timeout(400)
    nomes = pg.evaluate(f"[...{SOMBRA}.querySelectorAll('#menuCliente [data-cliente-id]')].map(b => b.textContent.trim())")
    confere(len(nomes) == 2, f'menu do topo lista as empresas de verdade: {nomes}')
    pg.screenshot(path=str(OUT / '02-menu-cliente.png'))
    pg.click('#menuCliente [data-cliente-id="exemplo"]'); pg.wait_for_timeout(500)
    confere(pg.evaluate(f"{SOMBRA}.querySelector('#nomeCliente').textContent") == 'Distribuidora Exemplo', 'empresa trocada no topo')
    # setores de verdade, com a cor da saúde
    pg.click('#btSetores'); pg.wait_for_timeout(600)
    setores = pg.evaluate(f"[...{SOMBRA}.querySelectorAll('#conteudo [data-setor-id] .nome')].map(b => b.textContent)")
    confere(len(setores) == 7 and 'Logística' in setores, f'Setores = os da empresa: {setores}')
    pg.click('#conteudo [data-setor-id="ex-logistica"]'); pg.wait_for_timeout(400)
    pg.screenshot(path=str(OUT / '03-setores.png'))
    confere(not pg.evaluate(f"{SOMBRA}.querySelector('#report').getClientRects().length"), 'o card fixo do Report não aparece mais no painel (pedido do Lucas)')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    # Report de verdade pelo Pergunte ao Atlas
    pg.evaluate("window.__arquivo = null"); pg.fill('#pergunta', 'Report, faz o relatório do setor de logística'); pg.press('#pergunta', 'Enter')
    pg.wait_for_timeout(1300)
    confere('trabalhando' in pg.evaluate(f"{SOMBRA}.querySelector('#etiquetas').textContent"), 'bandeja: Report trabalhando')
    for _ in range(40):
        if pg.evaluate(f"!!{SOMBRA}.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(250)
    confere(pg.evaluate(f"!!{SOMBRA}.querySelector('.etq.pronto')") and not pg.evaluate("!!document.querySelector('.ql')"), 'bandeja: relatório pronto, e a prévia NÃO abre sozinha')
    pg.wait_for_timeout(500); pg.screenshot(path=str(OUT / '04-pronto.png'))
    pg.click('[data-ir-entrega]')
    for _ in range(60):
        if pg.evaluate("!!document.querySelector('.ql') && document.querySelectorAll('.ql-pagina').length >= 2"): break
        pg.wait_for_timeout(250)
    confere(pg.evaluate("document.querySelectorAll('.ql-pagina').length") >= 2, 'prévia aberta com as páginas do PDF')
    pg.wait_for_timeout(600); pg.screenshot(path=str(OUT / '05-previa.png'))
    confere(pg.evaluate("window.__arquivo") is None, 'nada salvo antes de aprovar')
    pg.click('.ql [data-ql="salvar"]'); pg.wait_for_timeout(800)
    arq = pg.evaluate("window.__arquivo")
    confere(bool(arq) and arq['filename'].startswith('Relatorio de passagem - Logistica'), f"Salvar…: {arq and arq['filename']}")
    if arq:
        (OUT / 'relatorio.pdf').write_bytes(base64.b64decode(arq['base64']))
        txt = subprocess.run(['pdftotext', str(OUT / 'relatorio.pdf'), '-'], capture_output=True, text=True).stdout
        confere('Logística' in txt and 'Distribuidora Exemplo' in txt, 'o PDF salvo é o relatório da Logística da Distribuidora Exemplo')
    # Sem IA (caminho antigo): Sherlock responde com o painel; Pixel avisa que a ferramenta não está ligada. Com IA vira conversa (teste_estudio.py)
    pg.evaluate('() => { window.__iaGuardada = ia; ia = null; }')
    pg.fill('#pergunta', 'Sherlock, qual o maior gargalo?'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(1900)
    fala = pg.evaluate(f"{SOMBRA}.querySelector('#respTxt').textContent")
    confere('maior gargalo aberto' in fala, f'Sherlock responde com o painel: {fala[:90]}')
    pg.screenshot(path=str(OUT / '06-sherlock.png'))
    pg.fill('#pergunta', 'quero uma arte para o post'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(600)
    fala = pg.evaluate(f"{SOMBRA}.querySelector('#respTxt').textContent")
    confere('Pixel' in fala and 'não está ligada' in fala, f'Pixel: pedido anotado, sem fingir: {fala[:90]}')
    pg.evaluate('() => { ia = window.__iaGuardada; }')
    # playlist no fone
    pg.click('[data-fone="pixel"]'); pg.wait_for_timeout(700)
    confere(pg.evaluate(f"{SOMBRA}.querySelector('#player').classList.contains('on')"), 'fone da Pixel abre a playlist')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    # busca (⌘K) leva às telas do Lab
    pg.keyboard.press('Control+k'); pg.wait_for_timeout(300); pg.fill('#busca', 'bibliot'); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / '07-busca.png'))
    pg.press('#busca', 'Enter'); pg.wait_for_timeout(1200)
    confere(pg.evaluate("location.hash") == '#biblioteca' and pg.evaluate("document.getElementById('squad-host').hidden"), 'Biblioteca abre e o Squad some')
    confere(vis('.lado'), 'na Biblioteca a barra lateral continua')
    pg.click('.lado a[href="#inicio"]'); pg.wait_for_timeout(900)
    confere(pg.evaluate("document.querySelectorAll('#squad-host').length") == 1 and not pg.evaluate("document.getElementById('squad-host').hidden"), 'de volta ao Início: o mesmo Squad (não monta de novo)')
    # apresentação: só a empresa apresentada
    pg.evaluate("location.hash = 'ap-exemplo'"); pg.wait_for_timeout(900)
    texto_sombra = pg.evaluate(f"{SOMBRA}.querySelector('#palco').innerText")
    confere(not pg.evaluate(f"{SOMBRA}.querySelector('#resposta').classList.contains('on')"), 'apresentação: o balão da conversa anterior não aparece')
    confere('Secreto' not in texto_sombra and 'Secreto' not in pg.evaluate("document.body.innerText"), 'apresentação: nenhuma outra empresa aparece')
    pg.click('#btCliente', force=True); pg.wait_for_timeout(300)
    confere(not pg.evaluate(f"{SOMBRA}.querySelector('#menuCliente').classList.contains('on')"), 'apresentação: o menu de empresas não abre')
    pg.keyboard.press('Control+k'); pg.wait_for_timeout(300); pg.fill('#busca', 'Outro')
    confere(pg.evaluate(f"{SOMBRA}.querySelectorAll('#resBusca [data-ir^=\"e:\"]').length") == 0, 'apresentação: a busca não acha outra empresa')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / '08-apresentacao.png'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#e-exemplo', 'Esc sai da apresentação para a página da empresa')
    pg.screenshot(path=str(OUT / '09-empresa.png'))
    confere(vis('.lado'), 'saindo da apresentação a barra lateral volta')
    # celular: o Squad cabe na largura, sem rolar para o lado
    pg.set_viewport_size({'width': 390, 'height': 844}); pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1200)
    larg = pg.evaluate("[document.documentElement.scrollWidth, Math.round(document.getElementById('squad-lugar').getBoundingClientRect().width)]")
    confere(larg[0] <= 390 and larg[1] <= 390, f'celular: cabe na tela {larg}')
    pg.screenshot(path=str(OUT / '10-celular.png'))
    confere(not erros, f'sem erro na página {erros[:3]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
