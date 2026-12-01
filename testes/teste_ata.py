"""Teste do relatório do RF Voz (a ata em PDF): reunião normal e reunião com textos longos.
Confere com pdftotext que TODO texto saiu inteiro (nada cortado), que não tem página quase vazia no meio,
que "Feito por" está em todas as páginas e que "não foi dito" aparece quando faltou quem/quando.
Gera as páginas em PNG (pdftoppm) em saida_ata/ para olhar.
Uso: python3 teste_ata.py"""
import base64, json, pathlib, re, subprocess, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_squad.py').read_text(); pre = src[:src.index('falhas = []')]
g = {'__file__': str(BASE / 'teste_squad.py')}; exec(pre, g); OUT = g['OUT']
SAI = BASE / 'saida_ata'; SAI.mkdir(exist_ok=True)
LOCAIS = {'jspdf@2.5.1/dist/jspdf.umd.min.js': 'jspdf/dist/jspdf.umd.min.js', 'jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js': 'jspdf-autotable/dist/jspdf.plugin.autotable.min.js'}
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
TRANS = "\n".join(["Lucas: Bom dia a todos, vamos falar da conferência da carga e das devoluções.",
  "Marcos: Hoje a conferência é toda no papel e depois alguém digita tudo na planilha no fim do dia.",
  "Ana: O pior é que a falta de volume só aparece quando o cliente reclama.",
  "Marcos: Semana passada voltaram 6 pedidos por falta de volume e gastamos umas duas horas por dia digitando.",
  "Lucas: Então combinado: a Ana me manda a lista de pedidos exportada até sexta.",
  "Pedro: E o prazo para avisar o cliente quando falta volume, quem define?", "Marcos: Isso é com a logística."] * 3)
CURTA = {"resumo": "A conferência é feita no papel e digitada no fim do dia. A falta de volume só aparece pela reclamação do cliente.",
  "pautas": [{"tema": "Conferência da carga", "texto": "Hoje é no papel e digitada depois.", "trecho": "x"}, {"tema": "Falta de volume", "texto": "Só aparece quando o cliente reclama.", "trecho": "x"}],
  "pontos": [{"texto": "Conferência no papel, digitada depois", "trecho": "x"}],
  "combinados": [{"texto": "Ana manda a lista de pedidos exportada", "responsavel": "Ana", "prazo": "até sexta", "trecho": "x"}, {"texto": "Revisar o processo de devolução", "responsavel": "", "prazo": "", "trecho": "x"}],
  "gargalos": [{"titulo": "Falta de volume só aparece pela reclamação", "observacao": "O erro chega ao cliente antes de ser visto.", "trecho": "a falta de volume só aparece quando o cliente reclama"}],
  "numeros": [{"valor": "6 pedidos", "sobre": "voltaram por falta de volume na semana passada", "trecho": "x"}, {"valor": "duas horas por dia", "sobre": "digitando a conferência", "trecho": "x"}],
  "ferramentas": [{"nome": "Conferência de carga na tela", "problema": "Tira o papel e a digitação do fim do dia.", "feita_em": "Página no navegador", "trecho": "x"}],
  "perguntas": [{"pergunta": "Qual o prazo para avisar o cliente quando falta volume?", "para_quem": "logística", "trecho": "x"}], "descartados": 1}
