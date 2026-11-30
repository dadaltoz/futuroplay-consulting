"""Teste do Builder sugerindo ferramentas para o setor (aba Oportunidades). IA simulada.
Confere: lê o setor (anotações, gargalos, check-up), descarta sugestão sem evidência ou fora de Excel/Sheets/página,
no máximo 5, mostra de onde tirou, horas em branco, aviso de regra de outra área, Guardar como oportunidade,
especificação, setor sem nada para ler, e o pedido pelo Squad ("Builder, que ferramentas dá para fazer na logística?").
Uso: python3 teste_ferramentas.py   (fotos em saida_squad/)"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_squad.py').read_text(); pre = src[:src.index('falhas = []')]
g = {'__file__': str(BASE / 'teste_squad.py')}; exec(pre, g); OUT = g['OUT']
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
RESPOSTA = [
  {"nome": "Conferência de carga com foto", "problema": "A conferência é feita no papel e ninguém junta depois.", "evidencias": ["A1", "G1"], "entra": "Lista de pedidos do dia (exportada)", "sai": "Pedidos conferidos e os que faltaram volume", "quem_usa": "Conferente", "feita_em": "Página no navegador", "regra_de_outra_area": "", "biblioteca": "B1"},
  {"nome": "Aviso de falta de volume", "problema": "Falta de volume só aparece pela reclamação.", "evidencias": ["A1"], "entra": "Separação do dia", "sai": "Pedidos com volume faltando", "quem_usa": "Líder da expedição", "feita_em": "Google Sheets", "regra_de_outra_area": "O prazo para avisar o cliente é da logística.", "biblioteca": ""},
  {"nome": "Sem evidência", "problema": "x", "evidencias": ["Z9"], "entra": "", "sai": "", "quem_usa": "", "feita_em": "Excel", "regra_de_outra_area": "", "biblioteca": ""},
  {"nome": "Módulo no ERP", "problema": "x", "evidencias": ["A1"], "entra": "", "sai": "", "quem_usa": "", "feita_em": "Sistema da empresa", "regra_de_outra_area": "", "biblioteca": ""},
  {"nome": "Rotas do dia", "problema": "Rotas montadas à mão.", "evidencias": ["G2"], "entra": "Pedidos por bairro", "sai": "Rota sugerida", "quem_usa": "Roteirizador", "feita_em": "Excel", "regra_de_outra_area": "", "biblioteca": ""},
  {"nome": "Painel de devoluções", "problema": "Devoluções sem registro.", "evidencias": ["C1"], "entra": "Notas de devolução", "sai": "Devoluções por motivo", "quem_usa": "Analista", "feita_em": "Google Sheets", "regra_de_outra_area": "", "biblioteca": ""},
  {"nome": "Checklist do caminhão", "problema": "Saída sem checklist.", "evidencias": ["A1"], "entra": "Placa e itens", "sai": "Caminhão liberado ou não", "quem_usa": "Motorista", "feita_em": "Página no navegador", "regra_de_outra_area": "", "biblioteca": ""},
  {"nome": "Sexta sugestão", "problema": "Passa do limite.", "evidencias": ["A1"], "entra": "a", "sai": "b", "quem_usa": "c", "feita_em": "Excel", "regra_de_outra_area": "", "biblioteca": ""}
]
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    ctx = nav.new_context(viewport={'width': 1440, 'height': 900}); ctx.add_init_script(g['falso'])
    ctx.route('https://cdn.jsdelivr.net/npm/**', lambda r: r.abort()); ctx.route('https://fonts.googleapis.com/**', lambda r: r.abort())
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e))); pg.on('console', lambda m: erros.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
    pg.goto((OUT / 'pagina.html').as_uri() + '#so-ex-logistica'); pg.wait_for_timeout(2500)
    pg.evaluate("(R) => { window.__pedidos = []; ia = Object.assign(async (p, o) => { window.__pedidos.push(p); const t = 'O QUE ENTRA\\nLista de pedidos (confirmar com o setor).\\nO QUE NASCE EM BRANCO E QUEM DECLARA\\nPrazo: logística.'; if (o && o.onText) o.onText({ text: t }); return { text: t }; }, { json: async (p) => { window.__pedidos.push(p); return R; } }); render(true); }", RESPOSTA)
    pg.wait_for_timeout(300)
    pg.click('[data-acao="sugerirFerramentas"]'); pg.wait_for_timeout(800)
    pedido = pg.evaluate("window.__pedidos[0]")
    confere('"anotacoes"' in pedido and '"checkup_sem_sim"' in pedido and '"rf_sinais"' in pedido and 'biblioteca_de_solucoes' in pedido, 'o Builder manda para a IA tudo do setor (anotações, gargalos, check-up, sinais, biblioteca)')
    confere('Excel, Google Sheets ou página no navegador' in pedido and 'Não invente números' in pedido, 'a IA recebe as regras: só o que o Lucas constrói, sem número inventado')
    nomes = pg.evaluate("[...document.querySelectorAll('.ferramenta h3')].map(h => h.textContent)")
    confere(len(nomes) == 5 and 'Sem evidência' not in nomes and 'Módulo no ERP' not in nomes, f'5 sugestões, sem as sem evidência nem as de sistema: {nomes}')
    confere(pg.evaluate("document.querySelectorAll('.ferr-evid li').length") >= 5, 'cada uma mostra de onde tirou')
    confere('Em branco' in pg.evaluate("document.querySelector('.ferr-dl').innerText"), 'horas nascem em branco, com quem informa')
    confere('logística' in pg.evaluate("document.querySelector('.aviso-regra').innerText"), 'aviso de regra de outra área')
    pg.screenshot(path=str(OUT / '30-ferramentas.png'), full_page=False)
    pg.evaluate("document.querySelector('.ferramenta').scrollIntoView()"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / '31-ferramenta-card.png'))
    antes = pg.evaluate("S.gargalos.filter(g => g.setorId === 'ex-logistica' && g.tipo === 'oportunidade').length")
    pg.click('[data-acao="guardarFerramenta"][data-id="0"]'); pg.wait_for_timeout(600)
    novo = pg.evaluate("S.gargalos.filter(g => g.setorId === 'ex-logistica' && g.tipo === 'oportunidade').slice(-1)[0]")
    confere(pg.evaluate("S.gargalos.filter(g => g.setorId === 'ex-logistica' && g.tipo === 'oportunidade').length") == antes + 1 and novo['titulo'] == 'Conferência de carga com foto' and novo['situacao'] == 'Aberto', 'Guardar vira oportunidade "Aberto" no setor')
    pg.click('[data-acao="especFerramenta"][data-id="1"]'); pg.wait_for_timeout(800)
    confere('O QUE ENTRA' in pg.evaluate("document.getElementById('espec-1').textContent"), 'especificação escrita no cartão')
    pg.evaluate("document.getElementById('espec-1').scrollIntoView({block: 'center'})"); pg.wait_for_timeout(200)
    pg.screenshot(path=str(OUT / '32-especificacao.png'))
    # setor sem nada para ler
    pg.evaluate("location.hash = 'so-ex-ti'"); pg.wait_for_timeout(700)
    pg.click('[data-acao="sugerirFerramentas"]'); pg.wait_for_timeout(500)
    confere('não invento' in pg.evaluate("document.querySelector('.sugestoes.ferr').innerText"), 'setor sem leitura: avisa o que falta e não sugere')
    # pelo Squad
    pg.evaluate("location.hash = 'inicio'"); pg.wait_for_timeout(1500)
    pg.evaluate("escolherEmpresaDoEscritorio('exemplo'); SQ.api.atualizar()"); pg.wait_for_timeout(300)
    pg.fill('#pergunta', 'Builder, que ferramentas dá para fazer na logística?'); pg.press('#pergunta', 'Enter'); pg.wait_for_timeout(2600)
    for _ in range(30):
        if pg.evaluate("!!document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]')"): break
        pg.wait_for_timeout(200)
    confere(pg.evaluate("location.hash") == '#inicio' and 'ferramenta' in pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('#etiquetas').textContent"), 'pelo Squad: o Builder lê no escritório e fica pronto na bandeja (sem mudar de tela)')
    pg.evaluate("document.getElementById('squad-host').shadowRoot.querySelector('[data-ir-entrega]').click()"); pg.wait_for_timeout(800)
    confere(pg.evaluate("location.hash") == '#so-ex-logistica' and pg.evaluate("document.querySelectorAll('.ferramenta').length") == 5, 'Abrir: leva às Oportunidades da Logística com as 5 sugestões já lidas')
    confere(not erros, f'sem erro na página {erros[:3]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
