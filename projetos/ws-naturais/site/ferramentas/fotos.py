#!/usr/bin/env python3
"""Prepara todas as imagens do site em WebP, em várias larguras, e escreve src/dados/imagens.json.
Rode da pasta site/:  python3 ferramentas/fotos.py
- Embalagens: recorta a sobra transparente, mede a cor do pacote e gera 360/720/1200/1800 px (nunca maior que o original).
- Fotos: 640/1280/1920/2560 px (nunca maior que o original).
É idempotente: só refaz o que mudou."""
import json, os, re
from PIL import Image
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(AQUI)
PROJ = os.path.dirname(SITE)
BIB = os.path.join(PROJ, 'raio-x/imagens/biblioteca')
EMB = os.path.join(PROJ, 'raio-x/imagens/embalagens')
AMP = os.path.join(PROJ, 'ampliadas')
POS = os.path.join(PROJ, 'raio-x/imagens/posts')
ILU = os.path.join(PROJ, 'ilustrativas')          # fotos do ChatGPT já ampliadas
SAI = os.path.join(SITE, 'public/img')
os.makedirs(SAI, exist_ok=True)

def primeiro(*caminhos):
    for c in caminhos:
        if os.path.exists(c): return c
    return None

# Melhor arquivo de cada embalagem (o maior que existe, ampliado quando era pequeno)
MELHOR = {
    'granola-tradicional': [f'{AMP}/granola-tradicional.png'],
    'granola-premium': [f'{AMP}/granola-premium.png'],
    'granola-zero-acucar': [f'{AMP}/granola-zero-acucar.png'],
    'granola-active': [f'{AMP}/granola-active.png'],
    'granola-acai': [f'{AMP}/granola-acai.png'],
    'granola-cacau': [f'{BIB}/GRANOLA-250g-Cacau.png'],
    'granola-sem-gluten': [f'{BIB}/Mockup-granola-sem-gluten-nov_2025.png'],
    'granola-com-coco': [f'{BIB}/COCO-CROCANTE-4.png'],
    'castanha-do-para': [f'{AMP}/castanha-do-para.png'],
    'castanha-de-caju': [f'{AMP}/castanha-de-caju.png'],
}

def recorte_fundo_branco(im):
    """Para a única embalagem que veio com fundo branco (Granola Select): tira o branco a partir dos cantos."""
    from scipy.ndimage import label
    a = np.asarray(im.convert('RGB')).astype(int)
    branco = (a.min(axis=2) > 238)
    rotulos, _ = label(branco)
    cantos = {rotulos[0, 0], rotulos[0, -1], rotulos[-1, 0], rotulos[-1, -1]} - {0}
    fundo = np.isin(rotulos, list(cantos))
    alfa = np.where(fundo, 0, 255).astype(np.uint8)
    from scipy.ndimage import binary_erosion, gaussian_filter
    alfa = gaussian_filter(alfa.astype(float), 0.8).clip(0, 255).astype(np.uint8)
    rgba = im.convert('RGBA'); rgba.putalpha(Image.fromarray(alfa)); return rgba

def salvar(im, nome, larguras, qualidade, info):
    feitas = []
    for w in larguras:
        if w > im.width and feitas: break
        w = min(w, im.width)
        destino = f'{SAI}/{nome}-{w}.webp'
        if not os.path.exists(destino):
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(destino, 'WEBP', quality=qualidade, method=6)
        feitas.append(w)
        if w == im.width: break
    info[nome] = {'arq': nome, 'w': im.width, 'h': im.height, 'larguras': sorted(set(feitas))}

