import json, html as H
B='/home/user/futuroplay-consulting/projetos/marbrasa/site/'
c=json.load(open(B+'src/dados/imagens-cenas.json')); p={x['slug']:x for x in json.load(open(B+'src/dados/pedras.json'))}
obras=json.load(open(B+'src/dados/obras.json'))
DROP='https://www.dropbox.com/scl/fo/42w84rzgza910eywmaqtk/APlhjYeD9PMw-zB9oeYfhls?rlkey=ynygexiukfhlyb7qtrqgukoan&amp;e=1&amp;st=uavvyxph&amp;dl=0'
ZAP='https://api.whatsapp.com/send?phone=5528999136971&amp;text='
import urllib.parse as U
def zap(t): return ZAP+U.quote(t)
def pic(img,sizes,alt,w0=1280,lazy=True,cls=''):
    ws=img['larguras']; w=next((x for x in ws if x>=w0),ws[-1]); ss=', '.join(f"/img/{img['arq']}-{x}.webp {x}w" for x in ws)
    return f'<img{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} src="/img/{img["arq"]}-{w}.webp" srcset="{ss}" sizes="{sizes}" alt="{H.escape(alt)}" width="{img["w"]}" height="{img["h"]}"{" loading=lazy decoding=async" if lazy else " fetchpriority=high"}>'
def pagina(nome,titulo,desc,aba,tom,corpo,script):
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} · Marbrasa</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex, nofollow">
<link rel="preload" as="font" type="font/woff2" crossorigin href="./node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="./node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff2">
<link rel="icon" href="/marca/simbolo.png">
<script type="module" src="/src/{script}"></script>
</head>
<body>
<!--cabecalho:{aba}:{tom}-->
<main id="conteudo">
{corpo}
</main>
<!--rodape-->
</body>
</html>'''
def chapinha(s):
    x=p[s]; return f'<a class="mini" href="/pedras.html#{s}">{pic(x["img"]["chapa"],"120px","",480)}<span>{x["nome"]}</span></a>'

# ---------------- PEDREIRAS ----------------
ped=[('itagrauna','Itagraúna','Colatina/ES','Granito Preto São Gabriel e Black Marbrasa.',['preto-sao-gabriel'],'itagrauna','Vista do alto da pedreira Itagraúna',True,
      'A Reserva Ambiental Camilo Cola fica nas proximidades, em São Gabriel da Baunilha.'),
     ('itagaya','Itagaya','Campo Formoso/BA','Quartzitos Verde Gaya e Turquesa.',['gaya','gaya-bourdeaux'],'itagaya','Pedreira publicada na página de pedreiras da Marbrasa',False,''),
     ('itaguandu','Itaguandú','Baixo Guandu/ES','Granito Verde Labrador.',['verde-labrador'],'itaguandu','Vista do alto da pedreira Itaguandú',True,''),
     ('alto-gironda','Alto Gironda','Cachoeiro de Itapemirim/ES','Mármores Branco Cachoeiro, Branco Clássico, Crystal Ice, Crystal Panda, Champagne, Medusa e Branco Cintilante.',['branco-cachoeiro','branco-classico','crystal-ice','crystal-panda','medusa','cintilante'],'alto-gironda','Pedreira publicada na página de pedreiras da Marbrasa',False,''),
     ('itaouro','Itaouro','Gentio do Ouro/BA','Quartzitos Crema e Vênus.',['crema-avore','venus'],'frente-lavra','Frente de lavra publicada na página de pedreiras da Marbrasa',False,'')]
linhas=''
for i,(pid,nome,loc,ext,pedras,foto,alt,certa,nota) in enumerate(ped):
    leg='' if certa else '<figcaption class="etiqueta apoio">Foto da página de pedreiras do site atual. [confirmar com a empresa qual pedreira]</figcaption>'
    linhas+=f'''
    <article class="pedreira surge" id="{pid}">
      <div class="pedreira__nome"><h2><span class="num apoio pedreira__n">{i+1:02d}</span>{nome}</h2><p class="etiqueta">{loc}</p></div>
      <div class="pedreira__texto"><p><b>Extração:</b> {ext}</p>{f"<p>{nota} <a class='seta' href='/a-marbrasa.html#esg'>Conhecer a reserva</a></p>" if nota else ""}
        <div class="pedreira__chapas">{''.join(chapinha(s) for s in pedras)}</div></div>
      <figure class="pedreira__foto">{pic(c[foto],'(max-width:860px) 100vw, 40vw',alt)}{leg}</figure>
    </article>'''
corpo=f'''<section class="capa capa--escura">
  {pic(c['pedreira-aerea'],'100vw','Pedreira da Marbrasa vista do alto, em preto e branco',2000,False,'capa__foto')}
  <div class="capa__texto"><h1>Pedreiras</h1>
    <p>Nos últimos 10 anos, a Marbrasa comercializou milhões de metros quadrados em rochas naturais de pedreiras exclusivas, há mais de 57 anos no mercado.</p></div>
