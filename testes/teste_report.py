"""Teste do Report entregando PDF (pedido ao Atlas → PDF de verdade → prévia com pdf.js → Salvar… / Cancelar).
Uso: python3 teste_report.py   (usa ../dist/real-forte-sistema.html; fotos em saida_escritorio/report-*.png)
Confere: relatório do SETOR e da EMPRESA, pedido sem setor (Report pergunta), cancelar (nada salvo),
aviso do Claude recusado (a prévia continua), e o PDF salvo lido com pdftotext."""
import base64, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright
BASE = pathlib.Path(__file__).parent
src = (BASE / 'teste_escritorio.py').read_text()
pre = src.split('FOTOS = [')[0].replace("HTML = pathlib.Path(sys.argv[1]); MODO = sys.argv[2] if len(sys.argv) > 2 else 'tudo'", "HTML = BASE.parent / 'dist' / 'real-forte-sistema.html'; MODO = 'x'")
g = {'__file__': str(BASE / 'teste_escritorio.py')}; exec(pre, g); OUT = g['OUT']
falhas = []
def confere(c, t):
    print(('ok    ' if c else 'FALHA ') + t)
    if not c: falhas.append(t)
LOCAIS = {'jspdf@2.5.1/dist/jspdf.umd.min.js': 'jspdf/dist/jspdf.umd.min.js', 'jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js': 'jspdf-autotable/dist/jspdf.plugin.autotable.min.js',
          'pdfjs-dist@3.11.174/build/pdf.min.js': 'pdfjs-dist/build/pdf.min.js', 'pdfjs-dist@3.11.174/build/pdf.worker.min.js': 'pdfjs-dist/build/pdf.worker.min.js'}
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = nav.new_context(viewport={'width': 1300, 'height': 820}); ctx.add_init_script(g['falso']); g['rotas'](ctx)
    for url, arq in LOCAIS.items():   # registradas depois: valem por cima das de rotas()
        ctx.route('https://cdn.jsdelivr.net/npm/' + url, (lambda a: (lambda r: r.fulfill(path=str(BASE / 'node_modules' / a), content_type='application/javascript')))(arq))
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto((OUT / 'pagina.html').as_uri() + '#inicio'); pg.wait_for_timeout(6000)
    pg.evaluate("UI.escritorioEmpresa = 'exemplo'; render(true)"); pg.wait_for_timeout(2500)
    confere(pg.evaluate("!!window.pdfjsLib"), 'pdf.js carregado')
    confere(pg.evaluate("document.querySelector('.sq-empresa').textContent.trim()") == 'Distribuidora Exemplo', 'a pílula mostra a empresa que está no hub')
    pg.evaluate("window.__acelera = setInterval(() => { CAMPO.t += 0.05; passoDosRobos(CAMPO.t, 0.05); }, 25)")
    etapa = lambda: pg.evaluate("CAMPO.robos.get('report').tarefa && CAMPO.robos.get('report').tarefa.etapa")
    def esperar_previa(seg=60):
        for _ in range(seg * 2):
            if pg.evaluate("!!(ENTREGA.atual && ENTREGA.el && ENTREGA.atual.desenhadas)"): return True
            pg.wait_for_timeout(500)
        return False

    # 1) relatório do SETOR → prévia → Salvar…
    pg.evaluate("window.__arquivo = null; pedirAoAtlas('Report, faz o relatório do setor de logística')")
    confere(esperar_previa(), 'setor: prévia aberta com as páginas desenhadas')
    info = pg.evaluate("({ titulo: ENTREGA.atual.titulo, nome: ENTREGA.atual.nome, paginas: ENTREGA.atual.paginas, canvas: document.querySelectorAll('.ql-pagina').length, aviso: (document.querySelector('.ql-aviso') || {}).textContent || '' })")
    print('   ', info)
    confere(info['paginas'] >= 2 and info['canvas'] == info['paginas'], 'setor: uma imagem por página do PDF')
    confere('Logística' in info['titulo'], 'setor: título certo')
    confere(etapa() == 'aprovacao', 'setor: Report esperando aprovação (nada salvo ainda)')
    confere(pg.evaluate("window.__arquivo") is None, 'setor: nada salvo antes de aprovar')
    pg.wait_for_timeout(600); pg.screenshot(path=str(OUT / 'report-previa-setor.png'))
    pg.click('.ql [data-ql="salvar"]'); pg.wait_for_timeout(900)
    arq = pg.evaluate("window.__arquivo")
    confere(arq and arq['filename'].startswith('Relatorio de passagem - Logistica'), f"setor: salvou {arq and arq['filename']}")
    if arq:
        (OUT / 'report-setor.pdf').write_bytes(base64.b64decode(arq['base64']))
        txt = subprocess.run(['pdftotext', str(OUT / 'report-setor.pdf'), '-'], capture_output=True, text=True).stdout
        confere('Logística' in txt and 'Distribuidora Exemplo' in txt, 'setor: o PDF salvo é o relatório da Logística')
    confere(etapa() == 'concluido' and pg.evaluate("!document.querySelector('.ql')"), 'setor: prévia fechada e pedido concluído')
    pg.wait_for_timeout(1500); pg.evaluate("document.getAnimations().forEach(a => { try { a.finish(); } catch (x) {} })"); pg.screenshot(path=str(OUT / 'report-salvo.png'))
    pg.evaluate("dispensarAgente(CAMPO.robos.get('report'))")

    # 2) relatório da EMPRESA → Cancelar (nada salvo)
    pg.evaluate("window.__arquivo = null; pedirAoAtlas('Report, quero o relatório da empresa')")
    confere(esperar_previa(), 'empresa: prévia aberta')
    print('   ', pg.evaluate("({ titulo: ENTREGA.atual.titulo, paginas: ENTREGA.atual.paginas })"))
    pg.screenshot(path=str(OUT / 'report-previa-empresa.png'))
    pg.click('.ql [data-ql="cancelar"]'); pg.wait_for_timeout(700)
    confere(etapa() == 'cancelado' and pg.evaluate("window.__arquivo") is None, 'empresa: cancelar não salva nada')
    pg.evaluate("dispensarAgente(CAMPO.robos.get('report'))")

    # 3) aviso do Claude recusado: a prévia continua; Esc cancela
    pg.evaluate("window.__salvarDeVerdade = downloads; downloads = { save: async () => { throw { code: 'declined' }; } }; pedirAoAtlas('Report, relatório do Comercial')")
    confere(esperar_previa(), 'recusado: prévia aberta (setor Comercial)')
    pg.click('.ql [data-ql="salvar"]'); pg.wait_for_timeout(500)
    msg = pg.evaluate("document.querySelector('.ql-msg').textContent")
    confere('cancelou no aviso' in msg and pg.evaluate("!!document.querySelector('.ql')"), 'recusado: avisa e a prévia continua aberta')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
    confere(etapa() == 'cancelado', 'Esc cancela')
    pg.evaluate("downloads = window.__salvarDeVerdade; dispensarAgente(CAMPO.robos.get('report'))")

    # 4) pedido sem dizer qual: o Report pergunta
    pg.evaluate("pedirAoAtlas('Report, faz um relatório pra mim')")
    for _ in range(60):
        if etapa() == 'informacao': break
        pg.wait_for_timeout(500)
    confere(etapa() == 'informacao' and pg.evaluate("!document.querySelector('.ql')"), 'sem setor: Report pergunta e não gera nada')
    print('   ', pg.evaluate("CAMPO.resultado && CAMPO.resultado.texto"))
    pg.evaluate("document.getAnimations().forEach(a => { try { a.finish(); } catch (x) {} })"); pg.screenshot(path=str(OUT / 'report-pergunta.png'))
    pg.evaluate("clearInterval(window.__acelera)")
    confere(not erros, 'sem erro na página ' + str(erros[:3]))
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
sys.exit(1 if falhas else 0)
