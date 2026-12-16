// Gera as 7 abas do site (os .html na raiz desta pasta) a partir de um molde só.
// "npm run build" roda este arquivo e depois o Vite. Para mudar texto, edite conteudo/textos.mjs;
// para mudar preço ou produto da loja, edite conteudo/loja.json. Imagens: public/img (medidas.json).
import { readFileSync, writeFileSync } from "node:fs";
import * as T from "./conteudo/textos.mjs";

const loja = JSON.parse(readFileSync(new URL("./conteudo/loja.json", import.meta.url), "utf8"));
const medidas = JSON.parse(readFileSync(new URL("./public/img/medidas.json", import.meta.url), "utf8"));
const DATA_PRECOS = "16/12/2026";

// Quebra um texto longo em parágrafos de até 40 palavras, sempre no fim de uma frase
function paragrafos(texto, classe = "") {
  const frases = String(texto).match(/[^.!?]+[.!?]+["”]?\s*/g) || [texto];
  const blocos = [""];
  for (const f of frases) {
    const atual = blocos[blocos.length - 1];
    if (atual && (atual + f).trim().split(/\s+/).length > 40) blocos.push(f); else blocos[blocos.length - 1] = atual + f;
  }
  return blocos.map((b) => `<p${classe ? ` class="${classe}"` : ""}>${esc(b.trim())}</p>`).join("");
}

// Escapa texto para HTML
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Imagem com srcset. Nunca aparece maior que o arquivo original (medidas.json guarda as larguras feitas).
function img(nome, alt, { sizes = "100vw", classe = "", carregar = "lazy", prioridade = "" } = {}) {
  const m = medidas[nome];
  if (!m) throw new Error("imagem sem medida: " + nome);
  const base = nome.startsWith("loja-") ? `${m.pasta}/${nome.slice(5)}` : `${m.pasta}/${nome}`;
  const srcset = m.larguras.map((l) => `${base}-${l}.webp ${l}w`).join(", ");
  const menor = m.larguras[Math.min(1, m.larguras.length - 1)];
  return `<img class="${classe}" src="${base}-${menor}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${m.w}" height="${m.h}" style="--max:${m.w}px" loading="${carregar}" decoding="async"${prioridade ? ` fetchpriority="${prioridade}"` : ""}>`;
}

// Logo oficial (PNG do site atual, nunca redesenhado): sete pontos, o quarto vermelho
const logo = (cor = "branco", carregar = "eager") =>
  `<img class="logo" src="img/marca/logo-${cor}-${cor === "branco" ? 1240 : 400}.webp" alt="Camocim" width="1240" height="272" loading="${carregar}">`;

// As sete abas = os sete pontos do logo. A aba atual fica com o ponto vermelho.
const abas = [
  ["index.html", "Início"],
  ["cafes.html", "Cafés"],
  ["jacu.html", "Jacu"],
  ["fazenda.html", "Fazenda"],
  ["casa-do-cafe.html", "Casa do Café"],
  ["visitas.html", "Visitas"],
  ["diario.html", "Diário"],
];

// Botão principal da tela (pílula escura com o círculo de seta)
const botao = (href, texto, { externo = false, classe = "" } = {}) =>
  `<a class="pilula ${classe}" href="${href}"${externo ? ' target="_blank" rel="noopener"' : ""}><span>${texto}</span><i aria-hidden="true"></i></a>`;
const linkTexto = (href, texto, externo = false) =>
  `<a class="link-texto" href="${href}"${externo ? ' target="_blank" rel="noopener"' : ""}>${texto}</a>`;

// Palavra gigante: medida pela tinta no navegador (src/comum.js, receita 18). Sem JS fica em vw.
const palavra = (texto, classe = "", tag = "p") =>
  `<${tag} class="palavra ${classe}" data-medir>${esc(texto)}</${tag}>`;

// Dados para o Google (schema.org) só com o que está no site atual
const ld = (dados) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...dados })}</script>`;
const empresa = {
  "@type": "Organization", name: "Fazenda Camocim", alternateName: "Camocim Organic", url: T.contatos.siteOficial,
  email: T.contatos.email, address: { "@type": "PostalAddress", streetAddress: "Rota do Carmo", addressLocality: "Pedra Azul, Domingos Martins", addressRegion: "ES", postalCode: "39970-000", addressCountry: "BR" },
  sameAs: [T.contatos.instagram, T.contatos.youtube],
};

function pagina({ arquivo, titulo, descricao, corpo, script, tema = "escuro", classe = "" }) {
  const pontos = abas.map(([href, nome], i) => {
    const atual = href === arquivo;
    return `<a href="${href}"${atual ? ' aria-current="page"' : ""} style="--i:${i}"><i aria-hidden="true"></i><span>${nome}</span></a>`;
  }).join("");
  const lista = abas.map(([href, nome]) => `<a href="${href}"${href === arquivo ? ' aria-current="page"' : ""}><i aria-hidden="true"></i>${nome}</a>`).join("");
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="claude:search" content="Proposta de site (demonstração, não oficial) para a Fazenda Camocim, café orgânico e biodinâmico de Pedra Azul, no Espírito Santo. A pessoa rola pela história da fazenda, revela o olho do jacu, vê um café por tela com preço, monta a ficha do café ideal e calcula a visita guiada. Fotos da serra em tela cheia, palavras gigantes em Bodoni e cores tiradas das embalagens.">
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="img/fotos/olho-jacu-1280.webp">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0B0B0A">
<link rel="icon" href="icone.svg" type="image/svg+xml">
<link rel="preload" href="fontes/montserrat-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fontes/bodoni-moda-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
${arquivo === "index.html" ? ld(empresa) : ""}
</head>
<body class="tema-${tema} ${classe}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<p class="faixa-demo" role="note">Demonstração do Real Forte Lab · não é o site oficial da Fazenda Camocim · site oficial: <a href="${T.contatos.siteOficial}">camocimorganic.com</a></p>
<header class="topo">
  <a class="marca" href="index.html" aria-label="Fazenda Camocim, início">${logo("branco")}</a>
  <nav class="fileira" aria-label="Abas do site">${pontos}</nav>
  <a class="topo-loja" href="${T.contatos.loja}" target="_blank" rel="noopener">Loja</a>
  <details class="menu-celular">
    <summary>Menu</summary>
    <nav aria-label="Abas do site (celular)">${lista}<a class="menu-loja" href="${T.contatos.loja}" target="_blank" rel="noopener">Loja oficial<span class=seta aria-hidden=true></span></a></nav>
  </details>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="rodape-alto">
    <div class="rodape-marca">${logo("branco", "lazy")}<p class="rodape-frase">Respeito à força da terra.</p></div>
    <div class="rodape-col"><p class="rotulo-baixo">Fazenda</p><p>${T.contatos.endereco}</p><p><a href="${T.contatos.mapa}" target="_blank" rel="noopener">Como chegar<span class=seta aria-hidden=true></span></a></p><p><a href="mailto:${T.contatos.email}">${T.contatos.email}</a></p></div>
    <div class="rodape-col"><p class="rotulo-baixo">Telefones</p>${T.contatos.telefones.map(([n, f]) => `<p>${n} <span class="num">${f}</span></p>`).join("")}</div>
    <div class="rodape-col"><p class="rotulo-baixo">Abas</p>${abas.map(([h, n]) => `<p><a href="${h}">${n}</a></p>`).join("")}<p><a href="${T.contatos.instagram}" target="_blank" rel="noopener">Instagram<span class=seta aria-hidden=true></span></a> · <a href="${T.contatos.youtube}" target="_blank" rel="noopener">YouTube<span class=seta aria-hidden=true></span></a></p></div>
  </div>
  <ul class="selos" aria-label="Certificados e prêmios">
    <li>${img("selos-1", "Renaissance des Appellations, BSCA e Demeter", { sizes: "380px" })}</li>
    <li>${img("selos-2", "Produto Orgânico Brasil e Regenerative Organic Certified", { sizes: "264px" })}</li>
  </ul>
  <p class="rodape-fim"><span>Proposta · Real Forte Lab</span><span>Textos, fotos, preços e contatos do site atual da Fazenda Camocim, lidos em ${DATA_PRECOS}.</span></p>
</footer>
<script type="module" src="./src/comum.js"></script>
${script ? `<script type="module" src="./src/${script}"></script>` : ""}
</body>
</html>`;
}

