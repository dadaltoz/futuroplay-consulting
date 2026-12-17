#!/usr/bin/env python3
"""
PIXEL QUALITY INDEX (PQI) · skill "site de outro mundo"
Mede no navegador a parte verificável por máquina, junta com a ficha do revisor de olho fresco
e escreve pqi.md e pqi.json com a nota de 0 a 100 e o que falta para 90.

Uso:
  python indice_de_qualidade.py <endereço do site> <pasta de saída> [ficha-do-revisor.json] [relatorio-links.json]

- <endereço>: http://localhost:4173 (site rodando) ou caminho do index.html.
- ficha-do-revisor.json: notas de olho, com evidência (modelo: rode o script sem ela e ele escreve
  um modelo vazio em <saída>/ficha-do-revisor.modelo.json). Sem ficha, os blocos de olho valem zero.
- relatorio-links.json: saída do testar_links.py (opcional). Sem ele, o critério de links vale zero.

Regras (references/pixel-quality-index.md):
- critério sem evidência vale zero;
- integração simulada nunca conta como funcionando.
"""
import json, os, pathlib, sys

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Falta o Playwright: pip install playwright && python -m playwright install chromium")

# ---------------------------------------------------------------------------------------------
# 1. Medições no navegador
# ---------------------------------------------------------------------------------------------
LARGURAS = [320, 390, 768, 1440, 1920]

