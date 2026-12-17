// Aplicada: a foto começa bem de perto (só a pedra na frente da ilha, igual à chapa do tear)
// e recua conforme a rolagem até mostrar a cozinha inteira. Depois entra o texto.
// Palco preso por CSS (sticky): nada é empurrado, então a tela não "pula".
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function iniciarAplicada(secao) {
  const foto = secao.querySelector('.aplicada__foto img');
  const texto = secao.querySelectorAll('.aplicada__texto > *, .aplicada__nota');
  const linha = gsap.timeline({
    scrollTrigger: { trigger: secao, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  linha.fromTo(foto, { scale: 2.6 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0)
       .fromTo(texto, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.25 }, 0.72);
  return linha.scrollTrigger;
}
