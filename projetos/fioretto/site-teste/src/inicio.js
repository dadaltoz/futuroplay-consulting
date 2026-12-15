// Início: o herói com o copinho de verdade e o balcão do self service.
// A pessoa toca nas cubas da vitrine, cada sabor vira uma bola (foto recortada) que voa e cai no copinho
// com peso: amassa ao pousar, o copo afunda um pouco e sobe um sopro de frio. No fim o site desenha o
// cartão "Meu copinho Fioretto" e mostra a loja aberta mais perto.
import { copinho, sabores, avisar, movimentoReduzido } from "./comum.js";
import { estadoDaLoja, distanciaKm, minhaPosicao } from "./horario.js";
import lojas from "../conteudo/lojas.json";

// ---------- Abas da vitrine (com setas do teclado) ----------
const abas = [...document.querySelectorAll(".vitrine-abas [role=tab]")];
function abrirAba(aba) {
  abas.forEach((a) => {
    const sel = a === aba;
    a.setAttribute("aria-selected", sel);
    a.tabIndex = sel ? 0 : -1;
    document.getElementById(a.getAttribute("aria-controls")).hidden = !sel;
  });
}
abas.forEach((a, i) => {
  a.addEventListener("click", () => abrirAba(a));
  a.addEventListener("keydown", (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!passo) return;
    const prox = abas[(i + passo + abas.length) % abas.length];
    abrirAba(prox);
    prox.focus();
  });
});

// ---------- O copinho de verdade ----------
// Tudo medido em "w" = largura do copo. O copo tem altura 1,193 w; a boca vai de 0,02 w a 0,20 w
// (medido na foto) e a borda da frente vai até 0,257 w. "base" é onde fica o pé da bola, contado do topo do copo.
const ALTURA_COPO = 1.193;
const LARGURA_BOLA = 0.62; // bola de tamanho 1 tem 0,62 w de largura e 0,57 w de altura
const ALTURA_BOLA = 0.57;

// Lugar da bola número i: três dentro da boca (a da frente com o pé escondido pela borda),
// duas em cima delas, uma no topo, e daí em diante fileiras menores subindo.
function lugar(i) {
  const fixos = [
    { x: 0.5, base: 0.26, s: 1, z: 3, r: -3 },
    { x: 0.25, base: 0.19, s: 0.92, z: 1, r: 9 },
    { x: 0.75, base: 0.19, s: 0.92, z: 2, r: -8 },
    { x: 0.31, base: -0.06, s: 0.9, z: 5, r: 7 },
    { x: 0.69, base: -0.06, s: 0.9, z: 4, r: -6 },
    { x: 0.5, base: -0.3, s: 0.86, z: 6, r: 2 },
  ];
  if (i < fixos.length) return fixos[i];
  const k = i - fixos.length, fileira = Math.floor(k / 3), dentro = k % 3;
  return { x: [0.36, 0.64, 0.5][dentro], base: -0.5 - fileira * 0.42 - (dentro === 2 ? 0.2 : 0), s: 0.8, z: 7 + i, r: [5, -5, 0][dentro] };
}
// Quanto a pilha sobe acima do topo do copo (em w), para caber no palco
const alturaPilha = (qtd) => Math.max(0, ...Array.from({ length: qtd }, (_, i) => { const l = lugar(i); return ALTURA_BOLA * l.s - l.base; }));

const imgBola = (id) => `img/bolas/${sabores[id].cuba}.webp`;

function criarBola(id, i) {
  const l = lugar(i);
  const b = document.createElement("img");
  b.className = "bola";
  b.src = imgBola(id);
  b.alt = "";
  b.width = b.height = 480;
  b.style.cssText = `--x:${l.x};--base:${l.base};--s:${l.s};z-index:${l.z};rotate:${l.r}deg`;
  return b;
}

