"""A MATÉRIA DE CADA PRODUTO: pedaços tirados da janela real de cada embalagem.

Para cada produto, recorta pedaços (torrões de granola, punhados de sementes, grãos de açúcar, lascas
de coco) da parte da foto da embalagem onde o produto aparece, com uma borda orgânica e macia.
Os pedaços são pixels da foto real: nenhum é desenhado.

Saída:
  public/img/materia/<produto>-<n>.webp      os pedaços, com transparência
  src/dados/materia.json                     por produto: o comportamento e a lista de pedaços

Como rodar (de dentro de site/):  python3 ferramentas/materia.py
Para refazer um produto, apague os arquivos dele em public/img/materia/ e rode de novo.

Se um pedaço sair com fundo branco, selo ou letra do rótulo, ajuste a CAIXA do produto abaixo
(frações da imagem: esquerda, topo, direita, base) e rode de novo.
"""
import json, math, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

SITE = Path(__file__).resolve().parent.parent
import sys; sys.path.insert(0, str(SITE / 'ferramentas'))
from paginas import CORES   # a cor medida de cada embalagem: pedaço com essa cor é fundo do pacote, não matéria
IMAGENS = json.loads((SITE / 'src/dados/imagens.json').read_text())
SAIDA = SITE / 'public/img/materia'
DADOS = SITE / 'src/dados/materia.json'

# Onde a matéria aparece em cada embalagem (frações da foto: esquerda, topo, direita, base)
SACO = (0.30, 0.62, 0.70, 0.72)       # sacos com a janela em forma de feijão
GRANOLA = (0.42, 0.62, 0.78, 0.78)    # granolas, janela em diagonal
CHIPS = (0.36, 0.54, 0.70, 0.62)      # chips de coco: a foto impressa da tigela
SACO_BAIXO = (0.32, 0.66, 0.68, 0.74) # sacos em que a curva branca desce mais

# Comportamento de cada matéria (o motor em src/comum/materia.js):
#   pesado  cai com peso, quica pouco (granola, castanha)
#   plana   cai devagar em zigue-zague, vira de lado (flocos, lascas de coco)
#   miudo   muitas sementes pequenas que quicam (chia, linhaça, girassol)
#   escorre grãos que escorrem como areia e formam monte (açúcar, farinha, farelo)
PRODUTOS = {
    # produto: (caixa, comportamento, diâmetro do pedaço em fração da largura da foto, quantos, recortes reais extras)
    'acucar-demerara': (SACO, 'escorre', 0.030, 10, []),
    'acucar-mascavo': (SACO, 'escorre', 0.030, 10, []),
    'farelo-de-aveia': (SACO, 'escorre', 0.030, 10, []),
    'farinha-de-aveia': (SACO, 'escorre', 0.030, 10, []),
    'farinha-de-linhaca-dourada': (SACO, 'escorre', 0.030, 10, []),
    'farinha-de-linhaca-marrom': (SACO, 'escorre', 0.030, 10, []),
    'proteina-de-soja': (SACO_BAIXO, 'escorre', 0.040, 10, []),
    'semente-de-chia': (SACO, 'miudo', 0.040, 10, []),
    'linhaca-dourada': (SACO, 'miudo', 0.045, 10, []),
    'linhaca-marrom': (SACO, 'miudo', 0.045, 10, []),
    'semente-de-girassol': ((0.36, 0.70, 0.80, 0.83), 'miudo', 0.050, 10, []),
    'aveia-em-flocos-finos': (SACO_BAIXO, 'plana', 0.045, 10, []),
    'aveia-em-flocos-laminados': (SACO_BAIXO, 'plana', 0.060, 10, []),
    'chips-de-coco-cacau': ((0.36, 0.57, 0.68, 0.66), 'plana', 0.060, 10, []),
    'chips-de-coco-canela': (CHIPS, 'plana', 0.090, 10, []),
    'chips-de-coco-zero-acucar': (CHIPS, 'plana', 0.090, 10, []),
    'coco-crocante': ((0.18, 0.80, 0.82, 0.92), 'plana', 0.090, 10, []),
    'granola-acai': (GRANOLA, 'pesado', 0.060, 14, []),
    'granola-active': (GRANOLA, 'pesado', 0.060, 14, []),
    'granola-cacau': ((0.42, 0.56, 0.78, 0.72), 'pesado', 0.060, 14, []),
    'granola-com-coco': (GRANOLA, 'pesado', 0.060, 14, []),
    'granola-premium': (GRANOLA, 'pesado', 0.060, 14, []),
    'granola-sem-gluten': (GRANOLA, 'pesado', 0.060, 14, []),
    # a Tradicional usa os recortes inteiros da janela dela (os mesmos do herói)
    'granola-tradicional': (None, 'pesado', 0, 0, ['caju', 'castanha-do-para', 'amendoa', 'flocos-de-milho', 'flocos-de-milho-2', 'aveia-1', 'aveia-2', 'aveia-3', 'aveia-4']),
    'granola-zero-acucar': (GRANOLA, 'pesado', 0.060, 14, []),
    'granola-select-tradicional': ((0.60, 0.58, 0.88, 0.68), 'pesado', 0.060, 14, []),
    # castanhas e mixes: o pedaço inteiro vem dos recortes reais (a castanha cortada ao meio ficaria falsa;
    # o vidro do pote deixa reflexo nos pedaços). Só entram os ingredientes que estão no rótulo.
    'castanha-de-caju': (None, 'pesado', 0, 0, ['caju']),
    'castanha-do-para': (None, 'pesado', 0, 0, ['castanha-do-para']),
    'mix-de-amendoas': (None, 'pesado', 0, 0, ['caju', 'castanha-do-para', 'amendoa']),
    'mix-de-amendoas-2': (None, 'pesado', 0, 0, ['caju', 'castanha-do-para', 'amendoa']),
    # o óleo de coco é líquido transparente no pote: fica em silêncio (sem matéria caindo)
}
# Tamanho em que cada pedaço é guardado (px do lado maior): o dobro do que aparece na tela
GUARDA = {'pesado': 110, 'plana': 110, 'miudo': 48, 'escorre': 36}


