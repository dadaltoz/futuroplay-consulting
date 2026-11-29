# Confere os rostos de LED com a foto original (olhos pintados): renderiza o painel parado, todos "feliz",
# sem paralaxe, e monta lado a lado (foto | painel) com zoom 4x e grade de 10 px. Saída: ../realfort-squad-conferencia/
# Uso: python3 ferramentas/conferir_rostos.py
import cv2, numpy as np, pathlib
from playwright.sync_api import sync_playwright
# as peças de dentro do painel (robo, tela, ...) ficam em squad.interno: aqui viram globais para os testes
ABRIR = "Object.assign(window, squad.interno)"
RAIZ = pathlib.Path(__file__).resolve().parent.parent; SAIDA = RAIZ / 'conferencia'; SAIDA.mkdir(exist_ok=True)
exec(open(RAIZ / 'ferramentas/rostos_dados.py').read())
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    pg = nav.new_page(viewport={'width': 1586, 'height': 992})
    pg.goto((RAIZ / 'dist/index.html').as_uri()); pg.wait_for_timeout(1500); pg.evaluate(ABRIR)
    # para tudo: sem paralaxe, sem animação, todos "feliz" olhando para a frente, cabeça neutra
    pg.evaluate("""() => { document.querySelector('#chAnim').click(); document.querySelector('#mundo').style.transform = 'none';
      document.querySelector('#mundo').style.transition = 'none'; document.querySelectorAll('#etiquetas,#report,#brilhos').forEach(e => e.style.visibility = 'hidden');
      Object.keys(robo).forEach(id => { const r = robo[id]; r.presoAte = 1e15; desenhar(id, 'feliz'); r.olhar.style.transition = 'none'; r.olhar.style.transform = 'none'; }); }""")
    pg.wait_for_timeout(1200)
    pg.evaluate("() => Object.keys(robo).forEach(id => { const c = robo[id].cab; c.rot = 0; c.dy = 0; c.esc = 1; posar(c); })")
    pg.locator('#palco').screenshot(path=str(SAIDA / 'painel_parado.png'))   # foto de y = 35 para baixo
    nav.close()
foto = cv2.imread(str(RAIZ / 'assets/cena_limpa.png')); painel = cv2.imread(str(SAIDA / 'painel_parado.png'))
painel = np.vstack([np.zeros((35, painel.shape[1], 3), np.uint8), cv2.resize(painel, (1586, 957))])   # volta para as coordenadas da foto
def zoom(im, x0, y0, x1, y1):
    c = cv2.resize(im[y0:y1, x0:x1], None, fx=4, fy=4, interpolation=cv2.INTER_NEAREST)
    for gx in range((x0 // 10 + 1) * 10, x1, 10): cv2.line(c, ((gx - x0) * 4, 0), ((gx - x0) * 4, c.shape[0]), (70, 70, 70), 1)
    for gy in range((y0 // 10 + 1) * 10, y1, 10): cv2.line(c, (0, (gy - y0) * 4), (c.shape[1], (gy - y0) * 4), (70, 70, 70), 1)
    return c
linhas = []
for id, R in ROSTOS.items():
    xs = [R[k][0] for k in ('olhoE', 'olhoD', 'boca')]; ys = [R[k][1] for k in ('olhoE', 'olhoD', 'boca')]
    x0, x1, y0, y1 = min(xs) - 22, max(xs) + 22, min(ys) - 16, max(ys) + 10
    a, b = zoom(foto, x0, y0, x1, y1), zoom(painel, x0, y0, x1, y1)
    cv2.putText(a, id + ' foto', (4, 14), cv2.FONT_HERSHEY_SIMPLEX, .45, (255, 255, 255), 1); cv2.putText(b, 'painel', (4, 14), cv2.FONT_HERSHEY_SIMPLEX, .45, (255, 255, 255), 1)
    linhas.append(np.hstack([a, np.full((a.shape[0], 6, 3), 30, np.uint8), b]))
W = max(l.shape[1] for l in linhas)
linhas = [cv2.copyMakeBorder(l, 3, 3, 0, W - l.shape[1], cv2.BORDER_CONSTANT, value=(20, 20, 20)) for l in linhas]
cv2.imwrite(str(SAIDA / 'rostos_lado_a_lado_1.png'), np.vstack(linhas[:4])); cv2.imwrite(str(SAIDA / 'rostos_lado_a_lado_2.png'), np.vstack(linhas[4:]))
print('ok', SAIDA)
