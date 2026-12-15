// Pedir: mostra a comanda, deixa ajustar quantidades e monta a mensagem do WhatsApp.
// Marca fictícia: a mensagem aparece na tela; nada é enviado.
import { comanda } from "./comum.js";
import { reais } from "../conteudo/cardapio.mjs";

const lista = document.querySelector("[data-itens]");
const vazia = document.querySelector("[data-vazia]");
const total = document.querySelector("[data-total]");
const ficha = document.querySelector("[data-ficha]");
const erro = document.querySelector("[data-erro]");
const janela = document.querySelector("[data-janela]");
const mensagem = document.querySelector("[data-mensagem]");

function desenhar() {
  const itens = comanda.ler();
  vazia.hidden = itens.length > 0;
  lista.innerHTML = itens.map((item, i) => `<li class="linha-pedido">
    <div><strong>${item.nome}</strong>${item.detalhe ? `<small>${item.detalhe}</small>` : ""}</div>
    <div class="quantidade" role="group" aria-label="Quantidade de ${item.nome}">
      <button type="button" data-menos="${i}" aria-label="Um a menos">−</button><span>${item.qtd}</span><button type="button" data-mais="${i}" aria-label="Um a mais">+</button>
    </div>
    <span class="linha-preco">${reais(item.preco * item.qtd)}</span>
  </li>`).join("");
  total.textContent = reais(comanda.total(itens));
}

lista.addEventListener("click", (ev) => {
  const itens = comanda.ler();
  const mais = ev.target.closest("[data-mais]");
  const menos = ev.target.closest("[data-menos]");
  if (mais) itens[+mais.dataset.mais].qtd += 1;
  if (menos) {
    const i = +menos.dataset.menos;
    itens[i].qtd -= 1;
    if (itens[i].qtd <= 0) itens.splice(i, 1);
  }
  comanda.salvar(itens);
  desenhar();
});

ficha.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const itens = comanda.ler();
  const dados = new FormData(ficha);
  const nome = String(dados.get("nome") || "").trim();
  if (!itens.length) { erro.textContent = "A comanda está vazia. Escolha algo no cardápio primeiro."; return; }
  if (!nome) { erro.textContent = "Escreva seu nome para a casa saber de quem é o pedido."; ficha.nome.focus(); return; }
  erro.textContent = "";

  const obs = String(dados.get("obs") || "").trim();
  const texto = [
    "Olá, Maré Alta! Quero fazer um pedido:",
    "",
    ...itens.map((i) => `${i.qtd}x ${i.nome}${i.detalhe ? ` (${i.detalhe})` : ""} — ${reais(i.preco * i.qtd)}`),
    "",
    `Total: ${reais(comanda.total(itens))}`,
    `Nome: ${nome}`,
    String(dados.get("forma")),
    obs ? `Observação: ${obs}` : "",
  ].filter((l, i, todas) => l !== "" || todas[i - 1] !== "").join("\n").trim();

  mensagem.textContent = texto;
  if (typeof janela.showModal === "function") janela.showModal(); else janela.setAttribute("open", "");
});

document.querySelector("[data-copiar]").addEventListener("click", async (ev) => {
  try {
    await navigator.clipboard.writeText(mensagem.textContent);
    ev.target.textContent = "Copiada!";
  } catch {
    ev.target.textContent = "Selecione o texto e copie";
  }
});
document.querySelector("[data-fechar-janela]").addEventListener("click", () => janela.close?.() ?? janela.removeAttribute("open"));

desenhar();