// Pousar com peso: a bola amassa e volta, o copo afunda 1,5% e sobe um sopro de frio da boca
function pousar(bola, copo) {
  if (movimentoReduzido) return;
  bola.animate([
    { scale: "1.06 .86" }, { scale: ".97 1.04", offset: 0.45 }, { scale: "1 1" },
  ], { duration: 380, easing: "ease-out" });
  copo.animate([{ translate: "0 0" }, { translate: "0 1.5%" , offset: 0.3 }, { translate: "0 0" }], { duration: 360, easing: "ease-out" });
  for (let k = 0; k < 3; k++) {
    const v = document.createElement("span");
    v.className = "vapor";
    v.style.left = `${30 + k * 20 + Math.random() * 8}%`;
    copo.append(v);
    v.animate([
      { opacity: 0, translate: "0 0", scale: ".6" },
      { opacity: 0.75, offset: 0.25 },
      { opacity: 0, translate: `${(k - 1) * 14}px -70px`, scale: "1.8" },
    ], { duration: 1300 + k * 150, easing: "ease-out", delay: k * 70 }).finished.then(() => v.remove());
  }
}

// Cair de cima (usado no herói): queda com gravidade e depois o pouso
function cair(bola, copo, atraso) {
  return bola.animate([
    { translate: "0 -140%", opacity: 0 }, { opacity: 1, offset: 0.2 }, { translate: "0 0", opacity: 1 },
  ], { duration: 480, delay: atraso, easing: "cubic-bezier(.5,0,.9,.55)", fill: "backwards" })
    .finished.then(() => pousar(bola, copo));
}

// Desenha a pilha num copo e ajusta o tamanho do copo para caber na altura disponível
function montarPilha(copo, lista, alturaDisponivel, larguraMax) {
  const caixa = copo.querySelector("[data-bolas]");
  caixa.replaceChildren(...lista.map(criarBola));
  if (alturaDisponivel) {
    const w = Math.min(larguraMax, alturaDisponivel / (ALTURA_COPO + alturaPilha(lista.length) + 0.12));
    copo.style.setProperty("--w", `${Math.round(w)}px`);
  }
  copo.classList.toggle("com-bolas", lista.length > 0);
  return caixa;
}

// ---------- Herói: três bolas caem no copinho quando a página abre ----------
const copoHeroi = document.querySelector("[data-copo-heroi]");
if (copoHeroi) {
  const exemplo = ["maracuja", "menta-com-chocolate", "pistache", "chocolate", "morango"].filter((id) => sabores[id]);
  const caixa = montarPilha(copoHeroi, exemplo);
  if (!movimentoReduzido) [...caixa.children].forEach((b, i) => cair(b, copoHeroi, 350 + i * 380));
}

// ---------- Desfile de sabores: a bola cai quando a tela do sabor entra ----------
if (!movimentoReduzido) {
  const vistas = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    vistas.unobserve(e.target);
    e.target.animate([
      { translate: "0 -60%", opacity: 0 }, { opacity: 1, offset: 0.25 }, { translate: "0 0", opacity: 1 },
    ], { duration: 520, easing: "cubic-bezier(.5,0,.9,.55)" }).finished.then(() => e.target.animate(
      [{ scale: "1.06 .88" }, { scale: ".98 1.03", offset: 0.45 }, { scale: "1 1" }], { duration: 380, easing: "ease-out" }));
  }), { threshold: 0.55 });
  document.querySelectorAll("[data-cair]").forEach((b) => vistas.observe(b));
}

// ---------- O copinho do balcão ----------
const palco = document.querySelector("[data-palco]");
const copoBalcao = document.querySelector("[data-copo-balcao]");
const listaEl = document.querySelector("[data-lista]");
const vazio = document.querySelector("[data-vazio]");
const botoes = {
  tirar: document.querySelector("[data-tirar]"),
  esvaziar: document.querySelector("[data-esvaziar]"),
  pronto: document.querySelector("[data-pronto]"),
};
const larguraMaxCopo = () => Math.min(250, palco.clientWidth * 0.62);

