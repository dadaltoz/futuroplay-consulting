#!/usr/bin/env python3
"""
RAIO-X DO SITE ATUAL · skill "site de outro mundo" (Real Forte Lab · Pixel)

Abre o site da empresa num navegador de verdade e tira tudo o que o Pixel precisa
para entender o negócio: prints (computador e celular), textos, títulos, cores,
fontes, logo, fotos, contatos e as páginas internas principais.

Uso:
    python raio_x.py https://www.empresa.com.br projetos/empresa/raio-x

Precisa de:  pip install playwright   e   python -m playwright install chromium
Saída (na pasta indicada):
    dossie.json      tudo o que foi lido, em dados
    dossie.md        resumo legível (é o que o Pixel lê primeiro)
    print-computador.jpg, print-celular.jpg, print-<pagina>.jpg
    imagens/         fotos e logo baixados do próprio site (até 40)
"""
import json, os, re, sys, urllib.parse, collections

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Falta o Playwright. Rode:  pip install playwright  e depois  python -m playwright install chromium")

# Palavras que indicam páginas internas que valem a visita
PAGINAS_BOAS = re.compile(r"sobre|quem-somos|empresa|historia|institucional|produto|servico|servicos|solucoes|cardapio|menu|portfolio|projetos|contato|marcas|unidades|about|services|products", re.I)
MAX_PAGINAS_INTERNAS = 6
PAGINACAO = re.compile(r"/page/\d+|[?&](page|paged|pagina|p)=\d+", re.I)
MAX_PAGINAS_DE_LISTA = 15
MAX_IMAGENS = 40

# Script que roda DENTRO da página e devolve o que interessa
LEITOR = r"""
() => {
  const limpa = (s) => (s || "").replace(/\s+/g, " ").trim();
  const meta = (n) => { const m = document.querySelector(`meta[name="${n}"],meta[property="${n}"]`); return m ? m.content : ""; };
  const visivel = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  // cores e fontes pesadas pela área ocupada na tela
  const cores = {}, fontes = {};
  const soma = (mapa, k, p) => { if (!k) return; mapa[k] = (mapa[k] || 0) + p; };
  for (const el of document.querySelectorAll("body *")) {
    if (!visivel(el)) continue;
    const r = el.getBoundingClientRect(), s = getComputedStyle(el), area = Math.min(r.width * r.height, 2e6);
    const bg = s.backgroundColor; if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) soma(cores, "fundo " + bg, area);
    if (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
      soma(cores, "texto " + s.color, limpa(el.textContent).length * 40);
      soma(fontes, s.fontFamily.split(",")[0].replace(/["']/g, "").trim(), limpa(el.textContent).length);
    }
  }
  const imgs = [...document.images].filter(visivel).map(i => ({ src: i.currentSrc || i.src, alt: limpa(i.alt), w: i.naturalWidth, h: i.naturalHeight, logo: /logo|marca|brand/i.test((i.src || "") + " " + (i.alt || "") + " " + (i.className || "")) }));
  // fundos com imagem (muito usados em banners)
  for (const el of document.querySelectorAll("section, header, div")) {
    const b = getComputedStyle(el).backgroundImage; const m = b && b.match(/url\(["']?([^"')]+)/);
    if (m && visivel(el) && el.getBoundingClientRect().width > 300) imgs.push({ src: new URL(m[1], location.href).href, alt: "(fundo)", w: 0, h: 0, logo: false });
  }
  const links = [...document.querySelectorAll("a[href]")].map(a => ({ href: a.href, texto: limpa(a.textContent).slice(0, 80) }));
  const contatos = { telefones: [], emails: [], whatsapp: [], redes: [] };
  for (const l of links) {
    if (l.href.startsWith("tel:")) contatos.telefones.push(l.href.slice(4));
    else if (l.href.startsWith("mailto:")) contatos.emails.push(l.href.slice(7).split("?")[0]);
    else if (/wa\.me|whatsapp/.test(l.href)) contatos.whatsapp.push(l.href);
    else if (/instagram|facebook|linkedin|youtube|tiktok|x\.com|twitter/.test(l.href)) contatos.redes.push(l.href);
  }
  const corpo = limpa(document.body.innerText);
  const fones = corpo.match(/\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}/g) || [];
  const ceps = corpo.match(/\d{5}-\d{3}/g) || [];
  return {
    url: location.href, titulo: document.title, descricao: meta("description") || meta("og:description"),
    og_imagem: meta("og:image"), favicon: (document.querySelector("link[rel*=icon]") || {}).href || "",
    idioma: document.documentElement.lang,
    titulos: [...document.querySelectorAll("h1,h2,h3")].filter(visivel).map(h => h.tagName + " " + limpa(h.textContent)).filter(t => t.length > 3).slice(0, 60),
    paragrafos: [...document.querySelectorAll("p,li")].filter(visivel).map(p => limpa(p.textContent)).filter(t => t.length > 40).slice(0, 80),
    botoes: [...document.querySelectorAll("button,a.btn,a[class*=button],a[class*=botao],a[class*=cta]")].filter(visivel).map(b => limpa(b.textContent)).filter(Boolean).slice(0, 30),
    cores: Object.entries(cores).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => [k, Math.round(v)]),
    fontes: Object.entries(fontes).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k]) => k),
    imagens: imgs, links, contatos: { ...contatos, telefones_no_texto: [...new Set(fones)].slice(0, 6), ceps: [...new Set(ceps)].slice(0, 4) },
    tem_video: !!document.querySelector("video, iframe[src*=youtube], iframe[src*=vimeo]"),
    videos: [...document.querySelectorAll("video, video source, iframe[src*=youtube], iframe[src*=vimeo], a[href*='youtube.com/watch'], a[href*='youtu.be'], a[href*='vimeo.com']")].map(v => v.currentSrc || v.src || v.href).filter(Boolean),
    svg_logos: [...document.querySelectorAll("header svg, a[class*=logo] svg, [class*=logo] svg, [id*=logo] svg")].slice(0, 3).map(s => s.outerHTML).filter(t => t.length > 200 && t.length < 400000),
    tamanho_texto: corpo.length
  };
}
"""

