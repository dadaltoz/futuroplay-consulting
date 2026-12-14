// =====================================================================
// GERADOR DAS PÁGINAS · Real Forte (proposta do Real Forte Lab)
// Lê conteudo/dados.mjs e escreve um arquivo .html por aba e por serviço,
// com o texto em HTML de verdade (o Google lê; nada fica preso em imagem).
// Uso: node gerar.mjs   (o "npm run build" já chama este arquivo)
// =====================================================================
import { writeFileSync, readdirSync, unlinkSync } from "node:fs";
import {
  empresa, menu, equipe, servicos, grupos, depoimentos, marcos, historia, textos,
  cursos, cartazes, clientes, parceiros, img, imagens, linkWhats,
} from "./conteudo/dados.mjs";

// ---------- utilidades ----------
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pessoa = (chave) => equipe.find((p) => p.chave === chave);
// <img> com largura e altura reais: o CSS nunca deixa passar do tamanho original
function foto(i, { classe = "", carregar = "lazy", alt = i.alt, prioridade = false } = {}) {
  return `<img src="${i.arquivo}" width="${i.w}" height="${i.h}" alt="${esc(alt)}" class="${classe}" style="--w:${i.w}px" loading="${prioridade ? "eager" : carregar}"${prioridade ? ' fetchpriority="high"' : ""} decoding="async">`;
}
const MSG_PADRAO = "Olá, Real Forte! Vim pelo site e quero marcar uma conversa de diagnóstico para a minha empresa.";
const whats = (msg = MSG_PADRAO) => linkWhats(msg);
const iconeWhats = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>`;
// Torre de reserva em SVG (aparece quando o 3D não carrega ou com movimento reduzido)
const torreSvg = `<svg class="torre-svg" viewBox="0 0 80 120" aria-hidden="true"><ellipse cx="40" cy="104" rx="36" ry="9" fill="none" stroke="#FF3D24" stroke-width="3"/><path d="M14 104h52l-4-12H18zM22 92h36l-4-46H26zM20 46h40V30h-8v8h-7v-8h-10v8h-7v-8h-8z" fill="#003549"/></svg>`;

// ---------- cabeça, menu e rodapé, iguais em todas as abas ----------
function cabeca({ titulo, descricao, caminho }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="claude:search" content="Proposta de site com várias abas para a Real Forte Consultoria, consultoria empresarial de Vitória (ES) desde 1982. Na triagem, a pessoa toca no que a empresa está sentindo e uma torre de xadrez anda pelo tabuleiro até a especialidade, que vira um receituário com o botão do WhatsApp. Cores petróleo e vermelho, fotos reais da equipe, logos de clientes e depoimentos.">
<meta name="description" content="${esc(descricao)}">
<!-- PRÉVIA: não indexar até a Real Forte aprovar e publicar no domínio dela -->
<meta name="robots" content="noindex, nofollow">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="compartilhar.jpg">
<meta property="og:type" content="website">
<meta name="theme-color" content="#003549">
<link rel="icon" href="favicon.png">
<link rel="apple-touch-icon" href="icone-180.png">
</head>`;
}

