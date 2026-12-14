#!/usr/bin/env python3
"""Lê o texto das 22 páginas do site antigo (conteudo-bruto.json, saído da varredura)
e grava conteudo/textos.json já organizado: serviços, história, direcionadores, equipe,
depoimentos e cursos. NENHUM texto é escrito aqui: tudo vem do site antigo.
Uso: python extrair_conteudo.py   (de dentro da pasta site/)"""
import json, re

bruto = json.load(open("conteudo-bruto.json"))

def limpar_blocos(blocos):
    """Tira duplicatas do WordPress e transforma 'item que contém o item seguinte' em subtítulo."""
    saida = []
    for i, b in enumerate(blocos):
        t = b["t"].strip()
        if not t or t.startswith("<span") or t in ("Etapas:",) and False:
            continue
        prox = blocos[i + 1]["t"] if i + 1 < len(blocos) else ""
        if b["tipo"] == "item" and prox and prox in t and len(t) > len(prox):
            cabeca = t.split(prox)[0].strip()
            saida.append({"tipo": "sub", "t": cabeca})
            continue
        if b["tipo"] == "h1":
            continue
        saida.append({"tipo": b["tipo"], "t": t})
    return saida

SERVICOS = ["diagnostico-empresarial", "planejamento-estrategico", "avaliacao-de-empresas-valuation",
            "planejamento-comercial", "formatacao-de-franquias", "governanca-corporativa",
            "consultoria-financeira-e-orcamentaria", "plano-de-negocios-business-plan", "recursos-humanos",
            "cursos-e-palestras", "auditoria-pericia-e-controladoria", "consultoria-organizacional"]
servicos = {s: limpar_blocos(bruto["servicos/" + s]) for s in SERVICOS}
# O título que o site antigo usa na página (h1)
titulos = {s: next(b["t"] for b in bruto["servicos/" + s] if b["tipo"] == "h1") for s in SERVICOS}

historia = [b["t"] for b in bruto["historia"] if b["tipo"] == "p"]

home = bruto["home"]
def depois_de(titulo):
    i = next(k for k, b in enumerate(home) if b["t"] == titulo)
    return home[i + 1]["t"]
direcionadores = {
    "negocio": depois_de("NEGÓCIO"), "missao": depois_de("MISSÃO"), "visao": depois_de("VISÃO"),
    "valores": [],
}
for b in home:
    m = re.match(r"^(CONHECIMENTO|PESSOAS|ÉTICA|PARCEIROS) (.+)$", b["t"])
    if m:
        direcionadores["valores"].append({"nome": m.group(1).capitalize(), "texto": m.group(2)})

# Depoimentos: os 10 da página Depoimentos ("Por NOME, CARGO “TEXTO”") + o 11º, que só aparece na home
depoimentos = []
for b in bruto["depoimentos"]:
    m = re.match(r"^Por ([^,]+), (.+?) “(.+)”$", b["t"])
    if m:
        depoimentos.append({"autor": m.group(1).strip(), "cargo": m.group(2).strip(), "texto": m.group(3).strip(), "fonte": "página Depoimentos"})
for b in home:
    m = re.match(r"^“(.+)” (Elson Filho), (.+)$", b["t"])
    if m and b["tipo"] == "item":
        depoimentos.append({"autor": m.group(2), "cargo": m.group(3), "texto": m.group(1), "fonte": "página inicial"})
        break

cursos = {
    "formacao-de-consultores-empresariais": limpar_blocos(bruto["formacao-de-consultores-empresariais"]),
    "planejamento-estrategico-de-negocios": limpar_blocos(bruto["planejamento-estrategico"]),
}
equipe_bruta = [b for b in bruto["equipe"]]
contato = next(b["t"] for b in bruto["contatos"] if b["t"].startswith("Email:"))

json.dump({"servicos": servicos, "titulos": titulos, "historia": historia, "direcionadores": direcionadores,
           "depoimentos": depoimentos, "cursos": cursos, "equipeBruta": equipe_bruta, "contato": contato},
          open("conteudo/textos.json", "w"), ensure_ascii=False, indent=1)
print(len(depoimentos), "depoimentos;", len(historia), "parágrafos de história;", [ (k, len(v)) for k, v in servicos.items()])