# Mede contraste no fundo REAL atrás de cada texto: sobe na árvore até achar uma cor de fundo opaca.
# Texto sobre imagem de fundo fica como "não medido" (o revisor confere no print).
JS_MEDIDAS = r"""
(() => {
  const visivel = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const rgb = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(',').map(x => parseFloat(x)); return {r:p[0], g:p[1], b:p[2], a: p.length > 3 ? p[3] : 1}; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); };
    return 0.2126*f(c.r) + 0.7152*f(c.g) + 0.0722*f(c.b); };
  const fundoDe = e => { let n = e; while (n && n !== document.documentElement) { const s = getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== 'none') return {imagem: true};
      const c = rgb(s.backgroundColor); if (c && c.a > 0.9) return c; n = n.parentElement; }
    const c = rgb(getComputedStyle(document.body).backgroundColor); return (c && c.a > 0.9) ? c : {r:255,g:255,b:255,a:1}; };
  // ---- contraste
  const textos = [...document.querySelectorAll('p, li, a, button, h1, h2, h3, h4, span, label, td, th, small, figcaption')]
    .filter(e => visivel(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
  let medidos = 0, falhas = [], sobreImagem = 0;
  for (const e of textos.slice(0, 600)) {
    const s = getComputedStyle(e); const cor = rgb(s.color); const f = fundoDe(e);
    if (!cor) continue; if (f.imagem) { sobreImagem++; continue; }
    const L1 = lum(cor), L2 = lum(f); const razao = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const tam = parseFloat(s.fontSize), negrito = parseInt(s.fontWeight) >= 700;
    const grande = tam >= 24 || (tam >= 18.66 && negrito); const minimo = grande ? 3 : 4.5; medidos++;
    if (razao < minimo) falhas.push({texto: e.textContent.trim().slice(0, 40), razao: +razao.toFixed(2), minimo});
  }
  // ---- formulários e nomes
  const campos = [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea')].filter(visivel);
  const semRotulo = campos.filter(c => !(c.labels && c.labels.length) && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby') && !c.getAttribute('title')).length;
  const semNome = [...document.querySelectorAll('a[href], button')].filter(e => visivel(e) && !(e.getAttribute('aria-label') || e.textContent.trim() || e.querySelector('img[alt]:not([alt=""])'))).length;
  const formularios = [...document.querySelectorAll('form')].map(f => ({ acao: f.getAttribute('action') || '', metodo: (f.getAttribute('method') || 'get').toLowerCase(), campos: f.elements.length }));
  // ---- sinais contáveis de página genérica (references/anti-generico.md)
  const todos = [...document.querySelectorAll('body *')].filter(visivel).slice(0, 4000);
  const cs = todos.map(e => [e, getComputedStyle(e)]);
  const cartoes = cs.filter(([e, s]) => parseFloat(s.borderTopLeftRadius) >= 8 && s.boxShadow !== 'none' && e.getBoundingClientRect().width > 140 && e.getBoundingClientRect().height > 100);
  // grade de cartões: 3 ou mais irmãos com o mesmo raio e sombra
  let gradesDeCartoes = 0; const pais = new Map();
  for (const [e, s] of cartoes) { const k = e.parentElement; if (!k) continue; const chave = s.borderTopLeftRadius + '|' + s.boxShadow;
    const m = pais.get(k) || {}; m[chave] = (m[chave] || 0) + 1; pais.set(k, m); }
  for (const m of pais.values()) for (const n of Object.values(m)) if (n >= 3) gradesDeCartoes++;
  const vidro = cs.filter(([e, s]) => (s.backdropFilter || s.webkitBackdropFilter || 'none') !== 'none').length;
  const degradeRoxoAzul = cs.filter(([e, s]) => /gradient/.test(s.backgroundImage) && /(rgb\((1[0-6]\d|[4-9]\d), ?\d{1,2}, ?2[0-5]\d\))|(rgb\(\d{1,2}, ?\d{2,3}, ?2[3-5]\d\))|#(6|7|8|9)[0-9a-f]{1}[0-4][0-9a-f]{1}f[0-9a-f]/i.test(s.backgroundImage)).length;
  const textoDegrade = cs.filter(([e, s]) => /text/.test(s.backgroundClip || s.webkitBackgroundClip || '')).length;
  const raios = {}; for (const [e, s] of cs) { const r = s.borderTopLeftRadius; if (r && r !== '0px') raios[r] = (raios[r] || 0) + 1; }
  const totalArredondados = Object.values(raios).reduce((a, b) => a + b, 0);
  const raioDominante = totalArredondados ? Math.max(...Object.values(raios)) / totalArredondados : 0;
  const rotulos = [...document.querySelectorAll('h1, h2')].filter(h => { const a = h.previousElementSibling;
    return a && visivel(a) && a.innerText.trim().length < 40 && (getComputedStyle(a).textTransform === 'uppercase' || /^[^a-zà-ú]+$/.test(a.innerText.trim())); }).length;
  const emoji = [...document.querySelectorAll('a, button, h1, h2, h3')].filter(e => /\p{Extended_Pictographic}/u.test(e.textContent)).length;
  const icones = [...document.querySelectorAll('svg')].filter(s => { const r = s.getBoundingClientRect(); return visivel(s) && r.width >= 16 && r.width <= 64; }).length;
  const fontes = [...new Set([...document.querySelectorAll('h1, h2, h3, p, a, button')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))];
  const padrao = /playfair|newsreader|instrument serif|fraunces|space mono|ibm plex|^inter$/i;
  const cores = new Set(); for (const [e, s] of cs.slice(0, 1500)) { cores.add(s.color); if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') cores.add(s.backgroundColor); }
  // títulos "X. Y." (dois fragmentos) e "não X, mas Y" no texto visível
  const titulos = [...document.querySelectorAll('h1, h2, h3')].map(h => h.innerText.trim());
  const doisFragmentos = titulos.filter(t => /^[^.!?]{2,40}[.!?]\s+[^.!?]{2,40}[.!?]$/.test(t)).length;
  const corpo = document.body.innerText;
  const naoMas = (corpo.match(/\bnão (é|são|foi)? ?[^.,;]{1,40}, (mas|e sim)\b/gi) || []).length;
  // botões por intenção (rótulos diferentes para a mesma coisa contam como ruído)
  const rotulosBotoes = [...document.querySelectorAll('a[href], button')].filter(visivel).map(e => e.innerText.trim().toLowerCase()).filter(t => t && t.length < 40);
  return {
    contraste: {medidos, falhas: falhas.slice(0, 20), total_falhas: falhas.length, sobre_imagem_nao_medidos: sobreImagem},
    campos: campos.length, campos_sem_rotulo: semRotulo, botoes_links_sem_nome: semNome, formularios,
    generico: {grades_de_cartoes: gradesDeCartoes, vidro_fosco: vidro, degrade_roxo_azul: degradeRoxoAzul, texto_em_degrade: textoDegrade,
      raio_dominante_pct: Math.round(raioDominante * 100), elementos_arredondados: totalArredondados,
      rotulo_caixa_alta_sobre_titulo: rotulos, emoji_em_botao_ou_titulo: emoji, icones_pequenos: icones,
      familias: fontes, familias_padrao_de_gerador: fontes.filter(f => padrao.test(f)), cores_distintas: cores.size,
      titulos_dois_fragmentos: doisFragmentos, frases_nao_x_mas_y: naoMas},
    rotulos_de_botao: [...new Set(rotulosBotoes)].slice(0, 40),
    lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length,
    titulo: document.title, descricao: !!document.querySelector('meta[name=description]'),
    imagens_sem_medida: [...document.images].filter(i => !i.getAttribute('width') && !getComputedStyle(i).aspectRatio.match(/\d/)).length,
    zoom_bloqueado: /maximum-scale=1|user-scalable=no/.test(document.querySelector('meta[name=viewport]')?.content || '')
  };
})()
"""

