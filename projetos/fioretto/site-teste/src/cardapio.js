// Cardápio: busca (sem acento) e filtro por tipo. "Pôr no copinho" é tratado em comum.js.
import { semAcento } from "./comum.js";

const campo = document.querySelector("[data-busca-campo]");
const botoesFiltro = [...document.querySelectorAll("[data-filtro]")];
const secoes = [...document.querySelectorAll("[data-secao]")];
const resultado = document.querySelector("[data-resultado]");
const semResultado = document.querySelector("[data-sem-resultado]");
let filtro = "tudo";

function aplicar() {
  const termo = semAcento(campo.value);
  let total = 0;
  secoes.forEach((s) => {
    const daVez = filtro === "tudo" || s.dataset.secao === filtro;
    let naSecao = 0;
    s.querySelectorAll("[data-busca]").forEach((item) => {
      const ok = daVez && (!termo || item.dataset.busca.includes(termo));
      item.hidden = !ok;
      if (ok) naSecao++;
    });
    // título de grupo some quando o grupo inteiro sumiu
    s.querySelectorAll("[data-grupo]").forEach((t) => {
      const caixa = t.tagName === "H3" && t.nextElementSibling?.matches(".sabores") ? t.nextElementSibling : t.parentElement;
      t.hidden = ![...caixa.querySelectorAll("[data-busca]")].some((i) => !i.hidden);
      if (t.parentElement.matches(".lista-grupo")) t.parentElement.hidden = t.hidden;
    });
    s.hidden = !daVez || (termo && !naSecao);
    total += naSecao;
  });
  resultado.textContent = termo ? `${total} ${total === 1 ? "item encontrado" : "itens encontrados"}` : "";
  semResultado.hidden = total > 0;
}

campo.addEventListener("input", aplicar);
botoesFiltro.forEach((b) => b.addEventListener("click", () => {
  filtro = b.dataset.filtro;
  botoesFiltro.forEach((x) => x.setAttribute("aria-pressed", x === b));
  aplicar();
}));
document.querySelector("[data-limpar]").addEventListener("click", () => {
  campo.value = "";
  filtro = "tudo";
  botoesFiltro.forEach((x) => x.setAttribute("aria-pressed", x.dataset.filtro === "tudo"));
  aplicar();
  campo.focus();
});

// Link vindo do Início (cardapio.html#bolos): filtra direto naquele tipo
function filtrarPeloLink() {
  const alvo = botoesFiltro.find((b) => b.dataset.filtro === location.hash.slice(1));
  if (alvo) alvo.click();
}
filtrarPeloLink();
addEventListener("hashchange", filtrarPeloLink);
