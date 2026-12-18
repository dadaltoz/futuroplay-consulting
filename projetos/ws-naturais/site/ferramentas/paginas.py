#!/usr/bin/env python3
"""Gera as páginas que saem dos dados do site antigo. Rode da pasta site/ (o `npm run build` já roda):
    python3 ferramentas/paginas.py

Lê:  ../raio-x/produtos.json, ../raio-x/produtos-pagina.json (porção do rótulo), ../raio-x/posts.json
Escreve:
  src/dados/produtos.json      dados limpos para o comparador e os filtros (JS)
  produtos/<slug>.html         31 fichas
  receitas/<slug>.html         11 receitas
  noticias/<slug>.html         12 notícias
  produtos.html, receitas.html, noticias.html   as três abas de lista
  src/partes/*.html            pedaços que o index.html e a a-ws.html incluem com <!--parte:nome-->

Nenhum texto é inventado: tudo sai do raio-x. Onde o site antigo não tem o dado, a página não mostra o campo.
"""
import json, os, re, html, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(AQUI)
PROJ = os.path.dirname(SITE)
RX = os.path.join(PROJ, 'raio-x')

def ler(nome):
    with open(os.path.join(RX, nome), encoding='utf8') as f: return json.load(f)

def gravar(caminho, texto):
    caminho = os.path.join(SITE, caminho)
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    with open(caminho, 'w', encoding='utf8') as f: f.write(texto)

e = lambda s: html.escape(str(s or ''), quote=True)   # escapa texto para HTML