</section>
<section class="faixa faixa--clara"><div class="largo">
  <p class="lide">Cinco pedreiras exclusivas, três no Espírito Santo e duas na Bahia. Escolha uma chapa para ver a ficha da pedra que sai de cada uma.</p>
  {linhas}
  <p class="pedreiras__nota apoio">Pela ficha técnica, o granito Branco Desiree vem da Pedreira Itanorte, em São Domingos do Norte/ES, e os quartzitos Forest Wave, Wild Forest e Green Borealis vêm de pedreira exclusiva na Bahia.</p>
</div></section>
<section class="faixa faixa--escura chamada"><div class="largo chamada__grade">
  <h2>Quer um bloco ou uma chapa de uma destas pedreiras?</h2>
  <a class="botao botao--cheio" href="{zap('Olá! Vim pelo site e quero saber sobre blocos e chapas das pedreiras da Marbrasa.')}" target="_blank" rel="noopener">Falar com vendas</a>
</div></section>'''
open(B+'pedreiras.html','w').write(pagina('pedreiras','Pedreiras','As cinco pedreiras exclusivas da Marbrasa no Espírito Santo e na Bahia, e as pedras que saem de cada uma.','pedreiras','escuro',corpo,'abas.js'))

# ---------------- MARMORARIA ----------------
servicos=['Bancadas comuns','Bancadas especiais com cuba estruturada (esculpida)','Painéis','Divisórias','Pisos','Rodapés','Soleiras','Peitoris','Revestimentos diversos','Móveis (a avaliar o projeto)','Recortados sob medida','Marcadores']
acab=[('Polido','O acabamento mais comum do ramo. Pode ser polido resinado, com resina epóxi na face, que regulariza pequenas imperfeições e realça a cor, ou polido direto.','acab-polido','Granito Preto São Gabriel polido'),
('Escovado','Textura que lembra couro, ora mais profunda, ora mais superficial. Para áreas externas e internas.','acab-escovado','Granito Preto São Gabriel escovado'),
('Flameado','Feito com maçarico em alta temperatura: aspecto rugoso e pouco regular. Muito indicado para projetos externos.','acab-flameado','Fachada em granito Branco Desiree flameado'),
('Acetinado','Superfície lisa, porém fosca.',None,''),
('Levigado','Superfície totalmente regularizada, com efeito fosco. Para áreas internas; em área externa, com ressalvas: tem baixa aderência e os poros não ficam totalmente fechados.',None,''),
('Grafitado','Personalização da superfície, que pode ser feita sobre os outros acabamentos e numa enorme variedade de rochas.',None,''),
('Ripado','Personalização da superfície, como o grafitado. Também pode ser feito sobre os outros acabamentos.',None,''),
('Jateado','',None,''),('Apicoado','',None,'')]
acab_html=''
for n,t,f,alt in acab:
    acab_html+=f'''<li class="acab{' acab--foto' if f else ''}"><h3>{n}</h3>{f'<p>{t}</p>' if t else '<p class="apoio">Descrição a pedir à equipe.</p>'}{pic(c[f],'(max-width:860px) 100vw, 30vw',alt,640) if f else ''}</li>'''
# perfis de borda: desenho esquemático (corte da chapa de 2 cm), não é desenho técnico da empresa
perfis={'Reto':'M10 20 H90 V60 H10','Boleado':'M10 20 H70 A20 20 0 0 1 70 60 H10','Semi-boleado':'M10 20 H78 A12 12 0 0 1 90 32 V60 H10','Chanfrado simples':'M10 20 H80 L90 30 V60 H10',
'Chanfrado invertido':'M10 20 H90 V50 L80 60 H10','Rebaixo':'M10 20 H74 V30 H90 V60 H10','Pingadeira':'M10 20 H90 V60 H76 V52 H70 V60 H10',
'Meia esquadria':'M10 20 H90 L50 60 H10','Antiderrapante':'M10 20 H40 V24 H46 V20 H54 V24 H60 V20 H68 V24 H74 V20 H90 V60 H10'}
test={'Testeira reta':'M10 20 H90 V80 H76 V60 H10','Testeira boleada':'M10 20 H80 A10 10 0 0 1 90 30 V70 A10 10 0 0 1 80 80 H76 V60 H10'}
def perfil(n,d): return f'<li><svg viewBox="0 0 100 90" role="img" aria-label="Corte esquemático da borda {n}"><path d="{d}"/></svg><span>{n}</span></li>'
obras_html=''
for i,o in enumerate(obras):
    f=o['fotos'][0]
    obras_html+=f'<li><button type="button" class="obra" data-obra="{i}" aria-pressed="{"true" if i==2 else "false"}"><span class="num apoio">{i+1:02d}</span> {o["nome"]}</button><figure class="obra__foto">{pic(f,"(max-width:860px) 90vw, 46vw","Obra: "+o["nome"],1280)}</figure></li>'
corpo=f'''<section class="capa capa--clara">
  <div class="capa__texto capa__texto--claro"><p class="etiqueta apoio">Marmoraria Marbrasa</p><h1>A pedra pronta, sob medida.</h1>
  <p>A Marbrasa é também a sua marmoraria. Tecnologia de ponta e habilidade artesanal para levar a pedra natural à sua casa ou ao seu negócio.</p>
  <a class="botao botao--cheio" href="{zap('Olá! Vim pelo site e quero enviar um projeto para a Marmoraria Marbrasa.')}" target="_blank" rel="noopener">Enviar meu projeto</a></div>
  {pic(obras[4]['fotos'][0],'(max-width:860px) 100vw, 55vw','Showroom Marbrasa',1600,False,'capa__lado')}