function topo(ativa) {
  const itens = menu.map((m) => `<li><a href="${m.href}"${m.chave === ativa ? ' aria-current="page"' : ""}>${m.rotulo}</a></li>`).join("");
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="topo-logo" href="index.html" aria-label="Real Forte Consultoria, início">${foto(img("marca", "logo-real-forte"), { classe: "logo-menu", prioridade: true, alt: "Real Forte Consultoria · Desde 1982" })}</a>
  <button class="topo-abrir" aria-expanded="false" aria-controls="menu-principal"><span></span><span></span><span></span><b>Menu</b></button>
  <nav id="menu-principal" class="topo-menu" aria-label="Principal"><ul>${itens}</ul>
    <a class="botao botao-vermelho topo-cta" href="${whats()}" target="_blank" rel="noopener">${iconeWhats}Marcar diagnóstico</a>
  </nav>
</header>`;
}

function rodape() {
  const e = empresa.endereco;
  return `<footer class="rodape">
  <div class="rodape-grade">
    <div>
      <a href="index.html">${foto(img("marca", "logo-real-forte"), { alt: "Real Forte Consultoria · Desde 1982" })}</a>
      <p class="rodape-frase">“${empresa.frase.toUpperCase()}”</p>
      <p>${empresa.slogan}.</p>
    </div>
    <div>
      <h2>Contato</h2>
      <p><a href="${empresa.telefoneFixo.link}">${empresa.telefoneFixo.texto}</a><br>
      <a href="${whats()}" target="_blank" rel="noopener">WhatsApp ${empresa.whatsapp.texto}</a><br>
      <a href="mailto:${empresa.email}">${empresa.email}</a></p>
      <p>${e.rua}<br>${e.bairro} · ${e.cidade}/${e.uf} · CEP ${e.cep}<br><a href="${e.mapa}" target="_blank" rel="noopener">Ver no mapa</a></p>
    </div>
    <div>
      <h2>Abas</h2>
      <ul class="rodape-menu">${menu.map((m) => `<li><a href="${m.href}">${m.rotulo}</a></li>`).join("")}</ul>
    </div>
    <div>
      <h2>Redes</h2>
      <ul class="rodape-menu">${empresa.redes.map((r) => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.nome}</a></li>`).join("")}</ul>
    </div>
  </div>
  <p class="rodape-selo"><span>Proposta · Real Forte Lab</span> Prévia para aprovação da Real Forte Consultoria. Textos, fotos e logos tirados do site atual.</p>
</footer>`;
}

// Faixa de cabeçalho das abas internas, com o pedestal onde a torre pousa
function faixa({ banner, kicker, titulo, texto = "" }) {
  const b = img("banners", banner);
  return `<section class="faixa com-fundo">
  <img class="fundo-foto" src="${b.arquivo}" width="${b.w}" height="${b.h}" alt="" decoding="async">
  <div class="faixa-texto">
    <p class="kicker">${kicker}</p>
    <h1>${titulo}</h1>
    ${texto ? `<p class="faixa-sub">${texto}</p>` : ""}
  </div>
  <div class="pedestal" data-torre="pousar" aria-hidden="true"><div class="pedestal-palco">${torreSvg}</div><div class="pedestal-base"></div></div>
</section>`;
}

function pagina({ arquivo, ativa, titulo, descricao, corpo, script = "comum", extraCabeca = "" }) {
  const html = `${cabeca({ titulo, descricao }).replace("</head>", `${extraCabeca}</head>`)}
<body data-aba="${ativa}">
${topo(ativa)}
<main id="conteudo">
${corpo}
</main>
${rodape()}
<script type="module" src="/src/${script}.js"></script>
</body>
</html>
`;
  writeFileSync(arquivo, html);
  geradas.push(arquivo);
}
const geradas = [];

// Desenha os blocos de texto do site antigo (parágrafos, subtítulos e listas)
function blocosHtml(blocos, { pularTitulo } = {}) {
  let html = "", lista = null;
  const fechar = () => { if (lista) { html += `<ul class="receita-lista">${lista.join("")}</ul>`; lista = null; } };
  for (const b of blocos) {
    if (pularTitulo && b.t.toUpperCase() === pularTitulo.toUpperCase()) continue;
    if (b.tipo === "item") { (lista ||= []).push(`<li class="entra">${esc(b.t)}</li>`); continue; }
    fechar();
    if (b.tipo === "sub" || b.tipo === "h2" || b.tipo === "h3") html += `<h3 class="receita-sub">${esc(b.t.replace(/:$/, ""))}</h3>`;
    else html += `<p>${esc(b.t)}</p>`;
  }
  fechar();
  return html;
}

const cartaoPessoa = (p, mini = false) => {
  const f = img("equipe", p.chave);
  return mini
    ? `<a class="medico-mini" href="equipe.html#${p.chave}">${foto(f, { alt: p.nome })}<span><b>${p.nome}</b><small>${p.registro}</small></span></a>`
    : "";
};

// =====================================================================
// INÍCIO
// =====================================================================
const casas = servicos.map((s, i) => `
  <button class="casa" type="button" data-casa="${i}" data-slug="${s.slug}" aria-pressed="false">
    <span class="casa-pouso" aria-hidden="true"></span>
    ${s.icone ? foto(s.icone, { classe: "casa-icone", alt: "" }) : `<span class="casa-icone casa-icone-torre" aria-hidden="true">${torreSvg}</span>`}
    <span class="casa-nome">${s.curto}</span>
  </button>`).join("");

const sintomas = servicos.map((s, i) => `<li><button type="button" class="sintoma" data-casa="${i}">${s.sintoma}</button></li>`).join("")
  + `<li><button type="button" class="sintoma sintoma-nao-sei" data-casa="0">Não sei dizer. Quero um diagnóstico.</button></li>`;

// Os dados da triagem vão para a página em JSON (o script lê daqui; nada fica escondido do Google)
const dadosTriagem = servicos.map((s) => ({
  slug: s.slug, nome: s.nome, curto: s.curto, resumo: s.resumo, pagina: s.pagina, sintoma: s.sintoma,
  quem: s.quem.map((q) => { const p = pessoa(q); const f = img("equipe", q); return { nome: p.nome, registro: p.registro, foto: f.arquivo, w: f.w, h: f.h, ancora: q }; }),
  whats: whats(`Olá, Real Forte! Vim pelo site. Marquei na triagem: "${s.sintoma}". Quero conversar sobre ${s.nome.toLowerCase()}.`),
}));

const tresDepoimentos = ["Gustavo Lima", "Wesley Magno Dalapicola", "Cleverson Pancieri"].map((n) => depoimentos.find((d) => d.autor === n));
const socios = img("marca", "socios");
const ld = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: empresa.nome, foundingDate: "1982-05-01",
  slogan: empresa.slogan, url: empresa.siteAntigo, logo: empresa.siteAntigo + "wp-content/uploads/2019/04/RFC-LOGOTIPO-REAL-FORTER-ORIGINAL-v2.png",
  email: empresa.email, telephone: "+55 27 3227-3711",
  address: { "@type": "PostalAddress", streetAddress: empresa.endereco.rua, addressLocality: empresa.endereco.cidade, addressRegion: "ES", postalCode: empresa.endereco.cep, addressCountry: "BR" },
  sameAs: empresa.redes.map((r) => r.url),
};

