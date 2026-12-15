#!/usr/bin/env python3
"""
CONFERIR O SITE · skill "site de outro mundo"
Abre o site novo no computador e no celular, rola em etapas, tira prints e lista erros.
Uso:  python conferir.py projetos/empresa/site/index.html projetos/empresa/conferencia [etapas=8]
      (aceita também http://localhost:5173 se o site estiver rodando num servidor)
Depois, OLHE os prints: o relatório só diz se quebrou, não se ficou bonito.
"""
import os, sys, json, pathlib
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Falta o Playwright. Rode:  pip install playwright  e depois  python -m playwright install chromium")

def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    alvo, saida = sys.argv[1], sys.argv[2]; etapas = int(sys.argv[3]) if len(sys.argv) > 3 else 8
    if not alvo.startswith(("http://", "https://", "file://")): alvo = pathlib.Path(alvo).resolve().as_uri()
    os.makedirs(saida, exist_ok=True); rel = {"alvo": alvo, "telas": {}}
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"])
        for nome, cfg in {"computador": dict(viewport={"width": 1440, "height": 900}),
                          "celular": dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)}.items():
            ctx = nav.new_context(**cfg, locale="pt-BR"); pg = ctx.new_page(); erros, falhas = [], []
            pg.on("console", lambda m, e=erros: e.append(m.text[:200]) if m.type == "error" else None)
            pg.on("pageerror", lambda x, e=erros: e.append("ERRO DE SCRIPT: " + str(x)[:200]))
            pg.on("requestfailed", lambda r, f=falhas: f.append(r.url[-120:]))
            pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(2500)
            altura = pg.evaluate("document.documentElement.scrollHeight"); vh = cfg["viewport"]["height"]
            for i in range(etapas):
                y = int((altura - vh) * i / max(1, etapas - 1))
                pg.mouse.wheel(0, y - pg.evaluate("window.scrollY")); pg.wait_for_timeout(900)
                pg.screenshot(path=os.path.join(saida, f"{nome}-{i+1:02d}.jpg"), quality=80, type="jpeg")
            webgl = pg.evaluate("(() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch(e) { return false } })()")
            peso = pg.evaluate("performance.getEntriesByType('resource').reduce((a, r) => a + (r.transferSize || r.encodedBodySize || 0), 0)")
            rel["telas"][nome] = {"altura_px": altura, "erros": erros, "falhas_de_carregamento": falhas, "webgl": webgl, "peso_mb": round(peso / 1e6, 1)}
            ctx.close()
        nav.close()
    json.dump(rel, open(os.path.join(saida, "relatorio.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for n, t in rel["telas"].items():
        print(f"{n}: {len(t['erros'])} erros, {len(t['falhas_de_carregamento'])} arquivos que não carregaram, peso {t['peso_mb']} MB")
        for e in t["erros"][:5] + t["falhas_de_carregamento"][:5]: print("   -", e)
    print(f"Prints em {saida}. Agora olhe um por um.")

if __name__ == "__main__":
    main()
