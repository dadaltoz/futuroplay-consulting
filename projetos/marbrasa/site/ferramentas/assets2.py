import json, os, sys
sys.path.insert(0,'/tmp/claude-0/s/445550524274/scratchpad')
from PIL import Image, ImageEnhance, ImageFilter
B='/home/user/futuroplay-consulting/projetos/marbrasa'; F=B+'/raio-x/fotos/'; O=B+'/site/public/img/'
def save(im, nome, larguras, q=78):
    out=[]
    for w in larguras:
        w=min(w,im.width)
        if out and w==out[-1]: continue
        im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(f'{O}{nome}-{w}.webp','WEBP',quality=q,method=5); out.append(w)
    return {'arq':nome,'larguras':out,'w':im.width,'h':im.height}
def fosco(im):
    # o que o polimento tira: brilho, contraste e saturação. Mesma foto, só tratada.
    m=ImageEnhance.Color(im).enhance(0.42)
    m=ImageEnhance.Contrast(m).enhance(0.62)
    m=m.filter(ImageFilter.GaussianBlur(0.8))
    m=Image.blend(m, Image.new('RGB',m.size,(196,200,198)), 0.22)
    return m
M={}
fw=Image.open(F+'2026_07_TEXTURA-FOREST-WAVE.png').convert('RGB')   # 5072x3012
M['heroi']=save(fw,'cenas/forest-wave',(960,1600,2400),q=80)
M['heroi_fosco']=save(fosco(fw),'cenas/forest-wave-fosco',(960,1600,2400),q=74)
# celular: recorte vertical do centro
c=fw.crop((1500,0,1500+1700,3012))
M['heroi_cel']=save(c,'cenas/forest-wave-cel',(600,1000),q=80)
M['heroi_cel_fosco']=save(fosco(c),'cenas/forest-wave-cel-fosco',(600,1000),q=74)
cenas={'crema-close':'2026_03_CLOSE-CREMA.jpeg','green-borealis':'2026_07_TEXTURA-GREEN-BOREALIS.png','wild-forest':'2026_07_TEXTURA-WILD-FOREST.png',
'patio-blocos':'2022_08_IMG_1043.jpg','sede':'2022_10_sedemarbrasa.jpg','frente-lavra':'2024_10_F3VO4lig.png','pedreira-aerea':'2024_04_pedreira.png',
'itagrauna':'2023_04_Marbrasa.Itagrauna.Panorama.Retangular-1-1-1.png','alto-gironda':'2023_04_IMG_9957-1-3-1.jpg','itaguandu':'2022_08_itaguandu.jpg','itagaya':'2022_08_sambra.jpg',
'loft-9':'2026_09_Marbrasa-ARQ-9.jpg','loft-15':'2026_09_Marbrasa-ARQ-15.jpg','loft-16':'2026_09_Marbrasa-ARQ-16.jpg','loft-18':'2026_09_Marbrasa-ARQ-18.jpg',
'feira-chapas':'2026_09_4.png','reserva':'2023_07_7Q6A0144.jpg','mundo':'2022_09_mundo4.png',
'acab-polido':'2023_07_PRETO-SAO-GABRIEL-POLIDO-1.jpg','acab-escovado':'2023_07_GRANITO-PRETO-SAO-GABRIEL-ESCOVADO-1.jpg','acab-flameado':'2023_07_FACHADA-BRANCO-DESIREE-FLAMEADO-1.jpg',
'serv-soleiras':'2023_07_soleiras.png','serv-bancadas':'2023_07_bancadasb.png','serv-pisos':'2023_07_quadrado.png','premio-gazeta':'2022_08_premio.png'}
for k,v in cenas.items():
    if not os.path.exists(F+v): print('falta',k,v); continue
    im=Image.open(F+v)
    im=im.convert('RGBA' if k in('premio-gazeta','mundo') else 'RGB')
    M[k]=save(im,'cenas/'+k,(640,1280,2000))
json.dump(M,open(B+'/site/src/dados/imagens-cenas.json','w'),ensure_ascii=False,indent=0)
print(len(M))
