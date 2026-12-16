# Converte as fotos usadas no site para webp, em larguras 640/1280/1920/3840 (nunca acima do original).
# Grava public/img/medidas.json com a largura e a altura de cada uma (o gerador usa para nunca esticar foto).
# Rode de dentro da pasta site:  python3 brutos/preparar_imagens.py
import json, os
from PIL import Image
R = '../raio-x/imagens/'
A = 'brutos/ampliadas/'
fotos = {
  # nome no site : arquivo de origem   (A = ampliada no Nim, R = original do site antigo)
  'olho-cor': A+'cafe-es.jpg', 'olho-jacu': 'brutos/olho-jacu.jpg',
  'jacu-mata': A+'jacu-passaro-cafe.jpg', 'jacu-papel': A+'jacu-bird2.jpg'  # cortar 26% da esquerda (faixa GALERIA),
  'terreiro': A+'cafe-secando-pedra-azul.jpg', 'colheita-balde': A+'cafe-torrado.jpg',
  'maos-cereja': A+'da-terra-para-o-mundo.jpg', 'casa-salao': A+'casa-sloper2.jpg',
  'expresso': A+'cafe-expresso.jpg', 'henrique-lavoura': A+'henrique-sloper.jpg',
  'pedra-azul': A+'fazenda-organica-pedra-azul.jpg',  # cortar 19% de cima (faixa GALERIA)
  'casa-lagoa': A+'casa-sloper-fazenda.jpg',
  'cafe-amarelo': A+'cafe-amarelo.jpg',
  'olivar-1962': R+'10_1962.png', 'henrique-1996': R+'10_1996.png', 'jacu-2006': R+'10_2006.png',
  'mao-cerejas': R+'10_Mask-group.png', 'serra-drone': R+'10_blog-scaled.jpg', 'drone-fazenda': R+'09_bg-hero.png',
  'cerejas-mao': R+'10_cafe-especial-biodinamico.jpg', 'cerejas-galho': R+'10_cafe-sustentabilidade-fazenda-camcoim.jpg',
  'casa-pedra': R+'10_casa-pedra-azul-sloper-2048x1366.jpg', 'casa-fachada': R+'10_casa-sloper-1-2048x1366.jpg',
  'casa-varanda': R+'10_casa-sloper-4.jpg', 'casa-interna': R+'10_casa-sloper-parte-interna.jpg',
  'jacu-escultura': R+'10_coffe-jacu.jpg', 'cup-of-excellence': R+'10_cup-of-excelence-henrique-sloper.jpg',
  'terreiro-maos': R+'10_fazenda-camocim-seca-cafe.jpg', 'henrique-jacu': R+'10_henrique-sloper-jacu-bird-fazenda-camocim.jpg',
  'jacu-pacote-mesa': R+'10_jacu-bird-cafe-especial.jpg', 'jacu-galho': R+'10_jacu-coffe-camcoim-organic.jpg',
  'jacu-coado': R+'10_Cafe-do-Jacu.png', 'eventos': R+'10_locacao-eventos-casa-sloper.jpg',
  'medicao': R+'10_medicao-fazenda-camocim.jpg', 'premio-sustentavel': R+'10_premio-fazenda-sustentavel.jpg',
  'terraco': R+'10_terraco-camocim-organic.jpg', 'xicara': R+'10_xicara-cafe-2048x1389.jpg',
  'andrew-barnett': R+'11_andrew_barnett.jpg', 'biodinamicos': R+'11_biodinamicos.jpg', 'dryelle': R+'11_dryelle.jpg',
  'henrique-retrato': R+'11_henrique-sloper.jpg', 'equipe-terreiro': R+'12_Screenshot-2025-12-10-101332.png',
  'relatorio-2025': R+'03_capa_base_relatorio_2025-2026.png', 'relatorio-2024': R+'11_report_jacu-1.png',
}
produtos = {k: 'brutos/recortes/'+k+'.png' for k in ['jacu-lata','camocim','casa-sloper','cascara','geleia','icatu','jacu-100g','mel','microlote','moka']}
marca = {'logo-branco': R+'09_logo.png', 'logo-preto': R+'09_logo-dark.png', 'jacu-traco': R+'10_Vector.png',
  'selos-1': R+'10_Group-39.png', 'selos-2': R+'10_Group-40.png', 'jacubird-marca': R+'11_fazenda_camocim.jpg',
  'selo-ibd': R+'10_1999.png', 'selo-roc': R+'10_ROC_SELO_SILVER-2.png', 'selo-demeter': R+'10_demeter.png',
  'selo-fairtrade': R+'10_fair-trade-certifidec.jpg', 'selo-bsca': R+'10_image-19.png', 'selo-coe': R+'10_image-21.png',
  'selo-renaissance': R+'10_image-22.png'}
medidas = {}
def gravar(pasta, nome, origem, larguras=(640, 1280, 1920, 3840), q=82):
    im = Image.open(origem)
    im = im.convert('RGBA') if im.mode in ('RGBA', 'P', 'LA') else im.convert('RGB')
    w, h = im.size; os.makedirs(pasta, exist_ok=True)
    feitas = []
    for L in larguras:
        if L >= w: L = w
        if L in feitas: continue
        r = im if L == w else im.resize((L, round(h * L / w)), Image.LANCZOS)
        r.save(f'{pasta}/{nome}-{L}.webp', quality=q, method=6); feitas.append(L)
        if L == w: break
    medidas[nome] = {'w': w, 'h': h, 'larguras': feitas, 'pasta': pasta.replace('public/', '')}
for n, o in fotos.items(): gravar('public/img/fotos', n, o)
for n, o in produtos.items(): gravar('public/img/produtos', n, o, (480, 960, 1400), 88)
for n, o in marca.items(): gravar('public/img/marca', n, o, (400, 1240), 90)
# miniaturas da loja (originais 500x630) para o catálogo
for f in sorted(os.listdir(R+'loja')):
    gravar('public/img/loja', f.rsplit('-', 1)[0], R+'loja/'+f, (500,), 84)
json.dump(medidas, open('public/img/medidas.json', 'w'), indent=0)
print(len(medidas), 'imagens')
