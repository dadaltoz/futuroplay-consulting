// Serraria: as três famílias de pedra entram na rolagem como blocos.
// Para cada bloco, nesta ordem: o fio diamantado desce cortando (revela a chapa fosca),
// o polimento acende a cor (a foto polida aparece por cima da fosca), a luz varre e o texto entra.
// Um bloco por vez, com o palco preso. Sem JS ou com movimento reduzido nada disso roda:
// os blocos ficam um embaixo do outro, já polidos.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './serraria.css';

gsap.registerPlugin(ScrollTrigger);

export function iniciarSerraria(palco) {
  const blocos = [...palco.querySelectorAll('[data-bloco]')];
  const barras = [...palco.querySelectorAll('.serraria__regua li')];
  if (!blocos.length) return;
  palco.classList.add('em-palco');

  // Estado inicial: bloco ainda bruto (fechado), sem polimento, texto fora
  blocos.forEach((b) => {
    gsap.set(b, { clipPath: 'inset(0% 0% 100% 0%)' });
    gsap.set(b.querySelector('.bloco__polida'), { opacity: 0 });
    gsap.set(b.querySelectorAll('.bloco__texto > *, .bloco__legenda'), { opacity: 0, y: 28 });
  });

  const linha = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: palco, start: 'top top', end: () => `+=${innerHeight * (blocos.length * 1.35)}`,
      pin: true, pinType: 'transform', scrub: 0.6, // transform: prender a tela sem pulo de layout (CLS)
      anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (st) => {
        const total = blocos.length * 1.35 + 0.3; const pos = st.progress * total;
        const atual = Math.max(0, Math.min(blocos.length - 1, Math.floor(pos / 1.35)));
        barras.forEach((li, i) => li.classList.toggle('acesa', i === atual));
      },
    },
  });

  blocos.forEach((b, i) => {
    const fio = b.querySelector('.bloco__fio');
    const polida = b.querySelector('.bloco__polida');
    const luz = b.querySelector('.bloco__luz');
    const textos = b.querySelectorAll('.bloco__texto > *, .bloco__legenda');
    const t = i * 1.35; // cada bloco ocupa 1,35 "telas" de rolagem
    // O texto do bloco anterior sai antes do corte novo
    if (i > 0) linha.to(blocos[i - 1].querySelectorAll('.bloco__texto > *, .bloco__legenda'), { opacity: 0, y: -16, duration: 0.15, stagger: 0.02 }, t - 0.05);
    // 1. Corte: o fio desce e o bloco abre junto com ele
    linha.set(fio, { opacity: 1 }, t)
      .fromTo(b, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power1.inOut' }, t)
      .fromTo(fio, { y: 0 }, { y: () => b.offsetHeight, duration: 0.5, ease: 'power1.inOut' }, t) // transform, não top
      .to(fio, { opacity: 0, duration: 0.05 }, t + 0.5)
    // 2. Polimento: a cor acende
      .to(polida, { opacity: 1, duration: 0.35, ease: 'power2.out' }, t + 0.5)
    // 3. A luz varre a chapa polida
      .fromTo(luz, { xPercent: -120, opacity: 0 }, { xPercent: 300, opacity: 1, duration: 0.4, ease: 'power1.inOut' }, t + 0.62)
    // 4. O texto entra
      .to(textos, { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out' }, t + 0.75);
  });
  // Folga no fim: o último bloco fica parado um instante antes de soltar o palco
  linha.to({}, { duration: 0.3 });

  return ScrollTrigger;
}