// Itens da loja de uma família (pelo nome do produto)
const familias = [
  ["Para a xícara", /xícara|^boné/i], ["Jacu", /jacu/i], ["Camocim", /camocim/i], ["Moka", /moka/i], ["Casa Sloper", /sloper/i], ["Microlote", /microlote/i],
  ["Icatu", /icatu/i], ["Montanha", /montanha/i], ["Da fazenda", /geléia|geleia|mel |cascara|cáscara/i]
];
const familiaDe = (nome) => (familias.find(([, re]) => re.test(nome)) || ["Outros"])[0];
const itens = loja.map((p) => ({ ...p, familia: familiaDe(p.nome) }));
const daFamilia = (f) => itens.filter((p) => p.familia === f);
const linkDe = (f, preferido) => (itens.find((p) => p.familia === f && preferido.test(p.nome)) || daFamilia(f)[0]).link;
const precosCurtos = (f) => daFamilia(f).map((p) => `${p.nome.replace(/^Café (do )?/i, "").replace(new RegExp(f + "\\s*-?\\s*", "i"), "").trim() || p.nome} · ${p.preco}`);

// ================= INÍCIO =================
const cafesDoInicio = T.cafes.filter((c) => c.id !== "jacu");
const inicio = pagina({
  arquivo: "index.html",
  titulo: "Fazenda Camocim · Café orgânico e biodinâmico de Pedra Azul, ES",
  descricao: "Cafés orgânicos e biodinâmicos da Fazenda Camocim, em Pedra Azul (ES), a 1.200 m: o Jacu Bird Coffee, escolhido pelo jacu, e os cafés Camocim, Moka, Casa Sloper, Icatu e Microlote. Loja oficial e visitas.",
  script: "inicio.js",
  classe: "pg-inicio",
  corpo: `
<section class="heroi" aria-label="Abertura">
  <video class="heroi-video" autoplay muted loop playsinline preload="auto" poster="img/fotos/drone-fazenda-1280.webp" aria-hidden="true">
    <source src="video/serra-celular.mp4" type="video/mp4" media="(orientation: portrait) and (max-width: 1100px)">
    <source src="video/serra-1080.mp4" type="video/mp4">
  </video>
  <h1 class="sr-only">Fazenda Camocim: a força e a excelência da terra para o mundo</h1>
  <p class="nota canto-esq">Pedra Azul, Espírito Santo<br>1.200 metros de altitude</p>
  <p class="nota canto-dir">Orgânico IBD desde 1999<br>Biodinâmico Demeter desde 2008</p>
  <div class="heroi-acao">${botao(T.contatos.loja, "Comprar café", { externo: true })}${linkTexto("visitas.html", "Agendar visita")}</div>
</section>

<section class="olho" aria-labelledby="olho-titulo">
  <div class="olho-palco">
    <div class="olho-cor">${img("olho-cor", "Galho de café com frutos maduros vermelhos e frutos verdes", { sizes: "100vw" })}</div>
    <div class="olho-jacu" aria-hidden="true">${img("olho-jacu", "", { sizes: "100vw" })}</div>
    <p class="olho-lente-rotulo" aria-hidden="true">o olho do jacu</p>
    <div class="olho-textos">
      <p class="olho-passo" data-passo="0">Na lavoura, nem todo fruto está pronto.</p>
      <p class="olho-passo" data-passo="1">O jacu só come o mais maduro.</p>
      <div class="olho-passo olho-fim" data-passo="2">
        <h2 id="olho-titulo" class="exibe">O jacu <em>escolhe.</em></h2>
        <p>Os melhores grãos do Jacu Bird Coffee são selecionados na planta pelo jacu, ave nativa da Mata Atlântica.</p>
      </div>
    </div>
  </div>
</section>

<section class="passaro" aria-label="O jacu na mata">
  ${img("jacu-mata", "Jacu pousado num galho na mata da Fazenda Camocim", { sizes: "100vw", classe: "foto-cheia" })}
  <p class="nota canto-esq">Penelope obscura<br>ave nativa da Mata Atlântica</p>
  <p class="nota canto-dir">“Sua presença é um sinal<br>de saúde ambiental.”</p>
</section>

<section class="vitrine-jacu" aria-labelledby="vj-titulo" style="--fundo:#0B0B0A;--tinta:#F4EFE8;--palavra:#EE373F">
  <h2 id="vj-titulo" class="sr-only">Jacu Bird Coffee</h2>
  ${palavra("Jacu", "palavra-jacu")}
  ${img("jacu-lata", "Lata preta do Jacu Bird Coffee, 250 g", { sizes: "(max-width: 760px) 70vw, 34vw", classe: "vitrine-peca" })}
  <p class="nota canto-esq">${esc(T.cafes[0].notas)}</p>
  <p class="nota canto-dir">Lata 250 g · ${itens.find((p) => /250 G Lata/i.test(p.nome)).preco}<br><span class="miudo">preço da loja oficial em ${DATA_PRECOS}</span></p>
  <div class="vitrine-acao">${botao(linkDe("Jacu", /lata/i), "Comprar o Jacu", { externo: true })}</div>
</section>

<section class="cafes-passo" aria-label="Os cafés da Camocim, um por tela">
  ${cafesDoInicio.map((c, i) => `
  <article class="cafe-tela" data-cafe="${c.id}" style="--fundo:${c.fundo};--tinta:${c.tinta};--palavra:${c.palavra}">
    ${palavra(c.curto, "palavra-cafe", "h2")}
    ${img(c.foto, `Embalagem do ${c.nome}`, { sizes: "(max-width: 760px) 60vw, 26vw", classe: "cafe-peca" })}
    <p class="nota canto-esq"><span class="cafe-conta">${String(i + 1).padStart(2, "0")} / ${String(cafesDoInicio.length).padStart(2, "0")}</span><br>${esc(c.chamada)}</p>
    <p class="nota canto-dir">${esc(c.notas)}<br><span class="cafe-preco num">${(() => { const p = daFamilia(c.familia).find((x) => /250/.test(x.nome)) || daFamilia(c.familia)[0]; return `${esc(p.nome.replace(/^Café /, ""))} · ${p.preco}`; })()}</span></p>
    <div class="cafe-acao">${botao(linkDe(c.familia, /250/), `Comprar ${c.curto}`, { externo: true })}</div>
  </article>`).join("")}
  <nav class="cafes-pontos" aria-label="Trocar de café">${cafesDoInicio.map((c, i) => `<button type="button" data-ir="${i}" aria-label="Café ${i + 1} de ${cafesDoInicio.length}, ${c.curto}"><i></i></button>`).join("")}</nav>
</section>

<section class="materia" aria-labelledby="materia-titulo">
  ${img("cerejas-caindo", "Cerejas de café maduras caindo sobre o terreiro suspenso, com a mata ao fundo (imagem ilustrativa)", { sizes: "100vw", classe: "foto-cheia" })}
  <div class="materia-corpo">
    <h2 id="materia-titulo" class="exibe-media">Selecionados <em>um a um.</em></h2>
    <p>Toda a colheita é feita manualmente, por uma equipe própria da fazenda.</p>
  </div>
  <p class="nota canto-esq miudo">Imagem ilustrativa</p>
</section>

<section class="terreiro" aria-label="Terreiro suspenso">
  <div class="terreiro-foto">${img("terreiro", "Café secando no terreiro suspenso, com a Pedra Azul ao fundo", { sizes: "100vw" })}</div>
  <p class="nota canto-esq">Pedra Azul,<br>1.200 metros de altitude.</p>
  <p class="nota canto-dir">Os grãos secam<br>em terreiro suspenso.</p>
</section>

<section class="desde" aria-labelledby="desde-titulo">
  ${palavra("1962", "palavra-ano")}
  <div class="desde-corpo">
    <h2 id="desde-titulo" class="sr-only">Desde 1962</h2>
    ${img("olivar-1962", "Olivar Araújo na lavoura de café", { sizes: "(max-width: 760px) 90vw, 34vw", classe: "desde-foto" })}
    <p class="desde-texto">Olivar Araújo, o “colecionador de árvores”, compra a fazenda e passa 30 anos replantando árvores, protegendo nascentes e recuperando o solo. O café chega em 1996.</p>
    ${linkTexto("fazenda.html", "A história da fazenda")}
  </div>
</section>

<section class="convite" aria-labelledby="convite-titulo">
  ${img("casa-lagoa", "Casa do Café da Fazenda Camocim, à beira da lagoa", { sizes: "100vw", classe: "foto-cheia" })}
  <div class="convite-corpo">
    <h2 id="convite-titulo" class="exibe-media">Prove na fazenda.</h2>
    <p>Visita Técnica com Harmonização: lavoura, processamento e três cafés (Camocim, Jacu e Moka) com queijos, brownie e geleia da casa. Cerca de 2 horas.</p>
    ${botao("visitas.html", "Montar minha visita")}
  </div>
</section>`,
});

