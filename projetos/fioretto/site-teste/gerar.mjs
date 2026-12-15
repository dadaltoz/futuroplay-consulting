// Gera as 5 abas do site (arquivos .html na raiz desta pasta) a partir de um molde só.
// Rode "npm run build": ele chama este arquivo e depois o Vite.
// Todo texto vem do site antigo da Fioretto (raio-x/html). Cardápio em conteudo/cardapio.mjs,
// lojas em conteudo/lojas.json (gerado por raio-x/extrair_lojas.py).
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { gruposSorvete, sabores, picoles, acai, sobremesas, bolos, paraLevar, depoimentos } from "./conteudo/cardapio.mjs";

const lojas = JSON.parse(readFileSync(new URL("./conteudo/lojas.json", import.meta.url), "utf8"));
const medidas = JSON.parse(readFileSync(new URL("./public/img/fotos/medidas.json", import.meta.url), "utf8"));

// Escapa texto para HTML
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Foto do site antigo. "largura" é o tamanho máximo em que ela aparece: nunca maior que o original.
function foto(nome, alt, { largura = 800, classe = "", carregar = "lazy" } = {}) {
  const [w, h] = medidas[nome];
  const l = Math.min(largura, w);
  return `<img class="${classe}" src="img/fotos/${nome}.webp" alt="${esc(alt)}" width="${l}" height="${Math.round((l * h) / w)}" style="--max:${w}px" loading="${carregar}" decoding="async">`;
}

// Logo oficial (PNG do site antigo, nunca redesenhado)
const logo = (classe = "", carregar = "eager") =>
  `<img class="logo ${classe}" src="img/logo.png" alt="Fioretto Sorveteria" width="584" height="226" loading="${carregar}">`;

const abas = [
  ["index.html", "Início"],
  ["cardapio.html", "Cardápio"],
  ["lojas.html", "Lojas"],
  ["historia.html", "Nossa história"],
  ["contato.html", "Contato"],
];

// Regiões do rodapé, exatas do site antigo
const regioes = `<div><h3>Espírito Santo</h3><p>Grande Vitória: Vitória, Vila Velha, Serra e Cariacica</p><p>Guarapari e Anchieta: Centro, Bacutia, Praia do Morro, Setiba, Castelhanos, Ubu e Iriri</p><p>Norte e interior: Aracruz, Sooretama, São Gabriel da Palha, Conceição da Barra, Itaúnas e São Mateus</p></div>
<div><h3>Rio de Janeiro</h3><p>Capital: Botafogo e Tijuca</p><p>Saquarema</p><p>Campos dos Goytacazes: Pelinca e Centro</p></div>`;

// Dados para o Google (schema.org), só com o que está no site atual da Fioretto
const empresa = { "@type": "Organization", name: "Fioretto Sorveteria", foundingDate: "1982", slogan: "Momentos sempre mais saborosos", url: "https://fioretto.com.br/", logo: "https://fioretto.com.br/wp-content/uploads/2024/04/LOGO-VERDE-E-VERMOELHO-FIORETTO-1.png", sameAs: ["https://www.instagram.com/fiorettosorveteria/", "https://www.facebook.com/fiorettosorveteria"] };
const dadosLojas = lojas.map((l) => ({ "@type": "IceCreamShop", name: `Fioretto Sorveteria — ${l.nome}`, parentOrganization: { "@type": "Organization", name: "Fioretto Sorveteria" }, address: { "@type": "PostalAddress", streetAddress: l.endereco, addressRegion: l.uf, addressCountry: "BR" }, ...(l.fones[0] ? { telephone: "+55 " + l.fones[0].numero } : {}) }));
const ld = (dados) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...(Array.isArray(dados) ? { "@graph": dados } : dados) })}</script>`;

function pagina({ arquivo, titulo, descricao, corpo, script, classe = "" }) {
  const menu = abas
    .map(([href, nome]) => `<a href="${href}"${href === arquivo ? ' aria-current="page"' : ""}>${nome}</a>`)
    .join("");
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="claude:search" content="Proposta do Real Forte Lab para o site da Fioretto Sorveteria (Espírito Santo e Rio de Janeiro), com cinco abas. No Início a pessoa se serve no balcão do self service: toca nas cubas da vitrine, cada sabor cai como uma bola no copinho, baixa o cartão Meu copinho Fioretto e vê a loja aberta mais perto. Cardápio com busca, mapa das 30 lojas aceso pelo horário de agora, história da fábrica desde 1982. Verde-limão, vermelho e creme da marca.">
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="img/compartilhar.jpg">
<meta property="og:type" content="website">
<meta name="theme-color" content="#93C14A">
<link rel="icon" href="icone.svg" type="image/svg+xml">
${arquivo === "index.html" ? ld(empresa) : arquivo === "lojas.html" ? ld(dadosLojas) : ""}
<link rel="preload" href="fontes/madurai-slab.woff2" as="font" type="font/woff2" crossorigin>
${arquivo === "index.html" ? '<link rel="preload" href="img/copo-fundo.webp" as="image" fetchpriority="high">' : ""}
</head>
<body class="${classe}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="faixa-proposta" role="note">Demonstração do Real Forte Lab · não é o site oficial da Fioretto · site oficial: <a href="https://www.fioretto.com.br">fioretto.com.br</a></div>
<header class="topo">
  <a class="marca" href="index.html" aria-label="Fioretto Sorveteria, início">${logo()}</a>
  <button class="abrir-menu" type="button" aria-expanded="false" aria-controls="menu"><span aria-hidden="true"></span>Menu</button>
  <nav id="menu" class="menu" aria-label="Abas do site">${menu}</nav>
  <a class="botao-copinho" href="index.html#balcao" aria-label="Meu copinho"><span class="mini-copo" aria-hidden="true"></span><span class="copinho-conta" data-conta>0</span></a>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="rodape-marca">${logo("logo-rodape", "lazy")}<p><strong>Momentos sempre mais saborosos.</strong></p><p>Sorveteria boutique desde 1982, no Espírito Santo e no Rio de Janeiro.</p></div>
  <div class="rodape-regioes">${regioes}</div>
  <nav class="rodape-abas" aria-label="Navegue"><h3>Navegue</h3><a href="lojas.html">Todas as lojas e horários</a><a href="cardapio.html">Cardápio</a><a href="historia.html">Nossa história</a><a href="contato.html">Contato</a><a href="https://www.instagram.com/fiorettosorveteria/" rel="noopener" target="_blank">Instagram</a><p class="rodape-horario">Horários em geral das 12h às 22h — confira cada unidade na página de lojas.</p></nav>
  <p class="rodape-proposta"><strong>Proposta · Real Forte Lab</strong> · Site feito como proposta para a Fioretto Sorveteria e ainda não aprovado por ela. Textos, fotos, logo e lojas vêm do site atual da Fioretto. As cubas, as bolas e o copinho são ilustrações geradas por IA, até a loja mandar as fotos dos sabores.</p>
</footer>
<div class="aviso" role="status" aria-live="polite" data-aviso></div>
<script type="module" src="/src/${script}.js"></script>
</body>
</html>
`;
}

