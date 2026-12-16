// Aba Cafés: a ficha de prova (o simulador) e a loja inteira com busca e filtro.
// A ficha só cruza o que a pessoa marca com as notas que a fazenda escreve sobre cada café
// (conteudo/textos.mjs, campo "gostos"). Quem confirma as combinações: o laboratório de prova da Camocim.
import { gsap } from "gsap";
import { movimentoReduzido } from "./comum.js";

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dados = JSON.parse(document.getElementById("dados-cafes").textContent);
const porId = Object.fromEntries(dados.map((c) => [c.id, c]));
const comCapsula = dados.filter((c) => c.formatos.some((f) => f.capsula));
const nomesCurtos = (lista) => lista.map((c) => c.nome.replace(/^Café /, "").replace(" Bird Coffee", "")).join(", ").replace(/, ([^,]*)$/, " e $1");

const ficha = document.querySelector(".ficha");
const saida = ficha.querySelector(".ficha-resultado");
const formatoLinha = (f) => `<li><span>${esc(f.nome)}</span><span class="num">${esc(f.preco)}</span></li>`;

function decidir(preparo, gosto) {
  // Os cafés cujas notas batem com o gosto marcado, na ordem em que a fazenda os apresenta
  const batem = dados.filter((c) => c.gostos.includes(gosto));
  let principal = batem[0];
  let tambem = batem.slice(1);
  let aviso = principal.aviso || "";
  let formatos = principal.formatos;

  if (preparo === "presente") {
    // Para presente, a fazenda tem a lata do Jacu; o café do gosto marcado aparece como alternativa
    const jacu = porId.jacu;
    if (principal.id !== "jacu") tambem = [principal, ...tambem];
    principal = jacu;
    aviso = "Para presente, a loja tem o Jacu em lata de 250 g e o kit com boné.";
    formatos = jacu.formatos.filter((f) => /lata|kit/i.test(f.nome));
  } else if (preparo === "capsula") {
    const capsulas = principal.formatos.filter((f) => f.capsula);
    if (capsulas.length) {
      formatos = capsulas;
    } else {
      // Diz não e oferece a saída: o café certo em grão, e os que têm cápsula
      aviso = `O ${principal.nome} não tem cápsula na loja. Cafés em cápsula: ${nomesCurtos(comCapsula)}. Abaixo, os formatos em grão ou moído.`;
      formatos = principal.formatos.filter((f) => !f.capsula);
      tambem = comCapsula.filter((c) => c.id !== principal.id);
    }
  } else {
    const semCapsula = principal.formatos.filter((f) => !f.capsula);
    if (semCapsula.length) formatos = semCapsula;
  }
  return { principal, tambem, aviso, formatos };
}

function mostrar() {
  const preparo = ficha.querySelector('[name="preparo"]:checked').value;
  const gosto = ficha.querySelector('[name="gosto"]:checked').value;
  const { principal: c, tambem, aviso, formatos } = decidir(preparo, gosto);
  saida.style.setProperty("--r-fundo", c.fundo);
  saida.style.setProperty("--r-tinta", c.tinta);
  const comprar = formatos[0] || c.formatos[0];
  saida.innerHTML = `
    <img class="resultado-peca" src="${c.foto}" alt="Embalagem: ${esc(c.nome)}" width="480" height="594">
    <p class="resultado-nome">${esc(c.nome)}</p>
    <p class="resultado-notas">${esc(c.notas || c.texto)}</p>
    ${aviso ? `<p class="resultado-aviso">${esc(aviso)}</p>` : ""}
    ${formatos.length ? `<ul class="resultado-formatos">${formatos.map(formatoLinha).join("")}</ul>` : ""}
    ${comprar ? `<div class="resultado-acao"><a class="pilula" href="${comprar.link}" target="_blank" rel="noopener"><span>Comprar ${esc(c.nome.replace(/^Café /, ""))}</span><i aria-hidden="true"></i></a></div>` : ""}
    ${tambem.length ? `<p class="resultado-tambem">Também combina: ${tambem.map((t) => `<a href="#${t.id}">${esc(t.nome)}</a>`).join(", ")}.</p>` : ""}`;
  if (!movimentoReduzido) {
    gsap.fromTo(saida.querySelector(".resultado-peca"), { y: 24, opacity: 0, rotate: -2 }, { y: 0, opacity: 1, rotate: 0, duration: 0.8, ease: "entra" });
    gsap.fromTo(saida.querySelectorAll(".resultado-nome, .resultado-notas, .resultado-aviso, .resultado-formatos, .resultado-acao, .resultado-tambem"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "entra", stagger: 0.05, delay: 0.1 });
  }
}
ficha.addEventListener("change", mostrar);
mostrar();

// ---------- A loja inteira: filtro por família e busca pelo nome ----------
const catalogo = document.querySelector(".catalogo");
const linhas = [...catalogo.querySelectorAll(".lista-loja li")];
const busca = catalogo.querySelector("[data-busca]");
const filtros = [...catalogo.querySelectorAll("[data-filtro]")];
const vazio = catalogo.querySelector(".lista-vazia");
const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
let familia = "";

function filtrar() {
  const termo = semAcento(busca.value.trim());
  let mostradas = 0;
  linhas.forEach((li) => {
    const ok = (!familia || li.dataset.familia === familia) && (!termo || semAcento(li.dataset.nome).includes(termo));
    li.hidden = !ok;
    if (ok) mostradas++;
  });
  vazio.hidden = mostradas > 0;
}
filtros.forEach((b) => b.addEventListener("click", () => {
  familia = b.dataset.filtro;
  filtros.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  filtrar();
}));
busca.addEventListener("input", filtrar);
