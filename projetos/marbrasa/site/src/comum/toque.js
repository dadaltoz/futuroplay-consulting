// Toque: passa a posição do mouse para a chapa (variáveis --x e --y), e o CSS acende a luz ali.
// Só em aparelho com mouse e sem movimento reduzido. No dedo, nada muda.
export function iniciarToque() {
  if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const alvo = e.target.closest && e.target.closest('.cavalete__chapa, .chapa a');
    if (!alvo) return;
    const img = alvo.querySelector('img'); if (!img) return;
    const r = img.getBoundingClientRect();
    alvo.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    alvo.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, { passive: true });
}
