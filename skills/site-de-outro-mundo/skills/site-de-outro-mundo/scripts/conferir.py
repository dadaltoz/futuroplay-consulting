#!/usr/bin/env python3
"""
CONFERIR O SITE · skill "site de outro mundo"
Abre o site novo no computador, no celular, no tablet (768 px), numa tela grande (1920 px), a 320 px,
com movimento reduzido e sem JavaScript, rola em etapas, tira prints e lista erros.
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
                          "celular": dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
                          "tablet": dict(viewport={"width": 768, "height": 1024}, is_mobile=True, has_touch=True),
                          "tela-grande": dict(viewport={"width": 1920, "height": 1080}),
                          "celular-320": dict(viewport={"width": 320, "height": 640}, is_mobile=True, has_touch=True),
                          "movimento-reduzido": dict(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce"),
                          "sem-javascript": dict(viewport={"width": 1440, "height": 900}, java_script_enabled=False)}.items():
            ctx = nav.new_context(**cfg, locale="pt-BR"); pg = ctx.new_page(); erros, falhas = [], []
            # mede LCP (maior elemento da primeira tela) e CLS (quanto a página "pula") desde o primeiro byte
            pg.add_init_script("""window.__lcp=0;window.__cls=0;
              try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
                  new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true});}catch(e){}""")
            pg.on("console", lambda m, e=erros: e.append(m.text[:200]) if m.type == "error" else None)
            pg.on("pageerror", lambda x, e=erros: e.append("ERRO DE SCRIPT: " + str(x)[:200]))
            if nome != "sem-javascript":   # sem script, o navegador cancela os módulos de propósito
                pg.on("requestfailed", lambda r, f=falhas: f.append(r.url[-120:]))
            pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(2500)
            # LCP e botão na primeira tela são medidos AQUI, antes de rolar: depois da rolagem o LCP
            # passa a contar fotos do fim da página e o "primeira tela" vira a última tela.
            antes = pg.evaluate("""() => ({ lcp_s: +((window.__lcp||0)/1000).toFixed(2),
              botao_na_primeira_tela: [...document.querySelectorAll('a[href],button')].some(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0 && (/pedi|or[cç]ament|whats|comprar|montar|ligar|agendar|visit|reserv|falar|fale com|vendas/i.test(e.textContent) || /whatsapp\\.com|wa\\.me|^tel:|^mailto:/i.test(e.getAttribute('href') || '')); }) })""")
            altura = pg.evaluate("document.documentElement.scrollHeight"); vh = cfg["viewport"]["height"]
            for i in range(etapas):
                y = int((altura - vh) * i / max(1, etapas - 1))
                # rolagem instantânea: com scroll suave o print sai antes de a seção chegar e fica em branco
                pg.evaluate(f"window.scrollTo({{top:{y},behavior:'instant'}})"); pg.wait_for_timeout(900)
                pg.screenshot(path=os.path.join(saida, f"{nome}-{i+1:02d}.jpg"), quality=80, type="jpeg")
            webgl = pg.evaluate("(() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch(e) { return false } })()")
            peso = pg.evaluate("performance.getEntriesByType('resource').reduce((a, r) => a + (r.transferSize || r.encodedBodySize || 0), 0)")
            # auditoria automática: o que dá para pegar sem olho humano
            auditoria = pg.evaluate("""(() => ({
              lcp_s: +((window.__lcp||0)/1000).toFixed(2), cls: +(window.__cls||0).toFixed(3),
              mais_largo_que_a_tela_px: document.documentElement.scrollWidth - document.documentElement.clientWidth,
              h1: document.querySelectorAll('h1').length,
              lang: document.documentElement.lang,
              botoes_sem_nome: [...document.querySelectorAll('a[href],button')].filter(e => e.offsetWidth && !(e.getAttribute('aria-label') || e.textContent.trim())).length,
              imagens_sem_alt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(-60)),
              imagens_sem_medida: [...document.images].filter(i => !i.getAttribute('width') && !getComputedStyle(i).aspectRatio.match(/\\d/)).length,
              alvos_menores_que_44px: [...document.querySelectorAll('a[href],button,input,select')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.width < 44 && r.height < 44); }).length,
              botao_na_primeira_tela: [...document.querySelectorAll('a[href],button')].some(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0 && (/pedi|or[cç]ament|whats|comprar|montar|ligar|agendar|visit|reserv|falar|fale com|vendas/i.test(e.textContent) || /whatsapp\\.com|wa\\.me|^tel:|^mailto:/i.test(e.getAttribute('href') || '')); }),
              texto_visivel: document.body.innerText.trim().length,
              zoom_bloqueado: /maximum-scale=1|user-scalable=no/.test(document.querySelector('meta[name=viewport]')?.content || '')
            }))()""")
            # recusas contáveis: sinais de página gerada por IA que dá para contar (meta: zero em cada um)
            recusas = pg.evaluate("""(() => {
              const visivel = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
              // fundo de cada seção de primeiro nível, para contar 3 seguidas iguais
              const secoes = [...document.querySelectorAll('main > section, main > div > section, body > section, main > article')].filter(visivel);
              const fundo = (e) => { let n = e; while (n) { const s = getComputedStyle(n);
                if (s.backgroundImage !== 'none') return s.backgroundImage.slice(0, 40);
                if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') return s.backgroundColor;
                n = n.parentElement; } return 'rgb(255, 255, 255)'; };
              const fundos = secoes.map(fundo); let seguidas = 1, pior = fundos.length ? 1 : 0;
              for (let i = 1; i < fundos.length; i++) { seguidas = fundos[i] === fundos[i - 1] ? seguidas + 1 : 1; pior = Math.max(pior, seguidas); }
              // rótulo curto em caixa-alta logo antes de h1/h2
              const rotulos = [...document.querySelectorAll('h1, h2')].filter(h => { const a = h.previousElementSibling;
                return a && visivel(a) && a.innerText.trim().length < 40 && (getComputedStyle(a).textTransform === 'uppercase' || /^[^a-zà-ú]+$/.test(a.innerText.trim())); }).length;
              const gradiente_no_texto = [...document.querySelectorAll('h1, h2, h3, p, span')].filter(e => /text/.test(getComputedStyle(e).backgroundClip || getComputedStyle(e).webkitBackgroundClip || '')).length;
              const emoji_em_botao = [...document.querySelectorAll('a, button')].filter(e => /\\p{Extended_Pictographic}/u.test(e.textContent)).length;
              const padrao = /playfair|newsreader|instrument serif|fraunces|space mono|ibm plex|inter\\b/i;
              const fontes = [...new Set([...document.querySelectorAll('h1, h2, h3, p, a, button')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))];
              const paragrafos_longos = [...document.querySelectorAll('p')].filter(p => visivel(p) && p.innerText.trim().split(/\\s+/).length > 45).length;
              return { secoes: fundos.length, mesmo_fundo_seguidas: pior, rotulo_caixa_alta_antes_do_titulo: rotulos,
                gradiente_no_texto, emoji_em_botao, familias: fontes, familias_padrao_de_gerador: fontes.filter(f => padrao.test(f)),
                paragrafos_com_mais_de_45_palavras: paragrafos_longos, palavras_na_aba: document.body.innerText.trim().split(/\\s+/).length };
            })()""")
            rel["telas"][nome] = {"altura_px": altura, "erros": erros, "falhas_de_carregamento": falhas, "webgl": webgl, "peso_mb": round(peso / 1e6, 1), "auditoria": {**auditoria, **antes}, "recusas": recusas}
            ctx.close()
        nav.close()
    json.dump(rel, open(os.path.join(saida, "relatorio.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for n, t in rel["telas"].items():
        print(f"{n}: {len(t['erros'])} erros, {len(t['falhas_de_carregamento'])} arquivos que não carregaram, peso {t['peso_mb']} MB")
        for e in t["erros"][:5] + t["falhas_de_carregamento"][:5]: print("   -", e)
        a = t["auditoria"]
        print(f"   LCP {a['lcp_s']} s (meta até 2,5) · CLS {a['cls']} (meta até 0,1) · {a['h1']} h1 · lang '{a['lang']}'")
        avisos = [f"página {a['mais_largo_que_a_tela_px']} px mais larga que a tela" if a['mais_largo_que_a_tela_px'] > 0 else "",
                  f"{a['botoes_sem_nome']} botões/links sem nome" if a['botoes_sem_nome'] else "",
                  f"{len(a['imagens_sem_alt'])} imagens sem alt" if a['imagens_sem_alt'] else "",
                  f"{a['imagens_sem_medida']} imagens sem width/height ou aspect-ratio" if a['imagens_sem_medida'] else "",
                  f"{a['alvos_menores_que_44px']} alvos de toque menores que 44 px" if n == "celular" and a['alvos_menores_que_44px'] else "",
                  "zoom bloqueado no viewport" if a['zoom_bloqueado'] else "",
                  "nenhum botão de ação (pedir, orçamento, WhatsApp, comprar…) na primeira tela" if n == "celular" and not a['botao_na_primeira_tela'] else "",
                  f"sem JavaScript a página mostra só {a['texto_visivel']} caracteres: algo nasce escondido no HTML" if n == "sem-javascript" and a['texto_visivel'] < 400 else ""]
        for av in filter(None, avisos): print("   ! ", av)
        r = t["recusas"]
        if n == "computador":   # as recusas não mudam por tela; mostra uma vez
            print(f"   Recusas contáveis (meta zero): {r['secoes']} seções · fontes {', '.join(r['familias'][:4])}")
            recusas = [f"{r['mesmo_fundo_seguidas']} seções seguidas com o mesmo fundo (máximo 2: troque o material)" if r['mesmo_fundo_seguidas'] >= 3 else "",
                       f"{r['rotulo_caixa_alta_antes_do_titulo']} rótulos em caixa-alta logo acima de título" if r['rotulo_caixa_alta_antes_do_titulo'] else "",
                       f"{r['gradiente_no_texto']} textos com degradê (background-clip: text)" if r['gradiente_no_texto'] else "",
                       f"{r['emoji_em_botao']} botões ou links com emoji" if r['emoji_em_botao'] else "",
                       f"fontes do padrão de gerador: {', '.join(r['familias_padrao_de_gerador'])} (só se a marca usar)" if r['familias_padrao_de_gerador'] else "",
                       f"{len(r['familias'])} famílias de fonte (o plano pede 2)" if len(r['familias']) > 3 else "",
                       f"{r['paragrafos_com_mais_de_45_palavras']} parágrafos com mais de 45 palavras (troque por material)" if r['paragrafos_com_mais_de_45_palavras'] else ""]
            for av in filter(None, recusas): print("   x ", av)
    print(f"Prints em {saida}. Agora olhe um por um.")

if __name__ == "__main__":
    main()