// Selo das ilustrações (cubas)
const seloIA = `<span class="selo-ia">ilustração gerada por IA · aguardando foto da loja</span>`;

// Botão de uma cuba da vitrine
const cuba = (s) => `<button class="cuba" type="button" data-sabor="${s.id}" aria-label="Pôr ${esc(s.nome)} no copinho">
  <span class="cuba-sorvete" style="background-image:url(img/cubas/${s.cuba}.webp)"></span>
  <span class="cuba-nome">${esc(s.nome)}${s.nota ? `<small>${esc(s.nota)}</small>` : ""}</span>
</button>`;

// Copinho de verdade: foto de um copo liso (gerada por IA, sem logo: não redesenhamos a embalagem da marca)
// em duas camadas. As bolas ficam entre o "fundo" (copo inteiro) e a "frente" (só a borda da frente e o corpo),
// assim a borda cobre a base das bolas como num copo de verdade. Tamanho controlado pela variável CSS --w.
const copoReal = (atributos = "") => `<div class="copo-real" ${atributos}>
  <span class="copo-chao" aria-hidden="true"></span>
  <img class="copo-fundo" src="img/copo-fundo.webp" width="600" height="716" alt="" decoding="async">
  <span class="copo-boca" aria-hidden="true"></span>
  <div class="bolas" data-bolas></div>
  <img class="copo-frente" src="img/copo-frente.webp" width="600" height="716" alt="" decoding="async">
</div>`;

// ---------- Início ----------
const balcao = `<section class="balcao" id="balcao" aria-labelledby="balcao-titulo">
  <div class="balcao-cabeca" data-revelar>
    <p class="chamada">O self service é a experiência Fioretto</p>
    <h2 id="balcao-titulo">Monte o sorvete <em>do seu jeito</em></h2>
    <p>Aqui, quem monta o sorvete é você: escolha entre dezenas de sabores, combine quantos quiser no mesmo copinho e finalize com caldas, confeitos e coberturas. Você define a quantidade — e cada visita vira uma combinação nova.</p>
  </div>
  <div class="balcao-grade">
    <div class="vitrine">
      <div class="vitrine-abas" role="tablist" aria-label="Sabores por tipo">
        ${gruposSorvete.map((g, i) => `<button role="tab" type="button" id="aba-${g.id}" aria-controls="painel-${g.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${g.nome} <span>${sabores.filter((s) => s.grupo === g.id).length}</span></button>`).join("")}
      </div>
      ${gruposSorvete.map((g, i) => `<div class="vitrine-painel" role="tabpanel" id="painel-${g.id}" aria-labelledby="aba-${g.id}"${i ? " hidden" : ""}>
        <div class="cubas">${sabores.filter((s) => s.grupo === g.id).map(cuba).join("")}</div>
      </div>`).join("")}
      <p class="vitrine-rodape">${seloIA} Toque num sabor para pôr uma bola no copinho.</p>
    </div>
    <aside class="copinho" aria-labelledby="copinho-titulo" data-copinho>
      <h3 id="copinho-titulo">Meu copinho</h3>
      <div class="copinho-palco" data-palco>
        ${copoReal('data-copo-balcao')}
        <p class="copinho-vazio" data-vazio>Seu copinho está vazio.<br>Escolha um sabor na vitrine.</p>
      </div>
      <ol class="copinho-lista" data-lista aria-live="polite"></ol>
      <div class="copinho-acoes">
        <button class="botao botao-linha" type="button" data-tirar disabled>Tirar a última</button>
        <button class="botao botao-linha" type="button" data-esvaziar disabled>Esvaziar</button>
      </div>
      <p class="copinho-nota">Complete com caldas, confeitos e coberturas à parte.</p>
      <button class="botao botao-cheio botao-largo" type="button" data-pronto disabled>Pronto, montei</button>
    </aside>
  </div>
  <div class="pronto" data-pronto-area hidden tabindex="-1">
    <div class="pronto-cartao">
      <img data-cartao alt="Cartão Meu copinho Fioretto com os sabores escolhidos" width="540" height="675">
    </div>
    <div class="pronto-texto">
      <p class="chamada">Seu copinho está pronto</p>
      <h3>Agora é montar de verdade</h3>
      <p>Baixe o cartão, poste e marque <a href="https://www.instagram.com/fiorettosorveteria/" target="_blank" rel="noopener">@fiorettosorveteria</a>. Na loja, quem serve é você.</p>
      <div class="pronto-botoes">
        <button class="botao botao-cheio" type="button" data-baixar>Baixar meu copinho</button>
        <button class="botao botao-linha" type="button" data-compartilhar hidden>Compartilhar</button>
      </div>
      <div class="perto" data-perto>
        <p class="perto-resumo" data-perto-resumo></p>
        <button class="botao botao-verde" type="button" data-localizar>Achar a loja aberta mais perto</button>
        <p class="perto-nota">Usamos sua localização só neste aparelho, para medir a distância até as lojas. Nada é enviado.</p>
        <div data-perto-loja></div>
      </div>
    </div>
  </div>
