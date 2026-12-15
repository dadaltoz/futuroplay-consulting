// Contato: confere os campos. Ainda não envia: o destino das mensagens é [confirmar com a empresa].
import "./comum.js";

const form = document.querySelector("[data-formulario]");
const erro = document.querySelector("[data-erro]");
const ok = document.querySelector("[data-ok]");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const faltando = [...form.querySelectorAll("[required]")].filter((c) => !c.value.trim() || !c.checkValidity());
  form.querySelectorAll("[aria-invalid]").forEach((c) => c.removeAttribute("aria-invalid"));
  if (faltando.length) {
    faltando.forEach((c) => c.setAttribute("aria-invalid", "true"));
    const nomes = faltando.map((c) => c.closest("label").firstChild.textContent.trim().toLowerCase());
    erro.textContent = `Falta preencher: ${nomes.join(", ")}.`;
    faltando[0].focus();
    return;
  }
  erro.textContent = "";
  ok.hidden = false;
  ok.focus();
});
