# PASSO 3b — prepara o globo do Scout para girar de verdade (seção 13, item 6).
# Uso: python3 ferramentas/globo.py   (depois rode montar.py)
# Ideia: a esfera da foto é "desenrolada" num mapa (longitude x latitude) e a luz da foto é separada da cor:
#   cor do mapa = foto / luz  ->  no painel: pixel = mapa(longitude + giro, latitude) x luz
# Assim, parado (giro 0), o globo fica igual à foto; girando, os continentes andam e o brilho fica no lugar.
# A metade de trás do globo não aparece na foto: ela é uma cópia da frente, com emenda suave (não dá para reparar em 14 s por volta).
import cv2, numpy as np, json, base64
im = cv2.imread("assets/cena_sem_olhos.png").astype(np.float32)
CX, CY, R = 422.0, 612.0, 29.5          # centro e raio da esfera na foto (medidos com zoom 5x)
RV = 26.5                               # raio do que gira (a borda fica com o aro de latão da foto)
N = 64                                  # o globo é desenhado num quadrado de 64 x 64 px da foto
x0, y0 = int(CX - N / 2), int(CY - N / 2)
crop = im[y0:y0 + N, x0:x0 + N]
lum = cv2.cvtColor(crop.astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) + 1
luz = cv2.GaussianBlur(lum, (0, 0), 7) + 1                     # a luz (sombra e brilho da foto), bem borrada
cor = crop / luz[..., None]                                    # a cor do papel do globo, sem a luz
# mapa: 256 de longitude (360°) x 128 de latitude (180°); a frente da foto ocupa -70°..70°
LW, LH, ABRE = 256, 128, np.radians(70)
mapa = np.zeros((LH, LW, 3), np.float32)
for j in range(LH):
    lat = (0.5 - (j + .5) / LH) * np.pi * .98
    for i in range(LW):
        lon = (i + .5) / LW * 2 * np.pi - np.pi                # -180°..180°
        m = (lon + np.pi / 2) % np.pi - np.pi / 2                   # metade de trás = cópia da frente (-90°..90°)
        def amostra(mm):
            l = mm * ABRE / (np.pi / 2)                          # não usa a borda achatada da foto (fica borrada)
            x = CX + R * np.cos(lat) * np.sin(l); y = CY - R * np.sin(lat)
            return cv2.getRectSubPix(cor, (1, 1), (x - x0, y - y0))[0, 0]
        v = amostra(m)
        if abs(m) > np.radians(72):                              # emenda suave: perto de ±90° mistura com o outro lado
            w = (abs(m) - np.radians(72)) / np.radians(18) * .5
            v = v * (1 - w) + amostra(m - np.pi * np.sign(m)) * w
        mapa[j, i] = v
mapa_png = np.clip(mapa * 160, 0, 255).astype(np.uint8)        # guarda com ganho 160 (o painel divide de volta)
luz_png = np.clip(luz, 0, 255).astype(np.uint8)
def b64(a): return "data:image/png;base64," + base64.b64encode(cv2.imencode(".png", a)[1]).decode()
json.dump({"cx": CX, "cy": CY, "r": R, "rv": RV, "n": N, "x0": x0, "y0": y0, "abre": float(ABRE), "ganho": 160,
           "mapa": b64(mapa_png), "luz": b64(luz_png)}, open("dados/globo.json", "w"))
cv2.imwrite("assets/globo_mapa.png", mapa_png)
print("dados/globo.json ok · mapa", mapa_png.shape)
