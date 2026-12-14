// =====================================================================
// COMUM · roda em todas as abas: fonte, estilo, menu, rolagem macia,
// entradas com mola e a torre pousando no pedestal da faixa de cada aba.
// =====================================================================
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow/400-italic.css";
import "./comum.css";
import gsap from "gsap";
import Lenis from "lenis";
import { criarTorre } from "./torre.js";

export const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- menu do celular ----------
const botaoMenu = document.querySelector(".topo-abrir");
const menu = document.querySelector(".topo-menu");
botaoMenu?.addEventListener("click", () => {
  const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
  botaoMenu.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("aberto", !aberto);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.classList.contains("aberto")) {
    botaoMenu.click();
    botaoMenu.focus();
  }
});

// ---------- sombra no topo quando a página rola ----------
const topo = document.querySelector(".topo");
const marcarRolagem = () => topo?.classList.toggle("rolou", scrollY > 8);
addEventListener("scroll", marcarRolagem, { passive: true });
marcarRolagem();

// ---------- rolagem macia (desligada com movimento reduzido) ----------
if (!movimentoReduzido) {
  const lenis = new Lenis({ lerp: 0.12 });
  const quadro = (t) => { lenis.raf(t); requestAnimationFrame(quadro); };
  requestAnimationFrame(quadro);
  // âncoras internas (#triagem) também deslizam
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const alvo = document.querySelector(a.getAttribute("href"));
      if (alvo) { e.preventDefault(); lenis.scrollTo(alvo, { offset: -80 }); }
    })
  );
}

// ---------- entradas com mola e itens da receita que ganham o "visto" ----------
if (!movimentoReduzido && "IntersectionObserver" in window) {
  const entra = document.querySelectorAll(".entra");
  entra.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) el.classList.add("fora"); });
  const obs = new IntersectionObserver((itens) => {
    for (const it of itens) {
      if (!it.isIntersecting) continue;
      it.target.classList.remove("fora");
      it.target.classList.add("visto");
      obs.unobserve(it.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  entra.forEach((el) => obs.observe(el));
} else {
  document.querySelectorAll(".receita-lista li").forEach((li) => li.classList.add("visto"));
}

// ---------- a torre pousa no pedestal da faixa (abas internas) ----------
const palco = document.querySelector('[data-torre="pousar"] .pedestal-palco');
if (palco) {
  criarTorre(palco).then((torre) => {
    if (!torre) return;
    // cai do alto e quica no pedestal
    gsap.fromTo(palco, { y: -220, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "bounce.out", delay: 0.15 });
  });
}