def maior_foto(slug):
    info = IMAGENS[f'pacote-{slug}']
    return Image.open(SITE / f"public/img/pacote-{slug}-{info['larguras'][-1]}.webp").convert('RGB')


def mascara_organica(lado, irregular, semente):
    """Uma forma de torrão: um círculo com a borda ondulada ao acaso, macia (feita 4x maior e reduzida)."""
    rnd = random.Random(semente)
    grande = lado * 4
    ondas = [(k, rnd.uniform(0, irregular) / k ** 0.6, rnd.uniform(0, 2 * math.pi)) for k in range(2, 7)]
    y, x = np.mgrid[0:grande, 0:grande]
    cx = cy = (grande - 1) / 2
    ang = np.arctan2(y - cy, x - cx)
    dist = np.hypot(x - cx, y - cy) / (grande / 2)
    raio = 0.86 + sum(a * np.sin(k * ang + f) for k, a, f in ondas)
    m = Image.fromarray(((dist < raio) * 255).astype(np.uint8))
    return m.filter(ImageFilter.GaussianBlur(3)).resize((lado, lado), Image.LANCZOS)


def pedaco_ruim(rgb, mediana, fundo=None, torrao=False):
    """Recusa pedaço com fundo branco, selo, letra ou reflexo do pote (cor muito longe da matéria),
    com a cor de fundo da embalagem, ou (no torrão de granola) liso demais: só um pedaço de castanha."""
    a = rgb.reshape(-1, 3).astype(int)
    if fundo is not None and np.mean(np.abs(a - fundo).sum(1) < 60) > 0.04:
        return True
    if torrao:
        cinza = rgb.astype(float).mean(2)
        grad = np.hypot(np.diff(cinza, axis=0)[:, :-1], np.diff(cinza, axis=1)[:-1, :])
        if np.mean(grad < 4) > 0.55:
            return True
    brilho = a.max(1); satur = brilho - a.min(1)
    # matéria clara (aveia, farelo) é quase branca: aí só o branco puro do saco conta como fundo
    claro = mediana.max() > 175
    branco = np.mean((brilho > 247) & (satur < 14)) if claro else np.mean((brilho > 205) & (satur < 40))
    longe = np.mean(np.abs(a - mediana).sum(1) > 210)
    return branco > 0.02 or longe > 0.10


