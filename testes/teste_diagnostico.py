"""Teste do RF Voz de diagnóstico (pedido do Lucas, 03/12). IA simulada.
Confere: aba Diagnóstico do setor sem as perguntas de marcar e sem nota, com o guia da conversa;
"Gravar o diagnóstico" abre o RF Voz já como diagnóstico do setor, com o guia; juntar documento (.csv) antes de guardar;
o prompt leva os documentos e o pedido do Scout; a conferência derruba trecho inventado e nome não dito,
aceita trecho que está só no documento (e diz de qual); a aba do setor junta o diagnóstico (quem é quem, passo a passo,
aprendi, faltou perguntar); segundo diagnóstico JUNTA; "Levar para o Relatório" põe a equipe no Relatório;
editar a reunião (título, tipo); empresa sem a aba Check-up; sem erro na página.
Uso: python3 teste_diagnostico.py   (fotos em saida_diagnostico/)"""
import json, pathlib, sys
src = pathlib.Path(__file__).with_name('olhar.py').read_text().split('erros = []')[0].replace('pathlib.Path(__file__).parent', f'pathlib.Path("{pathlib.Path(__file__).parent}")')
sys.argv = ['x']; exec(src)
from playwright.sync_api import sync_playwright
FOTOS = BASE / 'saida_diagnostico'; FOTOS.mkdir(exist_ok=True)
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)

