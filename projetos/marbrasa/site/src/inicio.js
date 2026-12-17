// Início: tear + rolagem macia (Lenis) só quando o movimento não está reduzido.
import { movimentoReduzido } from './comum/comum.js';
import './estilo/inicio.css';
import { iniciarTear } from './secoes/tear/tear.js';
import { iniciarSerraria } from './secoes/serraria/serraria.js';
import './secoes/serraria/serraria.css';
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
  // Serraria: as famílias cortadas e polidas na rolagem (a rolagem macia avisa o ScrollTrigger)
  lenis.on('scroll', ScrollTrigger.update);
  // Aplicada: a chapa do tear recua até virar a ilha da cozinha
  const aplicada = document.querySelector('[data-aplicada]');
  if (aplicada) iniciarAplicada(aplicada);
  const serraria = document.querySelector('[data-serraria]');
  if (serraria) iniciarSerraria(serraria);
}
