// Gera as 6 abas do site (arquivos .html na raiz desta pasta) a partir de um molde só.
// Rode "npm run build": ele chama este arquivo e depois o Vite.
// Textos e preços do cardápio vêm de conteudo/cardapio.mjs.
import { writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { ingredientes, recheios, lanches, outros, tipos, horarios, precoPao, reais } from "./conteudo/cardapio.mjs";

// Escapa texto para HTML
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Símbolo da marca: o pão de cima cuja borda de baixo é uma onda (desenhado aqui, em SVG)
const simbolo = (classe = "") => `<svg class="simbolo ${classe}" viewBox="0 0 120 84" aria-hidden="true">
  <path class="simbolo-pao" d="M8 58C8 24 36 6 60 6s52 18 52 52c-8 9-16-6-24 2s-16-6-26 2-16-6-26 2-16-6-28 0z"/>
  <path class="simbolo-onda" d="M6 74c10-8 18 6 28-2s18 6 28-2 18 6 28-2 16 6 24 0" />
  <g class="simbolo-gergelim"><ellipse cx="44" cy="24" rx="3.2" ry="1.8" transform="rotate(-20 44 24)"/><ellipse cx="62" cy="18" rx="3.2" ry="1.8"/><ellipse cx="80" cy="25" rx="3.2" ry="1.8" transform="rotate(20 80 25)"/><ellipse cx="54" cy="34" rx="3.2" ry="1.8" transform="rotate(-10 54 34)"/><ellipse cx="72" cy="35" rx="3.2" ry="1.8" transform="rotate(12 72 35)"/></g>
</svg>`;

const abas = [
  ["index.html", "Início"],
  ["cardapio.html", "Cardápio"],
  ["monte.html", "Monte o seu"],
  ["casa.html", "A casa"],
  ["onde.html", "Onde estamos"],
];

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
<meta name="claude:search" content="Vitrine do Real Forte Lab: site com várias abas de uma hamburgueria fictícia, a Maré Alta Burger. Na aba Monte o seu, cada ingrediente fotografado cai do alto e se empilha com física sobre o pão, a régua da maré sobe e a comanda de papel soma o total; o pedido sai pronto como mensagem de WhatsApp. Azul-maré, cheddar e areia, imagens geradas por IA, preços de exemplo.">
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="compartilhar.jpg">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0B3D5C">
<link rel="icon" href="icone.svg" type="image/svg+xml">
</head>
<body class="${classe}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="faixa-ficticia" role="note">Marca fictícia · vitrine do Real Forte Lab · preços de exemplo · imagens geradas por IA</div>
<header class="topo">
  <a class="marca" href="index.html" aria-label="Maré Alta Burger, início">${simbolo("simbolo-menu")}<span class="marca-nome">Maré Alta<em>burger</em></span></a>
  <button class="abrir-menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" class="menu" aria-label="Abas do site">${menu}</nav>
  <a class="botao-comanda" href="pedir.html"${arquivo === "pedir.html" ? ' aria-current="page"' : ""}><span class="comanda-icone" aria-hidden="true"></span><span class="comanda-texto">Comanda</span> <span class="comanda-conta" data-conta>0</span></a>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="rodape-marca">${simbolo()}<p><strong>Maré Alta Burger</strong><br><em>Sobe camada por camada.</em></p></div>
  <nav class="rodape-abas" aria-label="Abas">${abas.map(([h, n]) => `<a href="${h}">${n}</a>`).join("")}<a href="pedir.html">Pedir</a></nav>
  <p class="rodape-aviso">Marca fictícia · vitrine do Real Forte Lab. Nomes, cardápio, preços, horários e história são inventados para mostrar como pode ser o site de uma hamburgueria de verdade. Todas as fotos são imagens geradas por IA. Nenhum pedido é enviado.</p>
</footer>
<div class="aviso-comanda" role="status" aria-live="polite" data-aviso></div>
<script type="module" src="/src/${script}.js"></script>
</body>
</html>
`;
}

// Selo que acompanha toda foto
const selo = `<span class="selo-ia">imagem gerada por IA</span>`;

// Cartão de lanche (usado no início e no cardápio)
const cartaoLanche = (l, nivel = "h3") => `<article class="lanche" data-tipo="lanches" data-busca="${esc((l.nome + " " + l.descricao + " " + l.camadas.map((c) => ingredientes[c].nome).join(" ")).toLowerCase())}">
  <div class="lanche-foto"><img src="img/lanches/${l.foto}.webp" alt="${esc(l.nome)}: ${esc(l.descricao)}" width="520" height="${Math.round(520 * { mestra: 863 / 900, "baixa-mar": 552 / 572, "mare-cheia": 607 / 572, ressaca: 606 / 663, mangue: 606 / 625, "quebra-mar": 610 / 631 }[l.foto])}" loading="lazy">${selo}</div>
  <div class="lanche-texto">
    <${nivel} class="lanche-nome">${esc(l.nome)}</${nivel}>
    <p>${esc(l.descricao)}</p>
    <p class="preco"><strong>${reais(l.preco)}</strong> <small>preço de exemplo</small></p>
    <div class="lanche-acoes">
      <button class="botao botao-cheio" type="button" data-por="${l.id}">Pôr na comanda</button>
      <a class="botao botao-linha" href="monte.html#${l.id}">Montar a partir deste</a>
    </div>
  </div>
</article>`;

// ---------- INÍCIO ----------
const inicio = pagina({
  arquivo: "index.html",
  titulo: "Maré Alta Burger · hamburgueria (marca fictícia)",
  descricao: "Hambúrguer na chapa que sobe camada por camada. Monte o seu, veja o lanche crescer na tela e mande a comanda pronta. Marca fictícia, vitrine do Real Forte Lab.",
  script: "inicio",
  classe: "pagina-inicio",
  corpo: `<section class="heroi" aria-labelledby="titulo-heroi" data-heroi>
  <p class="heroi-nome-fundo" aria-hidden="true">MARÉ<br>ALTA</p>
  <div class="heroi-palco" data-palco-heroi aria-hidden="true"><div class="chapa"></div></div>
  <div class="heroi-texto">
    <p class="heroi-marca">${simbolo()}<span>Maré Alta <em>burger</em></span></p>
    <h1 id="titulo-heroi"><span>A maré subiu.</span> <span>O lanche também.</span></h1>
    <p>Pão selado na manteiga, carne na chapa, queijo derretendo pela borda. Aqui você monta camada por camada e vê o lanche crescer antes de pedir.</p>
    <div class="heroi-acoes"><a class="botao botao-cheio botao-grande" href="monte.html">Monte o seu</a><a class="botao botao-claro" href="cardapio.html">Ver o cardápio</a></div>
  </div>
  <button class="pular-abertura" type="button" data-pular>Pular a montagem</button>
  ${selo}
</section>

<section class="faixa-ingredientes" aria-label="Os ingredientes da casa">
  <ul class="esteira" data-esteira>${recheios.map((id) => `<li><img src="img/camadas/${id}.webp" alt="" width="120" height="${Math.round(120 * ingredientes[id].tam[1] / ingredientes[id].tam[0])}" loading="lazy"><span>${esc(ingredientes[id].nome)}</span></li>`).join("")}</ul>
</section>

<section class="secao" aria-labelledby="titulo-lanches">
  <div class="secao-cabeca"><h2 id="titulo-lanches">Os lanches da casa</h2><p>Seis jeitos de subir a maré. Toque em "Montar a partir deste" para trocar o que quiser.</p></div>
  <div class="grade-lanches">${lanches.map((l) => cartaoLanche(l)).join("")}</div>
</section>

<section class="chamada-chapa">
  <div class="chamada-foto"><img src="img/ambiente/chapa-1600.webp" srcset="img/ambiente/chapa-800.webp 800w, img/ambiente/chapa-1600.webp 1600w" sizes="100vw" alt="Carnes na chapa quente, duas com cheddar derretendo, pães tostando ao lado." width="1600" height="900" loading="lazy">${selo}</div>
  <div class="chamada-texto">
    <h2>Tudo passa pela chapa</h2>
    <p>Carne, pão, queijo e até o brownie. É a chapa que dá o nome e o ritmo da casa.</p>
    <a class="botao botao-cheio" href="casa.html">Conhecer a casa</a>
  </div>
</section>

<section class="chamada-pedir">
  <h2>Montou? Manda a comanda.</h2>
  <p>A comanda vai somando o que você escolhe. No fim, a mensagem sai pronta para o WhatsApp da casa.</p>
  <a class="botao botao-cheio botao-grande" href="pedir.html">Ver a comanda</a>
</section>`,
});

// ---------- CARDÁPIO ----------
const linhaOutro = (o) => `<li class="item-linha" data-tipo="${o.tipo}" data-busca="${esc((o.nome + " " + o.descricao).toLowerCase())}">
  <div><h3>${esc(o.nome)}</h3><p>${esc(o.descricao)}</p></div>
  <span class="pontilhado" aria-hidden="true"></span>
  <p class="preco"><strong>${reais(o.preco)}</strong> <small>exemplo</small></p>
  <button class="botao botao-mini" type="button" data-por="${o.id}" aria-label="Pôr ${esc(o.nome)} na comanda">+ comanda</button>
</li>`;

const cardapio = pagina({
  arquivo: "cardapio.html",
  titulo: "Cardápio · Maré Alta Burger (marca fictícia)",
  descricao: "Lanches na chapa, porções, bebidas e sobremesas da Maré Alta Burger, com busca por ingrediente. Preços de exemplo de uma marca fictícia.",
  script: "cardapio",
  corpo: `<section class="cabeca-aba">
  <h1>Cardápio</h1>
  <p>Procure pelo nome ou pelo ingrediente. Todos os preços são de exemplo.</p>
  <div class="filtros" role="search">
    <label class="busca"><span class="sr">Buscar no cardápio</span><input type="search" placeholder="bacon, cheddar, ovo…" data-busca-campo autocomplete="off"></label>
    <div class="chips" role="group" aria-label="Filtrar por tipo">
      <button type="button" class="chip" aria-pressed="true" data-filtro="tudo">Tudo</button>
      ${Object.entries(tipos).map(([k, v]) => `<button type="button" class="chip" aria-pressed="false" data-filtro="${k}">${v}</button>`).join("")}
    </div>
  </div>
</section>
<section class="secao" data-bloco="lanches" aria-labelledby="t-lanches">
  <h2 id="t-lanches" class="titulo-bloco">Lanches</h2>
  <div class="grade-lanches">${lanches.map((l) => cartaoLanche(l, "h3")).join("")}</div>
</section>
${["porcoes", "bebidas", "sobremesas"].map((t) => `<section class="secao secao-papel" data-bloco="${t}" aria-labelledby="t-${t}">
  <h2 id="t-${t}" class="titulo-bloco">${tipos[t]}</h2>
  <ul class="lista-linhas">${outros.filter((o) => o.tipo === t).map(linhaOutro).join("")}</ul>
</section>`).join("")}
<p class="sem-resultado" data-sem-resultado hidden>Nada com esse nome. Tente "bacon", "cheddar" ou "batata".</p>`,
});

// ---------- MONTE O SEU ----------
const monte = pagina({
  arquivo: "monte.html",
  titulo: "Monte o seu · Maré Alta Burger (marca fictícia)",
  descricao: "Toque nos ingredientes e veja cada um cair e se empilhar sobre o pão. A régua da maré sobe e a comanda soma o total. Preços de exemplo.",
  script: "monte",
  classe: "pagina-monte",
  corpo: `<section class="montar" aria-labelledby="titulo-montar">
  <div class="montar-cabeca">
    <h1 id="titulo-montar">Monte o seu</h1>
    <p>Toque num ingrediente e ele cai em cima do que já está na chapa. Quando estiver do seu jeito, feche com o pão.</p>
  </div>
  <div class="montar-grade">
    <div class="ingredientes" role="group" aria-label="Ingredientes">
      ${recheios.map((id) => `<button type="button" class="ingrediente" data-ingrediente="${id}">
        <img src="img/camadas/${id}.webp" alt="" width="96" height="${Math.round(96 * ingredientes[id].tam[1] / ingredientes[id].tam[0])}">
        <span class="ingrediente-nome">${esc(ingredientes[id].nome)}</span>
        <span class="ingrediente-preco">+ ${reais(ingredientes[id].preco)}</span>
        <span class="ingrediente-conta" data-conta-ing="${id}" aria-hidden="true"></span>
      </button>`).join("")}
    </div>
    <div class="palco-moldura">
      <div class="palco" data-palco aria-label="Seu lanche" role="img"><div class="chapa"></div></div>
      <div class="regua" aria-hidden="true"><div class="regua-agua" data-regua></div><span>maré cheia</span><span>meia-maré</span><span>maré baixa</span></div>
      <p class="palco-recado" data-recado aria-live="polite"></p>
      ${selo}
    </div>
    <aside class="comanda-papel" aria-labelledby="titulo-comanda">
      <h2 id="titulo-comanda">Comanda <small>nº <span data-numero>1</span></small></h2>
      <ol class="comanda-linhas" data-linhas></ol>
      <p class="comanda-total">Total <strong data-total>${reais(precoPao)}</strong></p>
      <p class="comanda-obs">preço de exemplo</p>
      <div class="comanda-acoes">
        <button type="button" class="botao botao-cheio" data-fechar>Fechar com o pão</button>
        <button type="button" class="botao botao-cheio" data-por-montado hidden>Pôr na comanda</button>
        <button type="button" class="botao botao-linha" data-tirar>Tirar o último</button>
        <button type="button" class="botao botao-texto" data-recomecar>Começar de novo</button>
      </div>
      <a class="ver-comanda" href="pedir.html" data-ver-comanda hidden>Ver a comanda e pedir →</a>
    </aside>
  </div>
</section>`,
});

// ---------- A CASA ----------
const passos = [
  ["pao-baixo", "Pão selado na manteiga", "O brioche vai virado na chapa até ficar dourado. É ele que segura tudo."],
  ["carne", "Carne na chapa", "Moldada na mão, prensada na chapa quente até criar a casquinha."],
  ["cheddar", "Queijo pela borda", "O queijo entra ainda na chapa, para derreter e escorrer pelo lado."],
  ["pao-cima", "Monta e fecha", "As camadas sobem na ordem que você escolheu. O pão de cima fecha a maré."],
];
const casa = pagina({
  arquivo: "casa.html",
  titulo: "A casa · Maré Alta Burger (marca fictícia)",
  descricao: "Uma chapa grande, um balcão de azulejo azul e o lanche subindo camada por camada. A história (fictícia) da Maré Alta Burger.",
  script: "casa",
  corpo: `<section class="cabeca-aba cabeca-azul">
  <h1>A casa</h1>
  <p class="aviso-historia">Esta casa não existe: é uma marca fictícia, inventada pelo Real Forte Lab para mostrar como pode ser o site de uma hamburgueria de verdade.</p>
  <p class="lide">Se existisse, seria assim: uma chapa grande, um balcão de azulejo azul e uma regra só. O lanche sobe camada por camada, na frente de quem pediu.</p>
</section>
<section class="foto-larga"><img src="img/ambiente/balcao-1600.webp" srcset="img/ambiente/balcao-800.webp 800w, img/ambiente/balcao-1600.webp 1600w" sizes="100vw" alt="Balcão de madeira com um lanche na bandeja, batata, bloco de comandas e sineta, azulejo azul e faixa amarela atrás." width="1600" height="900" loading="lazy">${selo}</section>
<section class="secao" aria-labelledby="titulo-passos">
  <div class="secao-cabeca"><h2 id="titulo-passos">Do jeito da casa</h2><p>Quatro passos, sempre na mesma ordem.</p></div>
  <ol class="passos">${passos.map(([id, t, d], i) => `<li class="passo" data-revelar>
    <span class="passo-numero">${i + 1}</span>
    <img src="img/camadas/${id}.webp" alt="" width="240" height="${Math.round(240 * ingredientes[id].tam[1] / ingredientes[id].tam[0])}" loading="lazy">
    <h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
</section>
<section class="chamada-chapa chamada-invertida">
  <div class="chamada-foto"><img src="img/ambiente/chapa-1600.webp" srcset="img/ambiente/chapa-800.webp 800w, img/ambiente/chapa-1600.webp 1600w" sizes="100vw" alt="Carnes na chapa quente com cheddar derretendo." width="1600" height="900" loading="lazy">${selo}</div>
  <div class="chamada-texto"><h2>Vem ver a chapa</h2><p>Monte o seu lanche e veja as camadas subirem uma por uma.</p><a class="botao botao-cheio" href="monte.html">Monte o seu</a></div>
</section>`,
});

// ---------- ONDE ESTAMOS ----------
const onde = pagina({
  arquivo: "onde.html",
  titulo: "Onde estamos · Maré Alta Burger (marca fictícia)",
  descricao: "Mapa ilustrado e horários de exemplo da Maré Alta Burger, uma hamburgueria fictícia. Sem endereço real.",
  script: "onde",
  corpo: `<section class="cabeca-aba">
  <h1>Onde estamos</h1>
  <p>Numa ilha, perto do mar. O endereço também é fictício: numa hamburgueria de verdade, aqui ficam o endereço, o mapa e o botão "Como chegar".</p>
</section>
<section class="onde-grade">
  <figure class="mapa">
    <svg viewBox="0 0 600 420" role="img" aria-label="Mapa ilustrado de uma ilha com a Maré Alta marcada perto da praia">
      <rect width="600" height="420" class="mapa-mar"/>
      <g class="mapa-ondas" data-ondas><path d="M0 60q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0"/><path d="M0 360q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0"/></g>
      <path class="mapa-ilha" d="M112 214c-6-52 40-74 78-96 46-26 92-6 130-20 52-18 110 8 140 46 26 32 34 70 14 104-22 38-66 44-104 62-40 18-86 30-132 14-44-16-60-40-88-62-22-16-36-26-38-48z"/>
      <path class="mapa-areia" d="M190 300c50 30 140 36 220 6" />
      <path class="mapa-rua" d="M170 190c60-20 120-10 180 10s90 20 110 10M290 110c-10 50 0 110 20 190"/>
      <g class="mapa-pino" transform="translate(320 226)"><path d="M0 0c-14-18-22-28-22-40a22 22 0 0 1 44 0c0 12-8 22-22 40z"/><circle cy="-40" r="8"/></g>
      <text x="320" y="252" class="mapa-rotulo">Maré Alta</text><text x="320" y="270" class="mapa-rotulo mapa-rotulo-menor">(endereço fictício)</text>
    </svg>
    <figcaption>Mapa ilustrado. A maré sobe e desce de verdade, devagar.</figcaption>
  </figure>
  <div class="horarios secao-papel">
    <h2>Horários <small>de exemplo</small></h2>
    <ul class="lista-linhas">${horarios.map(([d, h]) => `<li class="item-linha"><div><h3>${d}</h3></div><span class="pontilhado" aria-hidden="true"></span><p class="preco"><strong>${h}</strong></p></li>`).join("")}</ul>
    <a class="botao botao-cheio" href="pedir.html">Fazer o pedido</a>
  </div>
</section>`,
});

// ---------- PEDIR ----------
const pedir = pagina({
  arquivo: "pedir.html",
  titulo: "Pedir · Maré Alta Burger (marca fictícia)",
  descricao: "A comanda com o que você escolheu, o total e a mensagem pronta para o WhatsApp. Marca fictícia: nenhum pedido é enviado.",
  script: "pedir",
  corpo: `<section class="cabeca-aba">
  <h1>Sua comanda</h1>
  <p>Confira, ajuste e mande. Como esta casa é fictícia, a mensagem aparece pronta aqui em vez de abrir o WhatsApp.</p>
</section>
<section class="pedir-grade">
  <div class="comanda-papel comanda-grande">
    <h2>Comanda</h2>
    <ol class="comanda-linhas" data-itens></ol>
    <p class="comanda-vazia" data-vazia>A comanda está vazia. <a href="cardapio.html">Escolha no cardápio</a> ou <a href="monte.html">monte o seu</a>.</p>
    <p class="comanda-total">Total <strong data-total>R$ 0,00</strong></p>
    <p class="comanda-obs">preço de exemplo</p>
  </div>
  <form class="ficha" data-ficha novalidate>
    <label>Seu nome<input name="nome" autocomplete="given-name" required></label>
    <fieldset><legend>Como prefere?</legend>
      <label class="opcao"><input type="radio" name="forma" value="Retirar no balcão" checked> Retirar no balcão</label>
      <label class="opcao"><input type="radio" name="forma" value="Entrega"> Entrega</label>
    </fieldset>
    <label><span>Observação <span class="opcional">(opcional)</span></span><textarea name="obs" rows="3" placeholder="Ex.: carne ao ponto, sem cebola"></textarea></label>
    <p class="ficha-erro" data-erro role="alert"></p>
    <button class="botao botao-cheio botao-grande" type="submit">Mandar a comanda pelo WhatsApp</button>
  </form>
</section>
<dialog class="janela-mensagem" data-janela aria-labelledby="titulo-janela">
  <h2 id="titulo-janela">Mensagem pronta</h2>
  <p class="aviso-historia">Numa hamburgueria de verdade, este botão abriria o WhatsApp dela com a mensagem abaixo. Esta é uma marca fictícia: nada foi enviado.</p>
  <pre data-mensagem></pre>
  <div class="janela-acoes"><button class="botao botao-cheio" type="button" data-copiar>Copiar mensagem</button><button class="botao botao-linha" type="button" data-fechar-janela>Fechar</button></div>
</dialog>`,
});

// Apaga os .html antigos da raiz e grava os novos
for (const a of readdirSync(".")) if (a.endsWith(".html")) unlinkSync(a);
const paginas = { "index.html": inicio, "cardapio.html": cardapio, "monte.html": monte, "casa.html": casa, "onde.html": onde, "pedir.html": pedir };
for (const [arquivo, html] of Object.entries(paginas)) writeFileSync(arquivo, html);
console.log("Abas geradas:", Object.keys(paginas).join(", "));
