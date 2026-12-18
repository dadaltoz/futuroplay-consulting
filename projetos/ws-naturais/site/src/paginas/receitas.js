// Aba Receitas: o palco à esquerda mostra o pacote que a receita leva e toma a cor dele (REPINTAR).
import { repintar, movimentoReduzido } from '../comum/comum.js';
import '../estilo/paginas.css';
import produtos from '../dados/produtos.json';

const palco = document.querySelector('[data-palco-receita]');
const legenda = document.querySelector('[data-palco-legenda]');
const itens = [...document.querySelectorAll('.receitas__item')];
const nomes = Object.fromEntries(produtos.map((p) => [p.slug, p.nomeCompleto]));

function mostrar(item) {
  const slug = item.dataset.pacote;
  palco.querySelectorAll('[data-pacote-palco]').forEach((img) => {
    const ativo = img.dataset.pacotePalco === slug;
    img.classList.toggle('ativo', ativo);
    if (ativo) img.loading = 'eager';
  });
  repintar(palco, item.dataset.cor);
  legenda.textContent = `Leva ${nomes[slug]}`;
}
if (palco && itens.length) {
  mostrar(itens[0]);
  // A receita que está no meio da tela manda no palco
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && mostrar(e.target)), { rootMargin: '-45% 0px -45% 0px' });
  itens.forEach((i) => { io.observe(i); i.addEventListener('mouseenter', () => !movimentoReduzido && mostrar(i)); });
}
