"""Teste do Relatório da passagem pelo setor (aba "Relatório" do setor): período, pessoas, leitura (IA simulada),
PDF com logo da empresa e da Real Forte, e os casos de erro. uso: python3 teste_relatorio.py [html]  (saída em testes/saida24)"""
import json, pathlib, sys, glob, base64, subprocess, re
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
HTML = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else str(BASE.parent / 'dist' / 'real-forte-sistema.html'))
OUT = BASE / 'saida24'; OUT.mkdir(exist_ok=True)
for f in OUT.glob('pdf-*.png'): f.unlink()
SEM = {}
for f in glob.glob(str(BASE / 'dados' / 'vivo/*/*.json')):
    q = pathlib.Path(f); SEM[f'{q.parent.name}/{q.stem}'] = json.loads(q.read_text())
(OUT / 'painel.html').write_text(f"""<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{{margin:0}}[hidden]{{display:none!important}}</style></head><body>{HTML.read_text()}</body></html>""")
falso = (BASE / 'olhar.py').read_text().split('falso = """', 1)[1].split('""" %', 1)[0] % json.dumps(SEM)
LEITURA = {'introducao': 'Entre outubro e novembro, mapeei os processos da Logística da Distribuidora Exemplo. O ponto que mais pesou foi a conferência da carga, ainda feita no papel. Foram 3 gargalos identificados: 1 já resolvido, 1 em andamento, com 24,5 horas por mês devolvidas à equipe.',
           'conclusao': 'A Logística sai deste ciclo com a conferência da carga mais rápida e registrada por pedido. Ainda pesa a falta de volume que só aparece pela reclamação do cliente, e o romaneio digitado duas vezes. O setor tem base para seguir melhorando com o que já foi montado.',
           'panorama': 'A conferência da carga ainda depende de papel e de conferência visual, o que gera retrabalho no fim do dia. A parte de rotas já mudou com a planilha nova e o tempo de montagem caiu.',
           'ruim': ['Conferência no papel, sem registro do que foi conferido.', 'Falta de volume só aparece pela reclamação do cliente.', 'Rotas montadas à mão todos os dias.'],
           'melhorar': ['Conferência com checklist no celular e foto da carga.', 'Aviso automático quando faltar volume na separação.'],
           'melhorou': ['Conferência da carga: de 33 para 8,5 horas por mês com o checklist.']}
