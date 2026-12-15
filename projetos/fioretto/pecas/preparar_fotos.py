# Prepara as 20 fotos do site antigo para o site novo: webp, lado maior até 1600 px.
# Foto menor que isso fica no tamanho original (nunca ampliamos).
from PIL import Image, ImageOps
from pathlib import Path
import json
raiz = Path(__file__).parent.parent
entrada = raiz / "raio-x/imagens"
saida = raiz / "site/public/img/fotos"
saida.mkdir(parents=True, exist_ok=True)
medidas = {}
for p in sorted(entrada.glob("foto-*.jpg")):
    img = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    img.thumbnail((1600, 1600), Image.LANCZOS)
    img.save(saida / (p.stem + ".webp"), quality=80)
    medidas[p.stem] = img.size
logo = Image.open(entrada / "logo.png")
logo.save(raiz / "site/public/img/logo.png", optimize=True)
json.dump(medidas, open(saida / "medidas.json", "w"), indent=1)
print(medidas)