def medir(alvo, saida):
    r = {"larguras": {}, "erros": [], "falhas": []}
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--use-gl=angle", "--ignore-gpu-blocklist"])
        # larguras: estouro lateral
        for w in LARGURAS:
            ctx = nav.new_context(viewport={"width": w, "height": 900}, locale="pt-BR"); pg = ctx.new_page()
            pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(1500)
            r["larguras"][w] = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            ctx.close()
        # celular: desempenho, erros, medidas
        ctx = nav.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, locale="pt-BR")
        pg = ctx.new_page()
        pg.add_init_script("""window.__lcp=0;window.__cls=0;try{
          new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
          new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true});}catch(e){}""")
        pg.on("console", lambda m: r["erros"].append(m.text[:160]) if m.type == "error" else None)
        pg.on("pageerror", lambda x: r["erros"].append("script: " + str(x)[:160]))
        pg.on("requestfailed", lambda q: r["falhas"].append(q.url[-100:]))
        pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(2500)
        r["lcp_s"] = round(pg.evaluate("window.__lcp||0") / 1000, 2)
        r["peso_primeira_tela_mb"] = round(pg.evaluate("performance.getEntriesByType('resource').reduce((a,x)=>a+(x.transferSize||x.encodedBodySize||0),0)") / 1e6, 2)
        altura = pg.evaluate("document.documentElement.scrollHeight")
        for i in range(8):   # rola tudo para carregar o resto e medir CLS
            pg.evaluate(f"window.scrollTo(0,{int(altura*i/7)})"); pg.wait_for_timeout(500)
        r["cls"] = round(pg.evaluate("window.__cls||0"), 3)
        r["peso_total_mb"] = round(pg.evaluate("performance.getEntriesByType('resource').reduce((a,x)=>a+(x.transferSize||x.encodedBodySize||0),0)") / 1e6, 2)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(400)
        r["medidas"] = pg.evaluate(JS_MEDIDAS)
        ctx.close()
        # teclado: percorre com Tab e confere se o foco aparece (contorno, sombra ou mudança de fundo)
        ctx = nav.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
        pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(1200)
        total = pg.evaluate("[...document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex=\"-1\"])')].filter(e=>e.offsetWidth||e.offsetHeight).length")
        alcancados, sem_foco_visivel = set(), 0
        for _ in range(min(total + 5, 80)):
            pg.keyboard.press("Tab"); pg.wait_for_timeout(60)
            info = pg.evaluate("""(() => { const e = document.activeElement; if (!e || e === document.body) return null;
              const s = getComputedStyle(e); const visivel = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
              const todos = [...document.querySelectorAll('*')]; return {id: todos.indexOf(e), visivel}; })()""")
            if not info: continue
            if info["id"] in alcancados: continue
            alcancados.add(info["id"]); sem_foco_visivel += 0 if info["visivel"] else 1
        r["teclado"] = {"focaveis": total, "alcancados": len(alcancados), "sem_foco_visivel": sem_foco_visivel}
        ctx.close()
        # movimento reduzido e sem JavaScript
        for nome, cfg in {"movimento_reduzido": dict(reduced_motion="reduce"), "sem_js": dict(java_script_enabled=False)}.items():
            ctx = nav.new_context(viewport={"width": 390, "height": 844}, **cfg); pg = ctx.new_page()
            pg.goto(alvo, wait_until="load", timeout=60000); pg.wait_for_timeout(1500)
            r[nome + "_caracteres"] = pg.evaluate("document.body.innerText.trim().length")
            pg.screenshot(path=os.path.join(saida, f"pqi-{nome}.jpg"), quality=70, type="jpeg", full_page=False)
            ctx.close()
        nav.close()
    return r