// ================= CAFÉS =================
// Compara nomes sem acento e sem maiúscula ("Geléia" na loja = "Geleia" no texto)
const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const simCafes = [...T.cafes, ...T.daFazenda].map((c) => ({
  id: c.id, nome: c.nome, familia: c.familia, notas: c.notas, texto: c.texto, aviso: c.aviso || "", gostos: c.gostos || [], presente: !!c.presente,
  foto: `img/produtos/${c.foto}-480.webp`, fundo: c.fundo || "#EEE7DB", tinta: c.tinta || "#161512",
  formatos: daFamilia(c.familia).filter((p) => c.familia !== "Da fazenda" || semAcento(p.nome).includes(semAcento(c.nome.split(" ")[0]))).map((p) => ({ nome: p.nome, preco: p.preco, link: p.link, capsula: /cápsula/i.test(p.nome) })),
}));
simCafes.push({ id: "descafeinado", nome: "Café Montanha Descafeinado", familia: "Montanha", notas: "", texto: "A loja oficial tem o Café Montanha Descafeinado, 250 g. O site atual não descreve as notas dele.", aviso: "", gostos: ["sem-cafeina"], presente: false,
  foto: "img/loja/91883862-500.webp", fundo: "#EEE7DB", tinta: "#161512", formatos: itens.filter((p) => /descafeinado/i.test(p.nome)).map((p) => ({ nome: p.nome, preco: p.preco, link: p.link, capsula: false })) });

