# PASSO 4 — junta src/modelo.html com as imagens em dist/index.html (um arquivo só, abre sem internet).
# Uso: python3 ferramentas/montar.py
import base64, os
def b64(f, mime): return "data:%s;base64,%s" % (mime, base64.b64encode(open(f, "rb").read()).decode())
s = open("src/modelo.html", encoding="utf-8").read()
s = s.replace("__CENA__", b64("assets/cena_sem_olhos.jpg", "image/jpeg")).replace("__LOGO__", b64("assets/logo_r.png", "image/png")).replace("__MENU__", b64("assets/menu.jpg", "image/jpeg"))
ids = ["atlas", "builder", "data", "pixel", "sherlock", "scout", "fix", "report"]
av = {k: b64("assets/rostos/cab_%s.jpg" % k, "image/jpeg") for k in ids}
s = s.replace("__AV_atlas__", av["atlas"]).replace("__AVATARES__", ", ".join('%s: "%s"' % (k, v) for k, v in av.items()))
import json
s = s.replace("__PECAS__", json.dumps(json.load(open("dados/pecas.json")), separators=(",", ":")))
s = s.replace("__GLOBO__", json.dumps(json.load(open("dados/globo.json")), separators=(",", ":")))   # globo do Scout (ferramentas/globo.py)
os.makedirs("dist", exist_ok=True); open("dist/index.html", "w", encoding="utf-8").write(s)
print("dist/index.html", len(s) // 1024, "KB")
