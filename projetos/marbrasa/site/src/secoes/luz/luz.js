// Pedras · a luz atravessa a pedra. A rolagem dentro da seção (0 a 1) vira a luz de trás da bancada.
// A luz acende entre 20% e 70% da rolagem; antes e depois fica parada (dá tempo de ler).
// O botão "Ver os translúcidos" liga o filtro "Só translúcidos" do catálogo e leva até ele.
export function iniciarLuz(secao) {
  const palco = secao.querySelector('.luz__palco');
  let pedido = 0;
  const medir = () => {
    pedido = 0;
    const r = secao.getBoundingClientRect();
    const curso = Math.max(1, r.height - innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / curso));
    const luz = Math.min(1, Math.max(0, (p - 0.2) / 0.5));
    palco.style.setProperty('--p-luz', (luz * luz * (3 - 2 * luz)).toFixed(3));   // curva suave nas pontas
  };
  addEventListener('scroll', () => { if (!pedido) pedido = requestAnimationFrame(medir); }, { passive: true });
  addEventListener('resize', medir);
  medir();
}

export function ligarBotaoTranslucidos(botao, form) {
  if (!botao || !form) return;
  botao.addEventListener('click', (e) => {
    const caixa = form.querySelector('input[name="translucido"]');
    if (!caixa) return;
    e.preventDefault();
    caixa.checked = true;
    caixa.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('catalogo').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
