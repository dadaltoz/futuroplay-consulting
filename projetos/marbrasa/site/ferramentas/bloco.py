"""Põe a abertura "o bloco" no Início, quando as duas fotos do ChatGPT chegarem.
Entram (pasta projetos/marbrasa/cenas-ia/):
  forest-wave-bloco.jpg         o bloco inteiro (estado 1)
  forest-wave-bloco-aberto.jpg  o mesmo bloco aberto em chapas (estado 2)
Faz:
  - as versões WebP em 960, 1600 e 2560 px em public/img/cenas/
  - a seção entre os marcadores <!--bloco--> e <!--/bloco--> do index.html
  - o título "Do bloco ao projeto." passa do tear para o bloco (o tear ganha um h2)
Medidas que dependem da foto (onde fica a face do bloco, a chapa da frente e as legendas)
vão no topo deste arquivo, em porcentagem da imagem. Confira no print e ajuste.
Rodar de dentro da pasta site:  python3 ferramentas/bloco.py  [pasta-das-fotos]
"""
import sys, re
from pathlib import Path
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
FOTOS = Path(sys.argv[1]) if len(sys.argv) > 1 else SITE.parent / 'cenas-ia'

# ---- medidas na foto (em %), conferidas no print ----
# medidas na foto do ChatGPT de 18/12/2026 (1672 x 941): face da frente de x 600 a 1450 e y 245 a 815
FACE = dict(x0='36%', x1='87%', y0='26%', y1='87%')   # a face serrada do bloco, onde os fios descem
FRENTE = '63% 56%'                                     # centro da chapa da frente na foto aberta
LEG1 = ('58%', '9%')                                   # legenda do bloco (x, y), acima do bloco
LEG2 = ('36%', '91%')                                  # legenda das chapas, embaixo delas

def webp(origem, nome):
    im = Image.open(origem).convert('RGB')
    saida = []
    for w in (960, 1600, 2560):
        if w > im.width: w = im.width
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(SITE / f'public/img/cenas/{nome}-{w}.webp', quality=82, method=6)
        saida.append(w)
    return sorted(set(saida)), im.size

larg1, (W, H) = webp(FOTOS / 'forest-wave-bloco.jpg', 'forest-wave-bloco')
larg2, _ = webp(FOTOS / 'forest-wave-bloco-aberto.jpg', 'forest-wave-bloco-aberto')
srcset = lambda nome, ls: ', '.join(f'/img/cenas/{nome}-{w}.webp {w}w' for w in ls)

secao = f'''<!--bloco-->
  <!-- O bloco: a Forest Wave conduz a descida (regra 9). Inteiro → o fio corta → aberto em
       chapas → a chapa da frente cresce e vira a chapa do tear, logo abaixo.
       As duas fotos do bloco são ilustrativas: geradas a partir da foto real da chapa. -->
  <section class="bloco-abre" data-bloco-abre data-frente="{FRENTE}" aria-labelledby="titulo-inicio"
    style="--face-x0:{FACE['x0']};--face-x1:{FACE['x1']};--face-y0:{FACE['y0']};--face-y1:{FACE['y1']};--leg1-x:{LEG1[0]};--leg1-y:{LEG1[1]};--leg2-x:{LEG2[0]};--leg2-y:{LEG2[1]}">
    <div class="bloco-abre__palco">
      <div class="bloco-abre__camada bloco-abre__inteiro">
        <img src="/img/cenas/forest-wave-bloco-{larg1[1]}.webp" srcset="{srcset('forest-wave-bloco', larg1)}" sizes="100vw" alt="Bloco bruto de quartzito Forest Wave" width="{W}" height="{H}" fetchpriority="high">
      </div>
      <div class="bloco-abre__camada bloco-abre__aberto">
        <img src="/img/cenas/forest-wave-bloco-aberto-{larg2[1]}.webp" srcset="{srcset('forest-wave-bloco-aberto', larg2)}" sizes="100vw" alt="O mesmo bloco de Forest Wave aberto em chapas" width="{W}" height="{H}" decoding="async">
      </div>
      <div class="bloco-abre__camada bloco-abre__chapa" aria-hidden="true">
        <picture>
          <source media="(max-width:699px)" srcset="/img/cenas/forest-wave-cel-fosco-600.webp 600w, /img/cenas/forest-wave-cel-fosco-1000.webp 1000w" sizes="100vw">
          <img src="/img/cenas/forest-wave-fosco-1600.webp" srcset="/img/cenas/forest-wave-fosco-960.webp 960w, /img/cenas/forest-wave-fosco-1600.webp 1600w, /img/cenas/forest-wave-fosco-2400.webp 2400w" sizes="100vw" alt="" width="5072" height="3012" decoding="async">
        </picture>
      </div>
      <div class="bloco-abre__sombra" aria-hidden="true"></div>
      <!-- o mapa tem o mesmo tamanho e corte da foto na tela: o que vai nele usa medidas da foto -->
      <div class="bloco-abre__mapa" style="--proporcao:{W / H:.4f}">
        <div class="bloco-abre__fios" aria-hidden="true"></div>
        <p class="bloco-abre__legenda bloco-abre__legenda--1 etiqueta">Bloco de quartzito Forest Wave · pedreira exclusiva, Bahia</p>
        <p class="bloco-abre__legenda bloco-abre__legenda--2 etiqueta">Beneficiamento: o bloco vira chapas</p>
      </div>
      <div class="bloco-abre__texto">
        <h1 id="titulo-inicio">Do bloco ao projeto.</h1>
        <p>Mármores, granitos e quartzitos de pedreiras exclusivas, há 57 anos.</p>
      </div>
      <p class="bloco-abre__nota etiqueta">Imagens ilustrativas, feitas a partir da chapa real.</p>
    </div>
  </section>
<!--/bloco-->'''

idx = SITE / 'index.html'
t = idx.read_text()
t = re.sub(r'<!--bloco-->.*?<!--/bloco-->', lambda m: secao, t, flags=re.S)
# o tear deixa de ter o h1 (o título agora abre o bloco)
t = t.replace('''<section class="tear" data-tear aria-labelledby="titulo-inicio">''', '''<section class="tear" data-tear aria-labelledby="t-tear">''')
t = re.sub(r'<h1 id="titulo-inicio">Do bloco ao projeto.</h1>\s*<p>Mármores, granitos e quartzitos de pedreiras exclusivas, há 57 anos.</p>\s*(<div class="tear__botoes">)',
           r'<h2 id="t-tear">A chapa da frente.</h2>\n      <p>O símbolo da Marbrasa já está polido nela. O resto é com você.</p>\n      \1', t)
# a imagem mais importante da primeira tela passa a ser o bloco
t = re.sub(r'<link rel="preload" as="image" href="/img/cenas/forest-wave-fosco-1600.webp"[^>]*>',
           f'<link rel="preload" as="image" href="/img/cenas/forest-wave-bloco-{larg1[1]}.webp" imagesrcset="{srcset("forest-wave-bloco", larg1)}" imagesizes="100vw">', t)
t = re.sub(r'<link rel="preload" as="image" href="/img/cenas/forest-wave-cel-fosco-1000.webp"[^>]*>\n', '', t)
idx.write_text(t)
print('bloco no Início:', W, 'x', H, '·', larg1, larg2)