function desenhar(lista) {
  montarPilha(copoBalcao, lista, palco.clientHeight - 24, larguraMaxCopo());
  listaEl.replaceChildren(...lista.map((id, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<img class="lista-bola" src="${imgBola(id)}" alt="" width="34" height="34">${sabores[id].nome}`;
    if (i === lista.length - 1) li.classList.add("ultima");
    return li;
  }));
  vazio.hidden = lista.length > 0;
  botoes.tirar.disabled = botoes.esvaziar.disabled = botoes.pronto.disabled = !lista.length;
  desenharBarra(lista);
}

// Barra fixa do celular (mostra as últimas bolas e a conta)
const barra = document.querySelector("[data-barra]");
function desenharBarra(lista) {
  document.querySelector("[data-barra-conta]").textContent = lista.length === 1 ? "1 sabor" : `${lista.length} sabores`;
  document.querySelector("[data-barra-bolas]").replaceChildren(...lista.slice(-5).map((id) => {
    const s = document.createElement("img");
    s.src = imgBola(id); s.alt = ""; s.width = s.height = 30;
    return s;
  }));
}

// A bola (a foto recortada do sabor) sai da cuba, faz um arco e chega ao lugar dela no copinho
function voar(deEl, paraEl, id) {
  if (movimentoReduzido) return Promise.resolve();
  const de = deEl.getBoundingClientRect(), para = paraEl.getBoundingClientRect();
  const fantasma = document.createElement("img");
  fantasma.className = "bola-voando";
  fantasma.src = imgBola(id);
  fantasma.alt = "";
  fantasma.style.cssText = `left:${para.left}px;top:${para.top}px;width:${para.width}px;height:${para.height}px`;
  document.body.append(fantasma);
  const dx = de.left + de.width / 2 - (para.left + para.width / 2);
  const dy = de.top + de.height / 2 - (para.top + para.height / 2);
  const comeco = Math.min(1, de.width / para.width) * 0.8;
  const anim = fantasma.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(${comeco})`, opacity: 0.7 },
    { transform: `translate(${dx * 0.45}px, ${Math.min(dy, 0) * 0.45 - 110}px) scale(${(comeco + 1) / 2}) rotate(-8deg)`, opacity: 1, offset: 0.55 },
    { transform: "translate(0,0) scale(1)", opacity: 1 },
  ], { duration: 620, easing: "cubic-bezier(.3,.0,.55,1)" });
  return anim.finished.then(() => fantasma.remove(), () => fantasma.remove());
}

const painelCopinho = document.querySelector("[data-copinho]");
let copinhoNaTela = true;
new IntersectionObserver(([i]) => { copinhoNaTela = i.isIntersecting; atualizarBarra(); }, { threshold: 0.25 }).observe(painelCopinho);
let balcaoNaTela = false;
new IntersectionObserver(([i]) => { balcaoNaTela = i.isIntersecting; atualizarBarra(); }).observe(document.getElementById("balcao"));
function atualizarBarra() {
  barra.hidden = !(balcaoNaTela && !copinhoNaTela && copinho.ler().length);
}

document.querySelectorAll(".cuba").forEach((botao) => botao.addEventListener("click", async () => {
  const id = botao.dataset.sabor;
  const lista = copinho.por(id);
  desenhar(lista);
  atualizarBarra();
  const nova = copoBalcao.querySelector("[data-bolas]").lastElementChild;
  botao.classList.add("servida");
  setTimeout(() => botao.classList.remove("servida"), 400);
  if (copinhoNaTela || barra.hidden) {
    nova.classList.add("esperando");
    await voar(botao.querySelector(".cuba-sorvete"), nova, id);
    nova.classList.remove("esperando");
    pousar(nova, copoBalcao);
  }
  // com o copinho fora da tela e sem a barra (computador), um aviso confirma o sabor
  if (!copinhoNaTela && barra.hidden) avisar(`<strong>${sabores[id].nome}</strong> no copinho.`);
}));

