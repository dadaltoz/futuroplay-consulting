// Início: tear + rolagem macia (Lenis) só quando o movimento não está reduzido.
import { movimentoReduzido } from './comum/comum.js';
import './estilo/inicio.css';
import { iniciarTear } from './secoes/tear/tear.js';
import { iniciarEscolher } from './secoes/escolher/escolher.js';
import './secoes/escolher/escolher.css';
import { iniciarBloco } from './secoes/bloco/bloco.js';
import './secoes/bloco/bloco.css';
import { iniciarAplicada } from './secoes/aplicada/aplicada.js';
import './secoes/aplicada/aplicada.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const tear = document.querySelector('[data-tear]');
if (tear) iniciarTear(tear);

// Topo transparente sobre a chapa; ganha fundo quando a pessoa desce
const topo = document.querySelector('[data-topo]');
const ajustarTopo = () => topo.classList.toggle('transparente', scrollY < innerHeight * 0.5);
ajustarTopo(); addEventListener('scroll', ajustarTopo, { passive: true });

if (!movimentoReduzido) {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  const passo = (t) => { lenis.raf(t); requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
  // A rolagem macia avisa o ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  // O bloco: a abertura (o bloco é cortado, abre em chapas e a da frente vira a chapa do tear)
  const bloco = document.querySelector('[data-bloco-abre]');
  if (bloco) iniciarBloco(bloco);
  // Aplicada: a chapa do tear recua até virar a ilha da cozinha
  const aplicada = document.querySelector('[data-aplicada]');
  if (aplicada) iniciarAplicada(aplicada);
  // Escolher: o fim do Início é a escolha; a chapa da frente pinta o fundo
  const escolher = document.querySelector('[data-escolher]');
  if (escolher) iniciarEscolher(escolher);
}
