# Recorta o fundo creme das fotos geradas (ingredientes e lanches) e salva PNG transparente.
# Uso: python recortar.py <pasta_originais> <pasta_recortes> nome1 nome2 ...
# Precisa do pacote rembg (pip install "rembg[cpu]"). Na primeira vez ele baixa o modelo.
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

pasta_originais = Path(sys.argv[1])
pasta_recortes = Path(sys.argv[2])
nomes = sys.argv[3:]
pasta_recortes.mkdir(parents=True, exist_ok=True)

# Modelo de recorte geral; dá borda limpa em comida sobre fundo liso
sessao = new_session("isnet-general-use")

for nome in nomes:
    foto = Image.open(pasta_originais / f"{nome}.jpg").convert("RGB")
    recorte = remove(foto, session=sessao, post_process_mask=True)

    # Some com a sombra de contato: tudo que ficou quase transparente vira transparente
    alfa = recorte.getchannel("A").point(lambda valor: 0 if valor < 24 else valor)
    recorte.putalpha(alfa)

    # Apara as sobras e deixa 8 px de folga em volta
    caixa = alfa.getbbox()
    folga = 8
    caixa = (
        max(caixa[0] - folga, 0),
        max(caixa[1] - folga, 0),
        min(caixa[2] + folga, recorte.width),
        min(caixa[3] + folga, recorte.height),
    )
    recorte = recorte.crop(caixa)
    recorte.save(pasta_recortes / f"{nome}.png", optimize=True)
    print(nome, recorte.size)
