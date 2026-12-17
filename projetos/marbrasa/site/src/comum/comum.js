// O que toda aba faz: marca que tem JS, abre a gaveta do celular, esconde o topo ao descer,
// e faz as imagens surgirem ao entrar na tela. Sem JS, tudo já está visível.
import '../estilo/base.css';
import '../estilo/topo.css';
import '../estilo/toque.css';
import { iniciarToque } from './toque.js';

document.documentElement.classList.add('js');
iniciarToque();
export const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gaveta de abas (celular)
const botao = document.querySelector('[data-abrir-menu]');
const gaveta = document.querySelector('[data-gaveta]');
// No celular, o botão Abas fica embaixo, no alcance do polegar, e aciona o mesmo menu
const abasDeBaixo = document.querySelector('[data-polegar-abas]');
if (abasDeBaixo && botao) abasDeBaixo.addEventListener('click', () => { botao.click(); abasDeBaixo.setAttribute('aria-expanded', botao.getAttribute('aria-expanded')); });
if (botao && gaveta) {
  const topo = document.querySelector('[data-topo]');
  const fechar = () => { gaveta.hidden = true; botao.setAttribute('aria-expanded', 'false'); topo.classList.remove('com-gaveta'); document.body.style.overflow = ''; };
  botao.addEventListener('click', () => {
    if (!gaveta.hidden) return fechar();
    gaveta.hidden = false; botao.setAttribute('aria-expanded', 'true'); topo.classList.add('com-gaveta');
    document.body.style.overflow = 'hidden'; gaveta.querySelector('a')?.focus();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !gaveta.hidden) { fechar(); botao.focus(); } });
}

// Topo: some quando a pessoa desce, volta quando sobe
const topo = document.querySelector('[data-topo]');
let ultimo = scrollY;
addEventListener('scroll', () => {
  if (!topo || topo.classList.contains('com-gaveta')) return;
  const y = scrollY;
  topo.classList.toggle('escondido', y > 240 && y > ultimo);
  ultimo = y;
}, { passive: true });

// Surgir ao entrar
const surge = document.querySelectorAll('.surge');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((itens) => itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add('dentro'); io.unobserve(i.target); } }), { rootMargin: '0px 0px -8% 0px' });
  surge.forEach((s) => io.observe(s));
} else surge.forEach((s) => s.classList.add('dentro'));

// Monta srcset a partir dos dados de imagem gerados pelo script de fotos
export function fonte(img, larguraPadrao) {
  const ws = img.larguras;
  const w = ws.find((x) => x >= larguraPadrao) || ws[ws.length - 1];
  return { src: `/img/${img.arq}-${w}.webp`, srcset: ws.map((x) => `/img/${img.arq}-${x}.webp ${x}w`).join(', '), width: img.w, height: img.h };
}
