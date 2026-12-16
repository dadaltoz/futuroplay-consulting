# Gera a versão "olho do jacu": tudo cinza e escuro, só a cereja madura (vermelho profundo) mantém a cor.
import sys, numpy as np
from PIL import Image, ImageFilter
ent, sai = sys.argv[1], sys.argv[2]
im = Image.open(ent).convert('RGB')
hsv = np.array(im.convert('HSV')).astype(np.float32) / 255.0
h, s, v = hsv[..., 0] * 360, hsv[..., 1], hsv[..., 2]
dist = np.minimum(np.abs(h - 350), 360 - np.abs(h - 350))   # distância ao vermelho-cereja
def suave(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
m = (1 - suave(20, 30, dist)) * suave(0.30, 0.45, s) * suave(0.06, 0.14, v)
# Máscara dura, fechada com disco redondo (o quadrado deixava remendos quadrados no brilho da cereja)
# e com os buracos preenchidos: o reflexo branco dentro da cereja continua cereja.
from scipy import ndimage
dura = np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(7))) > 110
dura &= ~((dist > 9) & (s < 0.58))   # fundo desfocado salmão sai; a cereja laranja (bem saturada) fica
raio = 17
yy, xx = np.ogrid[-raio:raio + 1, -raio:raio + 1]
disco = xx * xx + yy * yy <= raio * raio
dura = ndimage.binary_closing(dura, structure=disco)
dura = ndimage.binary_fill_holes(dura)
dura = ndimage.binary_opening(dura, structure=disco[::3, ::3])
mask = Image.fromarray((dura * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))
m = np.array(mask).astype(np.float32)[..., None] / 255.0
rgb = np.array(im).astype(np.float32)
lum = (rgb @ np.array([0.299, 0.587, 0.114]))[..., None]
cinza = np.repeat(lum * 0.42 + 8, 3, axis=2)                  # cinza escuro, como mata à sombra
cor = rgb * 1.04
out = cinza * (1 - m) + cor * m
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(sai, quality=92)
print('fração madura', float(m.mean()))
