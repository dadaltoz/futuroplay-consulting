"""Apara as margens vazias (transparentes ou brancas) dos logos de clientes e parceiros.
Só recorta: nunca amplia. Atualiza largura e altura em conteudo/imagens.json.
Rodar depois de preparar_imagens.py:  python3 aparar_logos.py"""
import json
import os
from PIL import Image, ImageChops

ORIGEM = "../raio-x/todas-imagens"

d = json.load(open("conteudo/imagens.json"))
for grupo in ("clientes", "parceiros"):
    for item in d[grupo]:
        caminho = "public/" + item["arquivo"]
        # parte sempre do arquivo original do site antigo, para poder rodar de novo sem perder nada
        im = Image.open(os.path.join(ORIGEM, item["origem"])).convert("RGBA")
        if im.getpixel((0, 0))[3] < 250:
            # fundo transparente: o desenho é tudo o que tem opacidade
            caixa = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()
        else:
            # fundo de cor sólida: o desenho é o que difere da cor do canto
            fundo = Image.new("RGB", im.size, im.getpixel((0, 0))[:3])
            dif = ImageChops.difference(im.convert("RGB"), fundo).convert("L").point(lambda v: 255 if v > 24 else 0)
            caixa = dif.getbbox()
        if not caixa:
            continue
        x0, y0, x1, y1 = caixa
        folga = max(8, int(max(x1 - x0, y1 - y0) * 0.06))  # respiro em volta do logo
        caixa = (max(0, x0 - folga), max(0, y0 - folga), min(im.width, x1 + folga), min(im.height, y1 + folga))
        novo = im.crop(caixa)
        if im.getpixel((0, 0))[3] >= 250:
            novo = novo.convert("RGB")
        novo.save(caminho, "WEBP", quality=88, method=6)
        if novo.size != im.size:
            print(grupo, item["chave"], im.size, "->", novo.size)
        item["w"], item["h"] = novo.size
json.dump(d, open("conteudo/imagens.json", "w"), ensure_ascii=False, indent=1)