const gostos = [
  ["doce", "Doce, com caramelo e amêndoa"], ["fruta", "Fruta e flor"], ["intenso", "Intenso e doce"],
  ["chocolate", "Chocolate amargo, nozes e madeira"], ["corpo", "Corpo alto, torra mais escura"],
  ["premiado", "O mais premiado da fazenda"], ["sem-cafeina", "Sem cafeína"],
];
const preparos = [["capsula", "Espresso em cápsula"], ["grao", "Coado, prensa ou moedor em casa"], ["presente", "Vou dar de presente"]];

const cafes = pagina({
  arquivo: "cafes.html", tema: "claro", classe: "pg-cafes", script: "cafes.js",
  titulo: "Cafés · Fazenda Camocim",
  descricao: "Descubra o seu café da Fazenda Camocim pela xícara que você gosta e veja os 28 itens da loja oficial: Jacu, Camocim, Moka, Casa Sloper, Microlote, Icatu Amarelo, Montanha, cáscara, mel e geleias.",
  corpo: `
<section class="cab-aba" aria-labelledby="cafes-titulo">
  ${palavra("Cafés", "palavra-aba", "h1")}
  <p class="nota canto-esq" id="cafes-titulo-sub">Orgânicos e biodinâmicos,<br>colhidos à mão em Pedra Azul.</p>
  <p class="nota canto-dir">8 variedades de café cultivadas.<br>Laboratório de prova próprio.</p>
</section>

<section class="ficha" aria-labelledby="ficha-titulo">
  <div class="ficha-perguntas">
    <h2 id="ficha-titulo" class="exibe-media">Qual é o <em>seu</em> café?</h2>
    <p class="ficha-explica">Marque como você toma e o que gosta de sentir na xícara. A ficha cruza com as notas que a própria fazenda escreve sobre cada café.</p>
    <fieldset><legend>Como você toma?</legend>
      ${preparos.map(([v, t], i) => `<label class="opcao"><input type="radio" name="preparo" value="${v}"${i === 1 ? " checked" : ""}><span>${t}</span></label>`).join("")}
    </fieldset>
    <fieldset><legend>O que você quer sentir?</legend>
      ${gostos.map(([v, t], i) => `<label class="opcao"><input type="radio" name="gosto" value="${v}"${i === 0 ? " checked" : ""}><span>${t}</span></label>`).join("")}
    </fieldset>
    <p class="miudo">Preços da loja oficial em ${DATA_PRECOS}; o valor que vale é o da loja. Quem confirma as combinações: o laboratório de prova da Camocim.</p>
  </div>
  <output class="ficha-resultado" for="ficha" aria-live="polite">
    <noscript><p>Com o JavaScript desligado, veja todos os cafés na lista abaixo.</p></noscript>
  </output>
  <script type="application/json" id="dados-cafes">${JSON.stringify(simCafes)}</script>
</section>

<section class="historias" aria-labelledby="hist-titulo">
  <h2 id="hist-titulo" class="exibe-media">Cada café, como a fazenda conta.</h2>
  <ol class="indice-cafes">
    ${[...T.cafes, ...T.daFazenda].map((c, i) => `
    <li class="indice-item" id="${c.id}">
      <span class="indice-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="indice-foto">${img(c.foto, `Embalagem: ${c.nome}`, { sizes: "(max-width: 760px) 40vw, 200px" })}</div>
      <div class="indice-texto">
        <h3>${esc(c.nome)}</h3>
        ${paragrafos(c.texto)}${c.texto2 ? paragrafos(c.texto2) : ""}
        <p class="indice-notas">${esc(c.notas)}</p>${c.aviso ? `<p class="miudo">${esc(c.aviso)}</p>` : ""}
      </div>
    </li>`).join("")}
  </ol>
</section>

<section class="catalogo" aria-labelledby="cat-titulo">
  <div class="catalogo-cab">
    <h2 id="cat-titulo" class="exibe-media">A loja inteira.</h2>
    <label class="busca"><span class="sr-only">Buscar na loja</span><input type="search" placeholder="Buscar: jacu, cápsula, 1 kg…" data-busca></label>
  </div>
  <div class="filtros" role="group" aria-label="Filtrar por família">
    <button type="button" aria-pressed="true" data-filtro="">Todos</button>
    ${[...familias.slice(1), familias[0]].map(([f]) => `<button type="button" aria-pressed="false" data-filtro="${f}">${f}</button>`).join("")}
  </div>
  <ul class="lista-loja">
    ${itens.map((p) => `
    <li data-familia="${p.familia}" data-nome="${esc(p.nome.toLowerCase())}">
      ${img("loja-" + p.id, p.nome, { sizes: "72px" })}
      <span class="lista-nome">${esc(p.nome)}</span>
      <span class="lista-preco num">${p.preco}</span>
      <a class="link-texto" href="${p.link}" target="_blank" rel="noopener">Comprar<span class="sr-only"> ${esc(p.nome)}</span></a>
    </li>`).join("")}
  </ul>
  <p class="lista-vazia" hidden>Nada com esse nome na loja. Tente “jacu”, “cápsula” ou “1 kg”.</p>
  <p class="miudo">28 itens da vitrine do site atual, com o preço da loja oficial em ${DATA_PRECOS}. A compra acontece na loja oficial (cafecamocim.com.br).</p>
</section>`,
});

