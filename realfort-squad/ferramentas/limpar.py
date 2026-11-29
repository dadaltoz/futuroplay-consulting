# PASSO 1 — tira da foto os elementos de interface "pintados" e recorta logo, avatar e rostos.
# Uso (na raiz do pacote):  python3 ferramentas/limpar.py
import cv2, numpy as np
im = cv2.imread("referencia/foto_original.png")                    # 1586 x 992
cv2.imwrite("assets/logo_r.png", im[66:110, 48:92])
caixas = {  # x0, y0, x1, y1 em pixels da foto: tudo que é interface desenhada pelo gerador de imagem
 "topo_esq": (26, 56, 508, 118), "atlas": (620, 47, 981, 129), "setores": (1124, 56, 1265, 116),
 "time": (1269, 56, 1427, 116), "busca": (1432, 56, 1492, 116), "ajustes": (1498, 56, 1558, 116),
 "builder": (356, 166, 509, 220), "data": (1093, 164, 1262, 218), "pixel": (63, 332, 224, 386),
 "sherlock": (1380, 313, 1530, 367), "scout": (129, 565, 270, 619), "fix": (1364, 565, 1510, 619),
 "report": (891, 608, 1120, 748), "pergunte": (481, 888, 1104, 956), "relogio": (1388, 4, 1566, 30),
}
mask = np.zeros(im.shape[:2], np.uint8)
for x0, y0, x1, y1 in caixas.values(): cv2.rectangle(mask, (x0, y0), (x1, y1), 255, -1)
limpa = cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)
borr = cv2.GaussianBlur(limpa, (0, 0), 6); m3 = cv2.GaussianBlur(mask, (0, 0), 3)[..., None] / 255.0
limpa = (limpa * (1 - m3) + borr * m3).astype(np.uint8)
cv2.imwrite("assets/cena_limpa.png", limpa); cv2.imwrite("assets/cena_limpa.jpg", limpa, [cv2.IMWRITE_JPEG_QUALITY, 86])
cv2.imwrite("assets/menu.jpg", limpa[0:35], [cv2.IMWRITE_JPEG_QUALITY, 90])  # barra de menu do Mac (camada fixa)
cabecas = {"atlas": (722, 272, 888, 404), "builder": (500, 176, 620, 290), "data": (992, 190, 1100, 288), "pixel": (228, 312, 344, 410),
           "sherlock": (1244, 300, 1374, 410), "scout": (258, 516, 396, 620), "fix": (1228, 524, 1364, 630), "report": (700, 574, 828, 676)}
for k, (x0, y0, x1, y1) in cabecas.items():                            # avatares redondos dos painéis
    c = im[y0:y1, x0:x1]; s = max(c.shape[:2]); dy, dx = s - c.shape[0], s - c.shape[1]
    c = cv2.copyMakeBorder(c, dy // 2, dy - dy // 2, dx // 2, dx - dx // 2, cv2.BORDER_REPLICATE)
    cv2.imwrite("assets/rostos/cab_%s.jpg" % k, cv2.resize(c, (160, 160), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 88])
print("ok: assets/cena_limpa.*, menu.jpg, logo_r.png, rostos/cab_*.jpg")
