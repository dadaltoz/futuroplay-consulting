// EMPRESA · o traço do monitor (ECG) vai se desenhando conforme a pessoa desce pela história
import "./comum.js";
import { movimentoReduzido } from "./comum.js";

const evolucao = document.querySelector(".evolucao");
const ecg = document.querySelector(".ecg");
function atualizar() {
  const r = evolucao.getBoundingClientRect();
  const progresso = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
  ecg.style.setProperty("--progresso", movimentoReduzido ? 1 : progresso.toFixed(3));
}
addEventListener("scroll", atualizar, { passive: true });
addEventListener("resize", atualizar);
atualizar();
