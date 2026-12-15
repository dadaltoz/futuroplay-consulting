#!/usr/bin/env python3
"""
PALETA DA MARCA · skill "site de outro mundo"
Mede as cores reais do logo e das embalagens (nada de "laranja parecido").
Uso:  python paleta.py raio-x/imagens/logo.png [outra-imagem.jpg ...]
      (aceita .svg: lê as cores escritas no arquivo)
Saída: as cores principais em hex, com a fatia de cada uma, ignorando fundo branco e transparente.
"""
import sys, re, collections
from PIL import Image

def de_svg(caminho):
    t = open(caminho, encoding="utf-8", errors="ignore").read()
    cores = re.findall(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b", t)
    c = collections.Counter(x.upper() if len(x) == 7 else "#" + "".join(ch * 2 for ch in x[1:]).upper() for x in cores)
    return [(k, v / max(1, sum(c.values()))) for k, v in c.most_common(8)]

def de_imagem(caminho, n=6):
    im = Image.open(caminho).convert("RGBA"); im.thumbnail((400, 400))
    px = [p[:3] for p in getattr(im, "get_flattened_data", im.getdata)() if p[3] > 200 and not (min(p[:3]) > 235)]   # tira transparente e branco
    if not px: return []
    base = Image.new("RGB", (len(px), 1)); base.putdata(px)
    q = base.quantize(colors=n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:n * 3]; cont = sorted(q.getcolors(), reverse=True)
    tot = sum(c for c, _ in cont)
    return [("#%02X%02X%02X" % tuple(pal[i * 3:i * 3 + 3]), c / tot) for c, i in cont]

for arq in sys.argv[1:] or sys.exit(__doc__):
    cores = de_svg(arq) if arq.lower().endswith(".svg") else de_imagem(arq)
    print(f"\n{arq}")
    for hx, fatia in cores:
        print(f"  {hx}  {fatia*100:5.1f}%")
print("\nUse a maior como cor dominante, a segunda como apoio e uma de destaque com pouca área. Confira olhando o logo.")