</section>
<section class="faixa faixa--escura servicos" aria-labelledby="t-serv"><div class="largo servicos__grade">
  <div><h2 id="t-serv">O que fazemos</h2><p class="apoio">Das bancadas aos móveis personalizados.</p>
  <ul class="lista-regua">{''.join(f'<li>{s}</li>' for s in servicos)}</ul></div>
  <div class="servicos__pecas">
    <figure>{pic(c['serv-bancadas'],'(max-width:860px) 90vw, 30vw','Bancada em granito Preto São Gabriel com cuba',640)}<figcaption class="etiqueta">Bancadas</figcaption></figure>
    <figure>{pic(c['serv-soleiras'],'(max-width:860px) 90vw, 30vw','Soleiras em granito Preto São Gabriel',640)}<figcaption class="etiqueta">Soleiras e tiras</figcaption></figure>
    <figure>{pic(c['serv-pisos'],'(max-width:860px) 60vw, 20vw','Pisos em granito Preto São Gabriel',314)}<figcaption class="etiqueta">Pisos</figcaption></figure>
  </div>
</div></section>
<section class="faixa faixa--clara" aria-labelledby="t-acab"><div class="largo">
  <header class="cabeca-secao"><h2 id="t-acab">Acabamentos</h2><p>A mesma pedra muda de cara conforme a superfície. Os textos são do próprio blog da Marbrasa; as fotos, de obras em Preto São Gabriel e Branco Desiree.</p></header>
  <ul class="acabamentos">{acab_html}</ul>
</div></section>
<section class="faixa faixa--branca" aria-labelledby="t-bordas"><div class="largo">
  <header class="cabeca-secao"><h2 id="t-bordas">Bordas e testeiras</h2><p class="apoio">Cortes esquemáticos, só para reconhecer o nome. A medida de cada borda é com a equipe da marmoraria.</p></header>
  <ul class="perfis">{''.join(perfil(n,d) for n,d in perfis.items())}{''.join(perfil(n,d) for n,d in test.items())}</ul>
</div></section>
<section class="faixa faixa--escura" aria-labelledby="t-obras"><div class="largo">
  <header class="cabeca-secao"><h2 id="t-obras">Obras recentes</h2><p class="apoio">Quinze trabalhos da Marmoraria Marbrasa. Passe pelos nomes.</p></header>
  <div class="obras" data-obras><ol class="obras__lista">{obras_html}</ol><div class="obras__vitrine" data-vitrine aria-hidden="true"></div></div>
