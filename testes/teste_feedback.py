"""Teste do Feedback do Lucas: a página de resposta (Codigo.gs de verdade num Google de mentira)
(a tela do Feedback saiu do painel a pedido do Lucas; o teste só confere que ela não aparece mais).
uso: python3 teste_feedback.py [html do painel]   (fotos em testes/saida23)"""
import json, pathlib, sys, glob, subprocess
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
RAIZ = BASE.parent / 'feedback'
HTML = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else str(BASE.parent / 'dist' / 'real-forte-sistema.html'))
OUT = BASE / 'saida23'; OUT.mkdir(exist_ok=True)
CODIGO = (RAIZ / 'Codigo.gs').read_text()
SERVIDOR = '<script>' + (BASE / 'google_falso.js').read_text() + '</script><script>(function(){' + CODIGO + '\nObject.assign(window,{doGet,enviarResposta,instalar});})();</script>'
(OUT / 'servidor.html').write_text('<!doctype html><html><head><meta charset=utf-8>' + SERVIDOR + '</head><body></body></html>')
falhas = []
def confere(c, t):
    print(('ok   ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium' if pathlib.Path('/opt/pw-browsers/chromium').exists() else None); erros = []
    # Monta a página como o Google faria: roda o doGet com os pedaços do link
    def pagina(params, nome):
        pg = nav.new_page(); pg.goto((OUT / 'servidor.html').as_uri())
        v = pg.evaluate('(p) => { const t = doGet({ parameter: p }).vars; return { setoresJson: t.setoresJson, criteriosJson: t.criteriosJson, modoJson: t.modoJson, faltaJson: t.faltaJson }; }', params)
        pg.close()
        html = (RAIZ / 'Formulario.html').read_text()
        for k, x in v.items(): html = html.replace(f'<?!= {k} ?>', x)
        assert '<?' not in html
        (OUT / f'{nome}.html').write_text(html.replace('</head>', SERVIDOR + '</head>'))
        pg = nav.new_page(viewport={'width': 390, 'height': 844}); pg.on('pageerror', lambda e: erros.append(str(e)))
        pg.goto((OUT / f'{nome}.html').as_uri()); pg.wait_for_timeout(150)
        return pg
    G = lambda pg, e: pg.evaluate('window.__google.' + e)
    COMPLETO = {'s': 'Logística|Comercial|Financeiro', 'c': 'Pontualidade|Clareza na comunicação|Iniciativa', 'm': 'anonima'}

    # ----- Página de resposta -----
    pg = pagina({'s': 'Logística', 'm': 'anonima'}, 'incompleto')
    confere(pg.is_visible('#incompleto') and 'falta a lista de critérios' in pg.inner_text('#incompleto') and not pg.is_visible('#form'), 'link sem critérios: diz o que falta e não mostra o formulário')
    pg.screenshot(path=str(OUT / '01-link-incompleto.png'))
    pg = pagina({'s': 'A', 'c': 'B'}, 'sem-modo')
    confere('se a resposta é anônima ou identificada' in pg.inner_text('#incompleto'), 'link sem o modo: diz o que falta')

    pg = pagina(COMPLETO, 'anonima')
    confere(pg.locator('#setores .chip').count() == 3 and pg.locator('.nota').count() == 15, 'link completo: 3 setores e 5 notas para cada um dos 3 critérios')
    confere(not pg.is_visible('#campo-nome') and 'anônima' in pg.inner_text('#selo'), 'anônima: sem campo de nome e com o selo')
    pg.click('#enviar'); confere(pg.inner_text('#erro') == 'Escolha o seu setor.', 'sem setor: pede o setor')
    pg.click('#setores .chip:has-text("Logística")')
    pg.click('[aria-label="Pontualidade: nota 4"]'); pg.click('[aria-label="Iniciativa: nota 3"]')
    pg.click('#enviar'); confere(pg.inner_text('#erro') == 'Falta dar nota em: Clareza na comunicação.', 'nota faltando: diz em qual critério')
    pg.click('[aria-label="Clareza na comunicação: nota 5"]')
    pg.fill('#funcionou', 'Organizou as planilhas de rota.'); pg.fill('#melhorar', '=Podia ter avisado antes das mudanças.')
    pg.screenshot(path=str(OUT / '02-preenchido.png'), full_page=True)
    pg.dblclick('#enviar'); pg.evaluate("document.getElementById('form').requestSubmit()")
    pg.wait_for_selector('#pronto:not([hidden])', timeout=6000); pg.wait_for_timeout(400)
    confere(G(pg, 'linhas.length') == 1, f"clique duplo: 1 resposta (deu {G(pg, 'linhas.length')})")
    l = G(pg, 'linhas[0]'); cab = G(pg, 'cabecalho')
    confere(cab == ['codigo', 'recebido_em', 'setor', 'notas', 'o_que_funcionou', 'o_que_podia_melhorar', 'nome', 'envio'], 'planilha com as colunas combinadas')
    confere(l[0].startswith('F-') and len(l[0]) == 10 and l[2] == 'Logística' and l[3] == 'Pontualidade: 4 | Clareza na comunicação: 5 | Iniciativa: 3', 'linha: código F-, setor e notas por critério')
    confere(l[5].startswith("'=") and l[6] == '', 'texto que vira fórmula leva apóstrofo; anônima não guarda nome')
    env = pg.evaluate('envio')
    de_novo = pg.evaluate(f"enviarResposta({{ envio: '{env}', modo: 'anonima', setor: 'Comercial', notas: [{{ criterio: 'X', nota: 2 }}] }})")
    confere(de_novo == l[0] and G(pg, 'linhas.length') == 1, 'mesmo envio repetido no servidor: mesmo código, sem linha nova')
    pg.screenshot(path=str(OUT / '03-enviado.png'))
    r = pg.evaluate("""(() => { const out = []; const e = 'b'.repeat(24);
      for (const d of [{ envio: e, modo: 'anonima', setor: 'L', notas: [{ criterio: 'A', nota: 6 }] }, { envio: e, modo: 'identificada', setor: 'L', notas: [{ criterio: 'A', nota: 3 }] }, { envio: e, modo: '', setor: 'L', notas: [{ criterio: 'A', nota: 3 }] }])
        try { enviarResposta(d); out.push('passou'); } catch (x) { out.push(x.message); }
      return out; })()""")
    confere('de 1 a 5' in r[0] and 'nome' in r[1] and 'incompleto' in r[2] and G(pg, 'linhas.length') == 1, 'servidor recusa nota 6, identificada sem nome e link sem modo')

    pg = pagina(dict(COMPLETO, m='identificada'), 'identificada')
    confere(pg.is_visible('#campo-nome'), 'identificada: pede o nome')
    pg.click('#setores .chip:has-text("Comercial")')
    for c in ['Pontualidade', 'Clareza na comunicação', 'Iniciativa']: pg.click(f'[aria-label="{c}: nota 5"]')
    pg.click('#enviar'); confere('Escreva o seu nome' in pg.inner_text('#erro'), 'identificada sem nome: pede o nome')
    pg.fill('#nome', 'Marta'); pg.evaluate('window.__falhar = { enviarResposta: 1 }'); pg.click('#enviar'); pg.wait_for_timeout(500)
    confere('Sua resposta continua aqui' in pg.inner_text('#erro') and pg.input_value('#nome') == 'Marta' and not pg.is_disabled('#enviar'), 'falha de rede: mensagem em português, nada se perde, botão volta')
    pg.click('#enviar'); pg.wait_for_selector('#pronto:not([hidden])', timeout=6000)
    confere(G(pg, 'linhas.length') == 1 and G(pg, 'linhas[0][6]') == 'Marta', 'tentar de novo: grava 1 resposta com o nome')
    pg.screenshot(path=str(OUT / '04-identificada-enviada.png'))
    pg = pagina(COMPLETO, 'google-antigo'); pg.evaluate("window.__semFuncoes = ['enviarResposta']")
    pg.click('#setores .chip:has-text("Logística")')
    for c in ['Pontualidade', 'Clareza na comunicação', 'Iniciativa']: pg.click(f'[aria-label="{c}: nota 3"]')
    pg.click('#enviar'); pg.wait_for_timeout(300)
    confere('Avise o Lucas' in pg.inner_text('#erro') and not pg.is_disabled('#enviar'), 'Codigo.gs errado publicado: avisa em português e o botão não trava')

    # ----- Painel: o Feedback do Lucas saiu do Lab (pedido do Lucas, 30/11). Só a página do Google continua, fora do painel -----
    SEM = {}
    for f in glob.glob(str(BASE / 'dados' / 'vivo/*/*.json')):
        q = pathlib.Path(f); SEM[f'{q.parent.name}/{q.stem}'] = json.loads(q.read_text())
    (OUT / 'painel.html').write_text("<!doctype html><html><head><meta charset=utf-8><style>[hidden]{display:none!important}</style></head><body>" + HTML.read_text() + "</body></html>")
    falso = (BASE / 'olhar.py').read_text().split('falso = """', 1)[1].split('""" %', 1)[0] % json.dumps(SEM)
    ctx = nav.new_context(viewport={'width': 1440, 'height': 920}); ctx.add_init_script(falso); ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort())
    pg = ctx.new_page(); pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'painel.html').as_uri() + '#feedback'); pg.wait_for_timeout(1500)
    confere(not pg.evaluate("[...document.querySelectorAll('.lado-link')].some(a => a.textContent.includes('Feedback'))") and pg.evaluate("rotaAtual().v") == 'inicio', 'painel: sem Feedback do Lucas na barra; #feedback cai no Início')
    confere(not erros, 'sem erro de página ' + str(erros[:3]))
    nav.close()
print('\nRESULTADO:', 'tudo certo' if not falhas else f'{len(falhas)} falha(s)')
sys.exit(1 if falhas else 0)
