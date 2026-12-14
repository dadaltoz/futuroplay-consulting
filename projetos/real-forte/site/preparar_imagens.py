#!/usr/bin/env python3
"""Copia as imagens do site antigo (raio-x/todas-imagens) para public/img, com nome limpo,
e converte para WebP SEM aumentar o tamanho (cada imagem fica com a largura e a altura originais).
Gera conteudo/imagens.json com arquivo, largura, altura e texto alternativo de cada uma.
Uso: python preparar_imagens.py   (rodar de dentro da pasta site/)"""
import json, os
from PIL import Image

ORIGEM = "../raio-x/todas-imagens"
DESTINO = "public/img"

# grupo -> lista de (arquivo no site antigo, nome limpo, texto alternativo)
MAPA = {  # os ícones azuis pequenos (01- a 10-) foram acrescentados à mão em imagens.json, grupo iconesAzuis
 "marca": [
  ("RFC-LOGOTIPO-REAL-FORTER-ORIGINAL-v2.png", "logo-real-forte", "Real Forte Consultoria · Desde 1982"),
  ("cropped-icone-rfc-512.jpg", "simbolo-real-forte", "Símbolo da Real Forte: a torre"),
  ("6236-_-43-ANOS-_-BANNER-ESTÁTICO_Opção-5_1.png", "banner-44-anos", "Tayo Mattos de Almeida, Filipe Vilela Andrade e Wanderley Dadalto, sócios da Real Forte"),
  ("banner-principal-1.png", "banner-principal", "Movimentando ideias, implantando mudanças, gerando resultados"),
 ],
 "equipe": [
  ("Tayoi-equipe.png", "tayo", "Tayo Mattos de Almeida"),
  ("Wanderlei-equipe.png", "wanderley", "Wanderley Dadalto"),
  ("Michaela-equipe.png", "michaela", "Anne Michaela Gomes de Almeida"),
  ("Filipe-equipe.png", "filipe", "Filipe Vilela Andrade"),
  ("WhatsApp-Image-2022-02-21-at-08.29.23-1-e1645445167842.jpeg", "karini", "Karini De Marchi Frigini"),
 ],
 "depoimentos": [
  ("depoimento-gustavolima-real-forte-1.png", "gustavo-lima", "Gustavo Lima"),
  ("depoimento-alexandre-real-forte.png", "alexandre-fiorot", "Alexandre Fiorot"),
  ("depoimento-cleverson-real-forte.png", "cleverson-pancieri", "Cleverson Pancieri"),
  ("depoimento-paulopinto-real-forte-1.png", "paulo-vieira-pinto", "Paulo Vieira Pinto"),
  ("depoimento-flavio-real-forte.png", "flavio-assis", "Flavio Figueiredo Assis"),
  ("depoimento-elson-real-forte.png", "elson-conde-oliveira", "Elson Conde Oliveira"),
  ("depoimento-valeria-real-forte.png", "valeria-conde-oliveira", "Valeria Conde Oliveira"),
  ("depoimento-wesley-real-forte.png", "wesley-dalapicola", "Wesley Magno Dalapicola"),
  ("depoimento-adriano-real-forte.png", "adriano-nicchio", "Adriano Nicchio"),
  ("pp.jpg", "rogerio-massucatti", "Rogerio Massucatti"),
  ("WhatsApp-Image-2021-08-05-at-16.53.23-1.jpeg", "elson-filho", "Elson Filho"),
 ],
 "clientes": [
  ("cliente-grupolima-real-forte.png", "grupo-lima", "Grupo Lima"),
  ("Elsons-logo-oficial-1.png", "elsons", "Elson's"),
  ("cliente-meridiano-real-forte.png", "cafe-meridiano", "Café Meridiano"),
  ("cliente-vitoriaindustrial-real-forte.png", "vitoria-industrial", "Vitória Industrial"),
  ("cliente-samarco-real-forte.png", "samarco", "Samarco"),
  ("logo-lança-e1667425998945.png", "lanca", "Lança Alimentos"),
  ("cliente-nicchio-real-forte.png", "nicchio", "Nicchio Corretora de Seguros"),
  ("cliente-plenatelecom-real-forte.png", "plena-telecom", "Plena Telecom"),
  ("cliente-gtitelecom-real-forte.png", "gti-telecom", "GTI Telecom"),
  ("cliente-pharmic-real-forte.png", "pharmic", "Pharmic Farmácia de Manipulação"),
  ("cliente-teclit-real-forte-1.png", "tec-lit", "Tec Lit"),
  ("cliente-bombiscoito-real-forte.png", "bom-biscoito", "Bom Biscoito"),
  ("cliente-costagomes-real-forte.png", "costa-gomes", "Costa Gomes Soluções Hospitalares"),
  ("cliente-diskpizza-real-forte.png", "disk-pizza-paulista", "Disk Pizza Paulista"),
  ("cliente-fortlar-real-forte.png", "fortlar", "Fortlar"),
  ("cliente-redeshow-real-forte.png", "rede-show", "Rede Show Supermercados"),
  ("cliente-studiobrasil-real-forte.png", "studio-brasil", "Studio Brasil Companhia de Eventos"),
  ("teste.png", "sao-jose", "São José Supermercados"),
  ("cliente-taki-santarosa-site.png", "taki-da-praca-santa-rosa", "Taki, Da Praça e Santa Rosa"),
  ("Logo-Zampirolli-2-e1613141231280.png", "zampirolli", "Zampirolli"),
  ("FIMAG.png", "fimag", "Grupo FIMAG"),
  ("Devens.png", "devens", "Supermercados Devens"),
  ("cricaré.png", "cricare", "Cricaré Supermercados"),
  ("rn-telecom-1.png", "rn-telecom", "RN Telecom"),
  ("LOGO-NOVA-ONDA-REDE-e1645446411496.png", "nova-onda", "Rede Nova Onda"),
  ("logo-soulog.png", "soulog", "Soulog"),
  ("logo-um-atacarejo-1.png", "um-superatacado", "UM Superatacado"),
  ("Cleanper_-01.png", "cleanper", "Cleanper Suprimentos de Limpeza Profissional"),
  ("Marca-Horizontal_Colorida.png", "somar", "Somar Food Service"),
  ("Oficial-horizontal.png", "vila-vitoria", "Grupo Vila Vitória"),
  ("Apresentação1.png", "zumbitos", "Zumbitos"),
  ("Balai.png", "balai", "Balai vegan treatment"),
  ("Giverny.png", "giverny", "Giverny French Privée Club"),
  ("Trigomais.png", "trigomais", "TrigoMais"),
  ("Feelin.png", "feelin", "Feelin"),
  ("Politintas-1.png", "politintas", "Politintas"),
  ("INTERCORES-logo-2-e1790000243193.png", "intercores", "Intercores Distribuidora"),
  ("Trienno-e1789999621757.png", "trienno", "Trienno Móveis Contemporâneos"),
  ("Logo-WS-e1667424728405.png", "ws-naturais", "WS Naturais"),
  ("Logo-oriundi-e1668778042505.png", "oriundi", "Oriundi Supermercados"),
  ("logo-central-e1667426316506.png", "central", "Central"),
  ("logo-distrimax-1-e1667476825184.png", "distrimax", "Distrimax"),
  ("logo-dpp-e1667426050876.png", "dpp", "DPP Distribuidora Pontoaponto"),
  ("logo-lube-1-e1667476903530.png", "lube", "Lube Distribuidora"),
  ("logo-santos-e1667426065730.png", "santos", "Santos Distribuidor"),
  ("WhatsApp-Image-2023-12-03-at-18.38.11.jpeg", "fiore", "Fiore"),
  ("Slide1-e1724793997743.png", "cescom", "Cescom Distribuidor"),
  ("Fechado_Logo3-1.png", "vitale-frutti", "Vitale Frutti"),
 ],
 "parceiros": [
  ("parceiro-centrocontabil-real-forte.png", "centro-contabil", "Centro Contábil"),
  ("parceiro-fiorot-real-forte.png", "fiorot", "Fiorot Advocacia Tributária e Empresarial"),
  ("BADA.png", "bada", "BADA Advocacia & Consultoria Jurídica"),
  ("Chuva-4.png", "chuva", "Chuva Comunicação Viva"),
  ("drflavia.png", "flavia-dalla-bernardina", "Flávia Dalla Bernardina Propriedade Intelectual"),
  ("Hedge-Tax-PRETA-negativa.png", "hedge-tax", "Hedge Tax Consultoria Tributária"),
  ("LOGO_3-removebg-preview.png", "apd", "APD Advogados"),
 ],
 "banners": [
  ("Banner_Clientes.jpg", "clientes", ""), ("Banner_Contatos.jpg", "contato", ""),
  ("Banner_Depoimentos.jpg", "depoimentos", ""), ("Banner_Equipe-1.jpg", "equipe", ""),
  ("Banner_Histo_ria.jpg", "empresa", ""), ("Banner_Parceiros.jpg", "parceiros", ""),
  ("Banner_Servicos.jpg", "servicos", ""), ("SITE_BANNER-INTERNO_PESQUISA.jpg", "curriculo", ""),
  ("background_direcionadores.png", "direcionadores", ""),
 ],
 "icones": [
  ("diagnostico-empresarial-1.png", "diagnostico-empresarial", ""),
  ("planejamento-estrate_gico-1.png", "planejamento-estrategico", ""),
  ("avaliacao-de-empresas-1.png", "avaliacao-de-empresas-valuation", ""),
  ("planejamento-comercial-1.png", "planejamento-comercial", ""),
  ("Consultoria-em-Formatacao-de-Franquia-01-v2.png", "formatacao-de-franquias", ""),
  ("ICONE_Governanca-Corporativa-em-Empresas-Familiares.png", "governanca-corporativa", ""),
  ("consultoria-financeira-e-orcamentaria-1.png", "consultoria-financeira-e-orcamentaria", ""),
  ("plano-de-negocios.png", "plano-de-negocios-business-plan", ""),
  ("recursos-humanos-1.png", "recursos-humanos", ""),
  ("cursos-e-palestras-1.png", "cursos-e-palestras", ""),
 ],
 "cursos": [
  ("Banner-PLANEJAMENTO-ESTRATEGICO-DE-NEGOCIOS.png", "cartaz-planejamento-estrategico-de-negocios", "Curso Planejamento Estratégico de Negócios"),
  ("Banner-cursos-in-company.png", "cartaz-cursos-in-company", "Conheça nossos cursos In Company"),
  ("Banner-governancacorporativa.png", "cartaz-governanca-corporativa", "Curso Governança Corporativa: Melhores Práticas"),
  ("Banner-GestãoparaResultados.png", "cartaz-gestao-para-resultados", "Curso Gestão para Resultados: Gestores de Alta Performance"),
  ("banner.jpg", "cartaz-formacao-de-consultores", "Curso Formação de Consultores Empresariais"),
  ("Cabeçalho-Formação-de-Consultores-Maio-2022.jpg", "cabecalho-formacao-de-consultores", "Curso Formação de Consultores Empresariais, realização Real Forte Consultoria"),
  ("Cabeçalho-Ficha-Cadastral-publico1.png", "formacao-publico-alvo", "Público-alvo do curso Formação de Consultores Empresariais"),
  ("Ficha-Cadastral-cargahoraria-local.png", "formacao-carga-horaria", "Carga horária, material didático e local do curso Formação de Consultores Empresariais"),
  ("Inscreva-se-2-e1645555088907.jpg", "formacao-inscreva-se", "Clique aqui e inscreva-se"),
  ("Cabeçalho-Ficha-Cadastral-PEN.png", "cabecalho-pen", "Curso Planejamento Estratégico de Negócios, instrutor Wanderley Dadalto"),
  ("publico-PEN.png", "pen-publico-alvo", "Público-alvo do curso Planejamento Estratégico de Negócios"),
  ("cargahoraria-pen.jpg", "pen-carga-horaria", "Carga horária do curso Planejamento Estratégico de Negócios"),
  ("cargahorario-extras-PEN.png", "pen-conteudos-extras", "Conteúdos extras do curso Planejamento Estratégico de Negócios"),
  ("materialdidatico-pen.png", "pen-material-didatico", "Material didático do curso Planejamento Estratégico de Negócios"),
 ],
}