</div></section>
<section class="faixa faixa--clara chamada"><div class="largo chamada__grade">
  <div><h2>Envie seu projeto.</h2><p>Mande a planta ou o desenho pelo WhatsApp. A equipe da marmoraria responde com o que precisa para orçar.</p></div>
  <div class="chamada__botoes"><a class="botao botao--cheio" href="{zap('Olá! Vim pelo site e quero enviar um projeto para a Marmoraria Marbrasa.')}" target="_blank" rel="noopener">Enviar meu projeto</a>
  <a class="botao" href="{DROP}" target="_blank" rel="noopener">Baixar imagens das pedras em alta</a></div>
</div></section>'''
open(B+'marmoraria.html','w').write(pagina('marmoraria','Marmoraria','Marmoraria Marbrasa: bancadas, pisos, painéis, soleiras e móveis em pedra natural, sob medida, com 9 acabamentos.','marmoraria','claro',corpo,'abas.js'))

# ---------------- A MARBRASA ----------------
valores=[('Qualidade','compromisso com a excelência em todos os nossos produtos e serviços'),('Inovação','implementar continuamente novas ideias e tecnologias'),('Sustentabilidade','respeito ao meio ambiente e às futuras gerações'),('Segurança','priorizar a segurança de nossos colaboradores e operações'),('Ética e Transparência','condução de negócios com integridade e clareza'),('Responsabilidade Social e Ambiental','comprometimento com a sociedade e o meio ambiente'),('Respeito','promover a inclusão, equidade e respeito pelas pessoas e comunidades'),('Comprometimento','dedicação constante aos nossos clientes e parceiros'),('Liderança','ser um exemplo de liderança positiva e inspiradora no mercado')]
relat=[('1º semestre de 2024','https://marbrasa.com.br/wp-content/uploads/2024/04/Relatorio-de-Transparencia-e-Igualdade-Salarial-de-Mulheres-e-Homens-1o-Semestre-2024.zip'),('2º semestre de 2024','https://marbrasa.com.br/wp-content/uploads/2024/12/RELATORIO-TRANSPARENCIA-E-IGUALDADE-SALARIAL-2o-SEMESTRE-2024-MARBRASA.pdf'),('2025','https://marbrasa.com.br/wp-content/uploads/2025/03/Relatorio-Marbrasa-Igualdade.pdf'),('2º semestre de 2025','https://marbrasa.com.br/wp-content/uploads/2025/09/2o-Semestre-2025.-Lei-14.6112023.pdf'),('1º semestre de 2026','https://marbrasa.com.br/wp-content/uploads/2026/03/Marbrasa-Relatorio-de-igualdade-salarial-do-1o-semestre-de-2026.pdf'),('2º semestre de 2026','https://marbrasa.com.br/wp-content/uploads/2026/09/Marbrasa-Relatorio-de-igualdade-salarial-do-2o-semestre-de-2026.pdf')]
blog=[('Granito, mármore e quartzito: características e usos','granito-marmore-e-quartzito-caracteristicas-e-usos-das-rochas-ornamentais'),('Acabamentos de superfícies','acabamentos-de-superficies'),('Entenda a diferença entre granito, mármore e quartzito','entenda-a-diferenca-entre-granito-marmore-e-quartzito'),('Impermeabilizantes e hidrofugantes','impermeabilizantes-e-hidrofugantes'),('Marbrasa na Cachoeiro Stone Fair 2026','marbrasa-na-cachoeiro-stone-fair-2026'),('Outubro Rosa: prevenção e autocuidado','outubro-rosa-marbrasa-reforca-a-importancia-da-prevencao-e-do-autocuidado'),('Dia das Crianças com sessão de cinema para os filhos dos colaboradores','marbrasa-celebra-o-dia-das-criancas-com-sessao-especial-de-cinema-para-colaboradores-e-seus-filhos')]
rua=['crema-avore','forest-wave','gaya','medusa','crystal-ice','branco-classico','preto-sao-gabriel']
corpo=f'''<section class="capa capa--escura">
  {pic(c['sede'],'100vw','Sede da Marbrasa em Cachoeiro de Itapemirim vista do alto',1676,False,'capa__foto')}
  <div class="capa__texto"><p class="etiqueta">A Marbrasa</p><h1>Pioneira no segmento, há 57 anos.</h1>
  <p>Com sede em Cachoeiro de Itapemirim, no Espírito Santo, a Marbrasa extrai, beneficia e vende rochas naturais para todos os continentes. Fundada por Camilo Cola.</p></div>