def cor_do_pacote(im):
    """Cor do corpo do pacote: a mais frequente numa faixa à esquerda, a meia altura (fora do rótulo branco)."""
    w, h = im.size
    faixa = np.asarray(im.crop((int(w*.06), int(h*.18), int(w*.2), int(h*.42))).convert('RGBA')).reshape(-1, 4)
    faixa = faixa[(faixa[:, 3] > 230) & (faixa[:, :3].min(axis=1) < 225)]
    if len(faixa) == 0: return None
    q = (faixa[:, :3] // 8) * 8
    vals, cont = np.unique(q, axis=0, return_counts=True)
    r, g, b = vals[cont.argmax()] + 4
    return '#%02X%02X%02X' % (r, g, b)

def main():
    info = {}
    produtos = json.load(open(os.path.join(PROJ, 'raio-x/produtos.json')))
    cores = {}
    for p in produtos:
        slug = p['slug']
        fonte = primeiro(*MELHOR.get(slug, []), f'{EMB}/{slug}.png')
        im = Image.open(fonte)
        im = recorte_fundo_branco(im) if im.mode != 'RGBA' else im
        im = im.crop(im.getchannel('A').getbbox())
        cores[slug] = cor_do_pacote(im)
        salvar(im, f'pacote-{slug}', [360, 720, 1200, 1800], 84, info)
        verso = f'{EMB}/{slug}-verso.png'
        if os.path.exists(verso):
            v = Image.open(verso); v = v.crop(v.getchannel('A').getbbox()); salvar(v, f'verso-{slug}', [360, 720, 1200], 84, info)
    # O pacote de 800 g da Tradicional, ampliado, é a "janela" do Início
    g800 = primeiro(f'{AMP}/granola-tradicional-800g.png', f'{BIB}/Granola-Tradicional-800g.png')
    im = Image.open(g800); im = im.crop(im.getchannel('A').getbbox()); salvar(im, 'janela-tradicional-800g', [720, 1400, 2400, 3200], 86, info)

    # Janelas das linhas: o produto de verdade, recortado da janela do pacote oficial (sem rótulo)
    janelas = {
        'acucar-mascavo': (f'{EMB}/acucar-mascavo.png', (.40, .62, .77, .79)),
        'aveia-em-flocos-laminados': (f'{EMB}/aveia-em-flocos-laminados.png', (.40, .60, .79, .78)),
        'granola-sem-gluten': (f'{BIB}/Mockup-granola-sem-gluten-nov_2025.png', (.35, .58, .76, .82)),
    }
    for slug, (c, (x0, y0, x1, y1)) in janelas.items():
        im = Image.open(c).convert('RGBA'); im = im.crop(im.getchannel('A').getbbox()); w, h = im.size
        salvar(im.crop((int(w * x0), int(h * y0), int(w * x1), int(h * y1))).convert('RGB'), f'janela-{slug}', [480, 960], 82, info)

    fotos = {
        'fabrica-aerea': f'{BIB}/WS-aerea.jpg',
        'caminhao': f'{BIB}/Imagem-Caminhao-WS.png',
        'caixa-saudavel': f'{BIB}/BANNER-SITE-EMPRESA-1.png',
        'granolas-amarelo': f'{BIB}/GRANOLAS-1-1.jpg',
        'copinhos-granola': f'{BIB}/IMG_1135.jpg',
        'regencia-surfistas': f'{BIB}/IMG_2721-min.png',
        'regencia-podio': f'{BIB}/IMG_3044-min.png',
        'volta-lagoa-lounge': f'{BIB}/IMG_0833.jpg',
        'volta-lagoa-yoga': f'{BIB}/IMG_1013.jpg',
        'volta-lagoa-ciclistas': f'{BIB}/IMG_0401.jpg',
        'aninha-nazare': f'{BIB}/aninha.yuneskhader.5.jpg',
        'aninha-e-chumbo': f'{BIB}/aninhaechumbo.yuneskhader.png',
        'raizes': f'{BIB}/PROJETO-RAIZES-ENVELOPE-1.jpg',
        'lider-de-mercado': f'{BIB}/WS-Granola-mais-vendida-2.jpeg',
    }
    for nome, c in fotos.items():
        if c and os.path.exists(c): salvar(Image.open(c).convert('RGB'), nome, [640, 1280, 1920, 2560] + ([3840] if nome == 'fabrica-aerea' else []), 78, info)
    # Fotos das receitas e notícias (no máximo o tamanho original)
    for f in sorted(os.listdir(POS)):
        nome = 'post-' + re.sub(r'\.\w+$', '', f)
        salvar(Image.open(os.path.join(POS, f)).convert('RGB'), nome, [640, 1280, 1920], 78, info)
    # Fotos ilustrativas (ChatGPT, ampliadas), quando chegarem
    if os.path.isdir(ILU):
        for f in sorted(os.listdir(ILU)):
            if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                im = Image.open(os.path.join(ILU, f))
                # PNG com fundo transparente (o pacote aberto do herói) mantém a transparência
                im = im.convert('RGBA') if f.lower().endswith('.png') else im.convert('RGB')
                salvar(im, 'ilustrativa-' + re.sub(r'\.\w+$', '', f), [640, 1280, 1920, 2560], 80, info)
    # Selo e logo oficiais
    for nome, c in [('logo', f'{BIB}/logo.png'), ('logo-claro', f'{BIB}/logo_alt.png'), ('selo-ws', f'{BIB}/ico.png')]:
        im = Image.open(c).convert('RGBA'); im = im.crop(im.getchannel('A').getbbox())
        destino = f'{SAI}/{nome}.png'; im.save(destino, optimize=True); info[nome] = {'arq': nome, 'w': im.width, 'h': im.height, 'png': True}
    json.dump(info, open(os.path.join(SITE, 'src/dados/imagens.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(cores, open(os.path.join(SITE, 'src/dados/cores-medidas.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(info), 'imagens;', cores)

if __name__ == '__main__': main()
