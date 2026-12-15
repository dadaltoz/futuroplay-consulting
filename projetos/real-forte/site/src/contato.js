// CONTATO · a ficha vira uma mensagem pronta no WhatsApp. Nada é enviado por este site.
import "./comum.js";

const NUMERO = "5527999772126"; // WhatsApp que o site atual da Real Forte já usa
const ficha = document.querySelector(".ficha-consulta");
const erro = ficha.querySelector(".ficha-erro");

ficha.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(ficha);
  const nome = (d.get("nome") || "").trim();
  if (!nome) {
    erro.hidden = false;
    ficha.nome.focus();
    return;
  }
  erro.hidden = true;
  const linhas = [
    `Olá, Real Forte! Meu nome é ${nome}.`,
    d.get("empresa") ? `Empresa: ${d.get("empresa").trim()}.` : "",
    `Assunto: ${d.get("assunto") || "quero um diagnóstico"}.`,
    d.get("mensagem") ? `O que a empresa está sentindo: ${d.get("mensagem").trim()}` : "",
    d.get("comunicados") ? "Aceito receber comunicados da Real Forte Consultoria." : "",
  ].filter(Boolean);
  const endereco = `https://wa.me/${NUMERO}?text=${encodeURIComponent(linhas.join("\n"))}`;
  // Tenta abrir direto. Alguns navegadores e visualizadores bloqueiam janela aberta por script,
  // então o link fica sempre visível embaixo do botão, para a pessoa tocar.
  try { window.open(endereco, "_blank", "noopener"); } catch {}
  let link = ficha.querySelector(".ficha-link");
  if (!link) {
    link = document.createElement("a");
    link.className = "ficha-link";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Se o WhatsApp não abriu, toque aqui para abrir com a mensagem pronta →";
    ficha.querySelector(".ficha-erro").after(link);
  }
  link.href = endereco;
});