// ================= JACU =================
const jacuItens = daFamilia("Jacu");
const jacuPagina = pagina({
  arquivo: "jacu.html", classe: "pg-jacu", script: "jacu.js",
  titulo: "Jacu Bird Coffee · Fazenda Camocim",
  descricao: "O Jacu Bird Coffee, café orgânico e biodinâmico cujos melhores grãos são selecionados na planta pelo jacu, ave nativa da Mata Atlântica. Origem, formatos, preços da loja e a Jacu Bird Wildlife Foundation.",
  corpo: `
<section class="cab-foto" aria-labelledby="jacu-titulo">
  ${img("jacu-papel", "Embalagem do Jacu Bird Coffee, com o desenho do jacu", { sizes: "100vw", classe: "foto-cheia", carregar: "eager", prioridade: "high" })}
  <h1 id="jacu-titulo" class="palavra palavra-aba" data-medir>Jacu Bird</h1>
  <p class="nota canto-esq">Um café reconhecido<br>internacionalmente.</p>
  <p class="nota canto-dir">Desde 2006, só na<br>Fazenda Camocim.</p>
</section>

<section class="jacu-origem" aria-labelledby="origem-titulo">
  <div class="traco-jacu" aria-hidden="true">${img("jacu-traco", "", { sizes: "(max-width: 760px) 60vw, 28vw" })}</div>
  <div class="coluna-texto">
    <h2 id="origem-titulo" class="exibe-media">A <em>origem.</em></h2>
    ${T.jacu.origem.map((p) => `<p>${esc(p)}</p>`).join("")}
  </div>
</section>

<section class="jacu-mesa" aria-label="O Jacu Bird na mesa">
  ${img("jacu-coado", "Café do Jacu passado no coador, ao lado da embalagem", { sizes: "(max-width: 760px) 100vw, 62vw", classe: "jm-a" })}
  ${img("henrique-jacu", "Henrique Sloper com o Jacu Bird Coffee", { sizes: "(max-width: 760px) 60vw, 30vw", classe: "jm-b" })}
  ${img("jacu-escultura", "Escultura do jacu na cafeteria", { sizes: "(max-width: 760px) 40vw, 18vw", classe: "jm-c" })}
</section>

<section class="jacu-mundo" aria-labelledby="mundo-titulo">
  ${palavra("27 países", "palavra-numero")}
  <div class="coluna-texto">
    <h2 id="mundo-titulo" class="sr-only">Qualidade internacional</h2>
    ${T.jacu.internacional.map((p) => `<p>${esc(p)}</p>`).join("")}
  </div>
</section>

<section class="formatos" aria-labelledby="formatos-titulo">
  <h2 id="formatos-titulo" class="exibe-media">Leve o Jacu.</h2>
  <ul class="lista-loja lista-formatos">
    ${jacuItens.map((p) => `<li>${img("loja-" + p.id, p.nome, { sizes: "72px" })}<span class="lista-nome">${esc(p.nome)}</span><span class="lista-preco num">${p.preco}</span><a class="link-texto" href="${p.link}" target="_blank" rel="noopener">Comprar<span class="sr-only"> ${esc(p.nome)}</span></a></li>`).join("")}
  </ul>
  <div class="formatos-acao">${botao(linkDe("Jacu", /lata/i), "Comprar o Jacu", { externo: true })}<p class="miudo">Preços da loja oficial em ${DATA_PRECOS}.</p></div>
</section>

<section class="fundacao" aria-labelledby="fund-titulo">
  ${img("jacu-galho", "Jacu pousado num galho na mata da fazenda", { sizes: "100vw", classe: "foto-cheia" })}
  <div class="fundacao-corpo">
    ${img("jacubird-marca", "Jacu Bird Wildlife Foundation", { sizes: "220px", classe: "fund-marca" })}
    <h2 id="fund-titulo" class="exibe-media">Bioindicador de florestas.</h2>
    ${T.jacu.fundacao.map((p) => `<p>${esc(p)}</p>`).join("")}
    <p class="rotulo-baixo">Próximos passos</p>
    <ul class="passos">${T.jacu.passos.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>
</section>`,
});

