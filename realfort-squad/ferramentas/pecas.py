# PASSO 3 — recorta da foto as peças que se mexem (cabeças, mãos, objetos), com borda suave (alfa em elipse esfumaçada).
# Uso: python3 ferramentas/pecas.py
# Cada peça: caixa x0,y0,x1,y1 em pixels da foto + pivô (ponto de giro). Saída: PNG com alfa + pecas.json.
import cv2, numpy as np, json, base64
import os; os.makedirs("assets/pecas", exist_ok=True)
im = cv2.imread("assets/cena_sem_olhos.png")   # visores já vazios: o rosto é desenhado em SVG por cima
PECAS = {
 # cabeças (levam junto chapéu, boné, fones e óculos). Pivô = pescoço.
 "atlas_cabeca":    ((718, 270, 892, 404), (805, 400)),
 "builder_cabeca":  ((498, 174, 617, 287), (562, 284)),
 "data_cabeca":     ((993, 192, 1102, 287), (1045, 285)),
 "pixel_cabeca":    ((226, 310, 347, 414), (300, 411)),
 "sherlock_cabeca": ((1244, 298, 1380, 412), (1300, 410)),
 "scout_cabeca":    ((254, 513, 400, 620), (338, 617)),
 "fix_cabeca":      ((1226, 520, 1367, 630), (1290, 628)),
 "report_cabeca":   ((698, 572, 830, 678), (765, 676)),
 # mãos e objetos
 "atlas_mao_dir":   ((804, 428, 852, 470), (840, 440)),
 "atlas_mao_esq":   ((718, 400, 774, 442), (760, 410)),
 "builder_mao":     ((542, 292, 582, 324), (570, 300)),
 "data_mao":        ((1050, 286, 1082, 320), (1066, 292)),
 "sherlock_mao":    ((1264, 436, 1302, 464), (1290, 444)),
 "sherlock_lupa":   ((1194, 344, 1254, 430), (1238, 418)),
 "scout_mao":       ((322, 626, 364, 664), (330, 640)),
 "pixel_caneta":    ((283, 398, 327, 447), (300, 440)),
 "fix_chave":       ((1214, 602, 1264, 682), (1246, 658)),
 "report_papel":    ((733, 648, 868, 742), (800, 735)),
}
saida = {}
for nome, ((x0, y0, x1, y1), (px, py)) in PECAS.items():
    c = im[y0:y1, x0:x1]; h, w = c.shape[:2]
    a = np.zeros((h, w), np.uint8)
    pena = max(3, int(min(w, h) * 0.08))                     # largura da borda suave
    cv2.ellipse(a, (w // 2, h // 2), (w // 2 - pena, h // 2 - pena), 0, 0, 360, 255, -1)
    a = cv2.GaussianBlur(a, (0, 0), pena * 0.6)
    rgba = np.dstack([c, a])
    ok, buf = cv2.imencode(".png", rgba, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    cv2.imwrite("assets/pecas/%s.png" % nome, rgba)
    saida[nome] = {"x": x0, "y": y0, "l": w, "a": h, "pivo": [px, py], "png": "data:image/png;base64," + base64.b64encode(buf).decode()}
json.dump(saida, open("dados/pecas.json", "w"))   # usado pelo montar.py (PNG embutido em base64)
print({k: len(v["png"]) // 1024 for k, v in saida.items()}, "total KB", sum(len(v["png"]) for v in saida.values()) // 1024)