</section>
<div class="barra-copinho" data-barra hidden><a href="#copinho-titulo"><span class="barra-bolas" data-barra-bolas></span><span><strong data-barra-conta>0</strong> no copinho</span><span class="barra-ver">Ver copinho</span></a></div>`;

const categorias = [
  ["sorvetes", "Sorvetes", "foto-11", "Pote de sorvete Fioretto sendo servido"],
  ["picoles", "Picolés", "foto-15", "Picolé de coco Fioretto"],
  ["acai", "Açaí", "foto-16", "Açaí Fioretto na taça"],
  ["sobremesas", "Sobremesas", "foto-17", "Banana Split Fioretto"],
  ["bolos", "Bolos", "foto-18", "Fatia de bolo gelado Fioretto"],
];

const cartaoDepoimento = (d) => `<figure class="depoimento">
  <p class="estrelas" aria-label="Cinco estrelas">★★★★★</p>
  <blockquote>“${esc(d.texto)}”</blockquote>
  <figcaption>${esc(d.autor)}${d.lugar ? ` — ${esc(d.lugar)}` : ""}</figcaption>
</figure>`;

// Desfile de sabores: uma tela por sabor, uma empilhando sobre a outra na rolagem (CSS position: sticky).
// Fundo de cada tela no tom do sabor, alternando claro e escuro. A lista é escolha nossa para a proposta,
// não "os mais vendidos" (não sabemos quais são).
const desfile = [
  { id: "morango", fundo: "#f3d3d0" },
  { id: "chocolate", fundo: "#2a1912", escura: true },
  { id: "pistache", fundo: "#e2e7c6" },
  { id: "menta-com-chocolate", fundo: "#123e2b", escura: true },
  { id: "maracuja", fundo: "#f5e19a" },
];
const telaSabor = ({ id, fundo, escura }, i) => {
  const s = sabores.find((x) => x.id === id);
  const grupo = gruposSorvete.find((g) => g.id === s.grupo).nome;
  return `<section class="tela-sabor${escura ? " escura" : ""}" style="--fundo:${fundo};z-index:${i + 1}" aria-label="${esc(s.nome)}">
  <p class="tela-sabor-conta">Sabor ${i + 1} de ${desfile.length} · ${esc(grupo)}</p>
  <h2 class="palavra-gigante">${esc(s.nome)}</h2>
  <div class="tela-sabor-peca"><img class="tela-sabor-bola" src="img/bolas/${s.cuba}.webp" width="480" height="480" alt="Bola de sorvete de ${esc(s.nome)} (ilustração gerada por IA)" loading="lazy" data-cair></div>
  <button class="botao botao-cheio tela-sabor-botao" type="button" data-por="${s.id}">Pôr ${esc(s.nome)} no copinho</button>
  <a class="tela-sabor-link" href="cardapio.html">Os ${sabores.length} sabores no cardápio</a>
</section>`;
};

const inicio = `
<section class="heroi">
  <h1 class="palavra-gigante heroi-palavra">Do seu jeito.<span class="so-leitor"> Fioretto Sorveteria, self service desde 1982.</span></h1>
  <figure class="heroi-copo">
    ${copoReal('data-copo-heroi aria-hidden="true"')}
    <a class="botao botao-cheio heroi-botao" href="#balcao">Montar meu copinho</a>
    <figcaption>Exemplo com cinco sabores · ilustração gerada por IA, até a loja mandar as fotos.</figcaption>
  </figure>
  <p class="heroi-esq"><strong>Quem monta o sorvete é você.</strong> Self service com ${sabores.length} sabores no cardápio, desde 1982.</p>
  <p class="heroi-dir">${lojas.length} lojas no Espírito Santo e no Rio de Janeiro. <a href="lojas.html">Ver as lojas abertas agora</a></p>