// ================= FAZENDA =================
const fazenda = pagina({
  arquivo: "fazenda.html", tema: "claro", classe: "pg-fazenda", script: "fazenda.js",
  titulo: "A fazenda · Fazenda Camocim",
  descricao: "A história da Fazenda Camocim desde 1962, o laboratório de prova, a agricultura biodinâmica, a certificação Regenerative Organic Certified e os prêmios, com o relatório de impacto 2025/2026.",
  corpo: `
<section class="cab-foto" aria-labelledby="faz-titulo">
  ${img("pedra-azul", "Lavoura e mata da Fazenda Camocim com a Pedra Azul", { sizes: "100vw", classe: "foto-cheia", carregar: "eager", prioridade: "high" })}
  <h1 id="faz-titulo" class="palavra palavra-aba" data-medir>Camocim</h1>
  <p class="nota canto-esq">Bem-vindo à<br>Fazenda Camocim.</p>
  <p class="nota canto-dir">Preservação três vezes maior<br>que a área de café.</p>
</section>

<section class="linha" aria-labelledby="linha-titulo">
  <h2 id="linha-titulo" class="exibe-media">Nossa <em>história.</em></h2>
  <div class="raiz" aria-hidden="true"><i></i></div>
  <ol class="linha-lista">
    ${T.linhaDoTempo.map((e) => `
    <li class="marco">
      <p class="marco-ano">${e.ano}</p>
      <div class="marco-foto${e.marca ? " marco-selo" : ""}">${img(e.foto, e.alt, { sizes: "(max-width: 760px) 80vw, 30vw" })}</div>
      <div class="marco-texto">${paragrafos(e.texto)}</div>
    </li>`).join("")}
  </ol>
</section>

<section class="metodo metodo-qualidade" aria-labelledby="qual-titulo">
  ${img("medicao", "Medição do grau de açúcar do fruto na lavoura", { sizes: "(max-width: 760px) 100vw, 50vw", classe: "metodo-foto" })}
  <div class="coluna-texto">
    <h2 id="qual-titulo" class="exibe-media">Qualidade.</h2>
    ${T.qualidade.map((p) => `<p>${esc(p)}</p>`).join("")}
  </div>
</section>

<section class="metodo metodo-bio" aria-labelledby="bio-titulo">
  <div class="coluna-texto">
    <h2 id="bio-titulo" class="exibe-media">Biodinamismo.</h2>
    ${T.biodinamismo.map((p) => `<p>${esc(p)}</p>`).join("")}
  </div>
  ${img("biodinamicos", "Preparado biodinâmico na caixa de compostagem", { sizes: "(max-width: 760px) 100vw, 50vw", classe: "metodo-foto" })}
</section>

<section class="roc" aria-labelledby="roc-titulo">
  ${palavra("ROC", "palavra-roc")}
  <div class="roc-corpo">
    <h2 id="roc-titulo" class="exibe-media">Agricultura orgânica regenerativa.</h2>
    <p>A Camocim foi a primeira fazenda e empresa brasileira de cafés especiais a ter a certificação Regenerative Organic Certified, construída sobre programas orgânicos reconhecidos internacionalmente, como o USDA Organic.</p>
    <dl class="pilares">${T.pilaresROC.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="vozes" aria-labelledby="vozes-titulo">
  <h2 id="vozes-titulo" class="sr-only">Quem fala da Camocim</h2>
  ${T.vozes.map((v) => `
  <figure class="voz">
    ${img(v.foto, v.nome, { sizes: "120px", classe: "voz-foto" })}
    <blockquote><p>${esc(v.texto)}</p></blockquote>
    <figcaption>${v.nome}<span>${v.cargo}</span></figcaption>
  </figure>`).join("")}
</section>

<section class="premios" aria-labelledby="premios-titulo">
  <h2 id="premios-titulo" class="exibe-media">Certificados e prêmios.</h2>
  <div class="premios-fotos">
    ${img("cup-of-excellence", "Henrique Sloper com o certificado do Cup of Excellence", { sizes: "(max-width: 760px) 100vw, 46vw" })}
    ${img("premio-sustentavel", "Vencedores do Prêmio Fazenda Sustentável 2025", { sizes: "(max-width: 760px) 100vw, 46vw" })}
  </div>
  <ul class="selos selos-claro">${T.selos.map(([n, a]) => `<li>${img(n, a, { sizes: "140px" })}</li>`).join("")}</ul>
</section>

<section class="relatorio" aria-labelledby="rel-titulo">
  ${img("relatorio-2025", "Capa do relatório de impacto e sustentabilidade 2025/2026", { sizes: "(max-width: 760px) 90vw, 40vw", classe: "rel-capa" })}
  <div class="coluna-texto">
    <h2 id="rel-titulo" class="exibe-media">Relatório de impacto <em>2025/2026.</em></h2>
    <p>O relatório de impacto e sustentabilidade da fazenda, em português e em inglês. O documentário sobre a Fazenda Camocim está no canal do YouTube.</p>
    <p class="links-linha">${linkTexto(T.contatos.relatorioPT, "Relatório em português<span class=seta aria-hidden=true></span>", true)}${linkTexto(T.contatos.relatorioEN, "Report in English<span class=seta aria-hidden=true></span>", true)}${linkTexto(T.contatos.youtube, "Documentário no YouTube<span class=seta aria-hidden=true></span>", true)}</p>
    ${botao("visitas.html", "Agendar visita")}
  </div>
</section>`,
});

