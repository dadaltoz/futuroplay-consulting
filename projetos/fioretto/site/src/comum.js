// Código usado por todas as abas: fontes, estilos, copinho guardado, menu do celular,
// avisos e a entrada suave dos blocos na rolagem.
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./comum.css";
import sabores from "./sabores.json";

export { sabores };

// ---------- Copinho guardado na aba do navegador (some ao fechar a aba) ----------
const CHAVE = "fioretto-copinho";
const ouvintes = new Set();

export const copinho = {
  ler() {
    try { return JSON.parse(sessionStorage.getItem(CHAVE)) || []; } catch { return []; }
  },
  gravar(lista) {
    try { sessionStorage.setItem(CHAVE, JSON.stringify(lista)); } catch { /* navegação privada: segue sem guardar */ }
    ouvintes.forEach((f) => f(lista));
  },
  por(id) { const l = copinho.ler(); l.push(id); copinho.gravar(l); return l; },
  tirar() { const l = copinho.ler(); l.pop(); copinho.gravar(l); return l; },
  esvaziar() { copinho.gravar([]); },
  aoMudar(f) { ouvintes.add(f); },
};

// Contador do copinho no topo
function atualizarContador(lista = copinho.ler()) {
  document.querySelectorAll("[data-conta]").forEach((e) => (e.textContent = lista.length));
}
copinho.aoMudar(atualizarContador);
atualizarContador();

// ---------- Aviso rápido no pé da tela ----------
let tempoAviso;
export function avisar(html) {
  const a = document.querySelector("[data-aviso]");
  if (!a) return;
  a.innerHTML = html;
  a.classList.add("visivel");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => a.classList.remove("visivel"), 3200);
}

// ---------- Botões "Pôr no copinho" (cardápio) ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-por]");
  if (!b) return;
  const lista = copinho.por(b.dataset.por);
  avisar(`<strong>${sabores[b.dataset.por].nome}</strong> no copinho (${lista.length}). <a href="index.html#balcao">Ver no balcão →</a>`);
});

// ---------- Menu do celular ----------
const botaoMenu = document.querySelector(".abrir-menu");
botaoMenu?.addEventListener("click", () => {
  const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
  botaoMenu.setAttribute("aria-expanded", String(!aberto));
  document.body.classList.toggle("menu-aberto", !aberto);
});

// ---------- Blocos entram suaves quando aparecem na tela ----------
export const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const revelar = document.querySelectorAll("[data-revelar]");
if (movimentoReduzido || !("IntersectionObserver" in window)) {
  revelar.forEach((e) => e.classList.add("revelado"));
} else {
  const io = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add("revelado"); io.unobserve(i.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  revelar.forEach((e) => io.observe(e));
}

// Tira acento e caixa para a busca
export const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
