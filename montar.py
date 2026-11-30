"""Junta as partes de src/ no arquivo único do painel (dist/real-forte-sistema.html) e confere o resultado.

Uso:  python3 montar.py
- Ordem: topo (HTML e CSS) + meio + Realfort Squad (vem de realfort-squad/, ver abaixo) + ponte do Squad (src/parte-squad.js)
  + galáxia + app (telas, dados, IA).
- O Realfort Squad (tela Início) é montado primeiro na pasta dele (realfort-squad/ferramentas/montar.py) e daqui se tiram
  três pedaços do dist/index.html de lá: o CSS (<style id="squad-css">), o palco (entre <!--PALCO--> e <!--/PALCO-->)
  e o código (<script id="squad-js">). Eles entram como SQUAD_CSS, SQUAD_HTML e iniciarSquad().
- Depois de juntar, confere a sintaxe de cada <script> com o node e procura nome declarado duas vezes.
- Imprime "build ok" quando está tudo certo; qualquer erro para o processo com a mensagem."""
import collections, json, pathlib, re, subprocess, sys, tempfile
RAIZ = pathlib.Path(__file__).parent
SRC, SAIDA = RAIZ / 'src', RAIZ / 'dist' / 'real-forte-sistema.html'
ler = lambda n: (SRC / n).read_text(encoding='utf-8').rstrip('\n')
meio = ler('parte-meio.html'); assert meio.startswith('<script>') and meio.endswith('</script>')
SAIDA.parent.mkdir(exist_ok=True)
# Realfort Squad: monta a pasta dele e tira os três pedaços (CSS, palco e código)
SQUAD = RAIZ / 'realfort-squad'
r = subprocess.run([sys.executable, 'ferramentas/montar.py'], cwd=SQUAD, capture_output=True, text=True)
if r.returncode: print('ERRO ao montar o realfort-squad:\n' + r.stderr[-800:]); sys.exit(1)
pagina = (SQUAD / 'dist' / 'index.html').read_text(encoding='utf-8')
def pedaco(padrao, nome):
    achou = re.search(padrao, pagina, re.S)
    if not achou: print('ERRO: não achei', nome, 'em realfort-squad/dist/index.html'); sys.exit(1)
    return achou.group(1)
sq_css = pedaco(r'<style id="squad-css">(.*?)</style>', 'o CSS (<style id="squad-css">)')
sq_html = pedaco(r'<!--PALCO-->(.*?)<!--/PALCO-->', 'o palco (<!--PALCO-->)')
sq_js = pedaco(r'<script id="squad-js">(.*?)</script>', 'o código (<script id="squad-js">)')
texto_js = lambda s: json.dumps(s, ensure_ascii=False).replace('</', '<\\/')   # dentro de <script>, "</" não pode aparecer cru
squad = ('<script>\n/* Realfort Squad: gerado de realfort-squad/ pelo montar.py. Não edite aqui: edite realfort-squad/src/modelo.html */\n'
         'const SQUAD_CSS = ' + texto_js(sq_css) + ';\nconst SQUAD_HTML = ' + texto_js(sq_html) + ';\n' + sq_js.strip() + '\n</script>')
ponte = "<script>\n'use strict';\n" + ler('parte-squad.js') + '\n</script>'
estudio = "<script>\n'use strict';\n" + ler('parte-estudio.js') + '\n</script>'   # RF Voz, Leitor de planilha e Fábrica (antes do app: o ACOES do app usa ACOES_ESTUDIO)
# rostos do time (recortados da foto do Squad) para as telas do Estúdio e a barra lateral
import base64
rostos = {f.stem[4:]: 'data:image/jpeg;base64,' + base64.b64encode(f.read_bytes()).decode() for f in sorted((SQUAD / 'assets' / 'rostos').glob('cab_*.jpg'))}
squad = squad.replace('</script>', 'const AVATARES = ' + json.dumps(rostos) + ';\n</script>', 1)
topo = ler('parte-topo.html').replace('</style>', ler('parte-apple.css') + '\n</style>', 1)   # camada Apple no fim do CSS
SAIDA.write_text('\n\n'.join([topo, meio, squad, ponte, ler('parte-galaxia.js'), estudio, ler('parte-app.js')]) + '\n', encoding='utf-8')
html = SAIDA.read_text(encoding='utf-8')
for k, sc in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>', html, re.S)):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t: t.write(sc)
    r = subprocess.run(['node', '-e', "new Function(require('fs').readFileSync(process.argv[1],'utf8'))", t.name], capture_output=True, text=True)
    if r.returncode: print(f'ERRO de sintaxe no script {k}:\n{r.stderr[:600]}'); sys.exit(1)
src = ler('parte-squad.js') + ler('parte-galaxia.js') + ler('parte-estudio.js') + ler('parte-app.js')   # o código do Squad fica dentro de iniciarSquad(): não entra na conta
c = collections.Counter(a or b for a, b in re.findall(r'^(?:function\s+(\w+)|(?:const|let|var)\s+(\w+)\s*=)', src, re.M))
dup = [k for k, v in c.items() if v > 1]
if dup: print('ERRO: nome declarado duas vezes:', dup); sys.exit(1)
print('build ok ->', SAIDA.relative_to(RAIZ))
