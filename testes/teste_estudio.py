"""Teste do Estúdio do Squad: RF Voz (reuniões), Leitor de planilha (Data) e Fábrica de ferramentas (Builder). IA simulada.
Confere:
- RF Voz: gravar aqui (ditado simulado) enche a caixa; guardar e analisar; itens com trecho que não está na transcrição
  e número que não está no trecho são descartados; trecho abre a transcrição marcada; guardar gargalo no setor;
  Pergunte à reunião (citação conferida e não conferida); ata em PDF com prévia.
- Planilha: .xlsx de verdade (feito com openpyxl) e colagem; tipos de coluna; contas conferidas à mão; limite em branco;
  leitura do Data descarta achado com número inventado; guardar como gargalo.
- Fábrica: constrói com resposta cortada (continua sozinho), prévia isolada, conferência das regras, ajuste (v2), baixar .html.
- Squad: gaveta do agente com sugestões prontas; tocar na sugestão faz; "Data, lê essa planilha" abre o Leitor.
Uso: python3 teste_estudio.py   (fotos em saida_estudio/)"""
import base64, datetime, io, json, pathlib, sys
import openpyxl
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_squad.py').read_text(); pre = src[:src.index('falhas = []')]
g = {'__file__': str(BASE / 'teste_squad.py')}; exec(pre, g); OUT = g['OUT']
FOTOS = BASE / 'saida_estudio'; FOTOS.mkdir(exist_ok=True)
LOCAIS = {'jspdf@2.5.1/dist/jspdf.umd.min.js': 'jspdf/dist/jspdf.umd.min.js', 'jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js': 'jspdf-autotable/dist/jspdf.plugin.autotable.min.js',
          'pdfjs-dist@3.11.174/build/pdf.min.js': 'pdfjs-dist/build/pdf.min.js', 'pdfjs-dist@3.11.174/build/pdf.worker.min.js': 'pdfjs-dist/build/pdf.worker.min.js',
          'three@0.149.0/build/three.min.js': 'three/build/three.min.js'}
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)

TRANSCRICAO = """Lucas: Bom dia. Queria entender como funciona a conferência da carga hoje.
Marcos: Hoje a conferência é toda no papel. O conferente marca na folha e depois alguém digita tudo na planilha no fim do dia.
Lucas: E quanto tempo leva para digitar?
Marcos: Umas duas horas por dia, às vezes mais quando tem 40 pedidos.
Ana: O pior é que a falta de volume só aparece quando o cliente reclama. Aí já foi.
Marcos: Semana passada voltaram 6 pedidos por falta de volume.
Lucas: Então combinado: a Ana me manda a lista de pedidos exportada até sexta.
Ana: Combinado, mando até sexta.
Lucas: E o prazo para avisar o cliente quando falta volume, quem define?
Marcos: Isso é com a logística, eu não sei dizer."""

ANALISE = {
  "resumo": "A conferência da carga é feita no papel e digitada no fim do dia. A falta de volume só aparece pela reclamação do cliente.",
  "pautas": [{"tema": "Conferência da carga", "texto": "Hoje é toda no papel.", "trecho": "Hoje a conferência é toda no papel"}],
  "pontos": [{"texto": "Conferência no papel, digitada depois", "trecho": "Hoje a conferência é toda no papel. O conferente marca na folha"},
             {"texto": "Ponto inventado", "trecho": "isto nunca foi dito por ninguém na reunião"}],
  "combinados": [{"texto": "Ana manda a lista de pedidos exportada", "responsavel": "Ana", "prazo": "até sexta", "trecho": "a Ana me manda a lista de pedidos exportada até sexta"},
                 {"texto": "Revisar o processo", "responsavel": "Pedro", "prazo": "dia 10", "trecho": "Então combinado: a Ana me manda a lista"}],
  "gargalos": [{"titulo": "Falta de volume só aparece pela reclamação", "observacao": "O erro chega ao cliente antes de ser visto.", "trecho": "a falta de volume só aparece quando o cliente reclama"},
               {"titulo": "Digitação dupla da conferência", "observacao": "O que é marcado no papel é digitado de novo.", "trecho": "depois alguém digita tudo na planilha no fim do dia"}],
  "numeros": [{"valor": "6 pedidos", "sobre": "voltaram por falta de volume na semana passada", "trecho": "Semana passada voltaram 6 pedidos por falta de volume"},
              {"valor": "15%", "sobre": "número inventado", "trecho": "Semana passada voltaram 6 pedidos por falta de volume"}],
  "ferramentas": [{"nome": "Conferência de carga na tela", "problema": "Tira o papel e a digitação do fim do dia.", "feita_em": "Página no navegador", "trecho": "O conferente marca na folha e depois alguém digita tudo na planilha"}],
  "perguntas": [{"pergunta": "Qual o prazo para avisar o cliente quando falta volume?", "para_quem": "logística", "trecho": "o prazo para avisar o cliente quando falta volume, quem define"}]
}
HTML1 = "<!doctype html><html lang=pt-BR><head><meta charset=utf-8><title>Conferência</title><style>body{font-family:-apple-system,sans-serif;background:#F5F5F7}</style></head><body><h1>Conferência de carga</h1>\n<label>Limite de dias — quem declara: a logística <input type=number id=lim></label>\n"
HTML2 = "<textarea id=colar></textarea><button>Baixar .csv</button><section><h2>Como usar</h2><p>Quem responde pela regra: a logística.</p></section><script>/* nada de internet */ document.title='ok'</script></body></html>"