pagina({
  arquivo: "index.html", ativa: "inicio", script: "inicio",
  titulo: "Real Forte Consultoria · Médicos de empresas desde 1982",
  descricao: "Consultoria empresarial em Vitória (ES) desde 1982: diagnóstico, planejamento estratégico, valuation, governança em empresa familiar, finanças, RH e franquias.",
  extraCabeca: `<script>try{if(!sessionStorage.getItem("rf-abertura")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("com-abertura")}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  corpo: `
<div class="abertura" aria-hidden="true">${foto(img("marca", "simbolo-real-forte"), { alt: "", prioridade: true })}<p>Desde 1982</p></div>

<section class="heroi">
  <div class="heroi-texto">
    <p class="kicker">Real Forte Consultoria · Desde 1982 · Vitória, ES</p>
    <h1>${empresa.anos} anos sendo <em>médicos de empresas.</em></h1>
    <p class="heroi-sub">Conte o que a sua empresa está sentindo. A gente mostra por onde o tratamento começa.</p>
    <div class="botoes">
      <a class="botao botao-vermelho" href="#triagem">Começar a triagem</a>
      <a class="botao botao-contorno-claro" href="${whats()}" target="_blank" rel="noopener">${iconeWhats}Marcar diagnóstico</a>
    </div>
  </div>
  <figure class="heroi-foto">${foto(socios, { prioridade: true })}<figcaption>Tayo, Filipe e Wanderley, sócios da Real Forte</figcaption></figure>
</section>

<section class="triagem" id="triagem" aria-labelledby="triagem-titulo">
  <div class="triagem-cabeca">
    <p class="kicker kicker-escuro">Triagem</p>
    <h2 id="triagem-titulo">O que a empresa está sentindo?</h2>
    <p>Toque no que mais parece com a sua empresa hoje. A torre vai até a especialidade que trata isso.</p>
  </div>
  <div class="triagem-grade">
    <ol class="sintomas" aria-label="Sintomas">${sintomas}</ol>
    <div class="tabuleiro-moldura">
      <div class="tabuleiro" role="group" aria-label="As 12 especialidades da Real Forte">${casas}</div>
      <div class="torre-guia" aria-hidden="true">${torreSvg}</div>
    </div>
    <article class="receituario receituario-triagem" aria-live="polite">
      <header><span class="receituario-marca">${foto(img("marca", "logo-real-forte"), { alt: "Real Forte" })}</span><span class="receituario-rotulo">Receituário</span></header>
      <div class="receituario-corpo">
        <p class="receituario-vazio">Escolha um sintoma. O encaminhamento aparece aqui.</p>
      </div>
      <p class="receituario-carimbo" aria-hidden="true">Desde 1982</p>
    </article>
  </div>
  <script type="application/json" id="dados-triagem">${JSON.stringify(dadosTriagem).replace(/</g, "\\u003c")}</script>
</section>

<section class="monitor" aria-label="A Real Forte em números do próprio site">
  <svg class="monitor-linha" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 H220 l20 -50 l20 90 l20 -40 H520 l20 -50 l20 90 l20 -40 H820 l20 -50 l20 90 l20 -40 H1200"/></svg>
  <ul class="monitor-sinais">
    <li><b>1982</b><span>fundação, em 1º de maio</span></li>
    <li><b>${empresa.anos}</b><span>anos de consultoria</span></li>
    <li><b>${servicos.length}</b><span>especialidades</span></li>
    <li><b>${clientes.length}</b><span>marcas na galeria de clientes</span></li>
    <li><b>${depoimentos.length}</b><span>depoimentos assinados</span></li>
  </ul>
  <a class="monitor-link" href="empresa.html">Ver o prontuário da Real Forte →</a>
</section>

<section class="cartas-inicio">
  <div class="secao-cabeca"><p class="kicker kicker-escuro">Depoimentos</p><h2>Quem já passou pelo consultório</h2></div>
  <div class="cartas cartas-tres">${tresDepoimentos.map((d) => cartaHtml(d, true)).join("")}</div>
  <p class="centro"><a class="botao botao-petroleo" href="depoimentos.html">Ler os ${depoimentos.length} depoimentos</a></p>
</section>

<section class="vitrine-clientes" aria-labelledby="clientes-titulo">
  <div class="secao-cabeca"><p class="kicker kicker-escuro">Clientes</p><h2 id="clientes-titulo">Empresas que confiaram o diagnóstico à Real Forte</h2></div>
  <div class="esteira" aria-hidden="true"><div class="esteira-trilho">${[...clientes, ...clientes].map((c) => `<span class="esteira-logo">${foto(c, { alt: "" })}</span>`).join("")}</div></div>
  <p class="centro"><a class="botao botao-petroleo" href="clientes.html">Ver todos os clientes</a></p>
</section>

<section class="corpo-clinico-inicio">
  <div class="secao-cabeca"><p class="kicker">Equipe</p><h2>O corpo clínico</h2><p>Contabilidade, finanças, administração, psicologia e engenharia de produção na mesma mesa.</p></div>
  <ul class="cracha-fila">${equipe.map((p) => `<li><a href="equipe.html#${p.chave}">${foto(img("equipe", p.chave), { alt: p.nome })}<b>${p.nome}</b><small>${p.registro}</small></a></li>`).join("")}</ul>
</section>

<section class="portas" aria-label="Outras abas">
  <a class="porta" href="servicos.html"><b>Serviços</b><span>As ${servicos.length} especialidades, com o tratamento completo</span></a>
  <a class="porta" href="cursos.html"><b>Cursos</b><span>Planejamento Estratégico de Negócios e Formação de Consultores</span></a>
  <a class="porta" href="parceiros.html"><b>Parceiros</b><span>As instituições que trabalham em rede com a Real Forte</span></a>
  <a class="porta" href="curriculo.html"><b>Currículo</b><span>Cadastre o seu currículo</span></a>
</section>

${chamadaFinal()}
`,
});

function chamadaFinal(texto = "Comece pelo diagnóstico.") {
  return `<section class="chamada">
  <div><p class="kicker">Marcar consulta</p><h2>${texto}</h2><p>Fale direto com a Real Forte pelo WhatsApp ${empresa.whatsapp.texto} ou pelo telefone ${empresa.telefoneFixo.texto}.</p></div>
  <div class="botoes"><a class="botao botao-branco" href="${whats()}" target="_blank" rel="noopener">${iconeWhats}Marcar diagnóstico</a><a class="botao botao-contorno-claro" href="contato.html">Outros contatos</a></div>
</section>`;
}

function cartaHtml(d, curta = false) {
  return `<figure class="carta entra">
  <div class="carta-dobra" aria-hidden="true"></div>
  <blockquote><p>“${esc(d.texto)}”</p></blockquote>
  <figcaption>${foto(d.foto, { classe: "carta-foto", alt: d.autor })}<span><b class="assinatura">${esc(d.autor)}</b><small>${esc(d.cargo)}</small>${!curta && d.site ? `<a href="${d.site}" target="_blank" rel="noopener">Site da empresa</a>` : ""}</span></figcaption>
</figure>`;
}

// =====================================================================
// EMPRESA (prontuário da própria Real Forte)
// =====================================================================
pagina({
  arquivo: "empresa.html", ativa: "empresa", script: "empresa",
  titulo: "Empresa · Real Forte Consultoria, desde 1982",
  descricao: "A história da Real Forte Consultoria desde 1º de maio de 1982, a origem do nome e os direcionadores estratégicos: negócio, missão, visão e valores.",
  corpo: `
${faixa({ banner: "empresa", kicker: "Empresa", titulo: "O prontuário da Real Forte", texto: `Fundada em ${empresa.fundacao}, em Vitória. ${empresa.anos} anos de história.` })}
<section class="prontuario">
  <aside class="ficha">
    <p class="ficha-rotulo">Ficha</p>
    <dl>
      <dt>Nome</dt><dd>${empresa.razao}</dd>
      <dt>Fundação</dt><dd>${empresa.fundacao}</dd>
      <dt>Fundadores</dt><dd>Maria do Carmo Gomes e Tayo (Humberto Mattos de Almeida Filho)</dd>
      <dt>Sede</dt><dd>${empresa.endereco.cidade}/${empresa.endereco.uf}</dd>
      <dt>Negócio</dt><dd>${textos.direcionadores.negocio}</dd>
    </dl>
    ${foto(img("marca", "simbolo-real-forte"), { classe: "ficha-simbolo", alt: "Símbolo da Real Forte: a torre" })}
  </aside>
  <div class="evolucao">
    <svg class="ecg" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M20 0 V120 l-14 20 l28 30 l-14 20 V360 l-14 20 l28 30 l-14 20 V560 l-14 20 l28 30 l-14 20 V760 l-14 20 l28 30 l-14 20 V1000"/></svg>
    ${marcos.map((m) => `<article class="marco entra">
      <p class="marco-ano">${m.ano}</p>
      <h2>${m.titulo}</h2>
      ${m.paragrafos.map((i) => `<p>${esc(historia[i])}</p>`).join("")}
      ${m.ano === "2026" ? `<figure class="marco-foto">${foto(img("marca", "banner-44-anos"), { alt: img("marca", "banner-44-anos").alt })}</figure>` : ""}
    </article>`).join("")}
  </div>
</section>
<section class="direcionadores com-fundo">
  <img class="fundo-foto" src="${img("banners", "direcionadores").arquivo}" width="${img("banners", "direcionadores").w}" height="${img("banners", "direcionadores").h}" alt="" loading="lazy" decoding="async">
  <div class="secao-cabeca"><p class="kicker">Direcionadores estratégicos</p><h2>A conduta da casa</h2></div>
  <div class="conduta">
    <div class="conduta-item"><h3>Negócio</h3><p>${textos.direcionadores.negocio}</p></div>
    <div class="conduta-item"><h3>Missão</h3><p>${textos.direcionadores.missao}</p></div>
    <div class="conduta-item"><h3>Visão</h3><p>${textos.direcionadores.visao}</p></div>
  </div>
  <h3 class="valores-titulo">Valores e princípios</h3>
  <ul class="valores">${textos.direcionadores.valores.map((v) => `<li class="entra"><b>${v.nome}</b><span>${v.texto}</span></li>`).join("")}</ul>
  <p class="frase-grande">“${empresa.frase.toUpperCase()}”</p>
</section>
${chamadaFinal()}
`,
});

// =====================================================================
// SERVIÇOS (receituário com busca e filtro) e uma página por serviço
// =====================================================================
pagina({
  arquivo: "servicos.html", ativa: "servicos", script: "servicos",
  titulo: "Serviços · Real Forte Consultoria",
  descricao: "As 12 especialidades da Real Forte: diagnóstico empresarial, planejamento estratégico, valuation, governança em empresa familiar, finanças, comercial, franquias, RH e mais.",
  corpo: `
${faixa({ banner: "servicos", kicker: "Serviços", titulo: `${servicos.length} especialidades`, texto: "Procure pelo nome ou filtre pela área. Cada receita abre o tratamento completo." })}
<section class="receitas">
  <div class="receitas-busca">
    <label for="busca-servico">Procurar serviço</label>
    <input id="busca-servico" type="search" placeholder="Ex.: caixa, sucessão, franquia, vendas" autocomplete="off">
    <div class="filtros" role="group" aria-label="Filtrar por área">
      <button type="button" class="filtro" aria-pressed="true" data-grupo="todos">Todos</button>
      ${grupos.map((g) => `<button type="button" class="filtro" aria-pressed="false" data-grupo="${g.chave}">${g.nome}</button>`).join("")}
    </div>
    <p class="receitas-contagem" aria-live="polite"></p>
  </div>
  <ol class="receitas-lista">
    ${servicos.map((s, i) => `<li class="receita entra" data-grupo="${s.grupo}" data-busca="${esc((s.nome + " " + s.resumo + " " + s.sintoma + " " + s.blocos.map((b) => b.t).join(" ")).toLowerCase())}">
      <a href="${s.pagina}">
        <span class="receita-num">Rx ${String(i + 1).padStart(2, "0")}</span>
        ${s.iconeAzul ? foto(s.iconeAzul, { classe: "receita-icone", alt: "" }) : `<span class="receita-icone receita-icone-torre">${torreSvg}</span>`}
        <span class="receita-area">${grupos.find((g) => g.chave === s.grupo).nome}</span>
        <h2>${s.nome}</h2>
        <p>${esc(s.resumo)}</p>
        <span class="receita-ver">Ver o tratamento completo →</span>
      </a>
    </li>`).join("")}
  </ol>
  <p class="receitas-nada" hidden>Nenhum serviço com essa palavra. Tente outra ou <a href="${whats()}" target="_blank" rel="noopener">pergunte pelo WhatsApp</a>.</p>
</section>
${chamadaFinal("Não achou o seu caso? Comece pelo diagnóstico.")}
`,
});

for (const s of servicos.filter((x) => x.pagina.startsWith("servico-"))) {
  const msg = `Olá, Real Forte! Vim pelo site e quero conversar sobre ${s.nome.toLowerCase()}.`;
  pagina({
    arquivo: `servico-${s.slug}.html`, ativa: "servicos", script: "comum",
    titulo: `${s.nome.charAt(0) + s.nome.slice(1).toLowerCase()} · Real Forte`.slice(0, 70),
    descricao: s.resumo.slice(0, 155),
    corpo: `
${faixa({ banner: "servicos", kicker: `Serviços · ${grupos.find((g) => g.chave === s.grupo).nome}`, titulo: s.nome })}
<section class="tratamento">
  <article class="tratamento-texto">
    <p class="trilha"><a href="servicos.html">Serviços</a> / ${s.curto}</p>
    ${blocosHtml(s.blocos, { pularTitulo: s.nome })}
  </article>
  <aside class="tratamento-lado">
    <div class="receituario receituario-fixo">
      <header><span class="receituario-marca">${foto(img("marca", "logo-real-forte"), { alt: "Real Forte" })}</span><span class="receituario-rotulo">Receituário</span></header>
      <div class="receituario-corpo">
        <p class="receituario-para">Indicação</p>
        <p class="receituario-sintoma">“${s.sintoma}”</p>
        <p class="receituario-para">Quem tem essa área no currículo</p>
        <div class="medicos">${s.quem.map((q) => cartaoPessoa(pessoa(q), true)).join("")}</div>
        <a class="botao botao-vermelho botao-largo" href="${whats(msg)}" target="_blank" rel="noopener">${iconeWhats}Marcar diagnóstico</a>
      </div>
      <p class="receituario-carimbo" aria-hidden="true">Desde 1982</p>
    </div>
    <nav class="outros" aria-label="Outros serviços"><p>Outras especialidades</p><ul>${servicos.filter((o) => o.slug !== s.slug).map((o) => `<li><a href="${o.pagina}">${o.curto}</a></li>`).join("")}</ul></nav>
  </aside>
</section>
${chamadaFinal()}
`,
  });
}

// =====================================================================
// CURSOS (a página "Cursos e Palestras" e os dois cursos do site antigo)
// =====================================================================
pagina({
  arquivo: "cursos.html", ativa: "cursos", script: "comum",
  titulo: "Cursos e palestras · Real Forte Consultoria",
  descricao: "Cursos da Real Forte: Planejamento Estratégico de Negócios, Formação de Consultores Empresariais, Governança Corporativa, Gestão para Resultados e cursos In Company.",
  corpo: `
${faixa({ banner: "servicos", kicker: "Cursos e palestras", titulo: "Residência em gestão", texto: "Os cursos que a Real Forte já leva para empresários, executivos e futuros consultores." })}
<section class="mural">
  <ul class="cartazes">${cartazes.map((c) => `<li class="cartaz entra">${foto(c.arte)}${c.href ? `<a class="botao ${c.externo ? "botao-vermelho" : "botao-petroleo"}" href="${c.href}"${c.externo ? ' target="_blank" rel="noopener"' : ""}>${c.rotulo}</a>` : `<span class="cartaz-status">${c.rotulo}</span>`}</li>`).join("")}</ul>
  <p class="aviso-confirmar">Próximas turmas e datas: [confirmar com a empresa]. As artes são as do site atual.</p>
</section>
${chamadaFinal("Quer um curso dentro da sua empresa?")}
`,
});

for (const c of cursos) {
  pagina({
    arquivo: c.pagina.slice(1), ativa: "cursos", script: "comum",
    titulo: `Curso ${c.nome} · Real Forte`,
    descricao: `Curso ${c.nome}, da Real Forte Consultoria: objetivos, conteúdo programático, instrutores e certificação.`,
    corpo: `
${faixa({ banner: "servicos", kicker: "Cursos", titulo: c.nome })}
<section class="tratamento">
  <article class="tratamento-texto">
    <p class="trilha"><a href="cursos.html">Cursos</a> / ${c.nome}</p>
    <figure class="curso-cabecalho">${foto(c.cabecalho)}</figure>
    ${blocosHtml(c.blocos)}
    <p class="aviso-confirmar">Próxima turma, data e local: [confirmar com a empresa].</p>
  </article>
  <aside class="tratamento-lado">
    <div class="curso-artes">${foto(c.cartaz)}${c.artes.map((a) => foto(a)).join("")}</div>
    ${c.inscricao ? `<a class="botao botao-vermelho botao-largo" href="${c.inscricao.url}" target="_blank" rel="noopener">${c.inscricao.texto}</a>` : ""}
    <a class="botao botao-petroleo botao-largo" href="${whats(`Olá, Real Forte! Vim pelo site e quero saber do curso ${c.nome}.`)}" target="_blank" rel="noopener">${iconeWhats}Perguntar pelo WhatsApp</a>
  </aside>
</section>
`,
  });
}

// =====================================================================
// EQUIPE (corpo clínico)
// =====================================================================
pagina({
  arquivo: "equipe.html", ativa: "equipe", script: "comum",
  titulo: "Equipe · Real Forte Consultoria",
  descricao: "O corpo clínico da Real Forte: Tayo Mattos de Almeida, Wanderley Dadalto, Anne Michaela Gomes de Almeida, Filipe Vilela Andrade e Karini De Marchi Frigini.",
  corpo: `
${faixa({ banner: "equipe", kicker: "Equipe", titulo: "O corpo clínico", texto: "Cada consultor com o seu registro, a sua formação e o contato direto." })}
<section class="socios-faixa">
  <figure>${foto(socios)}<figcaption>Tayo Mattos de Almeida, Filipe Vilela Andrade e Wanderley Dadalto</figcaption></figure>
</section>
<section class="crachas">
  ${equipe.map((p) => `<article class="cracha entra" id="${p.chave}">
    <div class="cracha-presilha" aria-hidden="true"></div>
    <div class="cracha-topo">${foto(img("equipe", p.chave), { classe: "cracha-foto", alt: p.nome })}
      <div><h2>${p.nome}</h2><p class="cracha-papel">${p.papel}</p><p class="cracha-registro">${p.registro}</p>
      <p class="cracha-contato"><a href="mailto:${p.email}">${p.email}</a><br>${p.telefones.map((t) => `<a href="tel:+55${t.replace(/\D/g, "")}">${t}</a>`).join(" · ")}</p></div>
    </div>
    <details class="cracha-curriculo"><summary>Currículo completo</summary>
      ${p.bio.map((b) => `<p>${esc(b)}</p>`).join("")}
      ${p.listas.map((l) => `<h3>${l.titulo}</h3><ul>${l.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}
    </details>
  </article>`).join("")}
</section>
${chamadaFinal()}
`,
});

// =====================================================================
// CLIENTES (arquivo de prontuários)
// =====================================================================
const letras = [...new Set(clientes.map((c) => c.alt[0].toUpperCase()))].sort();
pagina({
  arquivo: "clientes.html", ativa: "clientes", script: "clientes",
  titulo: "Clientes · Real Forte Consultoria",
  descricao: `As ${clientes.length} marcas que aparecem na galeria de clientes da Real Forte, entre elas Grupo Lima, Elson's, Café Meridiano, Vitória Industrial, Samarco e Lança.`,
  corpo: `
${faixa({ banner: "clientes", kicker: "Clientes", titulo: "O arquivo de prontuários", texto: `${clientes.length} marcas da galeria de clientes do site.` })}
<section class="arquivo">
  <div class="arquivo-busca">
    <label for="busca-cliente">Procurar cliente</label>
    <input id="busca-cliente" type="search" placeholder="Nome da empresa" autocomplete="off">
    <div class="letras" role="group" aria-label="Filtrar pela letra">
      <button type="button" class="letra" aria-pressed="true" data-letra="todas">Todas</button>
      ${letras.map((l) => `<button type="button" class="letra" aria-pressed="false" data-letra="${l}">${l}</button>`).join("")}
    </div>
  </div>
  <ul class="gavetas">${clientes.map((c) => `<li class="gaveta entra" data-nome="${esc(c.alt.toLowerCase())}" data-letra="${c.alt[0].toUpperCase()}"><span class="gaveta-aba">${esc(c.alt)}</span><span class="gaveta-logo">${foto(c)}</span></li>`).join("")}</ul>
  <p class="arquivo-nada" hidden>Nenhum cliente com esse nome na galeria.</p>
</section>
${chamadaFinal("A sua empresa pode ser a próxima ficha.")}
`,
});

// =====================================================================
// PARCEIROS
// =====================================================================
const valorParceiros = textos.direcionadores.valores.find((v) => v.nome === "Parceiros").texto;
pagina({
  arquivo: "parceiros.html", ativa: "parceiros", script: "comum",
  titulo: "Instituições parceiras · Real Forte Consultoria",
  descricao: "As instituições parceiras da Real Forte Consultoria: Centro Contábil, Fiorot, BADA, Chuva Comunicação, Flávia Dalla Bernardina, Hedge Tax e APD Advogados.",
  corpo: `
${faixa({ banner: "parceiros", kicker: "Parceiros", titulo: "Instituições parceiras", texto: valorParceiros })}
<section class="rede">
  <ul class="guias">${parceiros.map((p, i) => `<li class="guia entra"><span class="guia-num">Parceria ${String(i + 1).padStart(2, "0")}</span>${foto(p)}<b>${esc(p.alt)}</b></li>`).join("")}</ul>
</section>
${chamadaFinal()}
`,
});

// =====================================================================
// DEPOIMENTOS (cartas)
// =====================================================================
pagina({
  arquivo: "depoimentos.html", ativa: "depoimentos", script: "comum",
  titulo: "Depoimentos · Real Forte Consultoria",
  descricao: "11 depoimentos de presidentes e diretores de empresas do Espírito Santo sobre o trabalho da Real Forte Consultoria.",
  corpo: `
${faixa({ banner: "depoimentos", kicker: "Depoimentos", titulo: "As cartas dos clientes", texto: `${depoimentos.length} depoimentos, com nome, cargo e empresa, exatamente como estão no site.` })}
<section class="mural-cartas"><div class="cartas">${depoimentos.map((d) => cartaHtml(d)).join("")}</div></section>
${chamadaFinal()}
`,
});

// =====================================================================
// CONTATO (marcar consulta)
// =====================================================================
const e = empresa.endereco;
pagina({
  arquivo: "contato.html", ativa: "contato", script: "contato",
  titulo: "Contato · Real Forte Consultoria, Vitória (ES)",
  descricao: `Fale com a Real Forte: WhatsApp ${empresa.whatsapp.texto}, telefone ${empresa.telefoneFixo.texto}, ${empresa.email}. ${e.rua}, ${e.bairro}, Vitória/ES.`,
  corpo: `
${faixa({ banner: "contato", kicker: "Contato", titulo: "Marcar consulta", texto: "Preencha a ficha: ela vira uma mensagem pronta no WhatsApp da Real Forte." })}
<section class="consulta">
  <form class="ficha-consulta" novalidate>
    <p class="ficha-rotulo">Ficha de consulta</p>
    <label>Seu nome<input name="nome" autocomplete="name" required></label>
    <label>Empresa<input name="empresa" autocomplete="organization"></label>
    <label>Assunto<select name="assunto"><option value="">Ainda não sei (quero um diagnóstico)</option>${servicos.map((s) => `<option>${s.nome}</option>`).join("")}</select></label>
    <label>O que a empresa está sentindo?<textarea name="mensagem" rows="4"></textarea></label>
    <label class="caixinha"><input type="checkbox" name="comunicados"> Aceito receber comunicados da Real Forte Consultoria</label>
    <p class="ficha-erro" role="alert" hidden>Escreva o seu nome para a Real Forte saber com quem fala.</p>
    <button class="botao botao-vermelho botao-largo" type="submit">${iconeWhats}Abrir o WhatsApp com a mensagem</button>
    <p class="ficha-nota">Nada é enviado por este site: o botão só abre o WhatsApp com o texto pronto. Você confere e envia.</p>
  </form>
  <div class="contatos">
    <a class="contato-cartao" href="${whats()}" target="_blank" rel="noopener"><small>WhatsApp</small><b>${empresa.whatsapp.texto}</b></a>
    <a class="contato-cartao" href="${empresa.telefoneFixo.link}"><small>Telefone</small><b>${empresa.telefoneFixo.texto}</b></a>
    <a class="contato-cartao" href="mailto:${empresa.email}"><small>E-mail</small><b>${empresa.email}</b></a>
    <a class="contato-cartao" href="${e.mapa}" target="_blank" rel="noopener"><small>Endereço · ver no mapa</small><b>${e.rua}</b><span>${e.bairro} · ${e.cidade}/${e.uf} · CEP ${e.cep}</span></a>
    <div class="contato-redes">${empresa.redes.map((r) => `<a href="${r.url}" target="_blank" rel="noopener">${r.nome}</a>`).join("")}</div>
  </div>
</section>
`,
});

// =====================================================================
// CURRÍCULO
// =====================================================================
pagina({
  arquivo: "curriculo.html", ativa: "curriculo", script: "comum",
  titulo: "Cadastre seu currículo · Real Forte Consultoria",
  descricao: "Cadastre o seu currículo na Real Forte Consultoria.",
  corpo: `
${faixa({ banner: "curriculo", kicker: "Currículo", titulo: "Cadastre seu currículo" })}
<section class="curriculo">
  <p>O cadastro de currículos da Real Forte fica no sistema próprio da empresa. O botão abaixo abre o cadastro em outra aba.</p>
  <a class="botao botao-vermelho" href="${empresa.curriculos}" target="_blank" rel="noopener">Abrir o cadastro de currículos</a>
  <p class="aviso-confirmar">O endereço do cadastro é o mesmo do site atual. Não foi possível testá-lo daqui: [confirmar com a empresa].</p>
</section>
`,
});

console.log(`Páginas geradas: ${geradas.length}`);
console.log(geradas.join(", "));