// ================= CASA DO CAFÉ =================
const casaPagina = pagina({
  arquivo: "casa-do-cafe.html", classe: "pg-casa", script: "casa.js",
  titulo: "Casa do Café · Fazenda Camocim",
  descricao: "A Casa do Café Camocim, cafeteria da fazenda à beira da lagoa em Pedra Azul: cafés biodinâmicos, Jacu Bird, Mokinha e cardápio artesanal. Horários e locação de espaço para eventos.",
  corpo: `
<section class="cab-foto" aria-labelledby="casa-titulo">
  ${img("casa-salao", "Salão da Casa do Café com vista para a mata", { sizes: "100vw", classe: "foto-cheia", carregar: "eager", prioridade: "high" })}
  <h1 id="casa-titulo" class="palavra palavra-aba" data-medir>Casa do Café</h1>
  <p class="nota canto-esq">Nossa cafeteria pensada<br>para celebrar os sentidos.</p>
  <p class="nota canto-dir" data-hoje="cafeteria">Aberta todo o ano.</p>
</section>

<section class="casa-texto" aria-label="Sobre a Casa do Café">
  <div class="coluna-texto">
    ${T.casa.map((p, i) => paragrafos(p, i === 0 ? "abre" : "")).join("")}
    <p class="links-linha">${linkTexto(T.contatos.cardapio, "Ver cardápio (PDF)<span class=seta aria-hidden=true></span>", true)}</p>
  </div>
  ${img("expresso", "Espresso servido na xícara da Camocim", { sizes: "(max-width: 760px) 100vw, 44vw", classe: "casa-expresso" })}
</section>

<section class="galeria" aria-label="Fotos da Casa do Café">
  ${[["casa-interna", "Bancada e prateleiras da cafeteria"], ["casa-varanda", "Varanda com sofás voltada para a mata"], ["terraco", "Terraço de madeira da Casa do Café"], ["casa-pedra", "Fachada de pedra e madeira da Casa do Café"], ["casa-fachada", "Casa do Café vista do jardim"], ["xicara", "Xícara de café com grãos sobre a madeira"]]
    .map(([n, a], i) => img(n, a, { sizes: i % 3 === 0 ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 50vw, 34vw", classe: `g${i}` })).join("")}
</section>

<section class="horarios" aria-labelledby="hor-titulo">
  <h2 id="hor-titulo" class="exibe-media">Horários.</h2>
  <dl class="tabela-horas">${T.horarios.cafeteria.map(([d, h]) => `<div><dt>${d}</dt><dd class="num">${h}</dd></div>`).join("")}</dl>
  <p class="miudo">Como está na página da Casa do Café no site atual.</p>
  ${botao(T.contatos.zapCafeteria, "Chamar a cafeteria", { externo: true })}
</section>

<section class="eventos" aria-labelledby="ev-titulo">
  ${img("eventos", "Salão da Casa do Café arrumado para evento", { sizes: "(max-width: 760px) 100vw, 50vw", classe: "eventos-foto" })}
  <div class="coluna-texto">
    <h2 id="ev-titulo" class="exibe-media">Seu evento <em>na fazenda.</em></h2>
    <p>Já pensou em fazer seu evento na Fazenda Camocim? Entre em contato e peça um orçamento.</p>
    ${linkTexto(T.contatos.zapCafeteria, "Pedir orçamento no WhatsApp<span class=seta aria-hidden=true></span>", true)}
  </div>
</section>`,
});

