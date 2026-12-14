// SERVIÇOS · procurar pelo nome (ou por qualquer palavra do texto) e filtrar pela área
import "./comum.js";

const busca = document.getElementById("busca-servico");
const filtros = [...document.querySelectorAll(".filtro")];
const receitas = [...document.querySelectorAll(".receita")];
const contagem = document.querySelector(".receitas-contagem");
const nada = document.querySelector(".receitas-nada");
let grupo = "todos";

// tira acentos para "orcamento" achar "orçamento"
const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function aplicar() {
  const termo = normal(busca.value.trim());
  let mostrando = 0;
  for (const r of receitas) {
    const ok = (grupo === "todos" || r.dataset.grupo === grupo) && (!termo || normal(r.dataset.busca).includes(termo));
    r.hidden = !ok;
    if (ok) mostrando++;
  }
  contagem.textContent = `${mostrando} de ${receitas.length} serviços`;
  nada.hidden = mostrando > 0;
}
busca.addEventListener("input", aplicar);
filtros.forEach((f) => f.addEventListener("click", () => {
  grupo = f.dataset.grupo;
  filtros.forEach((o) => o.setAttribute("aria-pressed", String(o === f)));
  aplicar();
}));
aplicar();
