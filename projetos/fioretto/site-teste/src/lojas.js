// Lojas: estado de cada loja agora (aberta/fechada), busca por bairro, filtro por estado,
// só abertas agora, mais perto de mim e os pontos do mapa acesos.
import { semAcento } from "./comum.js";
import { estadoDaLoja, distanciaKm, minhaPosicao } from "./horario.js";

const cartoes = [...document.querySelectorAll("[data-loja]")];
const pontos = [...document.querySelectorAll(".ponto")];
const campo = document.querySelector("[data-busca-loja]");
const botoesUF = [...document.querySelectorAll("[data-uf-filtro]")];
const botaoAbertas = document.querySelector("[data-abertas]");
const botaoPerto = document.querySelector("[data-perto-de-mim]");
const resultado = document.querySelector("[data-resultado-lojas]");
const semLojas = document.querySelector("[data-sem-lojas]");
const lista = document.querySelector("[data-lojas]");
const filtro = { uf: "", abertas: false, cidade: "" };

// Escreve o estado de cada loja e acende as cidades com loja aberta
function atualizarEstados() {
  const abertaPorCidade = {};
  cartoes.forEach((c) => {
    const e = estadoDaLoja(c.dataset.horas ? JSON.parse(c.dataset.horas) : null);
    const el = c.querySelector("[data-estado]");
    el.textContent = e.texto;
    el.className = "loja-estado " + (e.aberta ? "aberta" : e.aberta === false ? "fechada" : "");
    c.dataset.aberta = e.aberta ? "sim" : "nao";
    if (e.aberta) abertaPorCidade[c.dataset.cidade] = true;
  });
  pontos.forEach((p) => p.classList.toggle("aceso", !!abertaPorCidade[p.dataset.cidade]));
}

function aplicar() {
  const termo = semAcento(campo.value);
  let total = 0;
  cartoes.forEach((c) => {
    const ok = (!filtro.uf || c.dataset.uf === filtro.uf)
      && (!filtro.abertas || c.dataset.aberta === "sim")
      && (!filtro.cidade || c.dataset.cidade === filtro.cidade)
      && (!termo || c.dataset.busca.includes(termo));
    c.hidden = !ok;
    if (ok) total++;
  });
  pontos.forEach((p) => p.setAttribute("aria-pressed", p.dataset.cidade === filtro.cidade));
  resultado.textContent = `${total} de ${cartoes.length} lojas${filtro.cidade ? ` em ${filtro.cidade}` : ""}`;
  semLojas.hidden = total > 0;
}

campo.addEventListener("input", () => { filtro.cidade = ""; aplicar(); });
botoesUF.forEach((b) => b.addEventListener("click", () => {
  filtro.uf = b.dataset.ufFiltro;
  filtro.cidade = "";
  botoesUF.forEach((x) => x.setAttribute("aria-pressed", x === b));
  aplicar();
}));
botaoAbertas.addEventListener("click", () => {
  filtro.abertas = !filtro.abertas;
  botaoAbertas.setAttribute("aria-pressed", filtro.abertas);
  aplicar();
});
pontos.forEach((p) => p.addEventListener("click", () => {
  filtro.cidade = filtro.cidade === p.dataset.cidade ? "" : p.dataset.cidade;
  aplicar();
  if (filtro.cidade && matchMedia("(max-width: 900px)").matches) lista.scrollIntoView({ behavior: "smooth" });
}));
document.querySelector("[data-limpar-lojas]").addEventListener("click", () => {
  Object.assign(filtro, { uf: "", abertas: false, cidade: "" });
  campo.value = "";
  botoesUF.forEach((x) => x.setAttribute("aria-pressed", x.dataset.ufFiltro === ""));
  botaoAbertas.setAttribute("aria-pressed", "false");
  aplicar();
});

// Mais perto de mim: ordena a lista pela distância (aproximada, pelo bairro da loja)
botaoPerto.addEventListener("click", async () => {
  botaoPerto.disabled = true;
  botaoPerto.textContent = "Procurando…";
  try {
    const eu = await minhaPosicao();
    cartoes
      .map((c) => ({ c, km: distanciaKm(eu, c.dataset.pos.split(",").map(Number)) }))
      .sort((a, b) => a.km - b.km)
      .forEach(({ c, km }) => {
        const d = c.querySelector("[data-distancia]");
        d.hidden = false;
        d.textContent = `Cerca de ${km < 10 ? km.toFixed(1).replace(".", ",") : Math.round(km)} km (aproximado)`;
        lista.append(c);
      });
    botaoPerto.textContent = "Ordenadas pela distância";
    botaoPerto.setAttribute("aria-pressed", "true");
  } catch {
    botaoPerto.disabled = false;
    botaoPerto.textContent = "Mais perto de mim";
    resultado.textContent = "Sem acesso à localização. Procure pelo bairro ou cidade.";
    campo.focus();
  }
});

atualizarEstados();
aplicar();
// O estado muda com o relógio: confere de novo a cada minuto
setInterval(() => { atualizarEstados(); aplicar(); }, 60000);
