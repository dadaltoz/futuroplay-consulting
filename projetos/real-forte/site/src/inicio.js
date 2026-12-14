// =====================================================================
// INÍCIO · abertura com o logo e a TRIAGEM (a experiência-assinatura)
// O dono toca no que a empresa sente; a torre anda em linha reta, como no
// xadrez, até a casa da especialidade; o receituário mostra o encaminhamento.
// =====================================================================
import gsap from "gsap";
import { movimentoReduzido } from "./comum.js";
import { criarTorre } from "./torre.js";

// ---------- abertura: no máximo 1,8 s, só na primeira visita da sessão, um clique pula ----------
const abertura = document.querySelector(".abertura");
if (document.documentElement.classList.contains("com-abertura") && abertura) {
  let saiu = false;
  const sair = () => {
    if (saiu) return;
    saiu = true;
    abertura.classList.add("saindo");
    try { sessionStorage.setItem("rf-abertura", "1"); } catch {}
    setTimeout(() => document.documentElement.classList.remove("com-abertura"), 500);
  };
  abertura.addEventListener("click", sair);
  addEventListener("keydown", sair, { once: true });
  setTimeout(sair, 1300);
}

// ---------- triagem ----------
const dados = JSON.parse(document.getElementById("dados-triagem").textContent);
const moldura = document.querySelector(".tabuleiro-moldura");
const tabuleiro = document.querySelector(".tabuleiro");
const casas = [...document.querySelectorAll(".casa")];
const sintomas = [...document.querySelectorAll(".sintoma")];
const guia = document.querySelector(".torre-guia");
const corpoReceita = document.querySelector(".receituario-triagem .receituario-corpo");

let casaAtual = 0;
let torre = null;
let andando = null;

// Quantas colunas o tabuleiro tem agora (4 no computador, 3 no celular)
const colunas = () => getComputedStyle(tabuleiro).gridTemplateColumns.split(" ").length;

// Onde fica o centro do espaço reservado (pouso) de uma casa, dentro da moldura
function pontoDePouso(i) {
  const casa = casas[i];
  const pouso = casa.querySelector(".casa-pouso");
  const m = moldura.getBoundingClientRect();
  const p = pouso.getBoundingClientRect();
  const cx = p.left + p.width / 2 - m.left;
  const cy = p.top + p.height / 2 - m.top;
  // a base da torre (último 12% da altura) assenta no centro do pouso
  return { x: cx - guia.offsetWidth / 2, y: cy - guia.offsetHeight * 0.88 };
}

function colocarSemAndar(i) {
  const { x, y } = pontoDePouso(i);
  gsap.set(guia, { x, y });
}

// Anda como a torre do xadrez: primeiro na linha, depois na coluna, sempre reto
function andarAte(i, aoChegar) {
  if (andando) andando.kill();
  const cols = colunas();
  const de = { col: casaAtual % cols, lin: Math.floor(casaAtual / cols) };
  const para = { col: i % cols, lin: Math.floor(i / cols) };
  const meio = para.lin * cols + de.col === i ? null : de.lin * cols + para.col; // casa da esquina
  const destino = pontoDePouso(i);
  if (movimentoReduzido) {
    gsap.set(guia, destino);
    casaAtual = i;
    aoChegar();
    return;
  }
  const est = torre?.estado || { altura: 0, inclinacao: 0 };
  const tl = gsap.timeline({ onComplete: () => { casaAtual = i; andando = null; aoChegar(); } });
  tl.to(est, { altura: 1, duration: 0.22, ease: "power2.out" });
  const passos = [];
  if (de.col !== para.col) passos.push({ ...pontoDePouso(de.lin * cols + para.col), casas: Math.abs(de.col - para.col), lado: Math.sign(para.col - de.col) });
  if (de.lin !== para.lin) passos.push({ ...destino, casas: Math.abs(de.lin - para.lin), lado: 0 });
  if (!passos.length) tl.to(guia, { ...destino, duration: 0.2 });
  for (const p of passos) {
    const dur = 0.28 + p.casas * 0.16;
    tl.to(est, { inclinacao: -0.18 * p.lado, duration: dur * 0.3, ease: "power1.out" }, "<");
    tl.to(guia, { x: p.x, y: p.y, duration: dur, ease: "power2.inOut" });
    tl.to(est, { inclinacao: 0, duration: dur * 0.4 }, ">-0.15");
  }
  tl.to(est, { altura: 0, duration: 0.35, ease: "bounce.out" });
  andando = tl;
  void meio;
}

// Preenche o receituário com o encaminhamento (tudo vem do site antigo, menos a frase do sintoma)
function receitar(i, sintoma) {
  const d = dados[i];
  casas.forEach((c, k) => c.setAttribute("aria-pressed", String(k === i)));
  const medicos = d.quem.map((q) => `<a class="medico-mini" href="equipe.html#${q.ancora}"><img src="${q.foto}" width="${q.w}" height="${q.h}" alt="${q.nome}" style="--w:${q.w}px"><span><b>${q.nome}</b><small>${q.registro}</small></span></a>`).join("");
  corpoReceita.innerHTML = `
    <div class="entra-receita">
      <p class="receituario-para">Indicação</p>
      <p class="receituario-sintoma">“${sintoma}”</p>
      <p class="receituario-para">Encaminhamento</p>
      <h3>${d.nome}</h3>
      <p class="receituario-texto">${d.resumo}</p>
      <p class="receituario-para">Quem tem essa área no currículo</p>
      <div class="medicos">${medicos}</div>
      <a class="botao botao-vermelho botao-largo" href="${d.whats}" target="_blank" rel="noopener">Marcar diagnóstico pelo WhatsApp</a>
      <a class="receituario-link" href="${d.pagina}">Ver o tratamento completo →</a>
    </div>`;
  // no celular, mostra o receituário depois que a torre chega
  if (innerWidth < 1180) document.querySelector(".receituario-triagem").scrollIntoView({ behavior: movimentoReduzido ? "auto" : "smooth", block: "nearest" });
}

function escolher(i, sintomaTexto, botaoSintoma) {
  sintomas.forEach((b) => b.setAttribute("aria-pressed", String(b === botaoSintoma)));
  andarAte(i, () => receitar(i, sintomaTexto));
}

sintomas.forEach((b) => b.addEventListener("click", () => escolher(Number(b.dataset.casa), b.textContent.trim(), b)));
casas.forEach((c, i) => c.addEventListener("click", () => {
  const b = sintomas.find((s) => Number(s.dataset.casa) === i && !s.classList.contains("sintoma-nao-sei"));
  escolher(i, dados[i].sintoma, b);
}));

// A torre começa na casa do Diagnóstico Empresarial: é por onde a Real Forte começa
colocarSemAndar(0);
addEventListener("resize", () => { if (!andando) colocarSemAndar(casaAtual); });
// as fotos e a fonte mudam a altura das casas: recoloca quando tudo carregar
addEventListener("load", () => colocarSemAndar(casaAtual));
criarTorre(guia).then((t) => { torre = t; });