def recortar(slug, caixa, comportamento, diametro, quantos):
    foto = maior_foto(slug)
    W, H = foto.size
    x0, y0, x1, y1 = int(caixa[0] * W), int(caixa[1] * H), int(caixa[2] * W), int(caixa[3] * H)
    regiao = np.asarray(foto.crop((x0, y0, x1, y1)))
    mediana = np.median(regiao.reshape(-1, 3), axis=0)
    cor = CORES.get(slug)
    fundo = np.array([int(cor[i:i + 2], 16) for i in (1, 3, 5)]) if cor else None
    if fundo is not None and np.abs(fundo - mediana).sum() < 150:
        fundo = None   # embalagem da mesma cor da matéria (Cacau, Select): a caixa justa é que evita o fundo
    rnd = random.Random(slug)
    feitos, tentativas = [], 0
    irregular = {'pesado': 0.20, 'plana': 0.16, 'miudo': 0.08, 'escorre': 0.10}[comportamento]
    while len(feitos) < quantos and tentativas < 600:
        tentativas += 1
        lado = max(10, int(diametro * W * rnd.uniform(0.75, 1.25)))
        if lado >= x1 - x0 or lado >= y1 - y0:
            break
        px, py = rnd.randint(x0, x1 - lado), rnd.randint(y0, y1 - lado)
        rgb = np.asarray(foto.crop((px, py, px + lado, py + lado)))
        if pedaco_ruim(rgb, mediana, fundo, comportamento == 'pesado'):
            continue
        # a lasca e o floco são mais largos que altos
        forma = mascara_organica(lado, irregular, f'{slug}-{len(feitos)}')
        if comportamento == 'plana':
            forma = forma.resize((lado, int(lado * 0.62))).crop((0, 0, lado, int(lado * 0.62)))
            forma_full = Image.new('L', (lado, lado), 0); forma_full.paste(forma, (0, (lado - forma.height) // 2)); forma = forma_full
        img = Image.fromarray(rgb).convert('RGBA')
        # volume: a borda escurece um pouco (como a sombra própria de um torrão), sem mudar a cor do meio
        borda = np.asarray(forma.filter(ImageFilter.GaussianBlur(lado * 0.08))).astype(float) / 255
        sombra = 0.80 + 0.20 * np.clip(borda * 1.6, 0, 1)
        arr = np.asarray(img).astype(float)
        arr[..., :3] *= sombra[..., None]
        arr[..., 3] = np.asarray(forma)
        img = Image.fromarray(arr.clip(0, 255).astype(np.uint8))
        img = img.crop(img.getbbox())
        img.thumbnail((GUARDA[comportamento], GUARDA[comportamento]), Image.LANCZOS)
        nome = f'{slug}-{len(feitos) + 1}'
        img.save(SAIDA / f'{nome}.webp', quality=88, method=6)
        feitos.append([f'materia/{nome}', img.width, img.height])
    return feitos


def main():
    SAIDA.mkdir(parents=True, exist_ok=True)
    dados = {}
    for slug, (caixa, comportamento, diametro, quantos, reais) in PRODUTOS.items():
        pecas = []
        if caixa:
            existentes = sorted(SAIDA.glob(f'{slug}-*.webp'), key=lambda p: int(p.stem.rsplit('-', 1)[1]))
            if existentes:
                pecas = [[f'materia/{p.stem}', *Image.open(p).size] for p in existentes]
            else:
                pecas = recortar(slug, caixa, comportamento, diametro, quantos)
        for r in reais:
            arq = SITE / f'public/img/pecas/{r}.webp'
            pecas.append([f'pecas/{r}', *Image.open(arq).size])
        dados[slug] = {'comportamento': comportamento, 'pecas': pecas}
        print(f'{slug:30} {comportamento:8} {len(pecas)} pedaços')
    DADOS.write_text(json.dumps(dados, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