</section>
<section class="faixa faixa--clara"><div class="largo dupla">
  <div><h2>Missão</h2><p>Produzir e fornecer rochas ornamentais de alta qualidade, atendendo às necessidades e expectativas dos nossos clientes com inovação, segurança e sustentabilidade.</p><p>Nosso compromisso é revelar a beleza natural dos nossos produtos, promovendo a realização de sonhos e valorizando projetos com responsabilidade social e ambiental.</p></div>
  <div><h2>Visão</h2><p>Ser reconhecida globalmente como referência no setor de rochas ornamentais, destacando-se pela excelência em qualidade, sustentabilidade e inovação.</p><p>Estabelecer parcerias sólidas e duradouras, promovendo uma mineração responsável e sustentável, capaz de deixar um legado econômico, social e ambiental.</p></div>
  <div class="dupla__largo"><h2>Valores</h2><dl class="valores">{''.join(f'<div><dt>{a}</dt><dd>{b}.</dd></div>' for a,b in valores)}</dl></div>
</div></section>
<section class="faixa faixa--escura" id="esg" aria-labelledby="t-esg"><div class="largo">
  <header class="cabeca-secao"><h2 id="t-esg">Responsabilidade: ESG Marbrasa</h2><p class="apoio">Um comitê dedicado à sustentabilidade direciona e acompanha as ações nos três pilares.</p></header>
  <div class="esg__reserva">
    {pic(c['reserva'],'(max-width:860px) 100vw, 50vw','Entrada da Reserva Ambiental Camilo Cola',1280)}
    <div><h3>Reserva Ambiental Camilo Cola</h3>
    <p>Em São Gabriel da Baunilha (Colatina/ES), perto da pedreira do Preto São Gabriel. São 270 ha, 74 % de proteção integral e 26 % de uso sustentável.</p><p>Ali acontecem restauração florestal, educação ambiental e pesquisa científica, como o estudo da diversidade de insetos feito com a UFES.</p>
    <p><b>1º lugar no Prêmio Biguá de Sustentabilidade 2023</b>, categoria empresas privadas. A reserva também entrou nas áreas de pesquisa do Regenera Brasil, programa do Governo Federal.</p></div>
  </div>
  <div class="esg__colunas">
    <div><h3>Ambiental</h3><ul class="lista-regua"><li>Reserva Ambiental Camilo Cola</li><li>Prêmio Biguá 2023</li><li>Descarte correto de lixo eletrônico</li></ul></div>
    <div><h3>Social</h3><ul class="lista-regua"><li>RochAtiva: projetos sociais para a população em vulnerabilidade</li><li>Gapcci: apoio a pessoas em tratamento oncológico em Cachoeiro</li><li>Kit Bebê para colaboradoras e colaboradores</li><li>Tampinha Solidária, para a ONG S.O.S Animais de Rua</li><li>Outubro Rosa e Novembro Azul</li></ul></div>
    <div><h3>Governança</h3><ul class="lista-regua"><li>LGPD: proteção de dados de clientes e colaboradores</li><li>Sustentabilidade Evolucional: o processo sucessório mapeado</li><li>Relatórios de transparência e igualdade salarial:<br>{' · '.join(f'<a href="{u}" target="_blank" rel="noopener">{n}</a>' for n,u in relat)}</li></ul></div>
  </div>
  <figure class="premio">{pic(c['premio-gazeta'],'280px','Prêmio Gazeta Empresarial 2024, Exemplos que inspiram',600)}<figcaption class="etiqueta">Prêmio Gazeta Empresarial 2024 · Exemplos que inspiram</figcaption></figure>
</div></section>
<section class="faixa faixa--branca" id="feira" aria-labelledby="t-feira"><div class="largo">
  <header class="cabeca-secao"><h2 id="t-feira">Loft Marbrasa · Cachoeiro Stone Fair 2026</h2>
  <p>Projeto do arquiteto Lucas Pianes. No Loft, a pedra sai da bancada e vira mobiliário, adorno, puxador e detalhe de arquitetura, com obras de arte da Matias Brotas. Tudo executado pela Marmoraria Marbrasa.</p></header>
  <div class="loft">{pic(c['loft-9'],'(max-width:860px) 100vw, 62vw','Loft Marbrasa: sala com mesa e estante',1600)}{pic(c['loft-15'],'(max-width:860px) 50vw, 18vw','Loft Marbrasa: cozinha',640)}{pic(c['loft-16'],'(max-width:860px) 50vw, 18vw','Loft Marbrasa: peça em pedra na estante',640)}{pic(c['loft-18'],'(max-width:860px) 50vw, 18vw','Loft Marbrasa: estante e mesa',640)}</div>
  <p class="loft__rua">Na Rua de Blocos, sete materiais: {', '.join(f'<a href="/pedras.html#{s}">{p[s]["tipo"]} {p[s]["nome"]}</a>' for s in rua)}.</p>
