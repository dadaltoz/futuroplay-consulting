// Aba Pedras: filtro por família, simulador "Onde vai a pedra?", tabela de fichas e a janela da ficha.
// Regra do simulador: SÓ o que a ficha publicada pela Marbrasa diz (campo "Utilização recomendada").
// Nenhuma regra nova foi inventada aqui. Quem responde por mudar isso: a área técnica/comercial da Marbrasa.
import { movimentoReduzido } from './comum/comum.js';
import './estilo/pedras.css';
import './secoes/luz/luz.css';
import { iniciarLuz, ligarBotaoTranslucidos } from './secoes/luz/luz.js';

const form = document.querySelector('[data-filtros]');
const lista = document.querySelector('[data-chapas]');
const resposta = document.querySelector('[data-resposta]');
const itens = [...lista.children];
const NOME_USO = { externa: 'área externa', piso: 'piso de muito tráfego', bancada: 'bancada' };
const ORDEM_MANCHAS = { Alta: 0, 'Média': 1, Baixa: 2, '?': 3 };

// Lê ?familia= e ?onde= do endereço (para dar para mandar o link com o filtro)
const q = new URLSearchParams(location.search);
if (q.get('familia')) form.familia.value = q.get('familia');
if (q.get('onde')) form.onde.value = q.get('onde');
if (q.get('translucido') === 'sim') form.translucido.checked = true;

function aplicar() {
  const familia = form.familia.value, onde = form.onde.value, translucido = form.translucido.checked;
  const antes = new Map(itens.map((li) => [li, li.getBoundingClientRect()]));
  let visiveis = 0, acesas = 0, interiores = 0, semFicha = 0;

  itens.forEach((li) => {
    const d = li.dataset;
    const mostra = (familia === 'todas' || d.familia === familia) && (!translucido || d.translucido === 'sim');
    li.hidden = !mostra;
    const motivo = li.querySelector('[data-motivo]');
    let apagada = false, texto = '';
    if (mostra && onde !== 'qualquer') {
      if (d.externa === '?') { apagada = true; texto = 'Sem ficha publicada. Confirmar com a empresa.'; semFicha++; }
      else if (onde === 'externa' && d.externa === 'nao') { apagada = true; texto = 'A ficha indica uso em interiores.'; interiores++; }
      else if (onde === 'piso' && d.piso === 'nao') { apagada = true; texto = 'A ficha não indica piso de muito tráfego.'; interiores++; }
      // Só a ficha dos quartzitos fala em alto tráfego; a dos granitos diz só "pisos" (revisão de fidelidade, 17/12/2026)
      else if (onde === 'piso' && d.familia === 'granitos') { apagada = true; texto = 'A ficha indica pisos, sem falar de tráfego. Confirmar com vendas.'; interiores++; }
      else if (onde === 'bancada' && d.manchas === 'Baixa') { texto = 'A ficha recomenda bancadas. Resistência a manchas: baixa.'; }
      else if (onde === 'bancada') { texto = `Resistência a manchas: ${d.manchas.toLowerCase()}.`; }
    }
    li.classList.toggle('apagada', apagada);
    motivo.hidden = !texto; motivo.textContent = texto;
    if (mostra) { visiveis++; if (!apagada) acesas++; }
  });

  // As que a ficha aceita vêm primeiro; na bancada, da mais para a menos resistente a manchas
  const ordenadas = [...itens].sort((a, b) => {
    const pa = a.classList.contains('apagada'), pb = b.classList.contains('apagada');
    if (pa !== pb) return pa ? 1 : -1;
    if (onde === 'bancada') { const m = ORDEM_MANCHAS[a.dataset.manchas] - ORDEM_MANCHAS[b.dataset.manchas]; if (m) return m; }
    return a.dataset.ordem - b.dataset.ordem;
  });
  ordenadas.forEach((li) => lista.appendChild(li));

  // A resposta em uma frase, com a conta inteira
  if (visiveis === 0) resposta.textContent = 'Nenhuma pedra com esses filtros. Desmarque "Só translúcidos" ou escolha outra família.';
  else if (onde === 'qualquer') resposta.textContent = `Mostrando ${visiveis} pedras.`;
  else {
    let f = `Para ${NOME_USO[onde]}, a ficha recomenda ${acesas} das ${visiveis} pedras.`;
    if (interiores) f += ` ${interiores} ficam de fora pela própria ficha.`;
    // A saída: quais famílias a ficha libera para esse uso (contado das pedras acesas)
    const NOME_FAMILIA = { granitos: 'granitos', marmores: 'mármores', quartzitos: 'quartzitos' };
    const liberadas = [...new Set(itens.filter((li) => !li.hidden && !li.classList.contains('apagada') && li.dataset.externa !== '?').map((li) => NOME_FAMILIA[li.dataset.familia] || li.dataset.familia))];
    if (interiores && liberadas.length) f += ` Para esse uso, vá de ${liberadas.join(' ou ')}.`;
    if (onde === 'bancada') {
      const altas = [...new Set(itens.filter((li) => !li.hidden && li.dataset.manchas === 'Alta').map((li) => NOME_FAMILIA[li.dataset.familia] || li.dataset.familia))];
      if (altas.length) f += ` Menos risco de mancha: ${altas.join(' e ')} (resistência alta na ficha).`;
    }
    if (semFicha) f += ` ${semFicha} ainda sem ficha publicada.`;
    if (onde === 'bancada') f += ' Ordem: da maior para a menor resistência a manchas.';
    resposta.textContent = f;
  }
  document.querySelectorAll('[data-tabela] tbody tr').forEach((tr) => { tr.hidden = (familia !== 'todas' && tr.dataset.familia !== familia) || (translucido && tr.dataset.translucido !== 'sim'); });

  // Endereço acompanha o filtro
  const nq = new URLSearchParams();
  if (familia !== 'todas') nq.set('familia', familia);
  if (onde !== 'qualquer') nq.set('onde', onde);
  if (translucido) nq.set('translucido', 'sim');
  history.replaceState(null, '', `${location.pathname}${nq.toString() ? '?' + nq : ''}${location.hash}`);

  // Animação de troca de lugar (FLIP), curta, e só sem movimento reduzido
  if (movimentoReduzido) return;
  itens.forEach((li) => {
    if (li.hidden) return;
    const a = antes.get(li), b = li.getBoundingClientRect();
    if (!a || !a.width) return;
    const dx = a.left - b.left, dy = a.top - b.top;
    if (!dx && !dy) return;
    li.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.1,1)' });
  });
}
form.addEventListener('change', aplicar);
form.addEventListener('submit', (e) => e.preventDefault());
aplicar();

