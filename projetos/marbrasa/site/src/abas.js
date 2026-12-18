// Abas internas (Pedreiras, Marmoraria, A Marbrasa, Contato): movimento nível 1.
import './comum/comum.js';
import './estilo/inicio.css';   // cabeça de seção, seta
import './estilo/abas.css';
import './secoes/escada/escada.css';
import { iniciarEscada } from './secoes/escada/escada.js';
import { movimentoReduzido } from './comum/comum.js';

// Marmoraria · degrau por degrau (só na aba que tem a seção, e só com movimento)
const escada = document.querySelector('[data-escada]');
if (escada && !movimentoReduzido) iniciarEscada(escada);

// Obras recentes: passar pelo nome troca a foto da vitrine (no celular, as fotos ficam na lista)
const obras = document.querySelector('[data-obras]');
if (obras) {
  const vitrine = obras.querySelector('[data-vitrine]');
  const botoes = [...obras.querySelectorAll('[data-obra]')];
  const mostrar = (b) => {
    botoes.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const img = b.parentElement.querySelector('img').cloneNode();
    img.loading = 'eager'; img.alt = '';
    vitrine.replaceChildren(img);
  };
  botoes.forEach((b) => { b.addEventListener('mouseenter', () => mostrar(b)); b.addEventListener('focus', () => mostrar(b)); b.addEventListener('click', () => mostrar(b)); });
  mostrar(botoes.find((b) => b.getAttribute('aria-pressed') === 'true') || botoes[0]);
}
