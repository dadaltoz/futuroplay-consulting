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
# CONTORNOS (seção 13, ajuste fino): mãos e objetos NÃO são mais retângulos com borda em elipse.
# Com o retângulo, a barriga, o peito, a borda do laptop e o teclado iam junto com a mão (a "barriga mexendo").
# Agora cada um é recortado pelo contorno de verdade (pontos em pixels da foto, medidos com zoom 6x e grade de 5 px),
# e o fundo embaixo dele é repintado (cena_fundo.*): quando a peça mexe, aparece fundo limpo, não a mão repetida.
CONTORNOS = {
 "atlas_mao_dir":  [(817,456),(821,447),(830,443),(842,441),(852,439),(861,440),(863,456),(858,466),(846,470),(830,470),(819,465)],
 "atlas_mao_esq":  [(724,433),(727,422),(737,416),(750,410),(762,409),(769,414),(771,433)],
 "builder_mao":    [(540,303),(548,300),(556,302),(563,304),(570,306),(573,312),(572,320),(566,323),(556,322),(546,318),(540,312)],
 "data_mao":       [(1046,310),(1048,300),(1058,296),(1068,296),(1075,302),(1076,312),(1072,320),(1060,322),(1050,318)],
 "sherlock_mao":   [(1268,446),(1274,440),(1284,438),(1296,437),(1304,440),(1305,452),(1298,458),(1286,457),(1276,455),(1269,452)],
 "scout_mao":      [(322,650),(330,643),(338,636),(348,632),(356,634),(360,642),(358,652),(350,658),(340,660),(330,662),(322,660)],
 "pixel_caneta":   [(281,448),(288,440),(298,437),(303,430),(308,423),(313,426),(311,434),(305,445),(302,453),(295,458),(286,458)],
 "sherlock_lupa":  [(1200,360),(1208,349),(1220,346),(1233,350),(1241,361),(1242,380),(1236,393),(1238,398),(1248,402),(1254,410),(1256,422),(1250,430),(1240,428),(1234,418),(1230,405),(1222,400),(1210,398),(1202,390),(1198,376)],
 "fix_chave":      [(1222,618),(1228,610),(1240,609),(1249,614),(1248,626),(1242,634),(1240,644),(1250,648),(1253,658),(1250,668),(1254,680),(1249,684),(1243,676),(1238,670),(1228,668),(1224,658),(1228,648),(1234,642),(1232,634),(1224,628)],
 "report_papel":   [(790,660),(812,656),(864,661),(866,668),(850,700),(838,722),(826,738),(808,740),(798,734),(782,728),(778,712),(784,690)],
}
# corte fixo: a parte da peça que passa deste retângulo some (o braço esquerdo do Atlas fica atrás da tampa do laptop)
CORTES = { "atlas_mao_esq": [700, 380, 800, 433.5] }
fundo = im.copy(); limpar = np.zeros(im.shape[:2], np.uint8)
for nome, pts in CONTORNOS.items():
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.array(pts, np.int32)], 255)
    limpar |= cv2.dilate(m, np.ones((5, 5), np.uint8))              # a peça + 2 px de folga
fundo = cv2.inpaint(im, limpar, 5, cv2.INPAINT_TELEA)
cv2.imwrite("assets/cena_fundo.png", fundo); cv2.imwrite("assets/cena_fundo.jpg", fundo, [cv2.IMWRITE_JPEG_QUALITY, 86])

saida = {}
for nome, ((x0, y0, x1, y1), (px, py)) in PECAS.items():
    if nome in CONTORNOS:
        pts = np.array(CONTORNOS[nome], np.int32); bx, by, bw, bh = cv2.boundingRect(pts)
        x0, y0, x1, y1 = bx - 4, by - 4, bx + bw + 4, by + bh + 4
        c = im[y0:y1, x0:x1]; h, w = c.shape[:2]
        m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [pts - [x0, y0]], 255)
        borda = cv2.dilate(m, np.ones((5, 5), np.uint8))               # mesma folga do fundo repintado
        a = np.maximum(cv2.GaussianBlur(borda, (0, 0), 0.8), cv2.dilate(m, np.ones((3, 3), np.uint8)))
        rgba = np.dstack([c, a])
        ok, buf = cv2.imencode(".png", rgba, [cv2.IMWRITE_PNG_COMPRESSION, 9])
        cv2.imwrite("assets/pecas/%s.png" % nome, rgba)
        saida[nome] = {"x": x0, "y": y0, "l": w, "a": h, "pivo": [px, py], "png": "data:image/png;base64," + base64.b64encode(buf).decode()}
        if nome in CORTES: saida[nome]["corte"] = CORTES[nome]
        continue
    # cabeças: retângulo com borda em elipse esfumaçada (giram em volta do pescoço)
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
