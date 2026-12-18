# Monta o pacote aberto do herói: a boca aberta vem da foto do ChatGPT (ilustrativa),
# todo o rótulo abaixo do zíper vem da embalagem real (ampliadas/granola-tradicional.png).
# Assim o rótulo fica idêntico ao real; só a abertura é ilustrativa.
# Uso: python3 ferramentas/montar_pacote_aberto.py <foto-da-ia-ampliada.png>
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

R = np.array(Image.open('ampliadas/granola-tradicional.png')).astype(float)   # 2400 x 2400, RGBA
A = np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float)           # foto da IA ampliada (2508)

# 1) Recorte da foto da IA: tudo que não é o fundo cinza liso
fundo = A[10, 10]
frente = np.abs(A - fundo).sum(2) > 18
frente = ndimage.binary_opening(frente, iterations=2)
rot, k = ndimage.label(frente)
frente = ndimage.binary_fill_holes(rot == np.argmax(ndimage.sum(frente, rot, range(1, k + 1))) + 1)
frente = ndimage.binary_erosion(frente, iterations=2)
alfaA = np.array(Image.fromarray((frente * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))).astype(float)

# 2) Escala e posição medidas: largura do pacote (real 468–1985; IA 472–2028) e a linha logo abaixo do zíper
escala = 1517 / 1556
corte_ia, corte_real = 490, 470
nw, nh = int(A.shape[1] * escala), int(A.shape[0] * escala)
Ai = np.array(Image.fromarray(A.astype('uint8')).resize((nw, nh), Image.LANCZOS)).astype(float)
alA = np.array(Image.fromarray(alfaA.astype('uint8')).resize((nw, nh), Image.LANCZOS)).astype(float)
dx, dy = round(468 - 472 * escala), round(corte_real - corte_ia * escala)

# 3) Cor: só o azul-marinho da IA é puxado para o azul real (a granola fica com a cor dela)
faixa_real = R[475:500, 700:1700, :3].reshape(-1, 3).mean(0)
ya = 475 - dy
faixa_ia = Ai[ya:ya + 25, 700 - dx:1700 - dx].reshape(-1, 3).mean(0)
diferenca = faixa_real - faixa_ia
azul = np.clip((Ai[..., 2] - Ai[..., 0] - 30) / 40, 0, 1)[..., None]
Ai = np.clip(Ai + azul * diferenca, 0, 255)

IA = np.zeros((2400, 2400, 4))
ys = slice(max(0, dy), min(2400, dy + nh)); yi = slice(max(0, -dy), max(0, -dy) + ys.stop - ys.start)
xs = slice(max(0, dx), min(2400, dx + nw)); xi = slice(max(0, -dx), max(0, -dx) + xs.stop - xs.start)
IA[ys, xs, :3] = Ai[yi, xi]; IA[ys, xs, 3] = alA[yi, xi]

# 4) Emenda: IA em cima, real embaixo, transição suave na faixa do zíper (452 a 492)
yy = np.arange(2400)[:, None]
peso_ia = np.clip((492 - yy) / 40, 0, 1)
aR, aI = R[..., 3] / 255, IA[..., 3] / 255
alfa = peso_ia * aI + (1 - peso_ia) * aR
cor = (IA[..., :3] * (peso_ia * aI)[..., None] + R[..., :3] * ((1 - peso_ia) * aR)[..., None]) / np.maximum(alfa, 1e-6)[..., None]
saida = Image.fromarray(np.dstack([cor, alfa * 255]).clip(0, 255).astype('uint8'), 'RGBA')
saida = saida.crop(saida.getbbox())
saida.save('ilustrativas/pacote-aberto-granola-tradicional.png')
print('ok', saida.size, 'diferença de azul corrigida', diferenca.round(1))