def planilha_xlsx():
    wb = openpyxl.Workbook(); ws = wb.active; ws.title = 'Pedidos'
    ws.append(['Data do pedido', 'Vendedor', 'Cliente', 'Valor', 'Volumes'])
    base = datetime.date(2025, 10, 6)   # segunda-feira
    linhas = []
    for i in range(40):
        d = base + datetime.timedelta(days=i % 28)
        vend = ['Ana', 'Bruno', 'Carla', 'Ana'][i % 4]
        valor = 100 + (i % 7) * 10
        if i == 13: valor = 5000   # fora da curva
        linhas.append([d, vend, f'Cliente {i % 9}', valor, 1 + i % 3])
    linhas.append(linhas[5][:])   # uma linha repetida
    for l in linhas: ws.append(l)
    b = io.BytesIO(); wb.save(b); return b.getvalue(), linhas

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True); ctx.add_init_script(g['falso'])
    ctx.route('https://cdn.jsdelivr.net/npm/pptx**', lambda r: r.abort()); ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
    for url, arq in LOCAIS.items():
        ctx.route('https://cdn.jsdelivr.net/npm/' + url, (lambda a: (lambda r: r.fulfill(path=str(BASE / 'node_modules' / a), content_type='application/javascript')))(arq))
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e))); pg.on('console', lambda m: erros.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
    pg.goto((OUT / 'pagina.html').as_uri() + '#reunioes'); pg.wait_for_timeout(2500)
    confere(pg.evaluate("[...document.querySelectorAll('.lado-link')].some(a => a.textContent.includes('RF Voz') && a.querySelector('img.rosto'))"), 'barra lateral: RF Voz, Leitor de planilha e Fábrica com o rosto do agente')
    pg.screenshot(path=str(FOTOS / '01-voz-vazio.png'))

    # ---------- RF Voz ----------
    # IA simulada: cada pedido devolve o que o teste manda
    pg.evaluate("""(A) => { window.__pedidos = []; window.__fila = [];
      ia = Object.assign(async (p, o) => { window.__pedidos.push(p); const r = window.__fila.shift() || { text: 'ok' }; if (o && o.onText) o.onText({ text: r.text }); return r; },
        { json: async (p) => { window.__pedidos.push(p); if (p.includes('Distribua a leitura para o time')) { await new Promise(r => setTimeout(r, 1200)); return A; }
            if (p.includes('Responda à pergunta usando SÓ a transcrição')) return { resposta: 'Ficou combinado que a Ana manda a lista até sexta.', trechos: ['Combinado, mando até sexta.', 'a Ana vai mandar tudo na segunda'] };
            if (p.includes('O CÓDIGO já fez as contas')) return { achados: [
              { titulo: 'Um pedido muito acima dos outros', explicacao: 'A maior venda foi 5.000, muito acima da mediana.', fatos: ['F_FORA'], tipo: 'gargalo' },
              { titulo: 'Número inventado', explicacao: 'As vendas cresceram 37%.', fatos: ['F1'], tipo: 'oportunidade' },
              { titulo: 'Fato que não existe', explicacao: 'x', fatos: ['F99'], tipo: 'gargalo' }],
              perguntas: [{ pergunta: 'Qual o valor máximo esperado por pedido?', para_quem: 'comercial' }] };
            return {}; } });
      // ditado simulado (o de verdade é do Claude)
      const h = { f: [], p: [], s: [] }; let estado = 'idle';
      const D = { start: () => { estado = 'listening'; h.s.forEach(f => f({ state: 'starting' })); setTimeout(() => { h.s.forEach(f => f({ state: 'listening' })); h.p.forEach(f => f({ text: 'Lucas: Bom dia' })); h.f.forEach(f => f({ text: window.__ditado })); }, 200); return Promise.resolve(); },
        stop: () => { estado = 'idle'; h.s.forEach(f => f({ state: 'idle', reason: 'stopped' })); return Promise.resolve(); }, active: () => estado !== 'idle',
        onFinal: (f) => { h.f.push(f); return () => {}; }, onPartial: (f) => { h.p.push(f); return () => {}; }, onState: (f) => { h.s.push(f); return () => {}; } };
      ES.dit.obj = D; ligarDitado(D); }""", ANALISE)
    pg.evaluate("(t) => { window.__ditado = t; }", TRANSCRICAO)
    pg.click('.rn-nova'); pg.wait_for_timeout(600)
    pg.fill('#rn-titulo', 'Conferência da carga com a expedição')
    pg.select_option('#rn-empresa', 'exemplo'); pg.wait_for_timeout(300)
    pg.select_option('#rn-setor', 'ex-logistica')
    pg.fill('#rn-participantes', 'Lucas, Marcos (expedição), Ana (comercial)')
    pg.click('[data-acao="gravarReuniao"]'); pg.wait_for_timeout(700)
    confere(pg.evaluate("document.getElementById('rn-gravador').classList.contains('gravando')"), 'Gravar aqui: o gravador fica vermelho, gravando')
    confere('falta de volume' in pg.evaluate("document.getElementById('rn-transcricao').value"), 'o ditado enche a caixa da transcrição sozinho')
    confere(pg.evaluate("document.getElementById('rn-titulo').value") == 'Conferência da carga com a expedição', 'o título digitado não se perde enquanto grava')
    pg.screenshot(path=str(FOTOS / '02-voz-gravando.png'))
    # andando pelo Lab com a reunião gravando: a ilha aparece no topo
    pg.evaluate("location.hash = 'e-exemplo'"); pg.wait_for_timeout(900)
    ilha = pg.inner_text('#ilha') if pg.evaluate("!!document.querySelector('#ilha.on')") else ''
    confere('Gravando' in ilha and 'Voltar' in ilha and pg.evaluate("/\\d\\d:\\d\\d/.test(document.querySelector('#ilha [data-ilha-tempo]').textContent)"), 'ilha da reunião: em outra tela mostra Gravando, os segundos e Voltar')
    pg.hover('#ilha'); pg.wait_for_timeout(600)
    ilha = pg.inner_text('#ilha')
    confere('Marcos' not in ilha and 'logística' not in ilha and 'Conferência da carga' not in ilha and not pg.evaluate("!!document.querySelector('#ilha [data-ilha=\"parar\"]')"), 'ilha: sem a transcrição, sem título e sem Parar (pedido do Lucas)')
    pg.screenshot(path=str(FOTOS / '02b-ilha.png'))
    pg.click('#ilha [data-ilha="voltar"]'); pg.wait_for_timeout(800)
    confere(pg.evaluate("location.hash") == '#rn-nova' and not pg.evaluate("!!document.querySelector('#ilha.on')") and 'Conferência da carga' in pg.evaluate("document.getElementById('rn-titulo').value"), 'Voltar: volta para a reunião (a ilha some lá) e nada se perdeu')
    pg.click('[data-acao="gravarReuniao"]'); pg.wait_for_timeout(300)
    confere(pg.evaluate("document.getElementById('rn-relogio').textContent") == '00:00', 'acabou a gravação: o relógio volta para 00:00')
    pg.click('[data-acao="guardarEAnalisar"]'); pg.wait_for_timeout(900)
    confere(pg.evaluate("!!document.querySelector('.sala-time')"), 'enquanto analisa: a sala do time com os agentes trabalhando')
    pg.screenshot(path=str(FOTOS / '03-voz-time-lendo.png'))
    pg.wait_for_timeout(2500)
    r = pg.evaluate("S.reunioes[0]")
    confere(r['transcricao'].startswith('Lucas: Bom dia') and r['setorId'] == 'ex-logistica', 'reunião guardada no armazenamento (coleção reunioes) com o setor')
    A = r.get('analise') or {}
    confere(len(A.get('pontos', [])) == 1 and len(A.get('numeros', [])) == 1 and A.get('descartados') == 2, f"descartou o ponto sem trecho e o número fora do trecho (descartados={A.get('descartados')})")
    comb = A.get('combinados', [])
    confere(len(comb) == 2 and comb[0]['responsavel'] == 'Ana' and comb[0]['prazo'] == 'até sexta' and comb[1]['responsavel'] == '' and comb[1]['prazo'] == '', 'responsável e prazo só ficam se foram ditos (Pedro / dia 10 inventados = em branco)')
    confere(pg.evaluate("document.querySelectorAll('.rn-pautas li').length") == 1, 'pautas da conversa aparecem na leitura do time')
    confere(pg.evaluate("document.querySelectorAll('.ag-card').length") >= 6 and 'não foi dito' in pg.evaluate("document.querySelector('.rn-tabela').innerText"), 'leitura do time: cartões dos agentes e combinado sem dono mostra "não foi dito"')
    pg.screenshot(path=str(FOTOS / '04-voz-leitura.png'), full_page=True)
    pg.click('.ag-card .trecho >> nth=0'); pg.wait_for_timeout(700)
    confere(pg.evaluate("!!document.querySelector('.rn-fala.alvo mark.alvo')"), 'tocar no trecho abre a transcrição com o trecho marcado')
    pg.screenshot(path=str(FOTOS / '05-voz-transcricao.png'))
    pg.click('[data-acao="abaReuniao"][data-id="resumo"]'); pg.wait_for_timeout(400)
    antes = pg.evaluate("S.gargalos.length")
    pg.click('[data-acao="guardarDaReuniao"][data-tipo="gargalo"] >> nth=0'); pg.wait_for_timeout(600)
    novo = pg.evaluate("S.gargalos[S.gargalos.length - 1]")
    confere(pg.evaluate("S.gargalos.length") == antes + 1 and novo['setorId'] == 'ex-logistica' and 'Na reunião' in novo['observacao'], 'Guardar como gargalo: vai para a Logística com o trecho da reunião')
    pg.click('[data-acao="abaReuniao"][data-id="pergunte"]'); pg.wait_for_timeout(300)
    pg.fill('#rn-pergunta', 'O que ficou combinado?'); pg.press('#rn-pergunta', 'Enter'); pg.wait_for_timeout(800)
    confere(pg.evaluate("document.querySelectorAll('.rn-cit.ok').length") == 1 and pg.evaluate("document.querySelectorAll('.rn-cit.nao').length") == 1, 'Pergunte à reunião: um trecho conferido e um avisado como não encontrado')
    pg.screenshot(path=str(FOTOS / '06-voz-pergunte.png'))
    pg.click('[data-acao="ataReuniao"] >> nth=0'); pg.wait_for_timeout(2500)
    confere(pg.evaluate("document.querySelectorAll('.ql-pagina').length") >= 1, 'Ata em PDF: prévia jeito Quick Look com as páginas')
    pg.screenshot(path=str(FOTOS / '07-voz-ata.png'))
    pg.click('[data-ql="salvar"]'); pg.wait_for_timeout(800)
    confere(pg.evaluate("window.__arquivo && window.__arquivo.filename").startswith('Ata - '), 'Salvar a ata entrega o PDF')
    ata = base64.b64decode(pg.evaluate("window.__arquivo.base64")); (FOTOS / 'ata.pdf').write_bytes(ata)

    # ---------- Leitor de planilha ----------
    pg.evaluate("location.hash = 'planilha'"); pg.wait_for_timeout(700)
    pg.screenshot(path=str(FOTOS / '08-planilha-entrada.png'))
    dados, linhas = planilha_xlsx(); arq = FOTOS / 'pedidos.xlsx'; arq.write_bytes(dados)
    pg.set_input_files('#pl-arquivo', str(arq)); pg.wait_for_timeout(1200)
    P = pg.evaluate("({ cab: ES.pl.cab, tipos: ES.pl.tipos, n: ES.pl.dados.length, valor: ES.pl.valor, data: ES.pl.data, grupo: ES.pl.grupo })")
    confere(P['n'] == 41 and P['tipos'][0] == 'data' and P['tipos'][3] == 'numero' and P['tipos'][1] == 'categoria', f"xlsx lido sem biblioteca: {P['n']} linhas, tipos {P['tipos']}")
    fatos = pg.evaluate("ES.pl.calc.fatos.map(f => f.texto)")
    soma = sum(l[3] for l in linhas)
    confere(any(f"soma {soma:,.0f}".replace(',', '.') in f for f in fatos), f'soma do Valor conferida à mão ({soma})')
    confere(any('1 linha aparece repetida' in f for f in fatos), 'acha a linha repetida')
    confere(any('fora da curva' in f and '5.000' in f for f in fatos), 'acha o pedido fora da curva (5.000)')
    confere(any('Por “Vendedor”' in f for f in fatos) and any('concentra' in f for f in fatos), 'concentração por vendedor e dia da semana')
    confere(pg.evaluate("document.querySelector('[data-pl=limite]').value") == '', 'limite para o valor nasce em branco (quem declara: responsável pelo setor)')
    pg.screenshot(path=str(FOTOS / '09-planilha.png'), full_page=True)
    pg.fill('[data-pl=limite]', '150'); pg.press('[data-pl=limite]', 'Tab'); pg.wait_for_timeout(500)
    acima = sum(1 for l in linhas if l[3] > 150)
    confere(pg.evaluate("ES.pl.calc.acimaLimite") == acima, f'limite preenchido: conta as linhas acima ({acima})')
    # a IA cita o fato do fora da curva pelo código de verdade
    fid = pg.evaluate("ES.pl.calc.foraDaCurva.id")
    pg.evaluate("(f) => { const j = ia.json; ia.json = async (p) => { const r = await j(p); if (r.achados) r.achados[0].fatos = [f]; return r; }; }", fid)
    pg.click('[data-acao="leituraPlanilha"]'); pg.wait_for_timeout(1500)
    L = pg.evaluate("({ n: ES.plIA.achados.length, d: ES.plIA.descartados, t: ES.plIA.achados.map(a => a.titulo) })")
    confere(L['n'] == 1 and L['d'] == 2, f"leitura do Data: fica o achado com número dos fatos; caem o número inventado e o fato que não existe {L}")
    pg.select_option('[data-pl-destino="empresa"]', 'exemplo'); pg.wait_for_timeout(300); pg.select_option('[data-pl-destino="setor"]', 'ex-comercial')
    antes = pg.evaluate("S.gargalos.length"); pg.click('[data-acao="guardarDaPlanilha"]'); pg.wait_for_timeout(500)
    confere(pg.evaluate("S.gargalos.length") == antes + 1 and pg.evaluate("S.gargalos[S.gargalos.length-1].setorId") == 'ex-comercial', 'achado guardado como gargalo no Comercial')
    pg.evaluate("document.querySelector('.pl-leitura').scrollIntoView({block:'center'})"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(FOTOS / '10-planilha-leitura.png'))
    pg.click('[data-acao="trocarPlanilha"]'); pg.wait_for_timeout(300)
    pg.fill('#pl-texto', 'Motivo;Quantidade\nAvaria;3\nFalta;5\nAvaria;2\nInversão;1'); pg.click('[data-acao="lerColagem"]'); pg.wait_for_timeout(500)
    confere(pg.evaluate("ES.pl.dados.length") == 4 and pg.evaluate("ES.pl.tipos.join()") == 'categoria,numero', 'colagem do Excel (ponto e vírgula) lida')

    # ---------- Fábrica ----------
    pg.evaluate("levarParaFabrica({ nome: 'Conferência de carga', empresaId: 'exemplo', setorId: 'ex-logistica', quem: 'conferente', descricao: 'Conferir os volumes de cada pedido.' })"); pg.wait_for_timeout(600)
    confere(pg.evaluate("document.getElementById('fb-nome').value") == 'Conferência de carga', 'pedido pronto chega na Fábrica')
    pg.screenshot(path=str(FOTOS / '11-fabrica-pedido.png'))
    pg.evaluate("([a, b]) => { window.__fila.push({ text: a, truncated: true }, { text: b, truncated: false }); }", [HTML1, HTML2])
    pg.click('[data-acao="construirFerramenta"]'); pg.wait_for_timeout(1500)
    V = pg.evaluate("ES.fb.versoes[0] && ES.fb.versoes[0].html")
    confere(V and V.startswith('<!doctype html>') and V.endswith('</html>') and 'Como usar' in V, 'resposta cortada: o Builder continuou de onde parou e a página veio inteira')
    confere('Continue exatamente de onde parou' in json.dumps(pg.evaluate("window.__pedidos.slice(-1)")), 'pediu para continuar')
    confere(pg.evaluate("document.getElementById('fb-frame').getAttribute('sandbox')") == 'allow-scripts allow-forms allow-modals allow-downloads' and 'Conferência de carga' in pg.evaluate("document.getElementById('fb-frame').srcdoc"), 'prévia isolada (sandbox, sem acesso ao painel)')
    confere(pg.evaluate("document.querySelectorAll('.fb-conf li.ok').length") == 7, f"conferência das regras: {pg.evaluate('document.querySelectorAll(\".fb-conf li.ok\").length')} de 7")
    pg.wait_for_timeout(500); pg.screenshot(path=str(FOTOS / '12-fabrica-previa.png'))
    pg.evaluate("window.__fila.push({ text: '<!doctype html><html><body><input type=number value=30><p>Como usar. Quem responde pela regra.</p><button>Baixar</button></body></html>' })")
    pg.fill('#fb-ajuste', 'troque quantidade por volumes'); pg.click('.fb-ajuste .btn'); pg.wait_for_timeout(900)
    confere(pg.evaluate("ES.fb.versoes.length") == 2 and pg.evaluate("document.querySelectorAll('.fb-versoes .chip').length") == 2, 'Pedir ajuste: versão 2, com as duas versões para comparar')
    confere(pg.evaluate("document.querySelectorAll('.fb-conf li.nao').length") == 1, 'a conferência avisa o campo de número já preenchido (regra de negócio?)')
    pg.click('[data-acao="fabricaTela"][data-id="celular"]'); pg.wait_for_timeout(400)
    pg.screenshot(path=str(FOTOS / '13-fabrica-celular.png'))
    pg.click('[data-acao="baixarFerramenta"]'); pg.wait_for_timeout(500)
    confere(pg.evaluate("window.__arquivo.filename") == 'Conferencia de carga.html', 'Baixar .html entrega o arquivo')
    pg.click('[data-acao="fecharFerramenta"]'); pg.wait_for_timeout(400)
    confere(pg.evaluate("!document.getElementById('fb-frame') && !!document.querySelector('.fb-vazio') && document.getElementById('fb-nome').value === ''"), 'Fechar e começar outra: a ferramenta e o pedido somem, tela em branco')
    pg.fill('#fb-descricao', 'Outra ferramenta qualquer')
    # Parar no meio da construção
    pg.evaluate("() => { ia = Object.assign((p, o) => new Promise((ok, falha) => { o.signal.addEventListener('abort', () => falha({ code: 'cancelled' })); }), { json: ia.json }); }")
    pg.click('[data-acao="construirFerramenta"]'); pg.wait_for_timeout(300)
    pg.click('[data-acao="pararFabrica"]'); pg.wait_for_timeout(400)
    confere(pg.evaluate("ES.fb.estado") == 'parado' and pg.evaluate("!!document.querySelector('.fb-vazio')"), 'Parar a construção no meio: volta ao começo, sem erro')
    confere(pg.evaluate("!document.querySelector('.cmd-botao') || document.querySelector('.cmd-botao').hidden") and not pg.evaluate("[...document.querySelectorAll('.lado-link')].some(a => a.textContent.includes('Feedback'))"), 'sem a órbita no canto e sem Feedback do Lucas')

    # ---------- Squad: sugestões prontas e atalhos ----------
    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1800)
    pg.evaluate("escolherEmpresaDoEscritorio('exemplo'); SQ.api.atualizar()"); pg.wait_for_timeout(300)
    pg.evaluate("SQ.api.abrirAgente('report')"); pg.wait_for_timeout(500)
    sug = pg.evaluate("[...document.getElementById('squad-host').shadowRoot.querySelectorAll('.sug b')].map(b => b.textContent)")
    confere(any('Relatório do setor' in s for s in sug) and any('Ata de' in s for s in sug), f'gaveta do Report: sugestões prontas com os dados da empresa {sug}')
    pg.screenshot(path=str(FOTOS / '14-squad-sugestoes.png'))
    pg.evaluate("SQ.api.abrirAgente('data')"); pg.wait_for_timeout(400)
    pg.evaluate("[...document.getElementById('squad-host').shadowRoot.querySelectorAll('.sug')].find(b => b.textContent.includes('Ler uma planilha')).click()"); pg.wait_for_timeout(400)
    for _ in range(30):
        if pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(200)
    confere(pg.evaluate("location.hash") == '#inicio' and pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('.etq.pronto')"), '"Ler uma planilha" na gaveta do Data: fica pronto na bandeja, sem mudar de tela')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]').click()"); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#planilha', '"Ler uma planilha" na gaveta do Data: tocar em Abrir leva até lá')

    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.fill('#pergunta', 'Builder, constrói uma ferramenta de devolução'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(400)
    for _ in range(30):
        if pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(200)
    confere(pg.evaluate("location.hash") == '#inicio' and pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('.etq.pronto')"), '"Builder, constrói…": fica pronto na bandeja, sem mudar de tela')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]').click()"); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#fabrica', '"Builder, constrói…": tocar em Abrir leva até lá')

    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.fill('#pergunta', 'resume a reunião de ontem'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(1700)
    pg.screenshot(path=str(FOTOS / '14b-bandeja.png'))
    for _ in range(30):
        if pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(200)
    confere(pg.evaluate("location.hash") == '#inicio' and pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('.etq.pronto')"), '"resume a reunião": fica pronto na bandeja, sem mudar de tela')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]').click()"); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#reunioes', '"resume a reunião": tocar em Abrir leva até lá')

    # apresentação: nenhuma sugestão (nada de outra tela na frente do cliente)
    pg.evaluate("location.hash = 'ap-exemplo'"); pg.wait_for_timeout(1500)
    pg.evaluate("SQ.api.abrirAgente('atlas')"); pg.wait_for_timeout(400)
    confere(pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelectorAll('.sug').length") == 0, 'modo apresentação: sem sugestões na gaveta')

    # ---------- Ilha também para os agentes trabalhando (em outra tela) ----------
    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.evaluate("escolherEmpresaDoEscritorio('exemplo'); SQ.api.atualizar()")
    pg.fill('#pergunta', 'Pixel, faz o mapa mental da empresa'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(200)
    pg.evaluate("location.hash = 'biblioteca'"); pg.wait_for_timeout(500)
    confere('Pixel · trabalhando' in pg.inner_text('#ilha'), 'ilha: Pixel trabalhando aparece no topo em outra tela')
    pg.screenshot(path=str(FOTOS / '22-ilha-trabalhando.png'))
    pg.wait_for_timeout(1800)
    confere('Pixel · pronto' in pg.inner_text('#ilha'), 'ilha: vira pronto, com Abrir')
    pg.screenshot(path=str(FOTOS / '23-ilha-pronto.png'))
    pg.click('#ilha [data-ilha="abrir"]'); pg.wait_for_timeout(900)
    confere(pg.evaluate("location.hash") == '#mapa-exemplo' and not pg.evaluate("!!document.querySelector('#ilha.on')"), 'ilha: Abrir leva ao mapa e a ilha some')
    # ---------- Atlas conversa (IA com as ferramentas do painel) ----------
    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.evaluate("escolherEmpresaDoEscritorio('exemplo'); SQ.api.atualizar()")
    pg.evaluate("""() => { window.__usou = []; ia = Object.assign(async (msgs, o) => {
        window.__msgs = msgs; const t = o.tools || [];
        const vs = await t.find(x => x.name === 'ver_setor').execute({ setor: 'logística' }); window.__usou.push('ver_setor');
        await t.find(x => x.name === 'abrir_tela').execute({ tela: 'setor', setor: 'Logística', aba: 'gargalos' }); window.__usou.push('abrir_tela');
        const txt = 'Na ' + vs.setor + ' o diagnóstico está ' + (typeof vs.diagnostico === 'string' ? vs.diagnostico : 'feito') + ' e tem ' + vs.itens.length + ' itens. Abrindo os gargalos.';
        if (o.onText) o.onText({ text: txt.slice(0, 20) }); return { text: txt }; }, { json: ia.json }); }""")
    pg.fill('#pergunta', 'como tá a logística? me mostra'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(900)
    fala = pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('#respTxt').textContent")
    confere('Na Logística o diagnóstico está ainda não feito' in fala, f'Atlas conversa: responde com o que a ferramenta leu do painel ({fala[:70]})')
    confere('CONTEXTO DO PAINEL' in pg.evaluate("window.__msgs[window.__msgs.length - 1].content") and 'Distribuidora Exemplo' in pg.evaluate("window.__msgs[window.__msgs.length - 1].content"), 'o Atlas recebe o contexto do painel (empresa do escritório)')
    pg.screenshot(path=str(FOTOS / '15-atlas-conversa.png'))
    pg.wait_for_timeout(1800)
    for _ in range(30):
        if pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(200)
    confere(pg.evaluate("location.hash") == '#inicio' and pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('.etq.pronto')"), 'Atlas: a tela pedida: fica pronto na bandeja, sem mudar de tela')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]').click()"); pg.wait_for_timeout(700)
    confere(pg.evaluate("location.hash") == '#sg-ex-logistica', 'Atlas: a tela pedida: tocar em Abrir leva até lá')

    confere(pg.evaluate("ATLAS.historico.length") == 2, 'memória da conversa nesta visita')

    # ---------- Mapa mental (Pixel) ----------
    pg.evaluate("location.hash = 'mapa-exemplo'"); pg.wait_for_timeout(3000)
    n = pg.evaluate("document.querySelectorAll('.mapa [data-no]').length")
    confere(n >= 10 and pg.evaluate("!!document.querySelector('.mapa [data-no=\"e\"]')"), f'mapa mental: empresa no centro, setores e itens ({n} nós)')
    pg.screenshot(path=str(FOTOS / '16-mapa.png'))
    sid = pg.evaluate("MAPA.nos.find(n => n.tipo === 'setor' && MAPA.nos.some(f => f.pai === n.id)).id")
    filhos = pg.evaluate(f"MAPA.nos.filter(f => f.pai === '{sid}').length")
    pg.evaluate(f"tocarNo(MAPA.nos.find(n => n.id === '{sid}'))"); pg.wait_for_timeout(300)
    confere(not pg.is_hidden('.mapa-cartao'), 'tocar no setor mostra o cartão do setor')
    pg.evaluate(f"tocarNo(MAPA.nos.find(n => n.id === '{sid}'))"); pg.wait_for_timeout(600)
    confere(pg.evaluate(f"MAPA.fechados.has('{sid}')") and pg.evaluate(f"document.querySelectorAll('.mapa [data-no]').length") == n - filhos, 'tocar de novo fecha os galhos do setor')
    pg.evaluate(f"tocarNo(MAPA.nos.find(n => n.id === '{sid}'))"); pg.wait_for_timeout(600)
    g = pg.evaluate("MAPA.nos.find(n => n.tipo === 'gargalo').id")
    pg.evaluate(f"tocarNo(MAPA.nos.find(n => n.id === '{g}'))"); pg.wait_for_timeout(400)
    confere('Gargalo' in pg.inner_text('.mapa-cartao') and pg.evaluate("document.querySelectorAll('.mapa .no.apagado').length") > 0, 'tocar num gargalo: detalhe e o resto do mapa apagado')
    pg.screenshot(path=str(FOTOS / '17-mapa-detalhe.png'))
    pg.click('.mapa-chip.t-gargalo'); pg.wait_for_timeout(400)
    confere(pg.evaluate("document.querySelectorAll('.mapa [data-no^=\"g:\"]').length") == pg.evaluate("MAPA.nos.filter(n => n.tipo === 'oportunidade').length"), 'filtro: some os gargalos')
    pg.click('.mapa-chip.t-gargalo'); pg.wait_for_timeout(300)
    ids = pg.evaluate("MAPA.nos.filter(n => n.nivel === 2).map(n => n.id)")
    pg.evaluate("(ids) => { ia.json = async (p) => p.includes('mapa mental da empresa') ? { temas: [{ nome: 'Controle no papel', explicacao: 'Vários setores anotam no papel.', itens: [ids[0], ids[1], 'g:inventado'] }, { nome: 'Só um item', explicacao: 'x', itens: [ids[2]] }] } : {}; }", ids)
    pg.click('[data-mapa="ler"]'); pg.wait_for_timeout(1500)
    confere(pg.evaluate("MAPA.nos.filter(n => n.tipo === 'tema').length") == 1 and pg.evaluate("MAPA.temas.descartados") == 1, 'Pixel lê o mapa: 1 tema ligado; item inventado descartado; tema com 1 item só cai')
    pg.wait_for_timeout(1200); pg.evaluate("centralizarMapa(false)"); pg.wait_for_timeout(500)
    pg.screenshot(path=str(FOTOS / '18-mapa-temas.png'))
    pg.click('[data-mapa="png"]'); pg.wait_for_timeout(1500)
    confere(pg.evaluate("window.__arquivo.filename").endswith('.png'), 'baixar o mapa em PNG')
    (FOTOS / 'mapa.png').write_bytes(base64.b64decode(pg.evaluate("window.__arquivo.base64")))
    pg.evaluate("render(true)"); pg.wait_for_timeout(300)
    confere(pg.evaluate("MAPA.nos.filter(n => n.tipo === 'tema').length") == 1, 'redesenhar o painel não refaz o mapa (temas e posições ficam)')

    # ---------- RF Sinais: excluir de vez (e não volta na próxima busca) ----------
    pg.evaluate("() => gravar('sinais', 'RF-T0001', { codigo: 'RF-T0001', empresa: 'Distribuidora Exemplo', setor: 'Logística', texto: 'Sinal de teste', estado: 'novo', recebidoEm: agoraISO() })")
    pg.evaluate("location.hash = 'sinais'"); pg.wait_for_timeout(800)
    pg.evaluate("() => { window.confirm = () => false; }")   # como no Claude: a janelinha do navegador é bloqueada e volta "não"
    pg.click('[data-acao="sinalExcluir"][data-id="RF-T0001"]'); pg.wait_for_timeout(400)
    confere(pg.is_visible('#conf-sim'), 'Excluir abre a confirmação do próprio painel (o confirm do navegador é bloqueado no Claude)')
    pg.screenshot(path=str(FOTOS / '19-sinal-confirmar.png'))
    pg.click('#conf-sim'); pg.wait_for_timeout(700)
    confere(not pg.evaluate("S.sinais.some(x => x.id === 'RF-T0001')") and 'RF-T0001' in pg.evaluate("S.config.sinaisExcluidos || []"), 'Excluir sinal: sai do painel e fica na lista para não voltar')
    # excluir todos da lista
    pg.evaluate("() => Promise.all([gravar('sinais', 'RF-T0002', { codigo: 'RF-T0002', empresa: 'Distribuidora Exemplo', setor: 'Logística', texto: 'Dois', estado: 'arquivado' }), gravar('sinais', 'RF-T0003', { codigo: 'RF-T0003', empresa: 'Distribuidora Exemplo', setor: 'Logística', texto: 'Três', estado: 'arquivado' })])")
    pg.click('[data-acao="sinaisFiltro"][data-id="arquivado"]'); pg.wait_for_timeout(500)
    pg.screenshot(path=str(FOTOS / '20-sinais-arquivados.png'))
    pg.click('[data-acao="sinaisExcluirLista"]'); pg.wait_for_timeout(300); pg.click('#conf-sim'); pg.wait_for_timeout(900)
    confere(not pg.evaluate("S.sinais.some(x => x.estado === 'arquivado')") and 'RF-T0003' in pg.evaluate("S.config.sinaisExcluidos"), 'Excluir todos os arquivados de uma vez')

    # ---------- RF Voz: excluir reunião (com o confirm do navegador bloqueado, como no Claude) ----------
    pg.evaluate("location.hash = 'reunioes'"); pg.wait_for_timeout(700)
    rid = pg.evaluate("S.reunioes[0].id")
    pg.hover('.rn-item'); pg.click(f'.rn-item [data-acao="apagarReuniao"][data-id="{rid}"]'); pg.wait_for_timeout(300)
    pg.screenshot(path=str(FOTOS / '21-voz-excluir.png'))
    confere('Tem certeza de que quer apagar esta reunião?' in pg.inner_text('#dlg'), 'apagar reunião pergunta: "Tem certeza de que quer apagar esta reunião?"')
    pg.click('#conf-sim'); pg.wait_for_timeout(600)
    confere(not pg.evaluate("S.reunioes.length") and pg.evaluate("location.hash") == '#reunioes', 'RF Voz: excluir a reunião pela lixeira da lista')

    # ---------- Microfone do Atlas = ditado do Claude (o do navegador é bloqueado dentro do Claude) ----------
    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.evaluate("() => { window.__ditado = 'como está a logística'; }")
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('#micPergunta').click()"); pg.wait_for_timeout(700)
    confere(pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('#pergunta').value") == 'como está a logística', 'microfone do Atlas: o que você fala vai para a barra (ditado do Claude)')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('#micPergunta').click()"); pg.wait_for_timeout(1200)
    confere('como está a logística' in pg.evaluate("window.__msgs[window.__msgs.length - 1].content") and not pg.evaluate("S.reunioes.some(r => (r.transcricao || '').includes('como está a logística'))"), 'soltando o microfone a pergunta vai para o Atlas (e não cai na transcrição da reunião)')
    confere(not erros, f'sem erro na página {erros[:3]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
