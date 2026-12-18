"""Gera as versões WebP (960, 1600 e 2560, nunca maiores que o original) das cenas do ChatGPT.
Rodar de dentro da pasta site:  python3 ferramentas/cenas.py nome1 nome2 ...   (sem .jpg; lê ../cenas-ia/)"""
import sys
from pathlib import Path
from PIL import Image
SITE = Path(__file__).resolve().parent.parent
for nome in sys.argv[1:]:
    im = Image.open(SITE.parent / 'cenas-ia' / f'{nome}.jpg').convert('RGB')
    for w in sorted({min(960, im.width), min(1600, im.width), min(2560, im.width)}):
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(SITE / f'public/img/cenas/{nome}-{w}.webp', quality=82, method=6)
    print(nome, im.size)