saida = {}
for grupo, itens in MAPA.items():
    saida[grupo] = []
    for origem, nome, alt in itens:
        im = Image.open(os.path.join(ORIGEM, origem))
        w, h = im.size
        tem_transparencia = im.mode in ("RGBA", "LA", "P")
        arq = f"{grupo}/{nome}.webp"
        # WebP: qualidade alta; com transparência quando a original tem
        im = im.convert("RGBA" if tem_transparencia else "RGB")
        im.save(os.path.join(DESTINO, arq), "WEBP", quality=88, method=6)
        saida[grupo].append({"chave": nome, "arquivo": "img/" + arq, "w": w, "h": h, "alt": alt, "origem": origem})

# Recorte da foto dos sócios (parte esquerda do banner de 44 anos), sem ampliar
b = Image.open(os.path.join(ORIGEM, "6236-_-43-ANOS-_-BANNER-ESTÁTICO_Opção-5_1.png")).convert("RGB")
# corta antes do texto do banner (x≈690) e da faixa laranja de baixo
socios = b.crop((0, 0, 680, b.height - 12))
socios.save(os.path.join(DESTINO, "marca/socios.webp"), "WEBP", quality=88, method=6)
saida["marca"].append({"chave": "socios", "arquivo": "img/marca/socios.webp", "w": socios.width, "h": socios.height,
                       "alt": "Tayo Mattos de Almeida, Filipe Vilela Andrade e Wanderley Dadalto, sócios da Real Forte", "origem": "recorte do banner de 44 anos"})
# Ícone da aba do navegador
Image.open(os.path.join(ORIGEM, "cropped-icone-rfc-512.jpg")).convert("RGB").resize((180, 180)).save("public/icone-180.png")
Image.open(os.path.join(ORIGEM, "cropped-icone-rfc-512.jpg")).convert("RGB").resize((32, 32)).save("public/favicon.png")

json.dump(saida, open("conteudo/imagens.json", "w"), ensure_ascii=False, indent=1)
print({g: len(v) for g, v in saida.items()})
