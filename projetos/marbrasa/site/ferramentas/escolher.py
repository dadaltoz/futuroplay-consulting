"""Gera a seção "Escolha a sua pedra" do Início (regra 9: o fim é a escolha).
Lê src/dados/pedras.json e as fotos reais das chapas, mede a cor de cada chapa
(mediana dos pixels) e escreve:
  - src/secoes/escolher/cores.json  (a cor medida de cada pedra, para pintar o fundo)
  - o HTML da seção, entre os marcadores <!--escolher--> e <!--/escolher--> do index.html
Rodar de dentro da pasta site:  python3 ferramentas/escolher.py
"""
import json, html, re
from pathlib import Path
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
pedras = json.loads((SITE / 'src/dados/pedras.json').read_text())

# Ordem das famílias e o texto de cada uma: os mesmos do site (vêm do site antigo)
FAMILIAS = [
    ('Granito', 'granitos', 'Granitos', 'Os granitos da Marbrasa se destacam pela alta resistência, sendo ideais para aplicações que exigem durabilidade sem abrir mão da elegância.'),
    ('Mármore', 'marmores', 'Mármores', 'Veios delicados. Segundo as fichas, oito deles vêm da pedreira Alto Gironda, em Cachoeiro de Itapemirim, e cinco são translúcidos.'),
    ('Quartzito', 'quartzitos', 'Quartzitos', 'Nas fichas publicadas (7 de 11): absorção de água muito baixa e resistência à abrasão muito alta. Indicados até para pavimentos de alto tráfego.'),
]

def cor_medida(caminho):
    """Mediana de cada canal: a cor que a chapa 'é' de longe, sem o brilho dos veios."""
    im = Image.open(caminho).convert('RGB').resize((96, 60))
    px = list(im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata())
    med = [sorted(c[i] for c in px)[len(px) // 2] for i in range(3)]
    return '#%02x%02x%02x' % tuple(med)

def luminancia(hexa):
    r, g, b = (int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)

def contraste(a, b):
    la, lb = sorted((luminancia(a), luminancia(b)), reverse=True)
    return (la + .05) / (lb + .05)

def fundo_legivel(cor):
    """O fundo é a cor da chapa. Se nem o texto claro nem o escuro passam de 4,5:1 (tons médios),
    a cor escurece aos poucos na direção do Preto São Gabriel até o texto claro passar."""
    GIZ, GRAFITE, PRETO = '#ECEBEE', '#141416', (15, 15, 18)
    if contraste(cor, GRAFITE) >= 4.5 and luminancia(cor) > .3:
        return cor, True
    r, g, b = (int(cor[i:i + 2], 16) for i in (1, 3, 5))
    for k in range(0, 101, 5):
        mix = tuple(round(c * (1 - k / 100) + p * k / 100) for c, p in zip((r, g, b), PRETO))
        h = '#%02x%02x%02x' % mix
        if contraste(h, GIZ) >= 4.5:
            return h, False
    return '#0f0f12', False

cores, itens, n = {}, [], 0
for tipo, chave, nome_fam, texto_fam in FAMILIAS:
    grupo = [p for p in pedras if p['tipo'] == tipo]
    itens.append(f'''      <li class="escolher__familia" data-familia="{chave}">
        <h3>{nome_fam} <span class="num">{len(grupo)} pedras</span></h3>
        <p>{html.escape(texto_fam)}</p>
        <ul class="escolher__chapas">''')
    for p in grupo:
        c = p['img']['chapa']
        arq, larg = c['arq'], c['larguras']
        menor = f"/img/{arq}-{larg[0]}.webp"
        maior = f"/img/{arq}-{larg[-1]}.webp"
        cor = cor_medida(SITE / 'public' / menor.lstrip('/'))
        fundo, clara = fundo_legivel(cor)
        cores[p['slug']] = {'cor': cor, 'fundo': fundo, 'clara': clara}
        origem = p['origem']   # vazio quando a ficha não diz: a tela mostra só o tipo
        srcset = ', '.join(f"/img/{arq}-{w}.webp {w}w" for w in larg)
        itens.append(f'''          <li class="escolher__chapa" data-slug="{p['slug']}" data-n="{n}" style="--cor:{cor}">
            <a href="/pedras.html#{p['slug']}">
              <img src="{menor}" srcset="{srcset}" sizes="(max-width:699px) 70vw, 22vw" alt="Chapa de {html.escape(p['nome'])}" width="{c['w']}" height="{c['h']}" loading="lazy" decoding="async">
              <span class="escolher__nome"><b>{html.escape(p['nome'])}</b> <span>{tipo}</span></span>
              <span class="escolher__origem etiqueta">{html.escape(origem)}</span>
            </a>
          </li>''')
        n += 1
    itens.append('        </ul>\n      </li>')

secao = f'''<!--escolher-->
  <!-- Escolher: o fim do Início é a escolha (regra 9). As 27 chapas reais num arco;
       a da frente pinta o fundo com a cor medida dela. Sem JS, celular estreito ou movimento
       reduzido: as três famílias em lista, com as chapas em fileira. -->
  <section class="escolher" data-escolher aria-labelledby="t-escolher">
    <div class="escolher__palco">
      <header class="escolher__cabeca">
        <h2 id="t-escolher">Escolha a sua pedra.</h2>
        <p class="apoio">Três famílias, das rochas clássicas às exóticas.</p>
        <p class="escolher__dica apoio" data-dica-fileira>Deslize as chapas de lado. Toque numa para ver a ficha.</p>
        <p class="escolher__dica apoio" data-dica-arco hidden>Role para girar as chapas. Clique numa para ver a ficha.</p>
      </header>
      <ol class="escolher__familias">
{chr(10).join(itens)}
      </ol>
      <div class="escolher__frente" data-frente aria-live="polite" hidden></div>
    </div>
  </section>
<!--/escolher-->'''

(SITE / 'src/secoes/escolher/cores.json').write_text(json.dumps(cores, ensure_ascii=False, indent=1))
idx = SITE / 'index.html'
t = idx.read_text()
if '<!--escolher-->' in t:
    t = re.sub(r'<!--escolher-->.*?<!--/escolher-->', lambda m: secao, t, flags=re.S)
else:
    raise SystemExit('Ponha os marcadores <!--escolher--><!--/escolher--> no index.html antes de rodar.')
idx.write_text(t)
print(n, 'chapas;', sum(v['clara'] for v in cores.values()), 'claras')
