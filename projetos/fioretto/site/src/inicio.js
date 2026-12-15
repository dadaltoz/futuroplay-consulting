// Início: abertura com o logo e o balcão do self service.
// A pessoa toca nas cubas da vitrine, cada sabor vira uma bola que voa até o copinho,
// e no fim o site desenha o cartão "Meu copinho Fioretto" e mostra a loja aberta mais perto.
import { copinho, sabores, avisar, movimentoReduzido } from "./comum.js";
import { estadoDaLoja, distanciaKm, minhaPosicao } from "./horario.js";
import lojas from "../conteudo/lojas.json";

// ---------- Abertura (uma vez por visita, até 1,8 s, pula com clique) ----------
const abertura = document.querySelector("[data-abertura]");
function fecharAbertura() {
  if (!abertura || abertura.classList.contains("saindo")) return;
  abertura.classList.add("saindo");
  setTimeout(() => abertura.remove(), 400);
}
if (abertura) {
  const jaViu = sessionStorage.getItem("fioretto-abertura");
  if (movimentoReduzido || jaViu || location.hash) {
    abertura.remove();
  } else {
    sessionStorage.setItem("fioretto-abertura", "1");
    abertura.classList.add("tocando");
    abertura.addEventListener("click", fecharAbertura);
    setTimeout(fecharAbertura, matchMedia("(max-width: 700px)").matches ? 1300 : 1700);
  }
}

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

// ---------- O copinho ----------
const D = 92; // diâmetro da bola, em px
const BORDA = 176; // altura da borda do copo, contada do pé do palco
const palco = document.querySelector("[data-palco]");
const mundo = document.querySelector("[data-mundo]");
const caixaBolas = document.querySelector("[data-bolas]");
const listaEl = document.querySelector("[data-lista]");
const vazio = document.querySelector("[data-vazio]");
const botoes = {
  tirar: document.querySelector("[data-tirar]"),
  esvaziar: document.querySelector("[data-esvaziar]"),
  pronto: document.querySelector("[data-pronto]"),
};

// Onde fica a bola número i: fileiras de 3 e 2 alternadas, como bolas empilhadas de verdade
function posicao(i) {
  let fileira = 0, resto = i;
  while (resto >= (fileira % 2 ? 2 : 3)) { resto -= fileira % 2 ? 2 : 3; fileira++; }
  const naFileira = fileira % 2 ? 2 : 3;
  const x = 120 + (resto - (naFileira - 1) / 2) * 72;
  return { x, base: BORDA - 0.35 * D + fileira * 57, fileira };
}

// Bola com a textura da cuba do sabor (cada uma com um pedaço diferente da cuba)
function criarBola(id, i) {
  const b = document.createElement("span");
  const p = posicao(i);
  b.className = "bola";
  b.style.cssText = `left:${p.x - D / 2}px;bottom:${p.base}px;z-index:${p.fileira === 0 ? 1 : 6 + p.fileira};background-image:url(img/cubas/${sabores[id].cuba}.webp);background-position:${(i * 37) % 100}% ${(i * 61) % 100}%`;
  return b;
}

// Encolhe o copinho quando as bolas passam da altura do palco
function ajustarEscala(qtd) {
  const topo = qtd ? posicao(qtd - 1).base + D : BORDA;
  const altura = palco.clientHeight - 12;
  const escala = Math.min(1, altura / (topo + 8));
  mundo.style.setProperty("--escala", escala.toFixed(3));
}

