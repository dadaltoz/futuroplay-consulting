// Aba Jacu: o traço vermelho do jacu (desenho do site atual) se revela como se fosse desenhado,
// e as fotos da mesa entram em alturas diferentes.
import { gsap } from "gsap";
import { movimentoReduzido } from "./comum.js";

if (!movimentoReduzido) {
  const traco = document.querySelector(".traco-jacu img");
  if (traco) gsap.fromTo(traco, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 2.2, ease: "entra", scrollTrigger: { trigger: traco, start: "top 75%", once: true } });
  gsap.utils.toArray(".jacu-mesa img").forEach((f, i) => {
    gsap.fromTo(f, { yPercent: 6 + i * 6 }, { yPercent: -(4 + i * 4), ease: "none", scrollTrigger: { trigger: ".jacu-mesa", start: "top bottom", end: "bottom top", scrub: true } });
  });
}
