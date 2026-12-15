# Corta as 36 cubas das três vitrines geradas no Nim (grade 4x3) em quadrados webp.
# As bordas de cada cuba foram medidas olhando a imagem; o recorte entra 40 px para dentro
# para ficar só o sorvete. Saída: ../site/public/img/cubas/<sabor>.webp (480x480).
from PIL import Image
from pathlib import Path

ESCALA = 2336 / 2212  # as medidas foram feitas na imagem exibida a 2212 px
VITRINES = {
    "vitrine-frutas": {
        "colunas": [(100, 590), (607, 1097), (1113, 1600), (1620, 2110)],
        "linhas": [(90, 580), (595, 1085), (1095, 1590)],
        "sabores": ["banana-flambada", "cereja-silvestre", "coco", "coco-com-abacaxi",
                    "jabuticaba", "limao", "maracuja", "mirtilo",
                    "morango", "morango-cravejado", "mousse-de-frutas-vermelhas", "acai"],
    },
    "vitrine-chocolates": {
        "colunas": [(70, 565), (595, 1090), (1120, 1615), (1645, 2145)],
        "linhas": [(65, 565), (585, 1090), (1105, 1610)],
        "sabores": ["chocolate", "chocolate-com-nutella", "chocolate-com-ovomaltine", "chocolate-com-pacoca",
                    "chocolate-com-pedacos", "chocolate-crocante", "coco-com-chocolate-branco", "menta-com-chocolate",
                    "acai-com-leite-em-po", "amendoim-com-caramelo-salgado", "cafe", "creme"],
    },
    "vitrine-cremes": {
        "colunas": [(50, 570), (580, 1100), (1110, 1630), (1640, 2160)],
        "linhas": [(45, 560), (575, 1090), (1105, 1620)],
        "sabores": ["doce-de-leite-com-flocos", "doce-de-leite-trufado", "flocos", "ninho-trufado",
                    "nozes", "passas-ao-rum", "pistache", "torta-de-limao",
                    "trufado-de-pistache", "baunilha", "morango-sorbet", "coco-tostado"],
    },
}
MARGEM = 55
saida = Path(__file__).parent.parent / "site/public/img/cubas"
saida.mkdir(parents=True, exist_ok=True)
for nome, v in VITRINES.items():
    img = Image.open(Path(__file__).parent / "originais" / f"{nome}.jpg").convert("RGB")
    i = 0
    for (y0, y1) in v["linhas"]:
        for (x0, x1) in v["colunas"]:
            caixa = [round((x0 + MARGEM) * ESCALA), round((y0 + MARGEM) * ESCALA),
                     round((x1 - MARGEM) * ESCALA), round((y1 - MARGEM) * ESCALA)]
            lado = min(caixa[2] - caixa[0], caixa[3] - caixa[1])
            cx, cy = (caixa[0] + caixa[2]) // 2, (caixa[1] + caixa[3]) // 2
            q = img.crop((cx - lado // 2, cy - lado // 2, cx + lado // 2, cy + lado // 2)).resize((480, 480), Image.LANCZOS)
            q.save(saida / f"{v['sabores'][i]}.webp", quality=82)
            i += 1
print("ok", len(list(saida.glob("*.webp"))))
