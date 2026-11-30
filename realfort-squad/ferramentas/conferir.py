# Seção 14 — conferência automática: (1) parado x foto a 50%; (2) vivo: quantos robôs mexem em 3 s;
# (3) microfone: todos com olho "atento" olhando para a câmera em até 0,7 s; (4) console e largura.
# Uso: python3 ferramentas/conferir.py   → imprime o resultado e salva ../realfort-squad-conferencia/sobreposto_50.png
import cv2, numpy as np, pathlib, io
from playwright.sync_api import sync_playwright
# as peças de dentro do painel (robo, tela, ...) ficam em squad.interno: aqui viram globais para os testes
ABRIR = "Object.assign(window, squad.interno)"
RAIZ = pathlib.Path(__file__).resolve().parent.parent; SAIDA = RAIZ / 'conferencia'; SAIDA.mkdir(exist_ok=True)
falhas = []
def confere(ok, texto): print(('ok    ' if ok else 'FALHA ') + texto); (None if ok else falhas.append(texto))
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    pg = nav.new_page(viewport={'width': 1586, 'height': 992}); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e))); pg.on('console', lambda m: erros.append(m.text) if m.type == 'error' else None)
    pg.goto((RAIZ / 'dist/index.html').as_uri()); pg.wait_for_timeout(2000); pg.evaluate(ABRIR)
    # (1) parado: sem paralaxe, rostos "feliz" olhando reto, cabeças neutras, sem efeitos -> sobrepõe com a foto
    pg.evaluate("""() => { const m = document.querySelector('#mundo'); m.style.transition = 'none'; m.style.transform = 'none';   /* sem o zoom de 2,5% da paralaxe: assim a cena fica no lugar exato da foto */
      Object.keys(robo).forEach(id => { const r = robo[id]; r.presoAte = 1e15; r.rajadaAte = 0; r.proxRajada = 1e15; r.musicaAte = 0; r.semMusicaAte = 1e15; desenhar(id, 'feliz'); r.olhar.style.transition = 'none'; r.olhar.style.transform = 'none'; }); }""")
    pg.wait_for_timeout(1500)
    # o palco mostra a foto de y = 35 para baixo (a barra de menu do Mac ficou de fora): compara só essa parte
    tela = cv2.imdecode(np.frombuffer(pg.locator('#palco').screenshot(), np.uint8), cv2.IMREAD_COLOR)
    foto = cv2.imread(str(RAIZ / 'referencia/foto_original.png'))[35:]
    tela = cv2.resize(tela, (foto.shape[1], foto.shape[0]), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(SAIDA / 'sobreposto_50.png'), cv2.addWeighted(foto, .5, tela, .5, 0))
    # diferença só na cena (fora da barra de menu e do relógio), suavizada (o rosto vivo nunca é idêntico pixel a pixel)
    a = cv2.GaussianBlur(foto, (0, 0), 2).astype(int); b = cv2.GaussianBlur(tela, (0, 0), 2).astype(int)
    dif = np.abs(a - b).mean(axis=2)
    confere(dif.mean() < 8, f'parado parece a foto (diferença média {dif.mean():.1f} de 255)')
    # (2) vivo: 3 s, conta robôs com mão/tela/caneta/chave/lupa/papel mexendo
    pg.reload(); pg.wait_for_timeout(2500); pg.evaluate(ABRIR)
    # "trabalhando" = a LUZ muda (o corpo fica parado, jeito cinemagraph): texto na tela, luz da tela no peito,
    # traços no tablet, barras, brilho na chave, globo girando, reflexo da lupa, vapor
    pg.evaluate("""() => { window.__mexeu = {}; const ant = {}; const sinal = (id) => { const r = robo[id];
        return [(r.reflexos || []).map(e => e.getAttribute('opacity')).join(','), tela[id] ? tela[id].atual + ':' + (tela[id].linhas[tela[id].atual] || {getAttribute: () => ''}).getAttribute('width') + ':' + tela[id].luz.getAttribute('opacity') : '',
          id === 'pixel' ? document.querySelectorAll('#vivos [clip-path="url(#tablet)"] path').length + ':' + [...document.querySelectorAll('#vivos [clip-path="url(#tablet)"] path')].map(p => p.style.strokeDashoffset).join(',') : '',
          id === 'data' ? [...document.querySelectorAll('#vivos rect.somaluz')].slice(0, 10).map(b => b.getAttribute('height')).join(',') : '',
          id === 'fix' ? document.querySelector('#vivos [clip-path="url(#chaveMetal)"] rect').getAttribute('opacity') : '',
          id === 'scout' ? document.querySelector('.globo').toDataURL().length : '',
          id === 'sherlock' ? document.querySelector('#vivos ellipse.somaluz').getAttribute('cx') : '',
          id === 'report' ? [...document.querySelectorAll('#vivos path')].filter(p => (p.getAttribute('stroke') || '').startsWith('rgba(255,255,255')).map(p => p.getAttribute('opacity')).join(',') : ''].join('|'); };
      window.__t = setInterval(() => { Object.keys(robo).forEach(id => { const v = sinal(id); if (ant[id] !== undefined && ant[id] !== v) window.__mexeu[id] = true; ant[id] = v; }); }, 100); }""")
    pg.wait_for_timeout(3000)
    mexeram = pg.evaluate("Object.keys(window.__mexeu)")
    confere(len(mexeram) >= 5, f'em 3 s, {len(mexeram)} robôs com a luz do trabalho mudando: {mexeram}')
    # (3) microfone
    pg.click('#micAtlas'); pg.wait_for_timeout(700)
    estado = pg.evaluate("Object.keys(robo).map(id => [id, robo[id].expr, robo[id].olhar.style.transform])")
    atentos = [e for e in estado if e[1] == 'atento' and 'px' in e[2] and e[2].startswith('translate(0')]
    confere(len(atentos) == 8, f'microfone: {len(atentos)}/8 atentos olhando para a câmera em 0,7 s')
    pg.click('#micAtlas'); pg.wait_for_timeout(2200)
    voltaram = pg.evaluate("Object.keys(robo).filter(id => robo[id].expr !== 'atento').length")
    confere(voltaram == 8, f'soltando o microfone, {voltaram}/8 voltaram')
    # (4) console e largura
    for w in (1280, 1440, 1586, 1920):
        pg.set_viewport_size({'width': w, 'height': round(w * 992 / 1586)}); pg.wait_for_timeout(300)
        confere(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f'sem rolagem lateral em {w}')
    confere(not erros, f'console sem erro {erros[:2]}')
    nav.close()
print('\n' + ('TUDO CERTO' if not falhas else f'{len(falhas)} FALHA(S)'))