</div></section>
<section class="faixa faixa--clara"><div class="largo dupla">
  <div><h2>Trabalhe conosco</h2><p>A Marbrasa investe no desenvolvimento pessoal e profissional do time dos setores produtivo, administrativo e comercial.</p><a class="seta" href="https://marbrasa.com.br/trabalhe-conosco/" target="_blank" rel="noopener">Ver as oportunidades abertas</a></div>
  <div><h2>Do blog</h2><ul class="lista-regua">{''.join(f'<li><a href="https://marbrasa.com.br/{u}/" target="_blank" rel="noopener">{t}</a></li>' for t,u in blog)}</ul></div>
</div></section>'''
open(B+'a-marbrasa.html','w').write(pagina('a-marbrasa','A Marbrasa','57 anos de Marbrasa: missão, valores, ESG, a Reserva Ambiental Camilo Cola e o Loft da Stone Fair 2026.','a-marbrasa','escuro',corpo,'abas.js'))

# ---------------- CONTATO ----------------
corpo=f'''<section class="faixa faixa--clara contato sob-topo"><div class="largo contato__grade">
  <div><h1>Fale com a Marbrasa.</h1><p class="lide">Nosso time de especialistas atende pelo WhatsApp, pelo telefone e por e-mail.</p>
    <a class="botao botao--cheio" href="{zap('Olá! Vim pelo site e quero falar com vendas.')}" target="_blank" rel="noopener">Falar com vendas</a></div>
  <dl class="contato__lista">
    <div><dt>Telefone</dt><dd><a href="tel:+552821015255">+55 (28) 2101-5255</a></dd></div>
    <div><dt>E-mail</dt><dd><a href="mailto:marbrasa@marbrasa.com.br">marbrasa@marbrasa.com.br</a></dd></div>
    <div><dt>Endereço</dt><dd>Avenida Francisco Mardegan, 631, Bairro Marbrasa, Cachoeiro de Itapemirim/ES<br><a class="seta" href="https://www.google.com/maps/search/?api=1&amp;query={U.quote('Avenida Francisco Mardegan, 631, Cachoeiro de Itapemirim, ES')}" target="_blank" rel="noopener">Abrir no mapa</a></dd></div>
    <div><dt>Catálogo</dt><dd><a href="https://marbrasa.com.br/wp-content/uploads/2026/12/PT-WEB-CATALOGO-MARBRASA.pdf" target="_blank" rel="noopener">Português</a> · <a href="https://marbrasa.com.br/wp-content/uploads/2026/12/EN-WEB-CATALOG-MARBRASA.pdf" target="_blank" rel="noopener" lang="en">English</a> · <a href="https://marbrasa.com.br/wp-content/uploads/2026/12/ES-WEB-CATALOGO-MARBRASA.pdf" target="_blank" rel="noopener" lang="es">Español</a></dd></div>
    <div><dt>Imagens em alta</dt><dd><a href="{DROP}" target="_blank" rel="noopener">Pasta de downloads da Marbrasa</a></dd></div>
    <div><dt>Trabalhe conosco</dt><dd><a href="https://marbrasa.com.br/trabalhe-conosco/" target="_blank" rel="noopener">Banco de talentos e vagas</a></dd></div>
    <div><dt>Redes</dt><dd><a href="https://www.instagram.com/marbrasaoficial/" target="_blank" rel="noopener">Instagram</a> · <a href="https://br.linkedin.com/company/marbrasa" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.youtube.com/@marbrasa9146" target="_blank" rel="noopener">YouTube</a> · <a href="https://www.facebook.com/marbrasa" target="_blank" rel="noopener">Facebook</a></dd></div>
  </dl>
</div></section>
<section class="contato__foto">{pic(c['patio-blocos'],'100vw','Pátio de blocos da Marbrasa',2000)}</section>'''
open(B+'contato.html','w').write(pagina('contato','Contato','Telefone, WhatsApp, e-mail, endereço e catálogos da Marbrasa, em Cachoeiro de Itapemirim (ES).','contato','claro',corpo,'abas.js'))
print('ok')
