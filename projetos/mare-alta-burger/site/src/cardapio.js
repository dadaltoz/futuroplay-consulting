// Cardápio: busca por nome ou ingrediente e filtro por tipo
import "./comum.js";

const campo = document.querySelector("[data-busca-campo]");
const chips = [...document.querySelectorAll("[data-filtro]")];
const itens = [...document.querySelectorAll("[data-busca]")];
const blocos = [...document.querySelectorAll("[data-bloco]")];
const semResultado = document.querySelector("[data-sem-resultado]");
let filtro = "tudo";

// Tira acentos para "maré" achar "mare"
const simples = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function aplicar() {
  const termo = simples(campo.value);
  let algum = false;
  itens.forEach((el) => {
    const casaTipo = filtro === "tudo" || el.dataset.tipo === filtro;
    const casaTermo = !termo || simples(el.dataset.busca).includes(termo);
    el.hidden = !(casaTipo && casaTermo);
    if (!el.hidden) algum = true;
  });
  // Esconde o bloco inteiro (com o título) quando não sobra item nele
  blocos.forEach((b) => { b.hidden = !b.querySelector("[data-busca]:not([hidden])"); });
  semResultado.hidden = algum;
}

campo.addEventListener("input", aplicar);
chips.forEach((chip) => chip.addEventListener("click", () => {
  filtro = chip.dataset.filtro;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  aplicar();
}));
