# Prévia privada: copia o dist/ e troca os endereços que começam com "/" por endereços relativos,
# para o site abrir em qualquer pasta (ex.: a prévia privada do claude.ai), inclusive nas subpastas
# produtos/, receitas/ e noticias/.
# - páginas da raiz: "/img/x" vira "img/x"
# - páginas de subpasta: ganham <base href="../"> e os links só com "#" passam a levar o nome da página
# - CSS: url(/img/x) vira url(../img/x) (o CSS fica em assets/)
# - JS: as strings "/img/...", "/produtos.html" etc. perdem a barra (resolvem pela página que abriu)
# Uso: python3 ferramentas/previa_relativa.py dist <pasta-de-saida>
import os, re, shutil, sys

origem, destino = sys.argv[1], sys.argv[2]
if os.path.exists(destino):
    shutil.rmtree(destino)
shutil.copytree(origem, destino)

RAIZES = r'(img|video|assets|produtos|receitas|noticias|contato|a-ws|index|fonts|favicon)'

for pasta, _, arquivos in os.walk(destino):
    for nome in arquivos:
        caminho = os.path.join(pasta, nome)
        relativo = os.path.relpath(caminho, destino).replace(os.sep, '/')
        if nome.endswith('.html'):
            fundo = relativo.count('/')
            s = open(caminho, encoding='utf-8').read()
            # atributos com endereço da raiz
            s = re.sub(r'((?:href|src|poster|action)=["\'])/(?!/)', r'\1', s)
            s = re.sub(r'(srcset=["\'][^"\']*)', lambda m: re.sub(r'(^|,\s*|["\'])/' + RAIZES, r'\1\2', m.group(1)), s)
            # url() dentro de variável CSS (--gota: url(...)) vale a partir do arquivo CSS que a usa (assets/)
            s = re.sub(r'(--[\w-]+:\s*url\(\s*)/(?!/)', r'\1../', s)
            s = re.sub(r'url\(\s*/(?!/)', 'url(', s)   # o <base> das subpastas já leva à raiz
            s = s.replace('href=""', 'href="index.html"')
            if fundo:
                s = s.replace('<head>', f'<head>\n<base href="{"../" * fundo}">', 1)
                s = re.sub(r'href="#', f'href="{relativo}#', s)
            s = s.replace('<head>', '<head>\n<meta name="claude:search" content="WS Naturais · proposta de site (Real Forte Lab)">', 1)
            open(caminho, 'w', encoding='utf-8').write(s)
        elif nome.endswith('.css'):
            s = open(caminho, encoding='utf-8').read()
            s = re.sub(r'url\(\s*(["\']?)/(?!/)', r'url(\1../', s)
            open(caminho, 'w', encoding='utf-8').write(s)
        elif nome.endswith('.js'):
            s = open(caminho, encoding='utf-8').read()
            s = re.sub(r'(["\'`(])/' + RAIZES, r'\1\2', s)
            open(caminho, 'w', encoding='utf-8').write(s)
print('prévia relativa em', destino)
