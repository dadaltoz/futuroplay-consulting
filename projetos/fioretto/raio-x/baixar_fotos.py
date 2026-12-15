# Baixa as fotos do site da Fioretto (guardadas no Google Drive) no maior tamanho disponível
# e anota de que página e com que texto alternativo cada uma aparece.
import re, glob, json, subprocess
from pathlib import Path
saida = Path("imagens"); saida.mkdir(exist_ok=True)
fotos = {}
for f in sorted(glob.glob("html/*.html")):
    t = open(f, encoding="utf-8").read()
    for m in re.finditer(r'<img[^>]+>', t):
        tag = m.group(0)
        src = re.search(r'src="([^"]+)"', tag)
        if not src or "drive.google" not in src.group(1): continue
        id_ = re.search(r'id=([\w-]+)', src.group(1)).group(1)
        alt = (re.search(r'alt="([^"]*)"', tag) or [None, ""])[1]
        fotos.setdefault(id_, {"id": id_, "paginas": [], "alt": alt})
        if Path(f).name not in fotos[id_]["paginas"]: fotos[id_]["paginas"].append(Path(f).name)
    # imagens em CSS (url(...))
    for id_ in re.findall(r'url\([\'"]?https://drive\.google\.com/thumbnail\?id=([\w-]+)', t):
        fotos.setdefault(id_, {"id": id_, "paginas": [], "alt": "(fundo em CSS)"})
        if Path(f).name not in fotos[id_]["paginas"]: fotos[id_]["paginas"].append(Path(f).name)
for i, (id_, info) in enumerate(fotos.items(), 1):
    arq = saida / f"foto-{i:02d}.jpg"
    subprocess.run(["curl", "-sL", "-o", str(arq), f"https://drive.google.com/thumbnail?id={id_}&sz=w4000"], check=False)
    info["arquivo"] = arq.name
subprocess.run(["curl", "-sL", "-o", "imagens/logo.png", "https://fioretto.com.br/wp-content/uploads/2024/04/LOGO-VERDE-E-VERMOELHO-FIORETTO-1.png"])
json.dump(list(fotos.values()), open("fotos.json", "w"), ensure_ascii=False, indent=1)
print(len(fotos), "fotos")