// ================= VISITAS =================
const visitasPagina = pagina({
  arquivo: "visitas.html", tema: "claro", classe: "pg-visitas", script: "visitas.js",
  titulo: "Visitas e contato · Fazenda Camocim",
  descricao: "Agende sua visita à Fazenda Camocim em Pedra Azul (ES): Visita Técnica, Visita Técnica com Harmonização, Visita Guiada e eventos. Monte a visita, veja a conta e mande pronta no WhatsApp.",
  corpo: `
<section class="cab-aba" aria-labelledby="vis-titulo">
  ${palavra("Visitas", "palavra-aba", "h1")}
  <p class="nota canto-esq">${T.contatos.endereco.replace(", Espírito Santo", ",<br>Espírito Santo")}</p>
  <p class="nota canto-dir" data-hoje="visitas">Quinta a domingo, das 9h.</p>
</section>

<section class="montar" aria-labelledby="montar-titulo">
  <form class="montar-form" data-montar novalidate>
    <h2 id="montar-titulo" class="exibe-media">Monte sua <em>visita.</em></h2>
    <fieldset><legend>Qual visita?</legend>
      ${T.visitas.map((v, i) => `
      <label class="opcao opcao-visita"><input type="radio" name="tipo" value="${v.id}"${i === 1 ? " checked" : ""}>
        <span><strong>${v.nome}</strong><em class="num">${v.valor ? `R$ ${v.valor},00 por pessoa` : "sob orçamento"}${v.duracao ? ` · ${v.duracao}` : ""}</em></span>
      </label>`).join("")}
    </fieldset>
    <div class="montar-linha">
      <label class="campo"><span>Pessoas</span><span class="passo-num"><button type="button" data-menos aria-label="Menos uma pessoa">−</button><input type="number" name="pessoas" value="2" min="1" inputmode="numeric"><button type="button" data-mais aria-label="Mais uma pessoa">+</button></span></label>
      <label class="campo"><span>Dia</span><input type="date" name="dia"></label>
      <label class="campo" data-so-tecnica><span>Horário</span><select name="horario"><option>11h</option><option>14h</option></select></label>
    </div>
    <p class="miudo">Máximo de pessoas por grupo: [a fazenda declara]. Valores da página Contato do site atual em ${DATA_PRECOS}; a equipe de visitação confirma no WhatsApp.</p>
  </form>
  <aside class="montar-conta" aria-live="polite">
    <p class="rotulo-baixo">A sua visita</p>
    <p class="conta-tipo" data-conta-tipo>Visita Técnica com Harmonização</p>
    <ul class="conta-itens" data-conta-itens>${T.visitas[1].itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    <p class="conta-total num" data-conta-total>2 × R$ 180,00 = R$ 360,00</p>
    <p class="conta-aviso" data-conta-aviso></p>
    ${botao(T.contatos.zapVisita, "Mandar no WhatsApp", { externo: true, classe: "conta-botao" })}
  </aside>
  <script type="application/json" id="dados-visitas">${JSON.stringify({ visitas: T.visitas, numero: T.contatos.numeroVisita, horarios: T.horarios.visitas })}</script>
</section>

<section class="contato" aria-labelledby="contato-titulo">
  ${img("drone-fazenda", "Vista aérea da Fazenda Camocim entre a mata", { sizes: "100vw", classe: "foto-cheia" })}
  <div class="contato-corpo">
    <h2 id="contato-titulo" class="exibe-media">Contato.</h2>
    <dl class="tabela-horas">${T.contatos.telefones.map(([n, f]) => `<div><dt>${n}</dt><dd class="num">${f}</dd></div>`).join("")}<div><dt>E-mail</dt><dd><a href="mailto:${T.contatos.email}">${T.contatos.email}</a></dd></div></dl>
    <p class="rotulo-baixo">Horário de funcionamento (página Contato)</p>
    <dl class="tabela-horas">${T.horarios.visitas.map(([d, h]) => `<div><dt>${d}</dt><dd class="num">${h}</dd></div>`).join("")}</dl>
    <p class="links-linha">${linkTexto(T.contatos.mapa, "Como chegar<span class=seta aria-hidden=true></span>", true)}${linkTexto(T.contatos.zapComercial, "Falar com o comercial<span class=seta aria-hidden=true></span>", true)}</p>
  </div>
</section>`,
});

// ================= DIÁRIO =================
const diarioPagina = pagina({
  arquivo: "diario.html", tema: "claro", classe: "pg-diario",
  titulo: "Diário · Fazenda Camocim",
  descricao: "Artigos, notícias e reportagens sobre a Fazenda Camocim: biodinâmica, agricultura regenerativa, a fundação do jacu e o Prêmio Fazenda Sustentável. Relatório de impacto 2025/2026.",
  corpo: `
<section class="cab-aba" aria-labelledby="diario-titulo">
  ${palavra("Diário", "palavra-aba", "h1")}
  <p class="nota canto-esq">Artigos, notícias<br>e imprensa.</p>
  <p class="nota canto-dir">Os textos abrem no site<br>atual da fazenda.</p>
</section>

<section class="indice-diario" aria-label="Artigos">
  <ol>
    ${T.diario.map((a, i) => `
    <li class="artigo${i === 0 ? " artigo-abre" : ""}">
      <a href="${a.link}" target="_blank" rel="noopener">
        ${img(a.foto, "", { sizes: i === 0 ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 30vw" })}
        <span class="artigo-tipo">${a.tipo}${a.data ? ` · ${a.data}` : ""}</span>
        <h2 class="artigo-titulo">${esc(a.titulo)}</h2>
        <p>${esc(a.resumo)}</p>
      </a>
    </li>`).join("")}
  </ol>
</section>

<section class="relatorio relatorio-diario" aria-labelledby="rel2-titulo">
  ${img("relatorio-2024", "Capa do relatório de impacto ambiental", { sizes: "(max-width: 760px) 90vw, 40vw", classe: "rel-capa" })}
  <div class="coluna-texto">
    <h2 id="rel2-titulo" class="exibe-media">Relatório de impacto <em>2025/2026.</em></h2>
    <p>Acesse o relatório de impacto e sustentabilidade da Fazenda Camocim.</p>
    ${botao(T.contatos.relatorioPT, "Ler o relatório", { externo: true })}
    <p class="links-linha">${linkTexto(T.contatos.relatorioEN, "Report in English<span class=seta aria-hidden=true></span>", true)}</p>
  </div>
</section>`,
});

const paginas = { "index.html": inicio, "cafes.html": cafes, "jacu.html": jacuPagina, "fazenda.html": fazenda, "casa-do-cafe.html": casaPagina, "visitas.html": visitasPagina, "diario.html": diarioPagina };
// Espaço antes de cada <br>: no celular as quebras das notas somem e as palavras não podem grudar
for (const [arq, html] of Object.entries(paginas)) writeFileSync(new URL("./" + arq, import.meta.url), html.replace(/([^\s])<br>/g, "$1 <br>"));
console.log("Abas geradas:", Object.keys(paginas).join(", "));
