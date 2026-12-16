// Aba Fazenda: a raiz da linha do tempo cresce com a rolagem, de 1962 até 2008.
import { gsap } from "gsap";
import { movimentoReduzido } from "./comum.js";

const raiz = document.querySelector(".raiz i");
if (raiz && !movimentoReduzido) {
  gsap.fromTo(raiz, { "--cresce": 0 }, { "--cresce": 1, ease: "none", scrollTrigger: { trigger: ".linha-lista", start: "top 70%", end: "bottom 60%", scrub: true } });
}
