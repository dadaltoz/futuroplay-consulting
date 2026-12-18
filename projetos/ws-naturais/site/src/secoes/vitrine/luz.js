// A VITRINE PEGA A LUZ (ideia 9).
// O mouse sobre o pacote inclina a embalagem de leve, como quem pega o pacote na prateleira;
// uma faixa de luz atravessa o filme plástico UMA vez por entrada (a máscara é a própria foto do pacote,
// então a luz nunca passa fora da embalagem). A gota de cor atrás "respira" e a sombra no chão encolhe
// quando o pacote sobe. No celular (sem mouse), a luz passa uma vez quando o pacote aparece na tela.
// Com movimento reduzido, nada disso liga.

const INCLINACAO_MAXIMA = 9; // graus: mais que isso o pacote parece de papelão

export function ligarLuzDaVitrine(pacotes) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const temMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // a luz passa uma vez; o fim da animação tira a classe para poder passar de novo na próxima entrada
  const passarLuz = (pacote) => {
    const luz = pacote.querySelector('.vitrine__luz');
    if (!luz || luz.classList.contains('passa')) return;
    luz.classList.add('passa');
  };
  pacotes.forEach((pacote) => {
    const luz = pacote.querySelector('.vitrine__luz');
    luz?.addEventListener('animationend', () => luz.classList.remove('passa'));
  });

  if (!temMouse) {
    // celular: a luz atravessa cada pacote uma vez, quando ele entra na tela
    const vigia = new IntersectionObserver((entradas) => {
      for (const ent of entradas) {
        if (!ent.isIntersecting) continue;
        passarLuz(ent.target);
        vigia.unobserve(ent.target);
      }
    }, { threshold: 0.6 });
    pacotes.forEach((p) => vigia.observe(p));
    return;
  }

  pacotes.forEach((pacote) => {
    const janela = pacote.closest('.vitrine__janela');
    janela.addEventListener('pointerenter', () => passarLuz(pacote));
    janela.addEventListener('pointermove', (ev) => {
      const r = pacote.getBoundingClientRect();
      const limitar = (v) => Math.max(-0.5, Math.min(0.5, v));
      const x = limitar((ev.clientX - r.left) / r.width - 0.5);   // -0,5 a 0,5 (a janela é maior que o pacote)
      const y = limitar((ev.clientY - r.top) / r.height - 0.5);
      janela.style.setProperty('--incl-y', `${(x * 2 * INCLINACAO_MAXIMA).toFixed(2)}deg`);
      janela.style.setProperty('--incl-x', `${(-y * 2 * INCLINACAO_MAXIMA * 0.6).toFixed(2)}deg`);
    });
    janela.addEventListener('pointerleave', () => {
      janela.style.removeProperty('--incl-y');
      janela.style.removeProperty('--incl-x');
    });
  });
}
