#!/usr/bin/env python3
"""Revisão de fidelidade: o site novo não pode dizer nada que o site antigo não diz.

Uso:
  python fidelidade.py <pasta-do-site-novo> <arquivos-do-site-antigo...> [--saida relatorio.md]
  ex.: python fidelidade.py projetos/x/site projetos/x/raio-x/textos.md projetos/x/site/src/dados/produtos.json

O que faz (pré-triagem; quem julga é o revisor de olho fresco):
  1. Tira o texto visível, os alt e as meta description dos .html do site novo (sem node_modules/dist).
  2. Para cada frase, mede quanto das palavras dela existe no texto antigo.
  3. Lista à parte TODO número do site novo (ano, área, quantidade, %) que não aparece no texto antigo.
Saída: tabela com as frases de menor origem primeiro. "SEM ORIGEM" = menos de 50% das palavras com origem.
"""
import sys, re, html, json, pathlib, unicodedata

def normalizar(t):
    t = unicodedata.normalize('NFD', t.lower())
    return ''.join(c for c in t if unicodedata.category(c) != 'Mn')

PALAVRAS_VAZIAS = set('a o as os de da do das dos e em no na nos nas um uma para por com que se sua seu suas seus ao aos ou mais muito como the and'.split())
def palavras(t):
    return [p for p in re.findall(r'[a-z0-9]+', normalizar(t)) if len(p) > 2 and p not in PALAVRAS_VAZIAS]

# linha que é código, endereço ou arquivo, não texto para o público
CODIGO = re.compile(r'=>|\$\{|\bexport\b|\bconst\b|\bfunction\b|^//|width=|https?://|\.(webp|jpe?g|png|svg|js|css)\b|\bfor \(')

def texto_do_html(bruto):
    bruto = re.sub(r'(?is)<(script|style|svg|noscript)\b.*?</\1>', ' ', bruto)
    extras = re.findall(r'(?i)(?:alt|content|aria-label|title)="([^"]{12,})"', bruto)
    corpo = re.sub(r'(?s)<!--.*?-->', ' ', bruto)
    corpo = re.sub(r'(?i)<br\s*/?>', ' ', corpo)
    corpo = re.sub(r'(?i)</(p|h[1-6]|li|dd|dt|td|th|figcaption|button|a|span|div|label|summary)>', '\n', corpo)
    corpo = re.sub(r'<[^>]+>', ' ', corpo)
    linhas = [html.unescape(l).strip() for l in corpo.split('\n')] + [html.unescape(e) for e in extras]
    frases = []
    for l in linhas:
        l = re.sub(r'\s+', ' ', l).strip()
        for f in re.split(r'(?<=[.!?])\s+', l):
            if len(palavras(f)) >= 3 and not CODIGO.search(f): frases.append(f)
    return frases

def main():
    args = sys.argv[1:]
    saida = None
    if '--saida' in args:
        i = args.index('--saida'); saida = args[i + 1]; del args[i:i + 2]
    if len(args) < 2: print(__doc__); sys.exit(1)
    pasta, antigos = pathlib.Path(args[0]), args[1:]
    antigo = ' '.join(pathlib.Path(a).read_text(encoding='utf-8', errors='ignore') for a in antigos)
    antigo_n = normalizar(antigo)
    vocab = set(palavras(antigo))
    numeros_antigos = set(re.findall(r'\d+(?:[.,]\d+)?', antigo_n))
    paginas = [p for p in sorted(pasta.rglob('*.html')) if 'node_modules' not in p.parts and 'dist' not in p.parts]
    paginas += [p for p in pasta.rglob('partes.js') if 'node_modules' not in p.parts]
    linhas, numeros, vistas = [], [], set()
    for pg in paginas:
        for f in texto_do_html(pg.read_text(encoding='utf-8', errors='ignore')):
            chave = normalizar(f)
            if chave in vistas: continue
            vistas.add(chave)
            ps = palavras(f)
            cobertura = sum(p in vocab for p in ps) / len(ps)
            literal = chave.strip(' .') in antigo_n
            linhas.append((1.0 if literal else cobertura, pg.name, f))
            for n in re.findall(r'\d+(?:[.,]\d+)?', chave):
                if n not in numeros_antigos and len(n) > 1:
                    numeros.append((pg.name, n, f))
    linhas.sort()
    sem = [l for l in linhas if l[0] < 0.5]
    out = ['# Revisão de fidelidade (pré-triagem automática)', '',
           f'{len(linhas)} frases lidas no site novo · {len(sem)} SEM ORIGEM (menos de 50% das palavras existem no site antigo) · {len(numeros)} números que o site antigo não tem.',
           'Cada linha abaixo precisa de decisão do revisor: tem origem com outras palavras (manter), sentido esticado (trocar pelo texto antigo), inventado (cortar ou virar pedido à empresa).', '',
           '## Números que não existem no site antigo', '', '| Página | Número | Frase |', '|---|---|---|']
    out += [f'| {p} | {n} | {f} |' for p, n, f in numeros] or ['| — | — | nenhum |']
    out += ['', '## Frases por origem (menor primeiro)', '', '| Origem | Página | Frase |', '|---|---|---|']
    out += [f'| {"SEM ORIGEM" if c < 0.5 else f"{c:.0%}"} | {p} | {f} |' for c, p, f in linhas if c < 0.8]
    texto = '\n'.join(out) + '\n'
    if saida: pathlib.Path(saida).write_text(texto, encoding='utf-8'); print(f'Relatório em {saida}')
    print(out[2])
    for c, p, f in sem[:25]: print(f'  SEM ORIGEM · {p} · {f[:110]}')
    for p, n, f in numeros[:15]: print(f'  NÚMERO {n} · {p} · {f[:100]}')

if __name__ == '__main__':
    main()
