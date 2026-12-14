// CLIENTES · procurar pelo nome e filtrar pela letra
import "./comum.js";

const busca = document.getElementById("busca-cliente");
const letras = [...document.querySelectorAll(".letra")];
const gavetas = [...document.querySelectorAll(".gaveta")];
const nada = document.querySelector(".arquivo-nada");
let letra = "todas";
const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function aplicar() {
  const termo = normal(busca.value.trim());
  let mostrando = 0;
  for (const g of gavetas) {
    const ok = (letra === "todas" || g.dataset.letra === letra) && (!termo || normal(g.dataset.nome).includes(termo));
    g.hidden = !ok;
    if (ok) { mostrando++; g.classList.remove("fora"); }
  }
  nada.hidden = mostrando > 0;
}
busca.addEventListener("input", aplicar);
letras.forEach((b) => b.addEventListener("click", () => {
  letra = b.dataset.letra;
  letras.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
  aplicar();
}));
