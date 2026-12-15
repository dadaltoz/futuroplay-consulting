// Nossa história: a bola vermelha da marca desce pelo trilho e acende a etapa da fábrica que está no meio da tela.
import { movimentoReduzido } from "./comum.js";

const etapas = [...document.querySelectorAll("[data-etapa]")];
const bola = document.querySelector("[data-etapas-bola]");
const caixa = document.querySelector("[data-etapas]");

function acender(etapa) {
  etapas.forEach((e) => e.classList.toggle("ativa", e === etapa));
  const topo = etapa.offsetTop + 10;
  bola.style.transform = `translateY(${topo}px)`;
}
if (etapas.length) {
  acender(etapas[0]);
  if (movimentoReduzido) etapas.forEach((e) => e.classList.add("ativa"));
  else {
    const io = new IntersectionObserver((itens) => itens.forEach((i) => i.isIntersecting && acender(i.target)), { rootMargin: "-45% 0px -45% 0px" });
    etapas.forEach((e) => io.observe(e));
  }
  addEventListener("resize", () => acender(caixa.querySelector(".ativa") || etapas[0]));
}