</section>
<div class="desfile">${desfile.map(telaSabor).join("")}</div>
${balcao}
<section class="categorias" aria-labelledby="cat-titulo">
  <p class="chamada">Nosso cardápio</p>
  <h2 id="cat-titulo">Escolha <em>seu preferido</em></h2>
  <div class="categorias-grade">
    ${categorias.map(([id, nome, f, alt]) => `<a class="categoria" href="cardapio.html#${id}">${foto(f, alt, { largura: 520 })}<span>${nome}</span></a>`).join("")}
  </div>
</section>
<section class="desde" aria-labelledby="desde-titulo">
  <div class="desde-foto">${foto("foto-19", "Mãe e filho com casquinha Fioretto na praia", { largura: 520 })}</div>
  <div class="desde-texto">
    <p class="chamada">Nossa história</p>
    <h2 id="desde-titulo">Desde 1982, cada visita é uma <em>celebração de sabores</em></h2>
    <p>Somos a primeira e única sorveteria boutique, com sabores e produtos exclusivos para quem busca qualidade superior. Utilizamos apenas os melhores ingredientes, selecionados individualmente. Cada sabor conta uma história de dedicação e excelência.</p>
    <ul class="desde-fatos">
      <li><strong>Sorveteria boutique desde 1982.</strong> A primeira e única no segmento boutique no Brasil.</li>
      <li><strong>Receitas vindas da Itália.</strong> Preparo semi-artesanal e ingredientes escolhidos individualmente.</li>
      <li><strong>O sabor da sua infância.</strong> Marca de memória da família capixaba.</li>
    </ul>
    <a class="botao botao-linha" href="historia.html">Conhecer nossa história</a>
  </div>
</section>
<section class="depoimentos" aria-labelledby="dep-titulo">
  <p class="chamada">Depoimentos</p>
  <h2 id="dep-titulo">Quem prova, <em>volta</em></h2>
  <div class="depoimentos-grade">${depoimentos.map(cartaoDepoimento).join("")}</div>
</section>
<section class="insta">
  <p class="chamada">Siga a Fioretto</p>
  <h2>Um feed com gosto de <em>férias</em></h2>
  <a class="botao botao-cheio" href="https://www.instagram.com/fiorettosorveteria/" target="_blank" rel="noopener">Seguir @fiorettosorveteria no Instagram</a>
</section>`;

// ---------- Cardápio ----------
const sem = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const busca = (...t) => `data-busca="${esc(sem(t.join(" ")))}"`;

const cardapio = `
<section class="cabeca-pagina">
  <p class="chamada">Cardápio</p>
  <h1>Feito com os melhores ingredientes, <em>um sabor de cada vez</em></h1>
  <p>Sorvetes no self service, picolés, açaí, sobremesas montadas e bolos gelados. Tudo com receitas exclusivas e preparo semi-artesanal.</p>
</section>
<div class="filtros" role="search">
  <label class="campo-busca"><span class="sr">Buscar no cardápio</span><input type="search" placeholder="Buscar sabor, sobremesa, bolo…" data-busca-campo autocomplete="off"></label>
  <div class="filtro-botoes" role="group" aria-label="Mostrar">
    ${[["tudo", "Tudo"], ["sorvetes", "Sorvetes"], ["picoles", "Picolés"], ["acai", "Açaí"], ["sobremesas", "Sobremesas"], ["bolos", "Bolos"], ["levar", "Para levar"]].map(([id, n], i) => `<button type="button" data-filtro="${id}" aria-pressed="${i === 0}">${n}</button>`).join("")}
  </div>
  <p class="filtro-resultado" aria-live="polite" data-resultado></p>
</div>
<section class="bloco" id="sorvetes" data-secao="sorvetes">
  <div class="bloco-cabeca"><p class="chamada">Sorvetes</p><h2>Monte o sorvete <em>do seu jeito</em></h2>
  <p>O self service é a experiência Fioretto. Toque em “Pôr no copinho” e o sabor vai para o balcão do Início.</p>
  <ol class="passos"><li><b>01</b>Escolha os sabores e combine vários no mesmo copinho.</li><li><b>02</b>Complete com caldas, confeitos e coberturas à parte.</li><li><b>03</b>Coloque o quanto quiser: a porção é você quem define.</li></ol></div>
  ${gruposSorvete.map((g) => `<h3 class="grupo-titulo" data-grupo>${g.nome}</h3><div class="sabores">${sabores.filter((s) => s.grupo === g.id).map((s) => `<article class="sabor" ${busca(s.nome, g.nome, s.nota, "sorvete")}>
    <span class="sabor-cuba" style="background-image:url(img/cubas/${s.cuba}.webp)" role="img" aria-label="Ilustração do sabor ${esc(s.nome)}"></span>
    <div><h4>${esc(s.nome)}</h4>${s.nota ? `<p class="nota">${esc(s.nota)}</p>` : ""}</div>
    <button class="botao-por" type="button" data-por="${s.id}">Pôr no copinho</button>
  </article>`).join("")}</div>`).join("")}
  <p class="vitrine-rodape">${seloIA}</p>