botoes.tirar.addEventListener("click", () => { desenhar(copinho.tirar()); atualizarBarra(); });
botoes.esvaziar.addEventListener("click", () => {
  copinho.esvaziar();
  desenhar([]);
  atualizarBarra();
  areaPronto.hidden = true;
});
copinho.aoMudar((lista) => desenhar(lista)); // botões "Pôr no copinho" do desfile
desenhar(copinho.ler());
addEventListener("resize", () => desenhar(copinho.ler()));

// ---------- Pronto: cartão "Meu copinho Fioretto" ----------
const areaPronto = document.querySelector("[data-pronto-area]");
const imgCartao = document.querySelector("[data-cartao]");
let arquivoCartao = null;

const carregar = (src) => new Promise((ok, falha) => { const i = new Image(); i.onload = () => ok(i); i.onerror = falha; i.src = src; });

async function desenharCartao(lista) {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1350;
  const g = c.getContext("2d");
  await document.fonts.ready;
  const [logo, fundo, frente, ...bolas] = await Promise.all([
    carregar("img/logo.png"), carregar("img/copo-fundo.webp"), carregar("img/copo-frente.webp"),
    ...lista.map((id) => carregar(imgBola(id))),
  ]);
  // fundo claro, faixa verde da marca embaixo
  g.fillStyle = "#F6F8F1"; g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = "#93C14A"; g.fillRect(0, 1180, 1080, 170);
  g.drawImage(logo, 340, 56, 400, 155);
  g.fillStyle = "#12391E"; g.textAlign = "center";
  g.font = "76px 'Madurai Slab', Georgia, serif";
  g.fillText("Meu copinho Fioretto", 540, 300);
  // copo e bolas na mesma arrumação da tela: cabe entre y=340 e y=900
  const w = Math.min(430, 600 / (ALTURA_COPO + alturaPilha(lista.length) + 0.05));
  const topoCopo = 900 - ALTURA_COPO * w, esq = 540 - w / 2;
  const sombra = g.createRadialGradient(540, 900, 4, 540, 900, w * 0.45);
  sombra.addColorStop(0, "rgba(18,57,30,.35)"); sombra.addColorStop(1, "rgba(18,57,30,0)");
  g.save(); g.translate(0, 900); g.scale(1, 0.18); g.fillStyle = sombra; g.beginPath(); g.arc(540, 0, w * 0.45, 0, Math.PI * 2); g.fill(); g.restore();
  g.drawImage(fundo, esq, topoCopo, w, ALTURA_COPO * w);
  lista.map((id, i) => ({ i, l: lugar(i) })).sort((a, b) => a.l.z - b.l.z).forEach(({ i, l }) => {
    const lado = w * LARGURA_BOLA * l.s;
    g.save();
    g.translate(esq + l.x * w, topoCopo + l.base * w);
    g.rotate((l.r * Math.PI) / 180);
    g.shadowColor = "rgba(60,30,10,.3)"; g.shadowBlur = 18; g.shadowOffsetY = 10;
    g.drawImage(bolas[i], -lado / 2, -lado, lado, lado);
    g.restore();
  });
  g.drawImage(frente, esq, topoCopo, w, ALTURA_COPO * w);
  // nomes dos sabores
  g.fillStyle = "#12391E"; g.font = "600 30px Inter, sans-serif";
  const nomes = lista.map((id) => sabores[id].nome);
  const linhas = [];
  let linha = "";
  for (const n of nomes) {
    const tenta = linha ? `${linha} · ${n}` : n;
    if (g.measureText(tenta).width > 940 && linha) { linhas.push(linha); linha = n; } else linha = tenta;
  }
  linhas.push(linha);
  linhas.slice(0, 4).forEach((l, i) => g.fillText(i === 3 && linhas.length > 4 ? l + " …" : l, 540, 980 + i * 46));
  g.fillStyle = "#12391E"; g.font = "64px 'Madurai Slab', Georgia, serif";
  g.fillText("@fiorettosorveteria", 540, 1270);
  g.font = "400 24px Inter, sans-serif";
  g.fillText("Proposta · Real Forte Lab · sorvetes ilustrativos", 540, 1320);
  return new Promise((ok) => c.toBlob(ok, "image/png"));
}