def sem_acento(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')

def limpar(t):
    """Tira espaços estranhos e os emojis de marcador que o site antigo usa (➡️ 🛒 🥄)."""
    t = (t or '').replace('\xa0', ' ').replace('&nbsp;', ' ')
    t = re.sub(r'[\u2700-\u27BF\U0001F300-\U0001FAFF\uFE0F\u2B05-\u2B07\u2190-\u21FF]', '', t)
    return re.sub(r'[ \t]+', ' ', t).strip()

def paragrafos(t):
    return [p for p in (limpar(x) for x in (t or '').split('\n')) if p]

# Palavras que a pessoa digita na busca para o que o selo diz (só sinônimo do selo que o produto TEM)
SINONIMOS_SELO = {'Zero Adição Açúcar': 'sem acucar zero acucar sem adicao de acucar', 'Sem Glúten': 'sem gluten', 'Vegano': 'vegana vegetariano',
                  'Fonte de Fibras': 'fibra fibras', 'Livre de Gordura Trans': 'sem gordura trans'}
def sinonimos_dos_selos(selos):
    return ' '.join(SINONIMOS_SELO.get(x, '') for x in selos)

def quebrar_longos(lista, maximo=45):
    """Parágrafo com mais de 45 palavras vira dois, no fim da frase mais perto do meio.
    O texto continua o do site antigo, palavra por palavra; só a quebra de parágrafo muda (leitura no celular)."""
    saida = []
    for p in lista:
        frases = re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ú“"])', p)
        if len(p.split()) <= maximo or len(frases) < 2:
            saida.append(p); continue
        total, conta, corte = len(p.split()), 0, 1
        for i, f in enumerate(frases[:-1], 1):
            conta += len(f.split())
            if abs(conta - total / 2) < abs(sum(len(x.split()) for x in frases[:corte]) - total / 2): corte = i
        saida += quebrar_longos([' '.join(frases[:corte])], maximo) + quebrar_longos([' '.join(frases[corte:])], maximo)
    return saida

# ---------------------------------------------------------------- nomes de vitrine
# Nome da embalagem dividido em "nome" (letra pesada) e "variante" (cursiva, como no pacote).
# Escrito à mão a partir do nome oficial; a ordem das palavras é a mesma.
NOMES = {
    'granola-tradicional': ('Granola', 'Tradicional'), 'granola-premium': ('Granola', 'Premium'),
    'granola-zero-acucar': ('Granola', 'Zero Açúcar'), 'granola-com-coco': ('Granola', 'Coco'),
    'granola-sem-gluten': ('Granola', 'Sem Glúten'), 'granola-active': ('Granola', 'Active'),
    'granola-acai': ('Granola', '+ Açaí'), 'granola-cacau': ('Granola', 'Cacau'),
    'granola-select-tradicional': ('Granola Select', 'Tradicional'),
    'chips-de-coco-zero-acucar': ('Chips de Coco', 'Zero Adição de Açúcar'),
    'chips-de-coco-cacau': ('Chips de Coco', 'Cacau'), 'chips-de-coco-canela': ('Chips de Coco', 'Canela'),
    'coco-crocante': ('Coco', 'Crocante'), 'oleo-de-coco': ('Óleo de Coco', ''),
    'mix-de-amendoas': ('Mix de Amêndoas', ''), 'mix-de-amendoas-2': ('Mix de Amêndoas', 'com Cranberry'),
    'castanha-do-para': ('Castanha', 'do Pará'), 'castanha-de-caju': ('Castanha', 'de Caju'),
    'aveia-em-flocos-laminados': ('Aveia em Flocos', 'Laminados'), 'aveia-em-flocos-finos': ('Aveia em Flocos', 'Finos'),
    'farelo-de-aveia': ('Farelo de Aveia', ''), 'farinha-de-aveia': ('Farinha de Aveia', ''),
    'farinha-de-linhaca-marrom': ('Farinha de Linhaça', 'Marrom'), 'farinha-de-linhaca-dourada': ('Farinha de Linhaça', 'Dourada'),
    'linhaca-marrom': ('Linhaça', 'Marrom'), 'linhaca-dourada': ('Linhaça', 'Dourada'),
    'semente-de-chia': ('Semente', 'de Chia'), 'semente-de-girassol': ('Semente', 'de Girassol'),
    'proteina-de-soja': ('Proteína de Soja', ''),
    'acucar-mascavo': ('Açúcar', 'Mascavo'), 'acucar-demerara': ('Açúcar', 'Demerara'),
}
# Cor do corpo de cada pacote, medida no arquivo oficial (amostra no corpo, conferida a olho no print de todos os pacotes).
CORES = {
    'acucar-demerara': '#136E08', 'acucar-mascavo': '#311B09', 'aveia-em-flocos-finos': '#006F9F',
    'aveia-em-flocos-laminados': '#23617E', 'castanha-de-caju': '#8A682A', 'castanha-do-para': '#6E5326',
    'chips-de-coco-cacau': '#894208', 'chips-de-coco-canela': '#D9B500', 'chips-de-coco-zero-acucar': '#008EC3',
    'coco-crocante': '#793D1D', 'farelo-de-aveia': '#E58F3F', 'farinha-de-aveia': '#264828',
    'farinha-de-linhaca-dourada': '#B33404', 'farinha-de-linhaca-marrom': '#4E1F0B', 'granola-acai': '#7E3F82',
    'granola-active': '#00393A', 'granola-cacau': '#361105', 'granola-com-coco': '#2D3D1F',
    'granola-premium': '#1A1A1A', 'granola-select-tradicional': '#9C8448', 'granola-sem-gluten': '#540F0C',
    'granola-tradicional': '#002150', 'granola-zero-acucar': '#0087B0', 'linhaca-dourada': '#A0803E',
    'linhaca-marrom': '#B50D34', 'mix-de-amendoas-2': '#8E2B2E', 'mix-de-amendoas': '#3C3C3C',
    'oleo-de-coco': '#7E5F48', 'proteina-de-soja': '#009079', 'semente-de-chia': '#ED3C3A',
    'semente-de-girassol': '#EE9800',
}
# As linhas e os textos delas, copiados da aba Produtos do site antigo
LINHAS = [
    ('granolas', 'Granolas', 'Granolas crocantes e nutritivas, produzidas a partir de cereais nobres e com aquele sabor especial da nossa receita caseira.'),
    ('sem-gluten', 'Sem glúten', 'Conheça nossos produtos da linha sem glúten.'),
    ('cereais-e-farinhas', 'Cereais e Farinhas', 'Confira o que há de melhor nesse grupo de alimentos que constitui a base de uma dieta mais saudável.'),
    ('amendoas', 'Amêndoas', 'Além de deliciosas, as amêndoas são uma excelente fonte de “gorduras boas”, aquelas que ajudam a proteger o coração.'),
    ('coco', 'Coco', 'Extremamente versátil, o coco faz parte do cotidiano das pessoas há muitas gerações. Conheça a linha de produtos que a WS Naturais preparou para você.'),
    ('acucar-mascavo', 'Açúcar Mascavo', 'Sem aditivos químicos e livre do processo de refino, é uma ótima alternativa para quem busca uma alimentação mais natural.'),
]
LINHA_POR_NOME = {sem_acento(n): s for s, n, _ in LINHAS}
# Selos na ordem em que aparecem nos filtros; os três com desenho oficial usam o desenho
SELOS = ['Vegano', 'Sem Glúten', 'Zero Adição Açúcar', 'Fonte de Fibras', 'Low Carb', 'Assado', 'Livre de Gordura Trans']
DESENHO_SELO = {'Fonte de Fibras': 'selo-fonte-de-fibras', 'Low Carb': 'selo-low-carb', 'Zero Adição Açúcar': 'selo-zero-adicao-acucar'}
slug_selo = lambda s: re.sub(r'[^a-z0-9]+', '-', sem_acento(s)).strip('-')
# A ordem da vitrine: granolas primeiro (o carro-chefe), depois as outras linhas
ORDEM = ['granola-tradicional', 'granola-zero-acucar', 'granola-premium', 'granola-cacau', 'granola-com-coco', 'granola-active',
         'granola-acai', 'granola-sem-gluten', 'granola-select-tradicional',
         'chips-de-coco-zero-acucar', 'chips-de-coco-cacau', 'chips-de-coco-canela', 'coco-crocante', 'oleo-de-coco',
         'mix-de-amendoas', 'mix-de-amendoas-2', 'castanha-do-para', 'castanha-de-caju',
         'aveia-em-flocos-laminados', 'aveia-em-flocos-finos', 'farelo-de-aveia', 'farinha-de-aveia',
         'farinha-de-linhaca-dourada', 'farinha-de-linhaca-marrom', 'linhaca-dourada', 'linhaca-marrom',
         'semente-de-chia', 'semente-de-girassol', 'proteina-de-soja', 'acucar-mascavo', 'acucar-demerara']
# As 9 granolas da fileira do Início, na ordem da vitrine
FILEIRA = ORDEM[:9]

# Receita → produto: palavras que a própria receita usa (só liga quando o texto cita o produto)
PALAVRAS_PRODUTO = [
    ('granola zero acucar', 'granola-zero-acucar'), ('granola zero adicao de acucar', 'granola-zero-acucar'),
    ('granola de cacau', 'granola-cacau'), ('granola cacau', 'granola-cacau'), ('granola + coco', 'granola-com-coco'),
    ('chips de coco', 'chips-de-coco-zero-acucar'), ('farelo de aveia', 'farelo-de-aveia'), ('farinha de aveia', 'farinha-de-aveia'),
    # "aveia em flocos" sem dizer finos ou laminados vira a linha (abaixo), sem escolher um pacote pela receita;
    # o óleo de coco das receitas não leva a marca WS, então não aponta para o produto
    ('aveia em flocos finos', 'aveia-em-flocos-finos'), ('aveia em flocos laminad', 'aveia-em-flocos-laminados'), ('coco crocante', 'coco-crocante'),
    ('acucar mascavo', 'acucar-mascavo'), ('acucar demerara', 'acucar-demerara'), ('semente de chia', 'semente-de-chia'),
    ('sementes de chia', 'semente-de-chia'), ('linhaca', 'linhaca-dourada'), ('proteina de soja', 'proteina-de-soja'),
    ('castanha de caju', 'castanha-de-caju'), ('castanha-de-caju', 'castanha-de-caju'), ('mix de amendoas', 'mix-de-amendoas'),
]

# ---------------------------------------------------------------- cor da letra sobre o pacote
def _lum(hexa):
    c = [int(hexa.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def letra_sobre(hexa):
    """Creme ou azul: o que tiver mais contraste com a cor do pacote (mesma conta do comum.js)."""
    L = _lum(hexa)
    return 'var(--creme)' if (_lum('#F6FBEF') + 0.05) / (L + 0.05) >= (L + 0.05) / (_lum('#001A7D') + 0.05) else 'var(--azul)'
def fundo_legivel(hexa):
    """A cor do pacote como fundo, ajustada para a letra passar (contraste 5,2+, com folga): escurece sob letra creme,
    clareia sob letra azul. Mesma conta do comum.js (fundoLegivel)."""
    creme = letra_sobre(hexa) == 'var(--creme)'
    alvo = 0 if creme else 255
    r, g, b = (int(hexa.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))
    def contraste(h):
        L = _lum(h)
        return (_lum('#F6FBEF') + 0.05) / (L + 0.05) if creme else (L + 0.05) / (_lum('#001A7D') + 0.05)
    def em_hex():
        return '#' + ''.join(f'{round(c):02X}' for c in (r, g, b))
    for _ in range(30):
        if contraste(em_hex()) >= 5.2: break
        r, g, b = (c + (alvo - c) * 0.05 for c in (r, g, b))
    return em_hex()

def fundo(hexa):
    """Atributos de um trecho pintado com a cor do pacote: as duas cores e se é fundo escuro (o topo troca o logo)."""
    hexa = fundo_legivel(hexa)
    escuro = letra_sobre(hexa) == 'var(--creme)'
    return f'style="--pacote:{hexa};--sobre-pacote:{letra_sobre(hexa)}"' + (' data-fundo="escuro"' if escuro else '')

# ---------------------------------------------------------------- páginas
def pagina(titulo, descricao, aba, corpo, js, cor=None, classe=''):
    """Casca de toda página. O vite.config.js troca <!--cabecalho:aba-->, <!--rodape--> e os data-foto."""
    if cor: cor = fundo_legivel(cor)
    estilo = f' style="--pacote:{cor};--sobre-pacote:{letra_sobre(cor)}"' if cor else ''
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(descricao)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#001A7D">
<link rel="icon" href="/img/selo-ws.png">
</head>
<body class="{classe}"{estilo}>
<!--cabecalho:{aba}-->
<main id="conteudo">
{corpo}
</main>
<!--rodape-->
<script type="module" src="{js}"></script>
</body>
</html>
'''

def selos_html(selos, acender=False):
    itens = []
    for s in selos:
        des = DESENHO_SELO.get(s)
        img = f'<img src="/img/formas/{des}.png" alt="" width="22" height="22">' if des else ''
        itens.append(f'<li>{img}{e(s)}</li>')
    return f'<ul class="selos">{"".join(itens)}</ul>' if itens else ''

def nome_html(slug, tag='h3', classe='nome-produto'):
    n, v = NOMES[slug]
    var = f' <span class="variante">{e(v)}</span>' if v else ''
    return f'<{tag} class="{classe}"><span class="nome-produto__nome">{e(n)}</span>{var}</{tag}>'

def nome_texto(slug):
    n, v = NOMES[slug]
    return f'{n} {v}'.strip()

def tabela_dados(texto):
    linhas = [l.split('|') for l in texto.strip('\n').split('\n')]
    cab = [c.strip() for c in linhas[0][1:]]
    corpo = [[c.strip() for c in l] for l in linhas[1:] if l and l[0].strip()]
    return {'cab': cab, 'linhas': corpo}

def tabela_html(t, porcao):
    cab = ''.join(f'<th scope="col">{e(c)}</th>' for c in t['cab'])
    corpo = ''.join('<tr><th scope="row">' + e(l[0]) + '</th>' + ''.join(f'<td>{e(x)}</td>' for x in l[1:]) + '</tr>' for l in t['linhas'])
    leg = f'Informação nutricional. Porção: {e(porcao)}.' if porcao else 'Informação nutricional.'
    return f'''<div class="tabela-rolagem"><table class="tabela">
<caption>{leg}</caption>
<thead><tr><td></td>{cab}</tr></thead><tbody>{corpo}</tbody></table></div>
<p class="nota">*Percentual de valores diários fornecidos pela porção.</p>'''

def frase_alergicos(t):
    """O rótulo escreve em caixa-alta; aqui vira frase normal, com os nomes próprios em maiúscula."""
    t = re.sub(r'^ALÉRGICOS:\s*', '', t).lower()
    t = re.sub(r'(^|[.!?]\s+)([a-zà-ú])', lambda m: m.group(1) + m.group(2).upper(), t)
    for nome in ('Pará', 'Brasil'): t = re.sub(nome.lower(), nome, t)
    return t

def data_br(iso):
    meses = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
    a, m, d = iso[:10].split('-')
    return f'{int(d)} de {meses[int(m) - 1]} de {a}'

# ---------------------------------------------------------------- receitas: separa intro, ingredientes e preparo
CAB_ING = re.compile(r'^ingredientes:?$', re.I)
CAB_PREP = re.compile(r'^modo de preparo:?$', re.I)
def partes_receita(texto):
    intro, ing, prep, extra = [], [], [], []
    alvo = intro
    for p in paragrafos(texto):
        if CAB_ING.match(p): alvo = ing; continue
        if CAB_PREP.match(p): alvo = prep; continue
        if re.match(r'^(tempo de preparo|rendimento|receita por)\s*:', p, re.I): extra.append(p); continue
        alvo.append(re.sub(r'^[\*\-•]\s*', '', p))
    return intro, ing, prep, extra

def produtos_da_receita(texto, titulo):
    t = sem_acento(titulo + ' ' + texto).replace('-', ' ')
    posicoes = {}
    for palavra, slug in PALAVRAS_PRODUTO:   # guarda a primeira vez que o texto cita cada produto
        i = t.find(palavra.replace('-', ' '))
        if i >= 0: posicoes[slug] = min(i, posicoes.get(slug, i))
    achados = sorted(posicoes, key=posicoes.get)   # na ordem em que a receita cita
    # "granola WS" sem sabor dito: aponta para a linha das granolas, sem escolher um sabor por ela
    genericas = []
    # as palavras da própria receita: "granola WS Naturais de sua preferência", ou "produtos WS Naturais de sua preferência"
    if 'produtos ws naturais de sua preferencia' in t:
        genericas.append(('Produtos WS Naturais de sua preferência', '/produtos.html'))
    elif re.search(r'granola', t) and not any(s.startswith('granola-') for s in achados):
        texto = 'Granola WS Naturais de sua preferência' if 'granola ws naturais de sua preferencia' in t else 'Granola WS Naturais'
        genericas.append((texto, '/produtos.html?linha=granolas'))
    if re.search(r'aveia em flocos', t) and not any(s.startswith('aveia-em-flocos') for s in achados):
        genericas.append(('Aveia em flocos WS Naturais', '/produtos.html?linha=cereais-e-farinhas'))
    return achados, genericas

# ---------------------------------------------------------------- principal
def main():
    produtos = {p['slug']: p for p in ler('produtos.json')}
    porcoes = {}
    for p in ler('produtos-pagina.json'):
        m = re.search(r'Porção:\s*(.*?)\s*(?:100 ?(?:g|ml)|\| )', p['texto'], re.S)
        if m: porcoes[p['slug']] = re.sub(r'^Porção de\s*', '', m.group(1)).replace('(1 Colher sopa)', '(1 colher de sopa)').replace('5g(', '5 g (')
    posts = ler('posts.json')
    receitas = [p for p in posts if 'Receitas' in p['tipo']]
    noticias = [p for p in posts if 'Receitas' not in p['tipo']]
    titulo_para_slug = {sem_acento(p['titulo']).strip(): p['slug'] for p in receitas}
    imagens = json.load(open(os.path.join(SITE, 'src/dados/imagens.json'), encoding='utf8'))
    tem_foto = lambda nome: nome in imagens

    assert set(ORDEM) == set(produtos), set(produtos) ^ set(ORDEM)

    # Receitas: dados e produtos que levam
    dados_receitas = []
    for r in receitas:
        usados, genericas = produtos_da_receita(r['texto'], r['titulo'])
        dados_receitas.append({'slug': r['slug'], 'titulo': limpar(r['titulo']), 'data': r['data'], 'usa': usados, 'genericas': genericas,
                               'foto': f"post-{r['slug']}" if tem_foto(f"post-{r['slug']}") else None,
                               'cor': CORES[usados[0]] if usados else CORES['granola-tradicional']})
    rec_por_slug = {r['slug']: r for r in dados_receitas}

    # Produtos limpos (vão para o JS do comparador e dos filtros)
    dados = []
    for slug in ORDEM:
        p = produtos[slug]
        linhas = [LINHA_POR_NOME[sem_acento(l)] for l in p['linhas'] if sem_acento(l) in LINHA_POR_NOME]
        ingred = limpar(re.split(r'ALÉRGICOS', p['ingredientes'] or '')[0]).rstrip('.') + '.'
        ligadas = [titulo_para_slug[sem_acento(t).strip()] for t in p['receitas_ligadas'] if sem_acento(t).strip() in titulo_para_slug]
        dados.append({
            'slug': slug, 'nome': NOMES[slug][0], 'variante': NOMES[slug][1], 'nomeCompleto': nome_texto(slug),
            'cor': CORES[slug], 'linhas': linhas, 'selos': p['selos'], 'apresentacao': limpar(p['apresentacao']),
            'descricao': quebrar_longos(paragrafos(p['descricao'])), 'ingredientes': ingred, 'alergicos': limpar(p['alergicos']),
            'porcao': porcoes.get(slug, ''), 'tabela': tabela_dados(p['tabela'][0]) if p['tabela'] else None,
            'receitas': ligadas, 'verso': tem_foto(f'verso-{slug}'), 'link_antigo': p['link'],
            'imagem': '/img/pacote-%s-%d.webp' % (slug, next((w for w in imagens[f'pacote-{slug}']['larguras'] if w >= 720), imagens[f'pacote-{slug}']['larguras'][-1])),
        })
    por_slug = {d['slug']: d for d in dados}
    json.dump(dados, open(os.path.join(SITE, 'src/dados/produtos.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)

    # ------------------------------------------------ fichas
    os.makedirs(os.path.join(SITE, 'produtos'), exist_ok=True)
    for i, d in enumerate(dados):
        slug = d['slug']
        ant, prox = dados[i - 1], dados[(i + 1) % len(dados)]
        linha_principal = next((l for l in LINHAS if l[0] in d['linhas']), LINHAS[0])
        receitas_html = ''
        if d['receitas']:
            itens = ''.join(
                f'<li><a href="/receitas/{r}.html">' + (f'<img data-foto="{rec_por_slug[r]["foto"]}" data-largura="640" sizes="(max-width: 700px) 70vw, 300px" alt="" loading="lazy">' if rec_por_slug[r]['foto'] else '') +
                f'<span>{e(rec_por_slug[r]["titulo"])}</span></a></li>' for r in d['receitas'])
            receitas_html = f'<section class="ficha__receitas miolo" aria-labelledby="rec-titulo"><h2 id="rec-titulo">Sugestão de consumo</h2><ul class="trilho-receitas">{itens}</ul></section>'
        verso_html = ''
        if d['verso']:
            verso_html = f'''<figure class="ficha__verso"><img data-foto="verso-{slug}" data-largura="720" sizes="(max-width: 700px) 80vw, 420px" alt="Verso da embalagem de {e(d['nomeCompleto'])}" loading="lazy"><figcaption>O verso da embalagem.</figcaption></figure>'''
        desc = ''.join(f'<p>{e(x)}</p>' for x in d['descricao'])
        tabela = tabela_html(d['tabela'], d['porcao']) if d['tabela'] else ''
        corpo = f'''<section class="ficha-topo" {fundo(d['cor'])}>
  <p class="ficha-topo__palavra" aria-hidden="true"><span data-encher>{e(NOMES[slug][0])}</span></p>
  <div class="ficha-topo__texto">
    <p class="trilha"><a href="/produtos.html">Produtos</a> <span aria-hidden="true">/</span> <a href="/produtos.html?linha={linha_principal[0]}">{e(linha_principal[1])}</a></p>
    {nome_html(slug, 'h1', 'nome-produto nome-produto--grande')}
    {selos_html(d['selos'])}
    {f'<p class="ficha-topo__apresentacao">{e(d["apresentacao"])}</p>' if d['apresentacao'] else ''}
    <div class="ficha-topo__botoes">
      <a class="botao botao--claro" data-toque="abrir" href="/contato.html?produto={slug}#revender">Quero revender</a>
      <a class="botao botao--contorno botao--sobre" href="/produtos.html?comparar={slug}#comparar">Comparar com outro</a>
    </div>
  </div>
  <figure class="ficha-topo__pacote">
    <img data-foto="pacote-{slug}" data-largura="1200" sizes="(max-width: 800px) 80vw, 46vw" alt="Embalagem de {e(d['nomeCompleto'])}" fetchpriority="high">
  </figure>
</section>
<section class="ficha miolo">
  <div class="ficha__col">
    <h2 class="ficha__sub">Sobre</h2>
    {desc}
    {verso_html or f'<figure class="ficha__verso ficha__verso--pacote" {fundo(d["cor"])}><img data-foto="pacote-{slug}" data-largura="720" sizes="(max-width: 700px) 60vw, 300px" alt="" loading="lazy"></figure>'}
  </div>
  <div class="ficha__col">
    <h2 class="ficha__sub">O que tem dentro</h2>
    <p class="ficha__ingredientes">{e(d['ingredientes'])}</p>
    {f'<p class="ficha__alergicos"><strong>Alérgicos.</strong> {e(frase_alergicos(d["alergicos"]))}</p>' if d['alergicos'] else ''}
    {tabela}
  </div>
</section>
{receitas_html}
<nav class="vizinhos miolo" aria-label="Outros produtos">
  <a class="vizinho" href="/produtos/{ant['slug']}.html" {fundo(ant['cor'])}><img data-foto="pacote-{ant['slug']}" data-largura="360" sizes="120px" alt="" loading="lazy"><span><small>Anterior</small>{e(ant['nomeCompleto'])}</span></a>
  <a class="vizinho vizinho--prox" href="/produtos/{prox['slug']}.html" {fundo(prox['cor'])}><span><small>Próximo</small>{e(prox['nomeCompleto'])}</span><img data-foto="pacote-{prox['slug']}" data-largura="360" sizes="120px" alt="" loading="lazy"></a>
</nav>'''
        gravar(f'produtos/{slug}.html', pagina(f"{d['nomeCompleto']} · WS Naturais", (d['descricao'] or [''])[0][:155], 'produtos', corpo, '/src/paginas/ficha.js', d['cor'], 'pagina-ficha'))

    # ------------------------------------------------ aba Produtos
    filtros_linha = '<button type="button" class="filtro" data-linha="" aria-pressed="true">Todos</button>' + ''.join(
        f'<button type="button" class="filtro" data-linha="{s}" aria-pressed="false">{e(n)}</button>' for s, n, _ in LINHAS)
    filtros_selo = ''.join(f'<button type="button" class="filtro filtro--selo" data-toque="acender" data-selo="{slug_selo(s)}" aria-pressed="false">{e(s)}</button>' for s in SELOS)
    textos_linha = ''.join(f'<p class="vitrine__linha-texto" data-texto-linha="{s}" hidden>{e(t)}</p>' for s, _, t in LINHAS)
    itens = ''.join(f'''<li class="vitrine__item" data-linhas="{' '.join(d['linhas'])}" data-selos="{' '.join(slug_selo(s) for s in d['selos'])}" data-busca="{e(sem_acento(d['nomeCompleto'] + ' ' + ' '.join(d['selos']) + ' ' + sinonimos_dos_selos(d['selos']) + ' ' + d['ingredientes']))}" style="--pacote:{d['cor']}">
  <a href="/produtos/{d['slug']}.html">
    <span class="vitrine__janela"><span class="vitrine__pacote" data-slug="{d['slug']}"><img data-foto="pacote-{d['slug']}" data-largura="360" sizes="(max-width: 600px) 42vw, (max-width: 1100px) 28vw, 260px" alt="" loading="lazy"><span class="vitrine__luz" aria-hidden="true" style="--mascara:url(/img/pacote-{d['slug']}-360.webp)"></span></span></span>
    {nome_html(d['slug'], 'h3')}
    <span class="vitrine__apresentacao">{e(d['apresentacao'])}</span>
  </a>
</li>''' for d in dados)
    opcoes = ''.join(f'<option value="{d["slug"]}">{e(d["nomeCompleto"])}</option>' for d in dados)
    leque = ''.join(f'<img data-foto="pacote-{x}" data-largura="720" sizes="(max-width: 860px) 34vw, 17vw" alt="">' for x in ['granola-cacau', 'granola-zero-acucar', 'granola-tradicional', 'granola-acai', 'granola-select-tradicional'])
    corpo = f'''<section class="cabeca cabeca--peca miolo">
  <h1 class="cabeca__titulo"><span class="cabeca__palavra" data-encher>Produtos</span></h1>
  <div class="cabeca__peca cabeca__peca--leque" aria-hidden="true">{leque}</div>
  <p class="cabeca__texto">{len(dados)} produtos em seis linhas. Escolha pelo que você procura: o selo acende os pacotes certos.</p>
</section>
<section class="vitrine miolo" aria-label="Todos os produtos">
  <div class="vitrine__filtros">
    <div class="vitrine__grupo" role="group" aria-label="Linha">{filtros_linha}</div>
    <div class="vitrine__grupo" role="group" aria-label="Selo">{filtros_selo}</div>
    <label class="vitrine__busca"><span class="visivel-so-leitor">Buscar produto ou ingrediente</span><input type="search" placeholder="Buscar: chia, cacau, castanha…" data-busca></label>
  </div>
  {textos_linha}
  <p class="vitrine__conta" aria-live="polite" data-conta>{len(dados)} produtos</p>
  <ul class="vitrine__lista" data-vitrine>{itens}</ul>
  <p class="vitrine__vazio" data-vazio hidden>Nenhum produto com tudo isso junto. <button type="button" class="link" data-limpar>Limpar a escolha</button></p>
</section>
<section class="comparar" id="comparar" aria-labelledby="comparar-titulo">
  <div class="miolo">
    <h2 id="comparar-titulo" class="comparar__titulo">Compare <span class="variante">dois produtos</span></h2>
    <p class="comparar__texto">Os números são os da tabela nutricional de cada embalagem, a cada 100 g.</p>
    <div class="comparar__escolha">
      <label>Primeiro<select data-comparar="a">{opcoes}</select></label>
      <label>Segundo<select data-comparar="b">{opcoes}</select></label>
    </div>
    <div class="comparar__resultado" data-comparar-resultado><noscript><p>O comparador precisa de JavaScript. Cada ficha tem a tabela completa.</p></noscript></div>
  </div>
</section>
<section class="faixa-revenda">
  <div class="miolo">
    <h2>Revenda os produtos WS Naturais!</h2>
    <p>Fale diretamente com nossa equipe comercial.</p>
    <a class="botao" data-toque="abrir" href="/contato.html#revender">Quero revender</a>
  </div>
</section>'''
    gravar('produtos.html', pagina('Produtos · WS Naturais', 'Granolas, coco, amêndoas, cereais, farinhas e açúcar mascavo da WS Naturais. Filtre pelo selo e compare as tabelas.', 'produtos', corpo, '/src/paginas/produtos.js', classe='pagina-produtos'))

    # ------------------------------------------------ receitas (páginas)
    for i, r in enumerate(receitas):
        dr = rec_por_slug[r['slug']]
        intro, ing, prep, extra = partes_receita(r['texto'])
        leva = ''.join(f'''<li style="--pacote:{por_slug[s]['cor']}"><a href="/produtos/{s}.html"><img data-foto="pacote-{s}" data-largura="360" sizes="96px" alt="" loading="lazy"><span>{e(por_slug[s]['nomeCompleto'])}</span></a></li>''' for s in dr['usa'])
        leva += ''.join(f'<li class="leva__linha"><a href="{link}"><span>{e(texto)}</span></a></li>' for texto, link in dr['genericas'])
        foto = f'<figure class="receita__foto"><img data-foto="{dr["foto"]}" data-largura="1280" sizes="(max-width: 900px) 100vw, 50vw" alt="{e(dr["titulo"])}" fetchpriority="high"></figure>' if dr['foto'] else \
            (f'<figure class="receita__foto receita__foto--pacote" style="--pacote:{por_slug[dr["usa"][0]]["cor"]}"><img data-foto="pacote-{dr["usa"][0]}" data-largura="720" sizes="40vw" alt="Embalagem de {e(por_slug[dr["usa"][0]]["nomeCompleto"])}"></figure>' if dr['usa'] else '')
        ing_html = f'<h2>Ingredientes</h2><ul class="receita__ingredientes">{"".join(f"<li>{e(x)}</li>" for x in ing)}</ul>' if ing else ''
        prep_html = f'<h2>Modo de preparo</h2><ol class="receita__passos">{"".join(f"<li>{e(x)}</li>" for x in prep)}</ol>' if prep else ''
        extra_html = f'<p class="receita__extra">{" · ".join(e(x) for x in extra)}</p>' if extra else ''
        outras = [x for x in dados_receitas if x['slug'] != r['slug']][:3]
        mais = ''.join(f'<li><a href="/receitas/{x["slug"]}.html">{e(x["titulo"])}</a></li>' for x in outras)
        # fim da receita: o pacote do produto que ela leva, com o caminho até a ficha e o "Quero revender"
        fim_receita = ''
        if dr['usa']:
            s0 = dr['usa'][0]
            fim_receita = f'''<section class="fim-receita miolo" {fundo(por_slug[s0]['cor'])}>
  <img data-foto="pacote-{s0}" data-largura="720" sizes="(max-width: 860px) 46vw, 260px" alt="Embalagem de {e(por_slug[s0]['nomeCompleto'])}" loading="lazy">
  <div><p class="fim-receita__rotulo">Esta receita leva</p><p class="fim-receita__nome">{e(por_slug[s0]['nomeCompleto'])}</p>
  <p class="fim-receita__botoes"><a class="botao botao--claro" data-toque="abrir" href="/contato.html?produto={s0}#revender">Quero revender</a> <a class="botao botao--contorno botao--sobre" href="/produtos/{s0}.html">Ver a ficha</a></p></div>
</section>
'''
        corpo = f'''<article class="receita">
  <header class="receita__topo miolo" {fundo(dr['cor'])}>
    <div class="receita__cabeca">
      <p class="trilha"><a href="/receitas.html">Receitas</a></p>
      <h1>{e(dr['titulo'])}</h1>
      {extra_html}
      {f'<div class="leva"><p class="leva__titulo">Leva</p><ul>{leva}</ul></div>' if leva else ''}
    </div>
    {foto}
  </header>
  <div class="receita__texto miolo">
    <div class="receita__col">{''.join(f'<p>{e(x)}</p>' for x in intro)}
    {ing_html}</div>
    <div class="receita__col">{prep_html}</div>
  </div>
</article>
{fim_receita}<nav class="mais-receitas miolo" aria-label="Mais receitas"><h2>Mais receitas</h2><ul>{mais}</ul><a class="botao" data-toque="abrir" href="/receitas.html">Ver todas as receitas</a></nav>'''
        gravar(f'receitas/{r["slug"]}.html', pagina(f"{dr['titulo']} · Receitas WS Naturais", (intro or ing or [dr['titulo']])[0][:155], 'receitas', corpo, '/src/paginas/leitura.js', dr['cor'], 'pagina-receita'))

    # ------------------------------------------------ aba Receitas: o palco do pacote à esquerda repinta conforme a receita
    linhas_rec = ''.join(f'''<li class="receitas__item" data-cor="{x['cor']}" data-pacote="{x['usa'][0] if x['usa'] else 'granola-tradicional'}">
  <a href="/receitas/{x['slug']}.html">
    {f'<img data-foto="{x["foto"]}" data-largura="640" sizes="(max-width: 900px) 40vw, 260px" alt="" loading="lazy">' if x['foto'] else f'<span class="receitas__sem-foto" style="--pacote:{x["cor"]}"><img data-foto="pacote-{x["usa"][0]}" data-largura="360" sizes="120px" alt="" loading="lazy"></span>'}
    <span class="receitas__texto"><span class="receitas__titulo">{e(x['titulo'])}</span>
    <span class="receitas__leva">{e(', '.join([por_slug[s]['nomeCompleto'] for s in x['usa']] + [t for t, _ in x['genericas']]) or 'Produtos WS Naturais')}</span></span>
  </a>
</li>''' for x in dados_receitas)
    palco = ''.join(f'<img class="palco-receita__pacote" data-pacote-palco="{s}" data-foto="pacote-{s}" data-largura="720" sizes="30vw" alt="" loading="lazy">' for s in sorted({(x['usa'][0] if x['usa'] else 'granola-tradicional') for x in dados_receitas}))
    corpo = f'''<section class="cabeca cabeca--peca miolo">
  <h1 class="cabeca__titulo"><span class="cabeca__palavra" data-encher>Receitas</span></h1>
  <figure class="cabeca__peca"><img data-foto="post-acai-proteico-com-granola-zero-acucar-ws" data-largura="1280" sizes="(max-width: 860px) 86vw, 46vw" alt="Açaí proteico com Granola Zero Açúcar WS"></figure>
  <p class="cabeca__texto">Aqui você encontra as melhores receitas para se aventurar na culinária com os produtos WS Naturais.</p>
</section>
<section class="receitas miolo" aria-label="Todas as receitas">
  <div class="palco-receita" aria-hidden="true" data-palco-receita>{palco}<p class="palco-receita__legenda" data-palco-legenda></p></div>
  <ol class="receitas__lista">{linhas_rec}</ol>
</section>'''
    gravar('receitas.html', pagina('Receitas · WS Naturais', 'Receitas com granola, aveia, coco e farinhas WS Naturais: bolinhos fit, overnight, açaí proteico e mais.', 'receitas', corpo, '/src/paginas/receitas.js', classe='pagina-receitas'))

    # ------------------------------------------------ notícias
    for n in noticias:
        foto = f'<figure class="noticia__foto"><img data-foto="post-{n["slug"]}" data-largura="1280" sizes="(max-width: 900px) 100vw, 900px" alt="" fetchpriority="high"></figure>' if tem_foto(f'post-{n["slug"]}') else ''
        texto = ''.join(f'<p>{e(x)}</p>' for x in quebrar_longos(paragrafos(n['texto'])))
        corpo = f'''<article class="noticia miolo">
  <p class="trilha"><a href="/noticias.html">Notícias</a> <span aria-hidden="true">/</span> <time datetime="{n['data']}">{data_br(n['data'])}</time></p>
  <h1>{e(limpar(n['titulo']))}</h1>
  {foto}
  <div class="noticia__texto">{texto}</div>
  <p class="noticia__fim"><a class="botao" data-toque="abrir" href="/produtos.html">Ver os produtos</a> <a class="botao botao--contorno" href="/noticias.html">Voltar para as notícias</a></p>
</article>'''
        gravar(f'noticias/{n["slug"]}.html', pagina(f"{limpar(n['titulo'])} · WS Naturais", (paragrafos(n['texto']) or [''])[0][:155], 'noticias', corpo, '/src/paginas/leitura.js', classe='pagina-noticia'))

    destaque = next(n for n in noticias if 'lidera' in n['slug'])
    outras = [n for n in noticias if n is not destaque]
    def item_noticia(n):
        foto = f'<img data-foto="post-{n["slug"]}" data-largura="640" sizes="(max-width: 700px) 100vw, 320px" alt="" loading="lazy">' if tem_foto(f'post-{n["slug"]}') else ''
        return f'<li class="linha-tempo__item surge"><a href="/noticias/{n["slug"]}.html">{foto}<span><time datetime="{n["data"]}">{data_br(n["data"])}</time><span class="linha-tempo__titulo">{e(limpar(n["titulo"]))}</span></span></a></li>'
    anos = {}
    for n in outras: anos.setdefault(n['data'][:4], []).append(n)
    blocos = ''.join(f'<section class="linha-tempo__ano"><h2>{a}</h2><ul>{"".join(item_noticia(n) for n in ns)}</ul></section>' for a, ns in sorted(anos.items(), reverse=True))
    corpo = f'''<section class="cabeca cabeca--peca miolo">
  <h1 class="cabeca__titulo"><span class="cabeca__palavra" data-encher>Notícias</span></h1>
  <figure class="cabeca__peca"><img data-foto="aninha-nazare" data-largura="1920" sizes="(max-width: 860px) 86vw, 46vw" alt="A atleta WS Aninha Dagostini surfando em Nazaré"></figure>
  <p class="cabeca__texto">Lançamentos, esporte, eventos e a vida na WS Naturais.</p>
</section>
<section class="destaque miolo" aria-label="Destaque">
  <a href="/noticias/{destaque['slug']}.html">
    <img data-foto="post-{destaque['slug']}" data-largura="1280" sizes="(max-width: 900px) 100vw, 55vw" alt="" fetchpriority="high">
    <span class="destaque__texto"><time datetime="{destaque['data']}">{data_br(destaque['data'])}</time>
    <span class="destaque__titulo">{e(limpar(destaque['titulo']))}</span>
    <span class="nota">Fonte: Ranking de Faturamento 2026, Revista Super Varejo, com dados Scanntech de junho a novembro de 2025.</span></span>
  </a>
</section>
<div class="linha-tempo miolo">{blocos}</div>'''
    gravar('noticias.html', pagina('Notícias · WS Naturais', 'Lançamentos, esporte, eventos e a vida na WS Naturais.', 'noticias', corpo, '/src/paginas/leitura.js', classe='pagina-noticias'))

    # ------------------------------------------------ partes do Início
    fileira = ''.join(f'''<li class="fileira__item" data-cor="{por_slug[s]['cor']}" data-slug="{s}" {fundo(por_slug[s]['cor'])}>
  <a href="/produtos/{s}.html" aria-label="Ver a {e(por_slug[s]['nomeCompleto'])}">
    <img data-foto="pacote-{s}" data-largura="720" sizes="(max-width: 700px) 62vw, 30vw" alt="Embalagem de {e(por_slug[s]['nomeCompleto'])}" loading="lazy">
  </a>
  <div class="fileira__texto">
    {nome_html(s, 'h3')}
    {selos_html(por_slug[s]['selos'])}
    <p class="fileira__apresentacao">{e(por_slug[s]['apresentacao'])}</p>
    <a class="botao botao--claro" data-toque="abrir" href="/produtos/{s}.html">Ver a {e(por_slug[s]['nomeCompleto'])}</a>
  </div>
</li>''' for s in FILEIRA)
    gravar('src/partes/fileira.html', fileira)
    ultimas = ''.join(f'<li><a href="/receitas/{x["slug"]}.html">' + (f'<img data-foto="{x["foto"]}" data-largura="640" sizes="(max-width: 700px) 80vw, 30vw" alt="" loading="lazy">' if x['foto'] else f'<span class="receitas__sem-foto" style="--pacote:{x["cor"]}"><img data-foto="pacote-{x["usa"][0]}" data-largura="360" sizes="160px" alt="" loading="lazy"></span>') + f'<span>{e(x["titulo"])}</span></a></li>' for x in dados_receitas[:3])
    gravar('src/partes/ultimas-receitas.html', ultimas)
    print(f'{len(dados)} fichas, {len(receitas)} receitas, {len(noticias)} notícias')
    for x in dados_receitas: print('  receita', x['slug'][:40], '→', x['usa'], x['genericas'] or '')

if __name__ == '__main__':
    main()
