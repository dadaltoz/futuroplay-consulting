# Gera os WebP do site a partir das fotos do raio-x (nunca amplia)
import json, os, re, sys
from PIL import Image, ImageEnhance, ImageFilter
B='/home/user/futuroplay-consulting/projetos/marbrasa'
F=B+'/raio-x/fotos/'; O=B+'/site/public/img/'
os.makedirs(O,exist_ok=True)
def loc(url): return url.split('uploads/')[-1].replace('/','_')
def save(src, nome, larguras=(640,1280,2000), q=78, crop=None, im=None):
    im = im or Image.open(F+src).convert('RGB')
    if crop: im=im.crop(crop)
    out=[]
    for w in larguras:
        if w>im.width: w=im.width
        if out and w==out[-1]: continue
        h=round(im.height*w/im.width)
        im.resize((w,h),Image.LANCZOS).save(f'{O}{nome}-{w}.webp','WEBP',quality=q,method=5)
        out.append(w)
    return {'arq':nome,'larguras':out,'w':im.width,'h':im.height}
mapa={}
p=json.load(open(B+'/raio-x/pedras.json'))
for x in p:
    s=x['slug']; t=loc(x['textura'])
    d={'chapa':save(t,f'pedras/{s}-chapa',(480,960,1600))} if False else None
os.makedirs(O+'pedras',exist_ok=True); os.makedirs(O+'amb',exist_ok=True); os.makedirs(O+'cenas',exist_ok=True); os.makedirs(O+'obras',exist_ok=True)
for x in p:
    s=x['slug']
    m={'chapa':save(loc(x['textura']),f'pedras/{s}',(480,960,1600))}
    ambs=[]
    for i,a in enumerate([a for a in x['ambientes'] if not any(k in a for k in ['icomarbrasa','ico-marbrasa','premio','logo'])]):
        if not os.path.exists(F+loc(a)): continue
        ambs.append(save(loc(a),f'amb/{s}-{i}',(640,1280,2000)))
    m['amb']=ambs; mapa[s]=m
json.dump(mapa,open(B+'/site/src/dados/imagens-pedras.json','w'),ensure_ascii=False)
print('pedras ok',sum(len(v['amb']) for v in mapa.values()))
