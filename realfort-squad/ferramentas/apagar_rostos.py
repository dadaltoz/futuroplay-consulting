# PASSO 2 — apaga olhos e boca "pintados" de cada robô, deixando o visor preto vazio para o código desenhar o rosto vivo.
import cv2, numpy as np
exec(open('ferramentas/rostos_dados.py').read())   # uso: python3 ferramentas/apagar_rostos.py
im = cv2.imread('assets/cena_limpa.png'); hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
# Folga em volta do olho: 6 px pega todo o brilho do LED (senão sobra um anel).
# Quem usa ÓCULOS fica com 3 px: com mais, o apagador puxa a cor da armação para dentro da lente.
OCULOS = ("data", "report")
out = im.copy()
olhos = np.zeros(im.shape[:2], np.uint8)
for id in ROSTOS:
    if id in OCULOS: continue
    for k in ("olhoE", "olhoD"):
        cx, cy, l, a = ROSTOS[id][k]; cv2.ellipse(olhos, (cx, cy), (l//2+6, a//2+6), 0, 0, 360, 255, -1)
out = cv2.inpaint(out, olhos, 8, cv2.INPAINT_TELEA)
# Lente de óculos: em vez de puxar das bordas (que trazem a cor da armação), pinta com o escuro da própria lente
for id in OCULOS:
    for k in ("olhoE", "olhoD"):
        cx, cy, l, a = ROSTOS[id][k]
        m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (cx, cy), (l//2+3, a//2+3), 0, 0, 360, 255, -1)
        viz = np.zeros_like(m); cv2.ellipse(viz, (cx, cy), (l//2+7, a//2+7), 0, 0, 360, 255, -1)
        lente = out[(viz > 0) & (m == 0) & (hsv[..., 2] < 95) & (hsv[..., 0] >= 90) & (hsv[..., 0] <= 130)]   # azul-escuro da lente
        if len(lente) < 8: continue
        cor = np.median(lente, axis=0)
        camada = out.copy(); camada[m > 0] = cor
        suave = cv2.GaussianBlur((m > 0).astype(np.float32), (0, 0), 1.6)[..., None]
        out = (out * (1 - suave) + camada * suave).astype(np.uint8)
for r in ROSTOS.values():
    cx, cy, l, a = r["boca"]
    m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, (cx, cy), (l//2+9, a//2+7), 0, 0, 360, 255, -1)
    anel = np.zeros_like(m); cv2.ellipse(anel, (cx, cy - a), (l, a + 4), 0, 0, 360, 255, -1)
    escuros = out[(anel > 0) & (hsv[..., 2] < 70)]
    if len(escuros) == 0: continue
    fundo = float(np.median(cv2.cvtColor(escuros.reshape(-1, 1, 3), cv2.COLOR_BGR2HSV)[..., 2]))
    # "boca" = tudo dentro da elipse que é mais claro que o visor, de QUALQUER cor (a da Pixel é rosa),
    # mas nunca o branco do rosto (claro e sem cor) nem o que já é escuro
    branco = (hsv[..., 2] > 165) & (hsv[..., 1] < 70)
    boca = (m > 0) & (hsv[..., 2] > fundo + 5) & ~branco
    boca = cv2.dilate(boca.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & (m > 0) & ~branco
    if not boca.any(): continue
    cor = np.median(escuros, axis=0)
    camada = out.copy(); camada[boca] = cor
    suave = cv2.GaussianBlur(boca.astype(np.float32), (0, 0), 1.2)[..., None]
    out = (out * (1 - suave) + camada * suave).astype(np.uint8)
cv2.imwrite('assets/cena_sem_olhos.png', out); cv2.imwrite('assets/cena_sem_olhos.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 86])