function desenhar(lista) {
  caixaBolas.replaceChildren(...lista.map(criarBola));
  listaEl.replaceChildren(...lista.map((id, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="lista-bola" style="background-image:url(img/cubas/${sabores[id].cuba}.webp)"></span>${sabores[id].nome}`;
    if (i === lista.length - 1) li.classList.add("ultima");
    return li;
  }));
  vazio.hidden = lista.length > 0;
  botoes.tirar.disabled = botoes.esvaziar.disabled = botoes.pronto.disabled = !lista.length;
  ajustarEscala(lista.length);
  desenharBarra(lista);
}

// Barra fixa do celular (mostra as últimas bolas e a conta)
const barra = document.querySelector("[data-barra]");
function desenharBarra(lista) {
  document.querySelector("[data-barra-conta]").textContent = lista.length === 1 ? "1 sabor" : `${lista.length} sabores`;
  document.querySelector("[data-barra-bolas]").replaceChildren(...lista.slice(-5).map((id) => {
    const s = document.createElement("span");
    s.style.backgroundImage = `url(img/cubas/${sabores[id].cuba}.webp)`;
    return s;
  }));
}

// A bola voa da cuba até o lugar dela no copinho (ou até a barra, se o copinho estiver fora da tela)
function voar(deEl, paraEl, cuba) {
  if (movimentoReduzido) return Promise.resolve();
  const de = deEl.getBoundingClientRect(), para = paraEl.getBoundingClientRect();
  const fantasma = document.createElement("span");
  fantasma.className = "bola bola-voando";
  fantasma.style.cssText = `left:${de.left + de.width / 2 - D / 2}px;top:${de.top + de.height / 2 - D / 2}px;background-image:url(img/cubas/${cuba}.webp)`;
  document.body.append(fantasma);
  const dx = para.left + para.width / 2 - (de.left + de.width / 2);
  const dy = para.top + para.height / 2 - (de.top + de.height / 2);
  const escalaFinal = para.width / D;
  const anim = fantasma.animate([
    { transform: "translate(0,0) scale(.55)", opacity: 0.6 },
    { transform: `translate(${dx * 0.5}px, ${Math.min(dy, 0) * 0.5 - 90}px) scale(.9)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px, ${dy}px) scale(${escalaFinal})`, opacity: 1 },
  ], { duration: 560, easing: "cubic-bezier(.35,.0,.25,1)" });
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
  const nova = caixaBolas.lastElementChild;
  const destino = copinhoNaTela || barra.hidden ? nova : document.querySelector("[data-barra-bolas]");
  nova.classList.add("esperando");
  botao.classList.add("servida");
  setTimeout(() => botao.classList.remove("servida"), 400);
  await voar(botao.querySelector(".cuba-sorvete"), destino, sabores[id].cuba);
  nova.classList.remove("esperando");
  nova.classList.add("assentando");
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
copinho.aoMudar(() => {}); // o contador do topo já se atualiza em comum.js
desenhar(copinho.ler());
addEventListener("resize", () => ajustarEscala(copinho.ler().length));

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
  const [logo, ...cubas] = await Promise.all([carregar("img/logo.png"), ...lista.map((id) => carregar(`img/cubas/${sabores[id].cuba}.webp`))]);
  // fundo creme e faixa verde da marca
  g.fillStyle = "#FAF6EB"; g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = "#93C14A"; g.fillRect(0, 1180, 1080, 170);
  g.drawImage(logo, 340, 56, 400, 155);
  g.fillStyle = "#12391E"; g.textAlign = "center";
  g.font = "76px 'Madurai Slab', Georgia, serif";
  g.fillText("Meu copinho Fioretto", 540, 300);
  // copo e bolas, na mesma arrumação da tela, em escala
  const qtd = lista.length, topo = posicao(qtd - 1).base + D;
  const esc = Math.min(2.1, 560 / (topo + 10));
  const ox = 540 - 120 * esc, pe = 900;
  g.save(); g.translate(ox, pe); g.scale(esc, esc);
  const bolaEm = (i) => {
    const p = posicao(i), cx = p.x, cy = -(p.base + D / 2);
    g.save(); g.beginPath(); g.arc(cx, cy, D / 2, 0, Math.PI * 2); g.clip();
    g.drawImage(cubas[i], cx - D, cy - D, D * 2, D * 2);
    const luz = g.createRadialGradient(cx - D * 0.2, cy - D * 0.25, 4, cx, cy, D / 2);
    luz.addColorStop(0, "rgba(255,255,255,.35)"); luz.addColorStop(0.6, "rgba(255,255,255,0)"); luz.addColorStop(1, "rgba(0,0,0,.28)");
    g.fillStyle = luz; g.fillRect(cx - D, cy - D, D * 2, D * 2);
    g.restore();
  };
  lista.forEach((_, i) => posicao(i).fileira === 0 && bolaEm(i));
  // copo (o mesmo desenho do SVG da tela)
  g.translate(0, -190);
  g.fillStyle = "#FFFDF8"; g.fill(new Path2D("M14 14h212l-26 166a10 10 0 0 1-10 8H50a10 10 0 0 1-10-8z"));
  g.fillStyle = "#93C14A"; g.fill(new Path2D("M24 72h192l-6 38H30z"));
  g.fillStyle = "#E14843"; g.fill(new Path2D("M8 8h224v14H8z"));
  g.translate(0, 190);
  lista.forEach((_, i) => posicao(i).fileira > 0 && bolaEm(i));
  g.restore();
  // nomes dos sabores
  g.fillStyle = "#12391E"; g.font = "600 34px Inter, sans-serif";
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
  g.fillText("Proposta · Real Forte Lab · cubas ilustrativas", 540, 1320);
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
