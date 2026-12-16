// Aba Casa do Café: a nota do canto mostra o horário de hoje, lido da tabela de horários da própria página.
import { horarioDeHoje } from "./comum.js";

const tabela = [...document.querySelectorAll(".horarios .tabela-horas > div")].map((d) => [d.querySelector("dt").textContent, d.querySelector("dd").textContent]);
const nota = document.querySelector('[data-hoje="cafeteria"]');
const hoje = horarioDeHoje(tabela);
if (nota && hoje) nota.innerHTML = `Aberta hoje<br>${hoje}`;