def rgb_para_hex(txt):
    m = re.search(r"rgba?\((\d+),\s*(\d+),\s*(\d+)", txt)
    return "#%02X%02X%02X" % tuple(int(x) for x in m.groups()) if m else txt

def nome_arquivo(url, i):
    base = os.path.basename(urllib.parse.urlparse(url).path) or f"imagem-{i}"
    base = re.sub(r"[^A-Za-z0-9._-]", "_", base)[:60]
    return f"{i:02d}-{base}" if "." in base else f"{i:02d}-{base}.jpg"

def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    url, saida = sys.argv[1], sys.argv[2]
    so_prints = "--so-prints" in sys.argv   # modo concorrente: só os prints, sem baixar nada
    if not url.startswith(("http://", "https://", "file://")):
        url = ("http://" if url.startswith(("localhost", "127.0.0.1")) else "https://") + url
    os.makedirs(os.path.join(saida, "imagens"), exist_ok=True)
    dominio = urllib.parse.urlparse(url).netloc
    with sync_playwright() as p:
        nav = p.chromium.launch()
        ctx = nav.new_context(viewport={"width": 1440, "height": 900}, locale="pt-BR",
                              user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36")
        pg = ctx.new_page()
        try:
            pg.goto(url, wait_until="networkidle", timeout=45000)
        except Exception:
            try:
                pg.goto(url, wait_until="domcontentloaded", timeout=45000)
            except Exception as e:
                nav.close(); sys.exit(f"Não consegui abrir {url}. Confira o endereço ou se o site está no ar. Detalhe: {str(e).splitlines()[0][:160]}")
        pg.wait_for_timeout(1500)
        # rola até o fim para carregar imagens preguiçosas
        for _ in range(12):
            pg.mouse.wheel(0, 1400); pg.wait_for_timeout(250)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(600)
        dados = pg.evaluate(LEITOR)
        pg.screenshot(path=os.path.join(saida, "print-computador.jpg"), full_page=True, quality=70, type="jpeg") if pg.evaluate("document.body.scrollHeight") < 16000 else pg.screenshot(path=os.path.join(saida, "print-computador.jpg"), quality=75, type="jpeg")
        pg.screenshot(path=os.path.join(saida, "print-dobra.jpg"), quality=85, type="jpeg")

        # celular
        cel = nav.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="pt-BR")
        pc = cel.new_page()
        try:
            pc.goto(url, wait_until="networkidle", timeout=45000)
        except Exception:
            pass
        pc.wait_for_timeout(1200); pc.screenshot(path=os.path.join(saida, "print-celular.jpg"), quality=75, type="jpeg")
        cel.close()
        if so_prints:
            nav.close()
            resumo = {k: dados[k] for k in ("url", "titulo", "descricao", "titulos", "botoes", "fontes", "tem_video")}
            resumo["cores_hex"] = [[k.split(" ")[0], rgb_para_hex(k)] for k, _ in dados["cores"][:8]]
            json.dump(resumo, open(os.path.join(saida, "resumo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            print(f"Prints do concorrente em {saida} (print-dobra, print-computador, print-celular) e resumo.json.")
            return

        # páginas internas que contam a história da empresa
        vistos, internas = {dados["url"].split("#")[0]}, []
        for l in dados["links"]:
            h = l["href"].split("#")[0]
            if urllib.parse.urlparse(h).netloc == dominio and h not in vistos and PAGINAS_BOAS.search(h + " " + l["texto"]):
                vistos.add(h); internas.append(h)
            if len(internas) >= MAX_PAGINAS_INTERNAS: break
        dados["paginas_internas"] = []
        fila, de_lista = list(internas), 0
        i = -1
        while fila:
            h = fila.pop(0); i += 1
            try:
                pg.goto(h, wait_until="domcontentloaded", timeout=30000); pg.wait_for_timeout(1200)
                d = pg.evaluate(LEITOR)
                for l in d["links"]:   # "página 2, 3, 4..." de listas de produtos
                    hh = l["href"].split("#")[0]
                    if PAGINACAO.search(hh) and urllib.parse.urlparse(hh).netloc == dominio and hh not in vistos and de_lista < MAX_PAGINAS_DE_LISTA:
                        vistos.add(hh); fila.append(hh); de_lista += 1
                dados["videos"] += d.get("videos", [])
                nome = re.sub(r"[^a-z0-9]+", "-", urllib.parse.urlparse(h).path.lower()).strip("-") or f"pagina-{i}"
                pg.screenshot(path=os.path.join(saida, f"print-{nome[:40]}.jpg"), quality=70, type="jpeg")
                dados["paginas_internas"].append({"url": h, "titulos": d["titulos"][:25], "paragrafos": d["paragrafos"][:30]})
                dados["imagens"] += d["imagens"]
                for k in ("telefones", "emails", "whatsapp", "redes", "telefones_no_texto", "ceps"):
                    dados["contatos"][k] += d["contatos"].get(k, [])
            except Exception as e:
                dados["paginas_internas"].append({"url": h, "erro": str(e)[:120]})

        # baixa as imagens do próprio site (as maiores primeiro, logo sempre)
        unicas, vistos_img = [], set()
        for im in sorted(dados["imagens"], key=lambda x: (not x["logo"], -(x["w"] * x["h"]))):
            s = im["src"]
            if not s or s.startswith("data:") or s in vistos_img or s.endswith(".svg") and not im["logo"]: continue
            vistos_img.add(s); unicas.append(im)
        baixadas = []
        for i, im in enumerate(unicas[:MAX_IMAGENS]):
            try:
                r = ctx.request.get(im["src"], timeout=20000)
                if r.ok and len(r.body()) > (150 if im["logo"] else 1500):   # logo pode ser arquivo pequeno
                    arq = nome_arquivo(im["src"], i)
                    open(os.path.join(saida, "imagens", arq), "wb").write(r.body())
                    baixadas.append({**im, "arquivo": "imagens/" + arq, "bytes": len(r.body())})
            except Exception:
                pass
        dados["imagens"] = baixadas
        for k, svg in enumerate(dados.get("svg_logos", [])):
            open(os.path.join(saida, "imagens", f"logo-embutido-{k+1}.svg"), "w", encoding="utf-8").write(svg)
        dados["svg_logos"] = [f"imagens/logo-embutido-{k+1}.svg" for k in range(len(dados.get("svg_logos", [])))]
        dados["videos"] = list(dict.fromkeys(dados.get("videos", [])))[:30]
        nav.close()

    for k in dados["contatos"]:
        dados["contatos"][k] = list(dict.fromkeys(dados["contatos"][k]))[:8]
    dados["cores_hex"] = [[k.split(" ")[0], rgb_para_hex(k), v] for k, v in dados["cores"]]
    dados.pop("links", None)
    json.dump(dados, open(os.path.join(saida, "dossie.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # resumo legível
    L = [f"# Raio-X · {dados['titulo'] or url}", "", f"- Endereço: {dados['url']}", f"- Descrição do próprio site: {dados['descricao'] or '(não tem)'}",
         f"- Fontes usadas: {', '.join(dados['fontes']) or '—'}",
         f"- Cores (pela área na tela): {', '.join(f'{t} {h}' for t, h, _ in dados['cores_hex'][:10])}",
         f"- Imagens baixadas: {len(baixadas)} · logo: {', '.join([i['arquivo'] for i in baixadas if i['logo']] + dados['svg_logos']) or 'não achei — procure no print'}",
         f"- Vídeos achados: {len(dados['videos'])}" + ("".join(f"\n  - {v}" for v in dados['videos'][:12])),
         f"- Páginas visitadas além da inicial: {len(dados['paginas_internas'])}",
         "", "## Contatos achados"] + [f"- {k}: {', '.join(v)}" for k, v in dados["contatos"].items() if v] + \
        ["", "## Títulos da página inicial"] + [f"- {t}" for t in dados["titulos"][:30]] + \
        ["", "## Textos da página inicial"] + [f"- {t[:300]}" for t in dados["paragrafos"][:25]] + \
        ["", "## Botões"] + [f"- {t}" for t in dados["botoes"]]
    for pi in dados["paginas_internas"]:
        L += ["", f"## Página interna: {pi['url']}"] + ([f"- (não abriu: {pi['erro']})"] if "erro" in pi else [f"- {t}" for t in pi["titulos"][:12]] + [f"- {t[:300]}" for t in pi["paragrafos"][:12]])
    L += ["", "## Prints", "- print-dobra.jpg (o que aparece ao abrir), print-computador.jpg (página inteira), print-celular.jpg e um por página interna. OLHE OS PRINTS antes de concluir qualquer coisa."]
    open(os.path.join(saida, "dossie.md"), "w", encoding="utf-8").write("\n".join(L))
    print(f"Raio-X pronto em {saida}: {len(dados['titulos'])} títulos, {len(dados['paragrafos'])} textos, {len(baixadas)} imagens, {len(dados['paginas_internas'])} páginas internas.")

if __name__ == "__main__":
    main()
