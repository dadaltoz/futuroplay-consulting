// O bloco: a abertura do Início (regra 9 da skill site-de-outro-mundo).
// Uma linha do tempo presa à rolagem, em quatro tempos:
//   0,00–0,15  o bloco inteiro, parado, com o título
//   0,15–0,42  os fios descem sobre a face do bloco (o beneficiamento, feito em código)
//   0,42–0,60  o bloco aberto em chapas assenta (a segunda foto), com as legendas
//   0,62–1,00  a câmera entra na chapa da frente (até 2,2x; a foto gerada tem 1672 px) e, a partir
//              de 0,80, a chapa real entra por cima; no fim fica a
//              mesma chapa fosca que abre o tear, logo abaixo, sem emenda.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function iniciarBloco(secao) {
  const q = (s) => secao.querySelector(s);
  const [inteiro, aberto, chapa, texto, sombra] = ['.bloco-abre__inteiro', '.bloco-abre__aberto', '.bloco-abre__chapa', '.bloco-abre__texto', '.bloco-abre__sombra'].map(q);
  const legendas = secao.querySelectorAll('.bloco-abre__legenda');
  const fios = q('.bloco-abre__fios');
  for (let i = 1; i <= 6; i++) {                    // seis fios, espaçados na face do bloco
    const f = document.createElement('i'); f.style.left = `${(i / 7) * 100}%`; fios.append(f);
  }
  const palco = q('.bloco-abre__palco');
  const origem = secao.dataset.frente || '63% 56%';  // o centro da chapa da frente na foto aberta

  const linha = gsap.timeline({ scrollTrigger: { trigger: secao, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
  linha
    .to(fios.children, { scaleY: 1, ease: 'none', duration: .27, stagger: .02 }, .15)
    .to(aberto, { opacity: 1, duration: .14, ease: 'power1.inOut' }, .42)
    .to(fios, { opacity: 0, duration: .06 }, .46)
    .to(inteiro, { opacity: 0, duration: .1 }, .5)
    .to(texto, { opacity: 0, y: -24, duration: .12 }, .46)
    .to(legendas, { opacity: 1, duration: .08, stagger: .04 }, .5)
    .to(legendas, { opacity: 0, duration: .06 }, .66)
    .fromTo([inteiro, aberto], { scale: 1, transformOrigin: origem }, { scale: 2.2, ease: 'power2.in', duration: .34 }, .62)
    .to(sombra, { opacity: 0, duration: .2 }, .62)
    .to(chapa, { opacity: 1, duration: .12, ease: 'power1.in' }, .8);
  return linha.scrollTrigger;
}