CONVERSA = """Lucas: Me explica o setor de vocês.
Marcos: O comercial atende os supermercados da Grande Vitória e cuida dos pedidos que chegam pelo WhatsApp.
Lucas: E como é o passo a passo de um pedido?
Marcos: O vendedor recebe o pedido no WhatsApp, digita na planilha de pedidos e depois manda para o faturamento no fim do dia.
Ana: Eu sou a Ana, cuido da conferência dos pedidos antes de ir para o faturamento.
Marcos: O que trava é que o mesmo pedido é digitado duas vezes, uma na planilha e outra no sistema.
Ana: A gente queria ter uma tela onde o pedido já entra pronto para o faturamento."""
DOC = "cliente;pedidos no mês\nSupermercado Bom Preço;120\nMercado Central;85\n"
ANALISE = {
  "resumo": "O comercial recebe pedidos pelo WhatsApp e digita duas vezes.",
  "pautas": [], "pontos": [], "combinados": [], "numeros": [], "ferramentas": [], "perguntas": [],
  "gargalos": [{"titulo": "Pedido digitado duas vezes", "observacao": "Planilha e sistema.", "trecho": "o mesmo pedido é digitado duas vezes, uma na planilha e outra no sistema"}],
  "diagnostico": {
    "sobre": [{"texto": "Atende supermercados e cuida dos pedidos do WhatsApp.", "trecho": "O comercial atende os supermercados da Grande Vitória e cuida dos pedidos que chegam pelo WhatsApp"}],
    "passo_a_passo": [{"texto": "Recebe no WhatsApp", "trecho": "O vendedor recebe o pedido no WhatsApp"},
                      {"texto": "Digita na planilha e manda ao faturamento", "trecho": "digita na planilha de pedidos e depois manda para o faturamento no fim do dia"},
                      {"texto": "Etapa inventada", "trecho": "o gerente aprova tudo por e-mail antes das dez"}],
    "pessoas": [{"nome": "Ana", "funcao": "", "faz": "Confere os pedidos antes do faturamento", "trecho": "Eu sou a Ana, cuido da conferência dos pedidos antes de ir para o faturamento"},
                {"nome": "Roberto", "funcao": "Gerente", "faz": "Aprova", "trecho": "O vendedor recebe o pedido no WhatsApp"}],
    "ferramentas_usadas": [{"texto": "WhatsApp e planilha de pedidos", "trecho": "O vendedor recebe o pedido no WhatsApp, digita na planilha de pedidos"}],
    "queriam_ter": [{"texto": "Tela com o pedido pronto para o faturamento", "trecho": "A gente queria ter uma tela onde o pedido já entra pronto para o faturamento"}],
    "aprendi": [{"texto": "O Bom Preço é o cliente com mais pedidos no mês", "trecho": "Supermercado Bom Preço;120"}],
    "outros": [],
    "guia": [{"topico": "sobre", "trecho": "Me explica o setor de vocês"}, {"topico": "passo", "trecho": "E como é o passo a passo de um pedido"},
             {"topico": "trava", "trecho": "O que trava é que o mesmo pedido é digitado duas vezes"}, {"topico": "inventado", "trecho": "Me explica o setor de vocês"}]
  }
}

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium' if pathlib.Path('/opt/pw-browsers/chromium').exists() else None)
    ctx = nav.new_context(viewport={'width': 1360, 'height': 900}, device_scale_factor=1)
    ctx.add_init_script(falso)
    ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'pagina.html').as_uri() + '#e-exemplo'); pg.wait_for_timeout(2200)
    confere(not pg.locator('.abas a[href^="#ck-"]').count() and 'Setores com diagnóstico' in pg.inner_text('#principal'), 'empresa: sem a aba Check-up; no lugar da nota, "Setores com diagnóstico"')
    pg.evaluate("location.hash = 's-ex-comercial'"); pg.wait_for_timeout(800)
    txt = pg.inner_text('#principal')
    confere('Guia da conversa' in txt and 'Quem é quem' in txt and not pg.locator('[data-acao="responder"]').count(), 'aba Diagnóstico: guia da conversa, sem as perguntas de marcar')
    confere(not pg.evaluate("/\\d/.test(document.querySelector('.abas .aba.ativa .conta')?.textContent || '')"), 'aba Diagnóstico: sem nota')
    pg.screenshot(path=str(FOTOS / '01-setor-antes.png'), full_page=True)
    # IA simulada
    pg.evaluate("""(A) => { window.__pedidos = [];
      ia = Object.assign(async () => ({ text: 'ok' }), { json: async (p) => { window.__pedidos.push(p); if (p.includes('Distribua a leitura para o time')) { await new Promise(r => setTimeout(r, 900)); return JSON.parse(JSON.stringify(A)); } return {}; } }); }""", ANALISE)
    pg.click('[data-acao="gravarDiagnostico"]'); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#rn-nova' and pg.evaluate("ES.rn.rascunho.tipo") == 'diagnostico' and pg.evaluate("ES.rn.rascunho.setorId") == 'ex-comercial', 'Gravar o diagnóstico: abre o RF Voz já como diagnóstico do setor')
    confere(pg.locator('.rn-guia').count() == 1 and pg.locator('.rn-tipo [aria-pressed="true"]').inner_text() == 'Diagnóstico do setor', 'o guia da conversa aparece ao lado do gravador')
    pg.fill('#rn-transcricao', CONVERSA)
    arq = FOTOS / 'pedidos-por-cliente.csv'; arq.write_text(DOC)
    pg.set_input_files('[data-doc-reuniao=""]', str(arq)); pg.wait_for_timeout(700)
    confere('pedidos-por-cliente.csv' in pg.inner_text('.rn-docs') and pg.evaluate("document.getElementById('rn-transcricao').value").startswith('Lucas: Me explica'), 'juntar documento: aparece na lista e a transcrição não se perde')
    pg.screenshot(path=str(FOTOS / '02-nova-diagnostico.png'), full_page=True)
    pg.click('[data-acao="guardarEAnalisar"]'); pg.wait_for_timeout(600)
    confere(pg.evaluate("!!document.querySelector('.sala-time')") and 'Scout' in pg.inner_text('.sala-time'), 'enquanto lê: o Scout aparece na sala do time')
    pg.wait_for_timeout(2600)
    r = pg.evaluate("S.reunioes.find(x => x.tipo === 'diagnostico')")
    confere(r and r['setorId'] == 'ex-comercial' and r['documentos'] and 'Bom Preço' in r['documentos'][0]['texto'], 'reunião guardada como diagnóstico, com o texto do documento')
    prompt = pg.evaluate("window.__pedidos.find(p => p.includes('Distribua a leitura'))") or ''
    confere('Scout' in prompt and 'DOCUMENTOS' in prompt and 'Supermercado Bom Preço' in prompt and 'pedidos-por-cliente.csv' in prompt, 'o pedido ao time leva o Scout e o documento')
    D = r['analise']['diagnostico']
    confere(len(D['passo_a_passo']) == 2, 'conferência: etapa com trecho inventado cai')
    nomes = [x['nome'] for x in D['pessoas']]
    confere('Ana' in nomes and 'Roberto' not in nomes, f'conferência: nome que não foi dito cai (ficou {nomes})')
    confere(D['aprendi'] and D['aprendi'][0].get('fonte') == 'pedidos-por-cliente.csv', 'trecho que está só no documento vale, e diz de qual documento')
    confere(sorted(g['topico'] for g in D['guia']) == ['passo', 'sobre', 'trava'], 'guia: tópico que não existe cai')
    confere('Diagnóstico do setor' in pg.inner_text('#principal') and pg.locator('.diag-na-reuniao').count() == 1, 'na reunião: o cartão do Scout com o resumo do diagnóstico')
    pg.screenshot(path=str(FOTOS / '03-reuniao-lida.png'), full_page=True)
    # aba do setor com o diagnóstico juntado
    pg.evaluate("location.hash = 's-ex-comercial'"); pg.wait_for_timeout(800)
    t = pg.inner_text('#principal')
    confere('Quem é quem' in t and 'Ana' in t and 'O passo a passo' in t and 'O que eu aprendi' in t, 'aba Diagnóstico: quem é quem, passo a passo e o que eu aprendi')
    confere(pg.locator('.diag-topicos li.coberto').count() == 3 and pg.locator('.diag-topicos li.faltou').count() == 7, 'guia: 3 tópicos conversados e 7 "faltou perguntar"')
    confere(pg.locator('.pill', has_text='Diagnóstico feito').count() >= 1, 'o setor fica "Diagnóstico feito"')
    pg.screenshot(path=str(FOTOS / '04-setor-diagnostico.png'), full_page=True)
    # segundo diagnóstico junta
    A2 = json.loads(json.dumps(ANALISE)); A2['diagnostico']['guia'] = [{"topico": "queriam", "trecho": "A gente queria ter uma tela onde o pedido já entra pronto"}]
    A2['diagnostico']['aprendi'] = [{"texto": "A conferência é feita pela Ana", "trecho": "Eu sou a Ana, cuido da conferência dos pedidos"}]
    pg.evaluate("(A) => { ia.json = async (p) => p.includes('Distribua a leitura') ? JSON.parse(JSON.stringify(A)) : {}; }", A2)
    pg.click('[data-acao="gravarDiagnostico"]'); pg.wait_for_timeout(500)
    confere('já tem diagnóstico' in pg.inner_text('.rn-tipo'), 'segundo diagnóstico: avisa que junta com o primeiro')
    pg.fill('#rn-transcricao', CONVERSA); pg.click('[data-acao="guardarEAnalisar"]'); pg.wait_for_timeout(2500)
    pg.evaluate("location.hash = 's-ex-comercial'"); pg.wait_for_timeout(800)
    confere(pg.locator('.diag-topicos li.coberto').count() == 4 and 'A conferência é feita pela Ana' in pg.inner_text('#principal') and 'Bom Preço' in pg.inner_text('#principal'), 'segundo diagnóstico JUNTA: tópicos e aprendizados dos dois')
    confere(pg.evaluate("diagnosticoJuntado('ex-comercial').pessoas.filter(p => p.nome === 'Ana').length") == 1, 'a mesma pessoa não aparece duas vezes')
    # Levar para o Relatório
    pg.click('[data-acao="diagParaRelatorio"]'); pg.wait_for_timeout(900)
    P = pg.evaluate("setorPorId('ex-comercial').passagem")
    confere(pg.evaluate("location.hash") == '#sr-ex-comercial' and any(x['nome'] == 'Ana' for x in P['pessoas']) and P['inicio'], 'Levar para o Relatório: a Ana vai para a Equipe do setor e o início é a data do primeiro contato')
    pg.screenshot(path=str(FOTOS / '05-relatorio.png'), full_page=True)
    # editar a reunião
    rid = pg.evaluate("S.reunioes.find(x => x.tipo === 'diagnostico').id")
    pg.evaluate(f"location.hash = 'rn-{rid}'"); pg.wait_for_timeout(700)
    pg.click('[data-acao="editarReuniao"]'); pg.wait_for_timeout(400)
    pg.fill('#er-titulo', 'Primeiro contato com o comercial'); pg.select_option('#er-tipo', 'acompanhamento')
    pg.screenshot(path=str(FOTOS / '06-editar.png'))
    pg.click('#er-salvar'); pg.wait_for_timeout(700)
    r2 = pg.evaluate(f"reuniaoPorId('{rid}')")
    confere(r2['titulo'] == 'Primeiro contato com o comercial' and r2['tipo'] == 'acompanhamento' and r2['transcricao'] == CONVERSA, 'editar reunião: título e tipo mudam, a transcrição não')
    confere(not erros, f'sem erro na página {erros[:3]}')
    nav.close()
print('\nTUDO CERTO' if not falhas else f'\n{len(falhas)} FALHA(S)')
