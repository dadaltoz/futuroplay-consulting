import json, os
from PIL import Image
B='/home/user/futuroplay-consulting/projetos/marbrasa'; F=B+'/raio-x/fotos/'; O=B+'/site/public/img/obras/'
os.makedirs(O,exist_ok=True)
obras=[('Conartes (BH)',['2023_07_BRANCO-CLASSICO-1-1.jpg','2023_07_BRANCO-CACHOEIRO-2-1.jpg']),
('Ed. Rondon',['2023_07_GRANITO-PRETO-SAO-GABRIEL-ESCOVADO-1.jpg']),
('Ed. Salvador Dalí',['2023_07_FACHADA-BRANCO-DESIREE-FLAMEADO-1.jpg','2023_07_AREA-GOURMET-PRETO-SAO-GABRIEL-ESCOVADO-1.jpg']),
('Studio Noventa',['2023_07_image00001-1.jpeg','2023_07_image00002-1.jpeg']),
('Showroom Marbrasa',['2024_10_MAR_8899.jpg','2024_10_MAR_8933.jpg','2024_10_MAR_8969.jpg']),
('Ed. Julia (BH)',['2023_07_01.jpeg','2023_07_055.jpeg']),
('HM Mármores',['2023_07_Sem-titulo22.jpg','2023_07_Sem-titulo.jpg']),
('Hotel Sesc Ilha do Boi',['2023_07_PRETO-SAO-GABRIEL-MARMORE-CLASSICO-E-IPANEMA.png']),
('Studio Fernando Zuculotto e Rodrigo Silveira',['2023_07_3.jpg','2023_07_1.jpg']),
('Itur Fly Center',['2024_10_6527.jun24.camilasantos.fot_.jpg','2024_10_6643.jun24.camilasantos.fot_.jpg']),
('Adame Clinic',['2025_08_9188.jul24.camilasantos.fot_.jpg','2025_08_9242.jul24.camilasantos.fot_.jpg','2025_08_3444.LucasPianes2.caiocesar.archphoto.jpg']),
('Hakken',['2025_08_WhatsApp-Image-2025-07-16-at-10.21.30-1.jpeg','2025_08_WhatsApp-Image-2025-07-16-at-10.21.32.jpeg']),
('Zenith',['2025_08_WhatsApp-Image-2025-07-16-at-10.24.52.jpeg','2025_08_WhatsApp-Image-2025-07-16-at-10.24.53.jpeg']),
('Clinic Conceito',['2025_11_1.jpeg','2025_11_3.jpeg']),
('Gravo Graph Joias',['2025_11_3082.LucasPianes.caiocesar.archphoto.jpg','2025_11_3121.LucasPianes.caiocesar.archphoto.jpg'])]
res=[]
for i,(nome,fs) in enumerate(obras):
    fotos=[]
    for j,f in enumerate(fs):
        if not os.path.exists(F+f):
            alt=[k for k in os.listdir(F) if k.startswith(f.rsplit('.',1)[0])]
            if not alt: print('falta',f); continue
            f=alt[0]
        im=Image.open(F+f).convert('RGB'); out=[]
        for w in (640,1280):
            w=min(w,im.width)
            if out and w==out[-1]: continue
            im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(f'{O}{i:02d}-{j}-{w}.webp','WEBP',quality=76,method=5); out.append(w)
        fotos.append({'arq':f'obras/{i:02d}-{j}','larguras':out,'w':im.width,'h':im.height})
    res.append({'nome':nome,'fotos':fotos})
json.dump(res,open(B+'/site/src/dados/obras.json','w'),ensure_ascii=False)
print([ (r['nome'],len(r['fotos'])) for r in res])
