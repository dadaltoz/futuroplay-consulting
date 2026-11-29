# PASSO 2 — apaga olhos e boca "pintados" de cada robô, deixando o visor preto vazio para o código desenhar o rosto vivo.
import cv2, numpy as np
exec(open('ferramentas/rostos_dados.py').read())   # uso: python3 ferramentas/apagar_rostos.py
im = cv2.imread('assets/cena_limpa.png'); hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
olhos = np.zeros(im.shape[:2], np.uint8)
for r in ROSTOS.values():
    for k in ("olhoE", "olhoD"):
        cx, cy, l, a = r[k]; cv2.ellipse(olhos, (cx, cy), (l//2+3, a//2+3), 0, 0, 360, 255, -1)
out = cv2.inpaint(im, olhos, 4, cv2.INPAINT_TELEA)
for r in ROSTOS.values():
    cx, cy, l, a = r["boca"]
    m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (cx, cy), (l//2+7, a//2+6), 0, 0, 360, 255, -1)
    # só o que é "boca" (laranja apagado sobre o visor), nunca o branco do rosto
    boca = (m > 0) & (hsv[..., 0] < 30) & (hsv[..., 1] > 45) & (hsv[..., 2] > 45)
    boca = cv2.dilate(boca.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & (hsv[..., 1] > 30)
    anel = np.zeros_like(m); cv2.ellipse(anel, (cx, cy - a), (l, a + 4), 0, 0, 360, 255, -1)
    escuros = out[(anel > 0) & (hsv[..., 2] < 70)]
    if len(escuros) == 0 or not boca.any(): continue
    cor = np.median(escuros, axis=0)
    camada = out.copy(); camada[boca] = cor
    suave = cv2.GaussianBlur(boca.astype(np.float32), (0, 0), 1.2)[..., None]
    out = (out * (1 - suave) + camada * suave).astype(np.uint8)
cv2.imwrite('assets/cena_sem_olhos.png', out); cv2.imwrite('assets/cena_sem_olhos.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 86])