# ---------------------------------------------------------------------------------------------
# 2. Pontuação: máquina + revisor
# ---------------------------------------------------------------------------------------------
# Critérios de olho: id -> (bloco, pontos máximos, descrição). A ficha do revisor dá {nota, evidencia}.
CRITERIOS_REVISOR = {
    "i_contrato": ("Identidade e direção artística", 5, "A primeira tela cumpre o contrato"),
    "i_marca_dna": ("Identidade e direção artística", 4, "Logo, cores e letras do DNA, nada fora do plano"),
    "i_foto_unica": ("Identidade e direção artística", 4, "Um conceito fotográfico só"),
    "i_secoes_proprias": ("Identidade e direção artística", 4, "Cada seção com forma própria do mundo do cliente"),
    "i_troca_logo": ("Identidade e direção artística", 3, "Teste da troca de logo"),
    "s_arquitetura": ("Adequação ao segmento", 4, "Arquitetura de acordo com o modelo de negócio"),
    "s_info_a_mao": ("Adequação ao segmento", 4, "A informação que esse mercado procura está à mão"),
    "s_movimento": ("Adequação ao segmento", 3, "Nível de movimento igual ao do DNA"),
    "s_vocabulario": ("Adequação ao segmento", 4, "Tom e vocabulário do ofício"),
    "u_tres_toques": ("Experiência do usuário", 4, "Da primeira tela à ação em até 3 toques no celular"),
    "u_nielsen": ("Experiência do usuário", 6, "Heurísticas de Nielsen (média 0-4 × 1,5)"),
    "u_tres_pessoas": ("Experiência do usuário", 3, "Primeira vez, testa limites, celular com uma mão"),
    "u_estados": ("Experiência do usuário", 2, "Estados de erro, vazio e carregando"),
    "c_acao_funciona": ("Estratégia comercial", 4, "A ação está na primeira tela na forma em que funciona"),
    "c_objecoes": ("Estratégia comercial", 4, "Objeções respondidas perto da ação, só com fatos"),
    "c_prova_real": ("Estratégia comercial", 4, "Prova real e nenhuma inventada"),
    "c_acao_um_nome": ("Estratégia comercial", 3, "Uma ação com um nome só; contatos reais"),
    "o_nao_repete": ("Originalidade", 3, "Não repete o projeto anterior"),
    "o_momento_unico": ("Originalidade", 3, "Um momento que só esse negócio teria"),
}