falhas = []
def confere(c, t):
    print(('ok   ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium' if pathlib.Path('/opt/pw-browsers/chromium').exists() else None); erros = []
    ctx = nav.new_context(viewport={'width': 1440, 'height': 920}); ctx.add_init_script(falso)
    for url, arq in [('jspdf@2.5.1/dist/jspdf.umd.min.js', 'jspdf/dist/jspdf.umd.min.js'), ('jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js', 'jspdf-autotable/dist/jspdf.plugin.autotable.min.js')]:
        ctx.route('https://cdn.jsdelivr.net/npm/' + url, (lambda a: (lambda r: r.fulfill(path=str(BASE / 'node_modules' / a), content_type='application/javascript')))(arq))
    ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
    pg = ctx.new_page(); pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.on('dialog', lambda d: d.accept())
    ctx.add_init_script("document.addEventListener('click', () => {}); new MutationObserver(() => { const b = document.getElementById('conf-sim'); if (b && !b.dataset.auto) { b.dataset.auto = '1'; setTimeout(() => b.click(), 50); } }).observe(document, { subtree: true, childList: true });")   # 'tem certeza?' do painel: aceita sozinho
    pg.goto((OUT / 'painel.html').as_uri() + '#sr-ex-logistica'); pg.wait_for_timeout(900)
    # IA simulada (a de verdade só existe no painel publicado)
    pg.evaluate("(L) => { window.__pedidos = []; ia = Object.assign(async () => ({ text: '' }), { json: async (p) => { window.__pedidos.push(p); if (window.__iaFalha) throw new Error('falhou'); return L; } }); render(true); }", LEITURA)
    pg.wait_for_timeout(300)
    confere(pg.locator('.aba[aria-current="page"]', has_text='Relatório').count() == 1 or 'Relatório' in pg.inner_text('.abas'), 'aba "Relatório" no setor')
    falta = pg.inner_text('.rel-falta')
    confere('período' in falta and 'equipe do setor' in falta and 'leitura' in falta, 'em branco: avisa o que falta (período, pessoas, leitura)')
    ind = pg.evaluate("[...document.querySelectorAll('.rel-ind .ind b')].map(x => x.textContent)")
    confere(ind == ['3', '1', '1', '0', '24,5'], f'números do setor tirados do painel: {ind}')
    pg.screenshot(path=str(OUT / '01-aba-em-branco.png'), full_page=True)
    # Período e pessoas
    pg.fill('#rel-inicio', '2026-10-01'); pg.fill('#rel-fim', '2026-11-21')
    PESSOAS = [('Lucas Smarssaro', 'Estagiário', 'Monta as planilhas de rota e confere os pedidos do dia.', 'Conferência ainda manual em parte das rotas.', 'Checklist da carga no celular, com foto.', 'Conferência no papel e foto no grupo.', 'Checklist no celular, registro por pedido.', 'Em execução'),
               ('Cassio Pereira', 'Analista de logística', 'Programa as entregas da semana, acompanha os motoristas e fecha o romaneio.', 'Romaneio digitado duas vezes (planilha e sistema).', 'Usar a mesma planilha como base do romaneio.', '', '', 'Proposta pronta'),
               ('Crislayne Souza', 'Assistente', 'Atende os clientes sobre atraso e falta de volume.', '', '', '', '', '')]
    for i, pe in enumerate(PESSOAS):
        pg.click('[data-acao="relPessoa"]'); pg.wait_for_timeout(150)
        for k, v in zip(['nome', 'funcao', 'atividades'], pe[:3]):
            if v: pg.fill(f'#rel-p{i}-{k}', v)
    confere(pg.locator('.rel-pessoa textarea').count() == 3 and pg.locator('.rel-pessoa select').count() == 0, 'cada pessoa na tela: nome, função e atribuições')
    confere(pg.locator('.rel-pessoa').count() == 3 and pg.locator('[data-acao="relGuardar"]').count() == 1, '3 pessoas na tela e o botão Guardar aparece (mudança não guardada)')
    pg.click('[data-acao="relGuardar"]'); pg.wait_for_timeout(500)
    P = pg.evaluate("setorPorId('ex-logistica').passagem")
    confere(P and P['inicio'] == '2026-10-01' and len(P['pessoas']) == 3 and P['pessoas'][1]['funcao'] == 'Analista de logística' and pg.evaluate("!(UI.passagem && UI.passagem['ex-logistica'])"), 'Guardar: período e pessoas ficam no setor')
    # Leitura (IA)
    pg.click('[data-acao="relLeitura"]'); pg.wait_for_timeout(700)
    pedido = pg.evaluate('window.__pedidos[0] || ""')
    confere('"gargalos_identificados": 3' in pedido.replace('":3', '": 3') and '"introducao"' in pedido and '"conclusao"' in pedido, 'pedido à IA leva os números do setor e pede introdução e conclusão')
    confere('Conferência da carga no papel' in pedido and 'Não cite nomes de pessoas' in pedido and 'Cassio' not in pedido and 'próximos passos' in pedido, 'pedido à IA: usa os gargalos, não leva as pessoas e proíbe próximos passos')
    confere(pg.input_value('#rel-l-introducao').startswith('Entre outubro') and pg.input_value('#rel-l-conclusao').startswith('A Logística'), 'introdução e conclusão aparecem para revisar')
    confere(pg.input_value('#rel-l-panorama').startswith('A conferência') and pg.input_value('#rel-l-ruim').count('\n') == 2, 'leitura aparece nos campos para revisar')
    confere(pg.evaluate("setorPorId('ex-logistica').passagem.leitura.melhorou").startswith('Conferência da carga'), 'leitura fica guardada no setor')
    pg.fill('#rel-l-panorama', pg.input_value('#rel-l-panorama') + ' Revisado.')
    pg.screenshot(path=str(OUT / '02-aba-preenchida.png'), full_page=True)
    # Logo da empresa (desenhada aqui)
    pg.evaluate("""(() => { const c = document.createElement('canvas'); c.width = 400; c.height = 160; const q = c.getContext('2d'); q.fillStyle = '#c8102e'; q.beginPath(); q.arc(80, 80, 60, 0, 7); q.fill(); q.fillStyle = '#0a2a5c'; q.font = 'bold 64px Arial'; q.fillText("Elson's", 150, 102);
      const e = empresaPorId('exemplo'); return gravar('empresas', e.id, Object.assign({}, e, { logo: c.toDataURL('image/png') })); })()"""); pg.wait_for_timeout(300)
    # PDF
    pg.click('#botao-rel-pdf'); pg.wait_for_function('window.__arquivo', timeout=20000)
    arq = pg.evaluate('window.__arquivo')
    confere(arq['filename'].startswith('Relatorio de passagem - Logistica - Distribuidora Exemplo - 20') and arq['filename'].endswith('.pdf'), f"nome do arquivo: {arq['filename']}")
    confere(pg.evaluate("setorPorId('ex-logistica').passagem.leitura.panorama").endswith('Revisado.'), 'ao gerar, o texto revisado fica guardado')
    (OUT / 'relatorio.pdf').write_bytes(base64.b64decode(arq['base64']))
    subprocess.run(['pdftoppm', '-png', '-r', '80', str(OUT / 'relatorio.pdf'), str(OUT / 'pdf')], check=True)
    paginas = sorted(OUT.glob('pdf-*.png'))
    texto = subprocess.run(['pdftotext', str(OUT / 'relatorio.pdf'), '-'], capture_output=True, text=True).stdout
    confere(len(paginas) >= 2, f'PDF com {len(paginas)} páginas')
    confere('INTRODUÇÃO' in texto and 'Entre outubro e novembro' in texto and 'Conclusão' in texto and 'sai deste ciclo' in texto and 'FECHAMENTO DO CICLO' in texto, 'PDF abre com a introdução e fecha com a página de conclusão')
    confere(texto.index('INTRODUÇÃO') < texto.index('gargalos') and texto.rindex('Conclusão') > texto.index('Oportunidades'), 'introdução antes dos números; conclusão depois de tudo')
    obs = [x for x in pg.evaluate("gargalosDo('ex-logistica').map(g => g.observacao)") if x]
    confere(obs and not any(o[:40].replace('\n', ' ') in texto.replace('\n', ' ') for o in obs) and 'O que eu vi' not in texto, 'o "o que eu vi" não aparece no PDF')
    confere('FERRAMENTA' in texto and 'Ferramenta' in texto, 'no lugar dele, a ferramenta de cada item')
    confere('ATRIBUIÇÕES' in texto and 'Programa as entregas da semana' in re.sub(r'\s+', ' ', texto) and 'Romaneio digitado' not in texto, 'PDF mostra as atribuições de cada pessoa (e nada além disso)')
    confere(all(t in texto for t in ['RELATÓRIO DE PASSAGEM PELO SETOR', 'Logística', '01/10/2026 a 21/11/2026', 'Equipe do setor', 'Cassio Pereira', 'Analista de logística', 'Leitura do setor', 'O que eu já apliquei', 'O que eu identifiquei', 'Oportunidades', 'Antes e depois']), 'PDF tem capa, período, pessoas, leitura, aplicado, identificado, oportunidades e antes/depois')
    import re
    confere(not re.search(r'\bIA\b|intelig[êe]ncia artificial', texto, re.I) and 'próximos passos' not in texto.lower(), 'PDF sem selo de IA e sem próximos passos')
    # Setor sem registro nenhum
    pg.evaluate("gravar('setores', 'ex-vazio', { empresaId: 'exemplo', nome: 'Marketing', responsavel: '' })"); pg.goto((OUT / 'painel.html').as_uri() + '#sr-ex-vazio'); pg.wait_for_timeout(500)
    pg.evaluate("ia = Object.assign(async () => ({ text: '' }), { json: async () => { throw new Error('não devia chamar'); } }); render(true)"); pg.wait_for_timeout(200)
    pg.click('[data-acao="relLeitura"]'); pg.wait_for_timeout(300)
    confere('Sem registros neste setor' in pg.inner_text('#principal'), 'setor sem registro: avisa e não chama a IA')
    pg.evaluate('delete window.__arquivo'); pg.click('#botao-rel-pdf'); pg.wait_for_function('window.__arquivo', timeout=20000)
    (OUT / 'vazio.pdf').write_bytes(base64.b64decode(pg.evaluate('window.__arquivo.base64')))
    tv = subprocess.run(['pdftotext', str(OUT / 'vazio.pdf'), '-'], capture_output=True, text=True).stdout
    confere('Não preenchido' in tv and 'Nenhum gargalo em aberto' in tv and 'período não' not in tv, 'setor vazio: PDF sai sem quebrar e a capa não fala de período')
    # Introdução antiga, guardada com "período não informado": sai limpa no PDF e na tela
    casos = pg.evaluate('''() => ['No período não informado, mapeei os processos do Marketing.', 'Mapeei os processos do Marketing (período não informado) e encontrei 3 gargalos.', 'Durante o período não informado, foram 3 gargalos.', 'Mapeei o setor no período não informado, com foco em artes.', "Este relatório resume o mapeamento do Marketing da Elson's. O período não foi informado. O tema principal foi o trabalho feito à mão.", 'O relatório cobre o setor. O período não está definido. Foram 6 gargalos.', 'Sem período informado. Foram 6 gargalos, todos resolvidos.', 'O período de análise não foi especificado. Foram 6 gargalos.'].map(semPeriodoVazio)''')
    confere(casos == ['Mapeei os processos do Marketing.', 'Mapeei os processos do Marketing e encontrei 3 gargalos.', 'Foram 3 gargalos.', 'Mapeei o setor, com foco em artes.', "Este relatório resume o mapeamento do Marketing da Elson's. O tema principal foi o trabalho feito à mão.", 'O relatório cobre o setor. Foram 6 gargalos.', 'Foram 6 gargalos, todos resolvidos.', 'Foram 6 gargalos.'], f'limpeza do "período não informado": {casos}')
    pg.evaluate("gravar('setores', 'ex-vazio', Object.assign({}, setorPorId('ex-vazio'), { passagem: { inicio: '', fim: '', pessoas: [], leitura: { introducao: 'No período não informado, mapeei os processos do Marketing.', conclusao: 'Fim.' } } })).then(() => { delete (UI.passagem || {})['ex-vazio']; render(true); })"); pg.wait_for_timeout(400)
    confere(pg.input_value('#rel-l-introducao') == 'Mapeei os processos do Marketing.', 'texto antigo guardado já aparece limpo na tela')
    pg.evaluate('delete window.__arquivo'); pg.click('#botao-rel-pdf'); pg.wait_for_function('window.__arquivo', timeout=20000)
    (OUT / 'vazio2.pdf').write_bytes(base64.b64decode(pg.evaluate('window.__arquivo.base64')))
    tv2 = subprocess.run(['pdftotext', str(OUT / 'vazio2.pdf'), '-'], capture_output=True, text=True).stdout
    confere('não informado' not in tv2 and 'Mapeei os processos do Marketing.' in tv2, 'PDF: introdução sem "período não informado"')
    # IA falhando
    pg.evaluate("gravar('diario', 'd-mkt', { empresaId: 'exemplo', setorId: 'ex-vazio', data: '2026-11-10', texto: 'Arte das campanhas sai sem revisão.' })")
    pg.evaluate("window.__iaFalha = true; ia = Object.assign(async () => ({ text: '' }), { json: async () => { throw new Error('x'); } }); render(true)"); pg.wait_for_timeout(200)
    pedidos_antes = pg.evaluate('window.__pedidos.length')
    pg.evaluate("window.__iaFalha = false; ia = Object.assign(async () => ({ text: '' }), { json: async (p) => { window.__pedidos.push(p); return { panorama: 'x' }; } }); render(true)"); pg.wait_for_timeout(200)
    pg.click('[data-acao="relLeitura"]'); pg.wait_for_timeout(400)
    sem_periodo = pg.evaluate('window.__pedidos[window.__pedidos.length - 1]').split('Dados:')[1]
    confere('"periodo"' not in sem_periodo and 'não informado' not in sem_periodo, 'setor sem período: o pedido à IA não leva período nem "não informado"')
    pg.evaluate("window.__iaFalha = true; ia = Object.assign(async () => ({ text: '' }), { json: async () => { throw new Error('x'); } }); render(true)"); pg.wait_for_timeout(200)
    pg.click('[data-acao="relLeitura"]'); pg.wait_for_timeout(400)
    confere('A leitura não saiu' in pg.inner_text('#principal'), 'IA falhou: avisa para tentar de novo ou gerar sem ela')
    # Data errada
    pg.fill('#rel-inicio', '2026-11-20'); pg.fill('#rel-fim', '2026-11-01')
    confere(pg.is_visible('.rel-nao-guardado'), 'mexeu na data: o aviso de mudança não guardada acende na hora')
    pg.click('[data-acao="relGuardar"]'); pg.wait_for_timeout(300)
    confere('fim do período está antes do início' in pg.inner_text('body'), 'fim antes do início: avisa e não guarda')
    # Celular
    pc = ctx.new_page(); pc.set_viewport_size({'width': 390, 'height': 844}); pc.on('pageerror', lambda e: erros.append(str(e)))
    pc.goto((OUT / 'painel.html').as_uri() + '#sr-ex-logistica'); pc.wait_for_timeout(800)
    pc.screenshot(path=str(OUT / '03-celular.png'), full_page=True)
    confere(not erros, 'sem erro de página ' + str(erros[:3]))
    nav.close()
print('\nRESULTADO:', 'tudo certo' if not falhas else f'{len(falhas)} falha(s)')
sys.exit(1 if falhas else 0)