</section>
<section class="bloco bloco-foto" id="picoles" data-secao="picoles">
  <div class="bloco-cabeca"><p class="chamada">Picolés</p><h2>O clássico no palito, <em>do jeito Fioretto</em></h2><p>Receitas cremosas e frutas de verdade, com a mesma seleção de ingredientes dos nossos sorvetes.</p>
  ${foto("foto-01", "Mão segurando picolés Fioretto de vários sabores no freezer", { largura: 420 })}</div>
  <div class="listas">${picoles.map((p) => `<div class="lista-grupo"><h3 data-grupo>${p.grupo}</h3><ul>${p.itens.map((i) => `<li ${busca(i, p.grupo, p.nota || "", "picole")}>${esc(i)}${p.nota ? ` <small>${p.nota}</small>` : ""}</li>`).join("")}</ul></div>`).join("")}</div>
</section>
<section class="bloco bloco-foto" id="acai" data-secao="acai">
  <div class="bloco-cabeca"><p class="chamada">Açaí</p><h2>Açaí de qualidade <em>diferenciada</em></h2><p>Cremoso, encorpado e servido geladinho: o açaí da Fioretto segue o mesmo padrão de qualidade dos nossos sorvetes. Peça puro, para sentir o sabor da fruta, ou monte com os complementos que preferir — em diferentes tamanhos.</p>
  ${foto("foto-02", "Açaí Fioretto com morango, banana e chantilly", { largura: 520 })}</div>
  <dl class="acai">${acai.map(([t, d]) => `<div ${busca(t, d, "acai")}><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
</section>
<section class="bloco" id="sobremesas" data-secao="sobremesas">
  <div class="bloco-cabeca"><p class="chamada">Sobremesas</p><h2>Montadas na hora, <em>à parte do self service</em></h2><p>Preparadas pedido a pedido, com sorvete, caldas e finalizações que transformam a visita em celebração.</p></div>
  <div class="sobremesas">${sobremesas.map((s) => `<article class="sobremesa${s.foto ? "" : " sem-foto"}" ${busca(s.nome, s.texto, "sobremesa")}>${s.foto ? foto(s.foto, s.nome + " da Fioretto", { largura: 480 }) : ""}<div><h3>${s.nome}</h3><p>${s.texto}</p></div></article>`).join("")}</div>
</section>
<section class="bloco" id="bolos" data-secao="bolos">
  <div class="bloco-cabeca"><p class="chamada">Bolos gelados</p><h2>Para celebrar <em>em boa companhia</em></h2><p>A linha de bolos de sorvete da Fioretto, em dois tamanhos: 15 cm e 20 cm. Opções a pronta entrega nas lojas ou por encomenda.</p></div>
  <div class="bolos">${bolos.map((b) => `<article class="bolo" ${busca(b.nome, b.texto, "bolo")}>${foto(b.foto, "Bolo gelado " + b.nome, { largura: 550 })}<h3>${b.nome}</h3><p>${b.texto}</p><p class="tamanhos"><span>15 cm</span><span>20 cm</span></p></article>`).join("")}</div>
  <p class="bloco-nota">Encomendas e disponibilidade de pronta entrega variam por unidade — fale com a <a href="lojas.html">loja mais perto de você</a>.</p>
</section>
<section class="bloco" id="levar" data-secao="levar">
  <div class="bloco-cabeca"><p class="chamada">Para levar</p><h2>Leve a Fioretto <em>para casa</em></h2><p>Potes de sorvete, açaí e caixas de picolé para o freezer de casa. Disponíveis nas lojas e no delivery.</p></div>
  <div class="levar">${paraLevar.map((p) => `<article ${busca(p.nome, p.texto, "levar")}>${foto(p.foto, p.nome + " Fioretto", { largura: 360 })}<h3>${p.nome}</h3><p>${p.texto}</p></article>`).join("")}</div>
</section>
<p class="sem-resultado" data-sem-resultado hidden>Nada com esse nome no cardápio. Tente outro sabor ou <button type="button" data-limpar>limpe a busca</button>.</p>`;

// ---------- Lojas ----------
// Mapa esquemático: litoral do ES e do RJ desenhado a partir de pontos aproximados (latitude, longitude)
const LON0 = -43.75, LAT0 = -18.2, K = 100, COS = Math.cos((20.7 * Math.PI) / 180);
const px = ([lat, lon]) => [((lon - LON0) * COS * K).toFixed(1), ((LAT0 - lat) * K).toFixed(1)];
const litoral = [[-18.30,-39.66],[-18.42,-39.70],[-18.59,-39.73],[-18.73,-39.74],[-18.95,-39.75],[-19.2,-39.70],[-19.5,-39.74],[-19.65,-39.82],[-19.83,-40.05],[-19.95,-40.15],[-20.05,-40.19],[-20.15,-40.19],[-20.30,-40.28],[-20.37,-40.29],[-20.42,-40.32],[-20.52,-40.36],[-20.63,-40.43],[-20.67,-40.50],[-20.73,-40.53],[-20.80,-40.59],[-20.81,-40.64],[-20.83,-40.70],[-20.84,-40.73],[-21.04,-40.82],[-21.12,-40.92],[-21.30,-40.96],[-21.62,-41.01],[-22.04,-41.05],[-22.2,-41.4],[-22.38,-41.77],[-22.53,-41.94],[-22.75,-41.88],[-22.88,-42.02],[-22.97,-42.03],[-22.93,-42.50],[-22.96,-42.82],[-22.97,-42.98],[-22.93,-43.10],[-22.98,-43.19],[-23.01,-43.36],[-23.05,-43.53],[-23.07,-43.70]];
const cidadeDe = (l) => (l.endereco.match(/,\s*([^,]+)\/(ES|RJ)/) || l.endereco.match(/—\s*([^/]+)\/(ES|RJ)/) || [, l.grupo])[1].replace(/^.*—\s*/, "").trim();
// Agrupa as lojas para os pontos do mapa: por cidade, e a Grande Vitória num ponto só
// (as quatro cidades ficam coladas no mapa e os nomes se cobririam)
const GRANDE_VITORIA = ["Vitória", "Vila Velha", "Serra", "Cariacica"];
const cidades = {};
lojas.forEach((l, i) => {
  l.i = i;
  l.cidade = cidadeDe(l);
  l.regiao = GRANDE_VITORIA.includes(l.cidade) ? "Grande Vitória" : l.cidade;
  (cidades[l.regiao] ||= []).push(l);
});
const pontos = Object.entries(cidades).map(([nome, ls]) => {
  const lat = ls.reduce((a, l) => a + l.pos[0], 0) / ls.length, lon = ls.reduce((a, l) => a + l.pos[1], 0) / ls.length;
  const [x, y] = px([lat, lon]);
  // lado do nome no mapa, para um nome não cobrir o outro nem passar da borda
  const lado = ["Guarapari", "Anchieta", "Conceição da Barra", "São Mateus", "Sooretama", "Aracruz", "Campos dos Goytacazes"].includes(nome) ? " ponto-esq" : nome === "Saquarema" ? " ponto-baixo" : nome === "Rio de Janeiro" ? " ponto-cima" : "";
  return `<button class="ponto${lado}" type="button" data-cidade="${esc(nome)}" style="--x:${x};--y:${y}" aria-label="${esc(nome)}: ${ls.length} ${ls.length > 1 ? "lojas" : "loja"}"><span class="ponto-bola"></span><span class="ponto-nome">${esc(nome)}${ls.length > 1 ? ` <b>${ls.length}</b>` : ""}</span></button>`;
}).join("");
const mapa = `<div class="mapa" data-mapa>
  <svg viewBox="0 0 470 495" aria-hidden="true"><path class="mapa-mar" d="M${litoral.map(px).map((p) => p.join(" ")).join(" L")} L470 495 L470 0 Z"/><path class="mapa-costa" d="M${litoral.map(px).map((p) => p.join(" ")).join(" L")}"/>
  <text x="${px([-19.4, -41.0])[0]}" y="${px([-19.4, -41.0])[1]}">ES</text><text x="${px([-22.3, -43.0])[0]}" y="${px([-22.3, -43.0])[1]}">RJ</text></svg>
  <div class="mapa-pontos">${pontos}</div>
  <p class="mapa-nota">Mapa esquemático · posição aproximada das cidades. Vermelho: tem loja aberta agora.</p>
</div>`;
const digitos = (n) => n.replace(/\D/g, "");
const cartaoLoja = (l) => `<article class="loja" data-loja="${l.i}" data-uf="${l.uf}" data-cidade="${esc(l.regiao)}" data-horas='${l.horas ? JSON.stringify(l.horas) : ""}' data-pos="${l.pos.join(",")}" ${busca(l.nome, l.endereco, l.grupo, l.cidade)}>
  <p class="loja-estado" data-estado>Horário: consulte a loja</p>
  <h3>${esc(l.nome)} <small>${esc(l.cidade)}/${l.uf}</small></h3>
  <p class="loja-endereco">${esc(l.endereco)}</p>
  <p class="loja-horario">${esc(l.horario)}</p>
  ${l.ifood ? `<p class="loja-tag">Delivery iFood</p>` : ""}
  <p class="loja-distancia" data-distancia hidden></p>
  <div class="loja-botoes">
    ${l.fones.map((f) => f.tipo === "WhatsApp" ? `<a class="botao botao-cheio botao-p" href="https://wa.me/55${digitos(f.numero)}" target="_blank" rel="noopener">WhatsApp ${esc(f.numero)}</a>` : `<a class="botao botao-linha botao-p" href="tel:+55${digitos(f.numero)}">${f.tipo === "Delivery" ? "Delivery" : "Ligar"} ${esc(f.numero)}</a>`).join("")}
    <a class="botao botao-verde botao-p" href="${esc(l.mapa)}" target="_blank" rel="noopener">Como chegar →</a>
  </div>
</article>`;

const paginaLojas = `
<section class="cabeca-pagina">
  <p class="chamada">Nossas lojas</p>
  <h1>Sempre tem uma Fioretto <em>perto de você</em></h1>
  <p>Unidades no Espírito Santo e no Rio de Janeiro. Escolha o estado e encontre a sua.</p>
</section>
<div class="lojas-grade">
  <aside class="lojas-mapa">${mapa}</aside>
  <div class="lojas-lista">
    <div class="filtros filtros-lojas" role="search">
      <label class="campo-busca"><span class="sr">Buscar loja por bairro ou cidade</span><input type="search" placeholder="Bairro ou cidade" data-busca-loja autocomplete="off"></label>
      <div class="filtro-botoes" role="group" aria-label="Estado">${[["", "Todas"], ["ES", "Espírito Santo"], ["RJ", "Rio de Janeiro"]].map(([v, n], i) => `<button type="button" data-uf-filtro="${v}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
      <div class="filtro-botoes">
        <button type="button" data-abertas aria-pressed="false"><span class="luz"></span>Só abertas agora</button>
        <button type="button" data-perto-de-mim>Mais perto de mim</button>
      </div>
      <p class="filtro-resultado" aria-live="polite" data-resultado-lojas></p>
    </div>
    <div class="lojas" data-lojas>${lojas.map(cartaoLoja).join("")}</div>
    <p class="sem-resultado" data-sem-lojas hidden>Nenhuma loja com esse filtro. <button type="button" data-limpar-lojas>Ver todas</button></p>
    <p class="bloco-nota">Os horários podem variar em datas especiais e feriados. Acompanhe o <a href="https://www.instagram.com/fiorettosorveteria/" target="_blank" rel="noopener">@fiorettosorveteria</a> no Instagram para avisos de funcionamento em exceções.</p>
  </div>
</div>`;

// ---------- Nossa história ----------
const etapas = [
  ["01 — Seleção", "Ingredientes escolhidos um a um", "Tudo começa com a escolha criteriosa dos melhores ingredientes, garantindo frescor e sabor autêntico em cada receita."],
  ["02 — Pasteurização", "Segurança em primeiro lugar", "Os ingredientes líquidos são aquecidos a temperaturas precisas, assegurando um produto seguro e de alta qualidade."],
  ["03 — Maturação", "O descanso que intensifica o sabor", "A mistura homogeneizada repousa até que o perfil de sabor se desenvolva plenamente — o segredo da cremosidade Fioretto."],
  ["04 — Finalização", "O toque final, à mão", "Biscoitos triturados na Torta de Limão, Ovomaltine crocante, trufas artesanais: cada adição é incorporada logo após o sorvete sair da máquina."],
];
const valores = [
  ["Sorveteria boutique", "Primeira e única no segmento boutique no Brasil. Proposta de qualidade superior e exclusividade de sabores, com preço competitivo."],
  ["Preparo semi-artesanal", "Receitas exclusivas vindas da Itália, produzidas com carinho e excelência, finalizadas manualmente."],
  ["Ingredientes selecionados", "Apenas os melhores ingredientes, escolhidos individualmente para garantir a máxima qualidade em cada receita."],
  ["Experiência diferenciada", "Ambiente familiar e agradável, lojas confortáveis e o sistema self service, onde o cliente monta o próprio sorvete."],
  ["Trajetória", "Mais de 42 anos de história. Marca de memória da família capixaba: cada sabor conta uma história de dedicação e excelência."],
];
const historia = `
<section class="cabeca-pagina cabeca-historia">
  <div>
    <p class="chamada">Nossa história</p>
    <h1>Desde 1982, cada visita é uma <em>celebração de sabores</em></h1>
    <h2 class="sub">Bem-vindo à Fioretto</h2>
    <p>Desde 1982, transformamos cada visita em uma celebração de sabores e momentos mais saborosos. Somos a primeira e única sorveteria boutique, com sabores e produtos exclusivos para quem busca uma qualidade superior.</p>
    <p>Utilizamos apenas os melhores ingredientes, selecionados individualmente, para garantir a máxima qualidade. Cada sabor conta uma história de dedicação e excelência.</p>
    <p>Venha nos visitar e descubra por que a Fioretto é mais do que uma sorveteria: é uma experiência de sabores e memórias com gosto da sua infância.</p>
    <a class="botao botao-cheio" href="lojas.html">Encontrar uma loja</a>
  </div>
  <div class="historia-fotos">${foto("foto-19", "Mãe e filho com casquinha Fioretto na praia", { largura: 400, carregar: "eager" })}${foto("foto-14", "Copinho servido no balcão da loja Fioretto", { largura: 300 })}</div>
</section>
<div class="faixa-correndo faixa-vermelha" aria-hidden="true"><div>${Array(2).fill("<span>1982 — Nasce a Fioretto</span><span>Receitas exclusivas da Itália</span><span>Mais de 25 unidades</span><span>ES · RJ</span><span>Memória da família capixaba</span>").join("")}</div></div>
<section class="fabrica" aria-labelledby="fab-titulo">
  <div class="fabrica-cabeca">
    <p class="chamada">Os segredos do sorvete Fioretto</p>
    <h2 id="fab-titulo">Da fábrica à colherada, <em>com orgulho capixaba</em></h2>
    <blockquote class="citacao">Na fábrica da Fioretto, o aroma de frutas frescas e chocolate preenche o ar. “Nossa receita veio da Itália, e os ingredientes vêm de todas as partes do mundo diretamente para nossa fábrica”, conta <strong>Angela Contarato, sócia proprietária</strong>.</blockquote>
  </div>
  <ol class="etapas" data-etapas>
    <span class="etapas-trilho" aria-hidden="true"><span class="etapas-bola" data-etapas-bola></span></span>
    ${etapas.map(([n, t, d]) => `<li class="etapa" data-etapa><p class="etapa-num">${n}</p><h3>${t}</h3><p>${d}</p></li>`).join("")}
  </ol>
  <div class="fabrica-foto" data-revelar>${foto("foto-20", "Volcano da Fioretto, com sorvete, morangos, chantilly e biscoitos", { largura: 420 })}</div>
</section>
<section class="valores valores-5" aria-labelledby="val5">
  <p class="chamada">Nossos valores</p>
  <h2 id="val5">O que faz da Fioretto <em>a Fioretto</em></h2>
  <div class="valores-grade">${valores.map(([t, d], i) => `<article data-revelar><span>Nº 0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>
</section>
<section class="unidades">
  <p class="unidades-numero">Hoje são mais de <strong>25 unidades</strong> no ES e no RJ</p>
  <p>Do Espírito Santo para o Rio de Janeiro — sempre com o mesmo cuidado de 1982.</p>
  <a class="botao botao-cheio" href="lojas.html">Ver todas as lojas</a>
</section>`;

// ---------- Contato ----------
const contato = `
<section class="cabeca-pagina">
  <p class="chamada">Contato</p>
  <h1>Vamos <em>conversar?</em></h1>
  <p>Canal para dúvidas gerais, imprensa e relacionamento institucional. Para pedidos e horários, fale direto com a sua loja.</p>
</section>
<div class="contato-grade">
  <form class="formulario" data-formulario novalidate>
    <label>Nome<input name="nome" autocomplete="name" required></label>
    <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
    <label>Telefone (opcional)<input name="telefone" type="tel" autocomplete="tel"></label>
    <label>Assunto<select name="assunto"><option>Dúvidas gerais</option><option>Imprensa</option><option>Relacionamento institucional</option><option>Elogios e sugestões</option></select></label>
    <label>Mensagem<textarea name="mensagem" rows="5" required></textarea></label>
    <p class="formulario-erro" data-erro aria-live="assertive"></p>
    <button class="botao botao-cheio" type="submit">Enviar mensagem</button>
    <p class="formulario-ok" data-ok hidden tabindex="-1">Prévia da proposta: a mensagem não foi enviada. O formulário passa a enviar quando a Fioretto informar para onde vão as mensagens.</p>
  </form>
  <aside class="contato-lados">
    <div><h2>Lojas e pedidos</h2><p>Cada unidade tem WhatsApp e horários próprios.</p><a class="botao botao-verde" href="lojas.html">Encontre a sua loja</a></div>
    <div><h2>Redes sociais</h2><p><a href="https://www.instagram.com/fiorettosorveteria/" target="_blank" rel="noopener">Instagram @fiorettosorveteria</a></p><p><a href="https://www.facebook.com/fiorettosorveteria" target="_blank" rel="noopener">Facebook /fiorettosorveteria</a></p></div>
    <div><h2>Onde estamos</h2><p>Mais de 25 unidades no Espírito Santo e no Rio de Janeiro.</p></div>
  </aside>
</div>`;

// ---------- Grava as páginas ----------
for (const a of readdirSync(new URL(".", import.meta.url))) if (a.endsWith(".html")) unlinkSync(new URL(a, import.meta.url));
const paginas = [
  { arquivo: "index.html", titulo: "Fioretto Sorveteria — Momentos sempre mais saborosos", descricao: "Sorveteria boutique desde 1982 no Espírito Santo e no Rio de Janeiro. Monte seu copinho no self service e ache a loja aberta mais perto.", corpo: inicio, script: "inicio", classe: "pagina-inicio" },
  { arquivo: "cardapio.html", titulo: "Cardápio — Fioretto Sorveteria", descricao: "Sorvetes no self service, picolés, açaí, sobremesas montadas e bolos gelados da Fioretto.", corpo: cardapio, script: "cardapio" },
  { arquivo: "lojas.html", titulo: "Nossas Lojas — Fioretto Sorveteria", descricao: "As lojas Fioretto no Espírito Santo e no Rio de Janeiro: abertas agora, mais perto de você, WhatsApp e como chegar.", corpo: paginaLojas, script: "lojas" },
  { arquivo: "historia.html", titulo: "Nossa História — Fioretto Sorveteria", descricao: "Desde 1982, receitas da Itália e preparo semi-artesanal: da fábrica à colherada, com orgulho capixaba.", corpo: historia, script: "historia" },
  { arquivo: "contato.html", titulo: "Contato — Fioretto Sorveteria", descricao: "Fale com a Fioretto: dúvidas gerais, imprensa e relacionamento institucional.", corpo: contato, script: "contato" },
];
for (const p of paginas) writeFileSync(new URL(p.arquivo, import.meta.url), pagina(p));
// Lista de sabores para o JavaScript do balcão (id → nome e cuba)
writeFileSync(new URL("./src/sabores.json", import.meta.url), JSON.stringify(Object.fromEntries(sabores.map((s) => [s.id, { nome: s.nome, cuba: s.cuba }]))));
console.log("gerado:", paginas.map((p) => p.arquivo).join(", "));
