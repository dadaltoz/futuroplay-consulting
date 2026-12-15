// Início: o lanche se monta sozinho na abertura (até 1,6 s). Um clique pula.
import { movimentoReduzido } from "./comum.js";
import { Pilha } from "./pilha.js";
import { lanches } from "../conteudo/cardapio.mjs";

const palco = document.querySelector("[data-palco-heroi]");
const pular = document.querySelector("[data-pular]");
const pilha = new Pilha(palco, { larguraMax: 400, proporcao: 0.7, chao: 0.12, boiar: true });

// A abertura monta o Preamar, o lanche da casa
const preamar = lanches.find((l) => l.id === "preamar");
const ordem = ["pao-baixo", ...preamar.camadas, "pao-cima"];
const INTERVALO = 190; // ms entre uma camada e outra

const relogios = [];
function terminar() {
  relogios.forEach(clearTimeout);
  while (pilha.camadas.length < ordem.length) pilha.soltar(ordem[pilha.camadas.length], { direto: true });
  pilha.assentarTudo();
  pular.hidden = true;
}

if (movimentoReduzido) {
  terminar();
} else {
  ordem.forEach((id, i) => relogios.push(setTimeout(() => pilha.soltar(id), 150 + i * INTERVALO)));
  relogios.push(setTimeout(() => { pular.hidden = true; }, 150 + ordem.length * INTERVALO + 400));
  pular.addEventListener("click", terminar);
  palco.addEventListener("click", terminar, { once: true });
}