botoes.pronto.addEventListener("click", async () => {
  const lista = copinho.ler();
  if (!lista.length) return;
  botoes.pronto.disabled = true;
  botoes.pronto.textContent = "Montando o cartão…";
  try {
    const blob = await desenharCartao(lista);
    arquivoCartao = new File([blob], "meu-copinho-fioretto.png", { type: "image/png" });
    if (imgCartao.src) URL.revokeObjectURL(imgCartao.src);
    imgCartao.src = URL.createObjectURL(blob);
    const compartilhar = document.querySelector("[data-compartilhar]");
    compartilhar.hidden = !(navigator.canShare && navigator.canShare({ files: [arquivoCartao] }));
  } catch {
    avisar("Não consegui desenhar o cartão neste navegador. O copinho continua montado.");
  }
  botoes.pronto.disabled = false;
  botoes.pronto.textContent = "Pronto, montei";
  areaPronto.hidden = false;
  mostrarResumoLojas();
  areaPronto.scrollIntoView({ behavior: movimentoReduzido ? "auto" : "smooth", block: "start" });
  areaPronto.focus({ preventScroll: true });
});

document.querySelector("[data-baixar]").addEventListener("click", () => {
  if (!arquivoCartao) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(arquivoCartao);
  a.download = arquivoCartao.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
document.querySelector("[data-compartilhar]").addEventListener("click", () => {
  navigator.share({ files: [arquivoCartao], title: "Meu copinho Fioretto", text: "@fiorettosorveteria" }).catch(() => {});
});

// ---------- Loja aberta mais perto ----------
function mostrarResumoLojas() {
  const abertas = lojas.filter((l) => estadoDaLoja(l.horas).aberta).length;
  document.querySelector("[data-perto-resumo]").innerHTML = abertas
    ? `Agora, <strong>${abertas} de ${lojas.length} lojas</strong> estão abertas.`
    : `Agora as lojas estão fechadas. Veja quando cada uma abre na <a href="lojas.html">página de lojas</a>.`;
}

const cartaoLojaHTML = (l, km) => {
  const e = estadoDaLoja(l.horas);
  const whats = l.fones.find((f) => f.tipo === "WhatsApp");
  return `<article class="perto-loja">
    <p class="loja-estado ${e.aberta ? "aberta" : e.aberta === false ? "fechada" : ""}">${e.texto}</p>
    <h4>${l.nome}</h4><p>${l.endereco}</p><p class="loja-distancia">Cerca de ${km < 10 ? km.toFixed(1).replace(".", ",") : Math.round(km)} km (distância aproximada)</p>
    <div class="loja-botoes">${whats ? `<a class="botao botao-cheio botao-p" href="https://wa.me/55${whats.numero.replace(/\D/g, "")}" target="_blank" rel="noopener">WhatsApp</a>` : ""}<a class="botao botao-verde botao-p" href="${l.mapa}" target="_blank" rel="noopener">Como chegar →</a><a class="botao botao-linha botao-p" href="lojas.html">Ver todas</a></div>
  </article>`;
};

document.querySelector("[data-localizar]").addEventListener("click", async (e) => {
  const botao = e.currentTarget, alvo = document.querySelector("[data-perto-loja]");
  botao.disabled = true;
  botao.textContent = "Procurando…";
  try {
    const eu = await minhaPosicao();
    const ordenadas = lojas.map((l) => ({ l, km: distanciaKm(eu, l.pos) })).sort((a, b) => a.km - b.km);
    const aberta = ordenadas.find((o) => estadoDaLoja(o.l.horas).aberta);
    const escolha = aberta && aberta.km < 60 ? aberta : ordenadas[0];
    alvo.innerHTML = cartaoLojaHTML(escolha.l, escolha.km);
    botao.hidden = true;
  } catch {
    alvo.innerHTML = `<p class="perto-erro">Sem a localização, dá para procurar pelo bairro na <a href="lojas.html">página de lojas</a>.</p>`;
    botao.disabled = false;
    botao.textContent = "Tentar de novo";
  }
});
