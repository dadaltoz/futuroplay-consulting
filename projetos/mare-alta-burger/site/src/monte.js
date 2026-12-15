// Monte o seu: cada toque num ingrediente solta uma camada na pilha.
// A comanda de papel ao lado lista as camadas e soma o total (preços de exemplo).
import { comanda, avisar } from "./comum.js";
import { Pilha } from "./pilha.js";
import { ingredientes, lanches, precoPao, reais } from "../conteudo/cardapio.mjs";

// Quantos recheios cabem na tela. É limite de desenho, não regra da casa.
const LIMITE_RECHEIOS = 12;

const palco = document.querySelector("[data-palco]");
const linhas = document.querySelector("[data-linhas]");
const total = document.querySelector("[data-total]");
const regua = document.querySelector("[data-regua]");
const recado = document.querySelector("[data-recado]");
const numero = document.querySelector("[data-numero]");
const botaoFechar = document.querySelector("[data-fechar]");
const botaoPor = document.querySelector("[data-por-montado]");
const botaoTirar = document.querySelector("[data-tirar]");
const verComanda = document.querySelector("[data-ver-comanda]");
let numeroComanda = 1;

const pilha = new Pilha(palco, { larguraMax: 320, proporcao: 0.5, chao: 0.14, aoMudar: atualizar });

const recheiosAtuais = () => pilha.ids.filter((id) => id !== "pao-baixo" && id !== "pao-cima");
const fechado = () => pilha.ids[pilha.ids.length - 1] === "pao-cima";
const precoAtual = () => precoPao + recheiosAtuais().reduce((s, id) => s + ingredientes[id].preco, 0);

function falar(texto) { recado.textContent = texto; }

// Atualiza comanda, contadores, régua e botões sempre que a pilha muda
function atualizar() {
  const recheios = recheiosAtuais();
  linhas.innerHTML =
    `<li><span>Pão brioche</span><span>${reais(precoPao)}</span></li>` +
    recheios.map((id) => `<li><span>${ingredientes[id].nome}</span><span>${reais(ingredientes[id].preco)}</span></li>`).join("") +
    (fechado() ? `<li class="linha-fechado"><span>Fechado com o pão</span><span>✓</span></li>` : "");
  total.textContent = reais(precoAtual());

  document.querySelectorAll("[data-conta-ing]").forEach((el) => {
    const n = recheios.filter((id) => id === el.dataset.contaIng).length;
    el.textContent = n ? `×${n}` : "";
  });
  regua.style.height = `${Math.min(1, recheios.length / LIMITE_RECHEIOS) * 100}%`;

  botaoFechar.hidden = fechado();
  botaoPor.hidden = !fechado();
  botaoTirar.disabled = pilha.ids.length <= 1;
  palco.setAttribute("aria-label", "Seu lanche, de baixo para cima: " + pilha.ids.map((id) => ingredientes[id].nome).join(", "));
}

// O pão de baixo já começa na chapa
pilha.soltar("pao-baixo", { direto: true });

// Toque num ingrediente
document.querySelectorAll("[data-ingrediente]").forEach((botao) => botao.addEventListener("click", () => {
  const id = botao.dataset.ingrediente;
  if (fechado()) return falar("O lanche já está fechado. Toque em “Tirar o último” para abrir de novo.");
  if (recheiosAtuais().length >= LIMITE_RECHEIOS) return falar(`Chegou na maré cheia: cabem ${LIMITE_RECHEIOS} camadas na chapa.`);
  pilha.soltar(id);
  falar(`${ingredientes[id].nome} na pilha.`);
}));

botaoFechar.addEventListener("click", () => {
  if (!recheiosAtuais().length) return falar("Ponha pelo menos um recheio antes de fechar.");
  pilha.soltar("pao-cima");
  falar("Fechado! Agora é só pôr na comanda.");
});

botaoTirar.addEventListener("click", () => {
  if (pilha.ids.length <= 1) return;
  const saiu = pilha.tirarUltima();
  falar(`${ingredientes[saiu].nome} saiu.`);
});

document.querySelector("[data-recomecar]").addEventListener("click", recomecar);
function recomecar() {
  pilha.limpar();
  pilha.soltar("pao-baixo", { direto: true });
  falar("");
}

botaoPor.addEventListener("click", () => {
  const recheios = recheiosAtuais();
  comanda.adicionar({
    chave: `montado-${Date.now()}`,
    nome: `Lanche montado nº ${numeroComanda}`,
    detalhe: recheios.map((id) => ingredientes[id].nome).join(", "),
    preco: precoAtual(),
  });
  avisar(`Lanche montado nº ${numeroComanda} entrou na comanda · ${reais(precoAtual())}`);
  numeroComanda += 1;
  numero.textContent = numeroComanda;
  verComanda.hidden = false;
  setTimeout(recomecar, 700);
});

// Veio do cardápio com "Montar a partir deste"? Solta as camadas daquele lanche.
const doCardapio = lanches.find((l) => `#${l.id}` === location.hash);
if (doCardapio) {
  falar(`Começando pelo ${doCardapio.nome}. Mude o que quiser.`);
  doCardapio.camadas.forEach((id, i) => setTimeout(() => pilha.soltar(id), 200 + i * 170));
}
