# Lê raio-x/html/lojas.html (página de lojas do site antigo) e grava site/conteudo/lojas.json.
# Tudo vem do site antigo, menos "pos" (latitude e longitude APROXIMADAS do bairro,
# usadas só para o mapa esquemático e para "mais perto de mim").
import re, json, html
from pathlib import Path
raiz = Path(__file__).parent.parent
t = (raiz / "raio-x/html/lojas.html").read_text(encoding="utf-8")

# posição aproximada de cada loja (bairro/cidade), na ordem em que aparecem na página
POS = [(-20.283,-40.292),(-20.262,-40.270),(-20.258,-40.268),(-20.263,-40.274),(-20.286,-40.296),(-20.275,-40.285),(-20.311,-40.318),
       (-20.333,-40.285),(-20.348,-40.290),(-20.369,-40.301),
       (-20.195,-40.255),(-20.338,-40.372),
       (-20.672,-40.498),(-20.640,-40.475),(-20.650,-40.487),(-20.635,-40.430),
       (-20.825,-40.620),(-20.800,-40.590),(-20.835,-40.705),
       (-19.820,-40.275),(-19.017,-40.536),(-18.593,-39.732),(-18.418,-39.700),(-18.735,-39.745),(-19.190,-40.097),
       (-22.951,-43.186),(-22.921,-43.230),(-22.920,-42.510),(-21.757,-41.334),(-21.752,-41.324)]

def limpa(s): return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()

lojas = []
for uf in ("es", "rj"):
    ini = t.find(f'data-uf-block="{uf}"')
    fim = t.find('data-uf-block="rj"') if uf == "es" else len(t)
    bloco = t[ini:fim]
    # quebra o bloco em grupos (título de cidade) e cartões
    for grupo in re.split(r'<h2 class="cidade-title">', bloco)[1:]:
        nome_grupo = limpa(grupo.split("</h2>")[0])
        for a in re.findall(r"<article class=\"loja-card\"(.*?)</article>", grupo, re.S):
            horas = re.search(r"data-hours='([^']*)'", a)
            meta = re.search(r'<p class="loja-meta">(.*?)</p>', a, re.S).group(1)
            partes = [limpa(p) for p in re.split(r"<br\s*/?>", meta)]
            endereco, horario = partes[0], partes[1] if len(partes) > 1 else ""
            contato = partes[2] if len(partes) > 2 else ""
            fones = []
            for rotulo, numeros in re.findall(r"(Tel|WhatsApp|Delivery):\s*([^·]+(?:·\s*\(\d+\)[^·]+)*)", contato):
                for n in re.findall(r"\(\d{2}\)\s*[\d-]+", numeros):
                    fones.append({"tipo": rotulo, "numero": n.strip()})
            # "Tel: A · WhatsApp: B": separa de novo para não misturar tipos
            if "WhatsApp" in contato and "Tel" in contato:
                fones = []
                for pedaco in contato.split("·"):
                    pedaco = pedaco.strip()
                    m = re.match(r"(Tel|WhatsApp|Delivery):\s*(.*)", pedaco)
                    tipo = m.group(1) if m else fones[-1]["tipo"]
                    for n in re.findall(r"\(\d{2}\)\s*[\d-]+", pedaco):
                        fones.append({"tipo": tipo, "numero": n})
            elif "Tel:" in contato and "·" in contato:
                fones = [{"tipo": "Tel", "numero": n} for n in re.findall(r"\(\d{2}\)\s*[\d-]+", contato)]
            lojas.append({
                "uf": uf.upper(), "grupo": nome_grupo,
                "nome": limpa(re.search(r"<h3>(.*?)</h3>", a, re.S).group(1)),
                "endereco": endereco, "horario": horario, "contato": contato, "fones": fones,
                "ifood": "Delivery iFood" in a,
                "mapa": html.unescape(re.search(r'href="([^"]+)"', a).group(1)),
                "horas": json.loads(horas.group(1)) if horas and horas.group(1).strip() not in ("", "[]") else None,
            })
assert len(lojas) == len(POS), (len(lojas), len(POS))
for l, p in zip(lojas, POS): l["pos"] = p
(raiz / "site/conteudo/lojas.json").write_text(json.dumps(lojas, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(lojas))
for l in lojas: print(l["grupo"], "|", l["nome"], "|", l["fones"], "|", "horas" if l["horas"] else "SEM HORAS")