LONGO = "Este é um texto propositalmente muito longo para ver se o relatório quebra a linha direito e não corta nada no meio, mesmo quando a pessoa fala sem parar sobre o mesmo assunto por muito tempo, repetindo detalhes da operação, dos pedidos, das rotas e das devoluções FIMDOTEXTO"
LONGA = json.loads(json.dumps(CURTA))
LONGA["resumo"] = (LONGO + " ") * 3
LONGA["pautas"] = [{"tema": f"Pauta número {i} com um nome comprido que não cabe numa linha só de jeito nenhum", "texto": LONGO, "trecho": "x"} for i in range(1, 9)]
LONGA["pontos"] = [{"texto": LONGO, "trecho": "x"} for _ in range(8)]
LONGA["combinados"] = [{"texto": LONGO, "responsavel": "Ana Paula de Souza Ferreira", "prazo": "até a sexta-feira da semana que vem", "trecho": "x"} for _ in range(10)]
LONGA["gargalos"] = [{"titulo": "Um gargalo com o título enorme que precisa quebrar em duas ou três linhas para caber FIMTITULO", "observacao": LONGO, "trecho": LONGO[:180]} for _ in range(7)]
LONGA["numeros"] = [{"valor": f"{i}0 pedidos", "sobre": LONGO[:150], "trecho": "x"} for i in range(1, 10)]
LONGA["ferramentas"] = [{"nome": "Ferramenta de nome bem comprido para testar FIMNOME", "problema": LONGO, "feita_em": "Google Sheets", "trecho": "x"} for _ in range(5)]
LONGA["perguntas"] = [{"pergunta": LONGO, "para_quem": "responsável pela logística e pelo comercial", "trecho": "x"} for _ in range(8)]
def gerar(pg, analise, titulo, nome):
    pg.evaluate("""([a, t, tr]) => { S.reunioes = [{ id: 'rx', titulo: t, data: '2026-12-01', empresaId: 'exemplo', setorId: 'ex-logistica', participantes: 'Lucas, Marcos (expedição), Ana (comercial), Pedro', transcricao: tr, analise: a }]; }""", [analise, titulo, TRANS])
    b64 = pg.evaluate("""async () => { const [claro, empresa] = await Promise.all([imagemParaPDF(LOGO.claro), imagemParaPDF(logoDe(empresaPorId('exemplo')))]);
      const blob = montarAtaPDF(window.jspdf.jsPDF, S.reunioes[0], { claro, empresa }); const b = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); }""")
    arq = SAI / f'{nome}.pdf'; arq.write_bytes(base64.b64decode(b64))
    for f in SAI.glob(f'{nome}-*.png'): f.unlink()
    subprocess.run(['pdftoppm', '-r', '60', '-png', str(arq), str(SAI / nome)], check=True)
    txt = subprocess.run(['pdftotext', '-layout', str(arq), '-'], capture_output=True, text=True).stdout
    paginas = txt.split('\f')[:-1] if txt.endswith('\f') else txt.split('\f')
    return arq, txt, paginas
plano = lambda t: re.sub(r'\s+', ' ', t)
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx = nav.new_context(viewport={'width': 1200, 'height': 800}); ctx.add_init_script(g['falso'])
    ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort())   # primeiro o bloqueio geral (a última regra registrada ganha)
    for url, a in LOCAIS.items(): ctx.route('https://cdn.jsdelivr.net/npm/' + url, (lambda a: (lambda r: r.fulfill(path=str(BASE / 'node_modules' / a), content_type='application/javascript')))(a))
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'pagina.html').as_uri() + '#reunioes'); pg.wait_for_timeout(2500)
    # normal
    arq, txt, pags = gerar(pg, CURTA, 'Conferência da carga com a expedição', 'normal')
    t = plano(txt)
    for k in ['ATA DE REUNIÃO', 'RESUMO', 'Pautas da conversa', 'Pontos principais', 'Combinados', 'O que trava', 'Números ditos', 'Ferramentas que dá para construir', 'Perguntas em aberto', 'não foi dito', 'Feito por Lucas Smarssaro Dadalto', 'Distribuidora Exemplo', 'Logística']:
        confere(k in t, f'ata normal tem "{k}"')
    confere(all('Feito por' in pg_ for pg_ in pags), f'"Feito por" em todas as {len(pags)} páginas')
    confere('Quem falou' not in t and 'pessoas falaram' not in t, 'sem "Quem falou" (pedido do Lucas)')
    # longa
    arq, txt, pags = gerar(pg, LONGA, 'Reunião com um título bem comprido para ver se a capa quebra em duas linhas sem cortar FIMTITULOCAPA', 'longa')
    t = plano(txt)
    confere(t.count('FIMDOTEXTO') == 3 + 8 + 8 + 10 + 7 + 5 + 8, f"nenhum texto longo cortado: {t.count('FIMDOTEXTO')} de {3+8+8+10+7+5+8} finais encontrados")
    confere(t.count('FIMTITULO') - t.count('FIMTITULOCAPA') == 7 and 'FIMTITULOCAPA' in t and t.count('FIMNOME') == 5, 'títulos longos inteiros (capa, gargalos, ferramentas)')
    confere(all('Feito por' in pg_ for pg_ in pags), f'"Feito por" em todas as {len(pags)} páginas da ata longa')
    curtas = [i + 1 for i, pg_ in enumerate(pags[:-1]) if len(plano(pg_).strip()) < 400]
    confere(not curtas, f'nenhuma página quase vazia no meio (páginas curtas: {curtas})')
    confere(not erros, f'sem erro {erros[:2]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