def pontuar(m, ficha, links):
    itens = []   # (bloco, criterio, pontos, maximo, evidencia)
    def add(b, c, p, mx, ev): itens.append({"bloco": b, "criterio": c, "pontos": round(max(0, min(p, mx)), 1), "maximo": mx, "evidencia": ev})
    med = m["medidas"]; g = med["generico"]
    # ---- 4. Qualidade técnica (15)
    B = "Qualidade técnica"
    add(B, "Zero erro de console e zero arquivo que não carrega", 4 if not m["erros"] and not m["falhas"] else (2 if len(m["erros"]) + len(m["falhas"]) <= 2 else 0),
        4, f"{len(m['erros'])} erros, {len(m['falhas'])} falhas de carregamento")
    add(B, "LCP até 2,5 s e CLS até 0,1 no celular", (2 if 0 < m["lcp_s"] <= 2.5 else 0) + (2 if m["cls"] <= 0.1 else 0), 4, f"LCP {m['lcp_s']} s · CLS {m['cls']}")
    if links is None:
        add(B, "Links respondendo", 0, 3, "sem relatório do testar_links.py: rode e passe o arquivo")
    else:
        # Link que a rede da sessão não deixou abrir não é link quebrado: fica de fora da conta,
        # mas tira 1 ponto, porque ninguém confirmou que ele responde
        nao_testados = [l for l in links if not l.get("ok") and str(l.get("nota", "")).startswith("não testável")]
        quebrados = [l for l in links if not l.get("ok") and l not in nao_testados]
        if quebrados: pts = 1 if len(quebrados) <= 1 else 0
        else: pts = 2 if nao_testados else 3
        add(B, "Links respondendo", pts, 3, f"{len(links)} no relatório: {len(quebrados)} quebrados, {len(nao_testados)} não testáveis daqui (rede bloqueada)")
    add(B, "Peso da primeira tela até 3 MB", 2 if m["peso_primeira_tela_mb"] <= 3 else 0, 2, f"{m['peso_primeira_tela_mb']} MB na primeira tela, {m['peso_total_mb']} MB no total")
    add(B, "lang, um h1, título, descrição e imagens com medida",
        (0.5 if med["lang"] else 0) + (0.5 if med["h1"] == 1 else 0) + (0.5 if med["titulo"] and med["descricao"] else 0) + (0.5 if med["imagens_sem_medida"] == 0 else 0),
        2, f"lang '{med['lang']}', {med['h1']} h1, descrição {'sim' if med['descricao'] else 'não'}, {med['imagens_sem_medida']} imagens sem medida")
    # ---- 7. Responsividade e acessibilidade (10)
    B = "Responsividade e acessibilidade"
    estouros = {w: v for w, v in m["larguras"].items() if v > 0}
    add(B, "Nada mais largo que a tela de 320 a 1920 px", 2 if not estouros else 0, 2, "sem estouro" if not estouros else f"estoura em {estouros}")
    c = med["contraste"]
    add(B, "Contraste ≥ 4,5:1 (3:1 em texto grande)", 2 if c["total_falhas"] == 0 and c["medidos"] else (1 if c["total_falhas"] <= 3 else 0), 2,
        f"{c['medidos']} textos medidos, {c['total_falhas']} abaixo do mínimo, {c['sobre_imagem_nao_medidos']} sobre imagem (conferir no print)")
    t = m["teclado"]
    ok_tab = t["focaveis"] > 0 and t["alcancados"] >= min(t["focaveis"], 75) * 0.9
    add(B, "Teclado alcança tudo e o foco aparece", (1 if ok_tab else 0) + (1 if t["sem_foco_visivel"] == 0 and t["alcancados"] else 0), 2,
        f"{t['alcancados']} de {t['focaveis']} alcançados com Tab, {t['sem_foco_visivel']} sem foco visível")
    add(B, "Campos com rótulo; botões e links com nome", 2 if med["campos_sem_rotulo"] == 0 and med["botoes_links_sem_nome"] == 0 else (1 if med["campos_sem_rotulo"] + med["botoes_links_sem_nome"] <= 2 else 0), 2,
        f"{med['campos_sem_rotulo']} campos sem rótulo, {med['botoes_links_sem_nome']} botões/links sem nome")
    add(B, "Movimento reduzido e sem JavaScript mostram o conteúdo; zoom livre",
        (0.7 if m["movimento_reduzido_caracteres"] > 400 else 0) + (0.7 if m["sem_js_caracteres"] > 400 else 0) + (0.6 if not med["zoom_bloqueado"] else 0), 2,
        f"reduzido {m['movimento_reduzido_caracteres']} caracteres, sem JS {m['sem_js_caracteres']}, zoom {'bloqueado' if med['zoom_bloqueado'] else 'livre'}")
    # ---- 6. Originalidade: parte contável (4)
    sinais = {"grades de cartões iguais": g["grades_de_cartoes"], "vidro fosco": g["vidro_fosco"], "degradê roxo/azul": g["degrade_roxo_azul"],
              "texto em degradê": g["texto_em_degrade"], "rótulo em caixa-alta sobre título": g["rotulo_caixa_alta_sobre_titulo"],
              "emoji em botão ou título": g["emoji_em_botao_ou_titulo"], "fonte do padrão de gerador": len(g["familias_padrao_de_gerador"]),
              "títulos em dois fragmentos (X. Y.) além de 1": max(0, g["titulos_dois_fragmentos"] - 1), "'não X, mas Y' além de 2": max(0, g["frases_nao_x_mas_y"] - 2),
              "mesmo raio de canto em mais de 80% dos arredondados": 1 if g["raio_dominante_pct"] > 80 and g["elementos_arredondados"] > 12 else 0}
    justificados = set((ficha or {}).get("sinais_justificados", {}).keys())
    ativos = {k: v for k, v in sinais.items() if v and k not in justificados}
    add("Originalidade", "Zero sinais contáveis de página de IA (ou justificados no livro de decisões)", max(0, 4 - len(ativos)), 4,
        "nenhum" if not ativos else "; ".join(f"{k}: {v}" for k, v in ativos.items()))
    # ---- formulários: simulados não contam
    simulados = [f for f in med["formularios"] if not f["acao"] or f["acao"] in ("#", "javascript:void(0)")]
    # ---- critérios do revisor
    rev = (ficha or {}).get("criterios", {})
    for cid, (bloco, mx, desc) in CRITERIOS_REVISOR.items():
        item = rev.get(cid, {}); nota = float(item.get("nota", 0) or 0); ev = (item.get("evidencia") or "").strip()
        if not ev: nota = 0; ev = "SEM EVIDÊNCIA: vale zero"
        if cid == "c_acao_funciona" and simulados and not item.get("formulario_envia_de_verdade"):
            nota = min(nota, 1); ev += f" · {len(simulados)} formulário(s) sem destino: simulado não conta"
        add(bloco, desc, nota, mx, ev)
    return itens