// Chapas x tabela
document.querySelectorAll('[data-vista]').forEach((b) => b.addEventListener('click', () => {
  const tabela = b.dataset.vista === 'tabela';
  document.querySelectorAll('[data-vista]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  lista.hidden = tabela; document.querySelector('[data-tabela]').hidden = !tabela;
}));

// Janela da ficha: com JS, a ficha abre por cima; sem JS, o link leva à ficha mais abaixo
const janela = document.querySelector('[data-janela]');
const corpo = document.querySelector('[data-janela-corpo]');
document.querySelector('[data-fichas]').classList.add('so-sem-js');
// A ficha original é levada para dentro da janela e volta ao lugar quando fecha (nada duplicado)
let fichaAberta = null, marcador = null;
function devolver() {
  if (fichaAberta && marcador) { marcador.replaceWith(fichaAberta); fichaAberta = null; marcador = null; }
}
function abrir(slug, empurrar = true) {
  const ficha = document.getElementById(slug);
  if (!ficha || !ficha.classList.contains('ficha') || ficha === fichaAberta) return;
  devolver();
  marcador = document.createComment(slug); ficha.before(marcador);
  corpo.replaceChildren(ficha); fichaAberta = ficha;
  if (!janela.open) janela.showModal();
  janela.scrollTop = 0;
  if (empurrar) history.pushState({ ficha: slug }, '', `${location.pathname}${location.search}#${slug}`);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-abre]');
  if (!a) return; e.preventDefault(); abrir(a.dataset.abre);
});
janela.querySelector('[data-fechar]').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
let fechouPeloVoltar = false;
janela.addEventListener('close', () => {
  devolver();
  if (fechouPeloVoltar) { fechouPeloVoltar = false; return; }
  // Fechou pelo botão ou Esc: desfaz a entrada que a ficha criou no histórico
  if (history.state && history.state.ficha) history.back();
  else history.replaceState(null, '', `${location.pathname}${location.search}`);
});
// Voltar do navegador: fecha a ficha em vez de sair de Pedras; avançar reabre
addEventListener('popstate', () => {
  if (location.hash.length > 1) abrir(location.hash.slice(1), false);
  else if (janela.open) { fechouPeloVoltar = true; janela.close(); }
});
if (location.hash.length > 1) abrir(location.hash.slice(1), false);

// A luz atravessa a pedra: a rolagem acende a bancada de Cintilante; o botão liga o filtro dos translúcidos
const luz = document.querySelector('[data-luz]');
if (luz) {
  if (!movimentoReduzido) iniciarLuz(luz);
  ligarBotaoTranslucidos(luz.querySelector('[data-ver-translucidos]'), form);
}
