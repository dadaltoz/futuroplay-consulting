// Aba Visitas: monta a visita, mostra a conta inteira e manda pronta no WhatsApp da visitação.
// Valores por pessoa: página Contato do site atual. Quem confirma vaga, dia e valor: a equipe de visitação.
// Máximo de pessoas por grupo: em branco até a fazenda declarar (o campo não limita nada).
import { horarioDeHoje } from "./comum.js";

const dados = JSON.parse(document.getElementById("dados-visitas").textContent);
const form = document.querySelector("[data-montar]");
const conta = {
  tipo: document.querySelector("[data-conta-tipo]"),
  itens: document.querySelector("[data-conta-itens]"),
  total: document.querySelector("[data-conta-total]"),
  aviso: document.querySelector("[data-conta-aviso]"),
  botao: document.querySelector(".conta-botao"),
};
const real = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dataBr = (iso) => iso ? iso.split("-").reverse().join("/") : "";
const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

function atualizar() {
  const visita = dados.visitas.find((v) => v.id === form.tipo.value);
  const pessoas = Math.max(1, parseInt(form.pessoas.value, 10) || 1);
  form.pessoas.value = pessoas;
  const dia = form.dia.value;
  const tecnica = visita.horarios.length > 0;
  form.querySelector("[data-so-tecnica]").hidden = !tecnica;

  conta.tipo.textContent = visita.nome;
  conta.itens.innerHTML = visita.itens.map((i) => `<li>${i}</li>`).join("");
  conta.total.textContent = visita.valor
    ? `${pessoas} × ${real(visita.valor)} = ${real(pessoas * visita.valor)}`
    : `${pessoas} ${pessoas === 1 ? "pessoa" : "pessoas"} · valor sob orçamento`;

  // Avisos: só o que o site atual diz, sem inventar regra
  const avisos = [];
  if (dia) {
    const semana = new Date(dia + "T12:00").getDay();
    avisos.push(`${DIAS[semana]}, ${dataBr(dia)}.`);
    if (semana >= 1 && semana <= 3) avisos.push("A página Contato do site atual fala em visitas de quinta a domingo: confirme o dia com a equipe.");
  }
  if (!visita.valor) avisos.push("A equipe de visitação manda o orçamento pelo WhatsApp.");
  conta.aviso.textContent = avisos.join(" ");

  // Mensagem pronta para a visitação
  const linhas = [
    "Olá! Gostaria de agendar uma visita à Fazenda Camocim.",
    `Visita: ${visita.nome}`,
    `Pessoas: ${pessoas}`,
    dia ? `Dia: ${dataBr(dia)}` : "Dia: a combinar",
    tecnica ? `Horário: ${form.horario.value}` : "",
    visita.valor ? `Valor pelo site: ${real(pessoas * visita.valor)}` : "",
  ].filter(Boolean);
  conta.botao.href = `https://api.whatsapp.com/send?phone=${dados.numero}&text=${encodeURIComponent(linhas.join("\n"))}`;
}

form.addEventListener("input", atualizar);
form.addEventListener("change", atualizar);
form.querySelector("[data-menos]").addEventListener("click", () => { form.pessoas.value = Math.max(1, (+form.pessoas.value || 1) - 1); atualizar(); });
form.querySelector("[data-mais]").addEventListener("click", () => { form.pessoas.value = (+form.pessoas.value || 0) + 1; atualizar(); });
form.addEventListener("submit", (e) => e.preventDefault());
// O calendário não deixa escolher dia que já passou
form.dia.min = new Date().toISOString().slice(0, 10);
atualizar();

// Nota "hoje" no cabeçalho
const nota = document.querySelector('[data-hoje="visitas"]');
const hoje = horarioDeHoje(dados.horarios);
// Só troca o texto quando hoje é dia de visita; senão fica "Quinta a domingo, das 9h." do HTML
if (nota && hoje) nota.innerHTML = `Hoje tem visita<br>${hoje}`;