def modelo_ficha():
    return {"revisor": "subagente de olho fresco", "data": "", "criterios": {cid: {"nota": 0, "evidencia": "", "maximo": mx, "o_que_e": d}
            for cid, (b, mx, d) in CRITERIOS_REVISOR.items()},
            "sinais_justificados": {"(nome do sinal, igual ao relatório)": "(linha do livro de decisões que justifica)"},
            "nielsen": {h: {"nota": None, "achado": ""} for h in ["visibilidade do estado", "linguagem do mundo real", "controle e liberdade", "consistência", "prevenção de erro",
                         "reconhecer em vez de lembrar", "flexibilidade", "estética e minimalismo", "recuperar de erro", "ajuda"]}}

def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    alvo, saida = sys.argv[1], sys.argv[2]
    if not alvo.startswith(("http://", "https://", "file://")): alvo = pathlib.Path(alvo).resolve().as_uri()
    os.makedirs(saida, exist_ok=True)
    ficha = json.load(open(sys.argv[3], encoding="utf-8")) if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else None
    links = json.load(open(sys.argv[4], encoding="utf-8")) if len(sys.argv) > 4 and os.path.exists(sys.argv[4]) else None
    if isinstance(links, dict): links = links.get("links", [])
    if ficha is None:
        json.dump(modelo_ficha(), open(os.path.join(saida, "ficha-do-revisor.modelo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    m = medir(alvo, saida); itens = pontuar(m, ficha, links)
    blocos = {}
    for i in itens:
        b = blocos.setdefault(i["bloco"], {"pontos": 0, "maximo": 0}); b["pontos"] += i["pontos"]; b["maximo"] += i["maximo"]
    total = round(sum(b["pontos"] for b in blocos.values()), 1)
    json.dump({"alvo": alvo, "total": total, "blocos": blocos, "itens": itens, "medidas": m}, open(os.path.join(saida, "pqi.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    ordem = ["Identidade e direção artística", "Adequação ao segmento", "Experiência do usuário", "Qualidade técnica", "Estratégia comercial", "Originalidade", "Responsividade e acessibilidade"]
    linhas = [f"# Pixel Quality Index: {total}/100 {'(passa: meta 90)' if total >= 90 else '(abaixo da meta 90)'}", "", f"Site: {alvo}", "",
              "| Bloco | Pontos |", "|---|---|"] + [f"| {b} | {round(blocos[b]['pontos'],1)} / {blocos[b]['maximo']} |" for b in ordem if b in blocos] + ["", "## Critérios", "",
              "| Bloco | Critério | Pontos | Evidência |", "|---|---|---|---|"] + \
             [f"| {i['bloco']} | {i['criterio']} | {i['pontos']} / {i['maximo']} | {i['evidencia'].replace('|', '/')} |" for i in itens]
    faltam = sorted([i for i in itens if i["pontos"] < i["maximo"]], key=lambda i: i["pontos"] - i["maximo"])
    linhas += ["", "## O que mais tira ponto", ""] + [f"- {i['criterio']}: {i['pontos']}/{i['maximo']} ({i['evidencia']})" for i in faltam[:10]]
    if ficha is None: linhas += ["", "Sem ficha do revisor: os blocos de olho valem zero. Modelo vazio em ficha-do-revisor.modelo.json."]
    open(os.path.join(saida, "pqi.md"), "w", encoding="utf-8").write("\n".join(linhas) + "\n")
    print("\n".join(linhas[:14])); print(f"... detalhes em {os.path.join(saida, 'pqi.md')}")

if __name__ == "__main__":
    main()
