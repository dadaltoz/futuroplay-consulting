// Partes que toda aba usa: letras, menu do celular, comanda e aviso.
import "@fontsource/anton/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/700.css";
import "./comum.css";
import { lanches, outros, reais } from "../conteudo/cardapio.mjs";

// A pessoa pediu menos movimento no sistema?
export const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Comanda ----------
// Guardada na aba do navegador (sessionStorage): passa de uma aba do site para outra
// e some quando o navegador fecha. Nada vai para servidor.
const CHAVE = "mare-alta-comanda";

export const comanda = {
  ler() {
    try { return JSON.parse(sessionStorage.getItem(CHAVE)) || []; } catch { return []; }
  },
  salvar(itens) {
    try { sessionStorage.setItem(CHAVE, JSON.stringify(itens)); } catch { /* navegador sem armazenamento: segue só na tela */ }
    atualizarContador();
  },
  // item = { chave, nome, detalhe, preco } — itens com a mesma chave somam quantidade
  adicionar(item) {
    const itens = comanda.ler();
    const igual = itens.find((i) => i.chave === item.chave);
    if (igual) igual.qtd += 1; else itens.push({ ...item, qtd: 1 });
    comanda.salvar(itens);
  },
  total(itens = comanda.ler()) {
    return itens.reduce((soma, i) => soma + i.preco * i.qtd, 0);
  },
};

// Número de itens no botão "Comanda" do topo
function atualizarContador(animar = true) {
  const quantos = comanda.ler().reduce((s, i) => s + i.qtd, 0);
  document.querySelectorAll("[data-conta]").forEach((el) => {
    el.textContent = quantos;
    if (animar && !movimentoReduzido) { el.classList.remove("pulou"); void el.offsetWidth; el.classList.add("pulou"); }
  });
}
atualizarContador(false);

// Recado curto no canto da tela
let tempoAviso;
export function avisar(texto) {
  const el = document.querySelector("[data-aviso]");
  if (!el) return;
  el.textContent = texto;
  el.classList.add("visivel");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => el.classList.remove("visivel"), 2600);
}

// Botões "Pôr na comanda" de lanches e outros itens do cardápio
document.addEventListener("click", (ev) => {
  const botao = ev.target.closest("[data-por]");
  if (!botao) return;
  const id = botao.dataset.por;
  const lanche = lanches.find((l) => l.id === id);
  const outro = outros.find((o) => o.id === id);
  const item = lanche || outro;
  if (!item) return;
  comanda.adicionar({ chave: id, nome: item.nome, detalhe: "", preco: item.preco });
  avisar(`${item.nome} entrou na comanda · ${reais(item.preco)}`);
});

// ---------- Menu do celular ----------
const abrir = document.querySelector(".abrir-menu");
const menu = document.querySelector("#menu");
abrir?.addEventListener("click", () => {
  const aberto = abrir.getAttribute("aria-expanded") === "true";
  abrir.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("aberto", !aberto);
});

// ---------- Elementos que aparecem ao rolar ----------
const revelar = document.querySelectorAll("[data-revelar]");
if (movimentoReduzido || !("IntersectionObserver" in window)) {
  revelar.forEach((el) => el.classList.add("revelado"));
} else {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revelado"); observador.unobserve(e.target); } });
  }, { threshold: 0.25 });
  revelar.forEach((el) => observador.observe(el));
}
