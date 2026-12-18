// Marmoraria · degrau por degrau. Cria uma faixa da foto por degrau (as alturas são as quinas dos degraus,
// medidas na foto, de baixo para cima, em % da altura) e faz cada uma subir e assentar com a rolagem.
// Se trocar a foto, meça as quinas de novo e troque a lista QUINAS.
const QUINAS = [74.4, 60.4, 50.8, 43, 36.9, 32.6, 28.7, 25.5, 22.8, 20.5, 18.5, 16.8, 15.5, 14.1, 0];   // a última faixa vai até o topo
export function iniciarEscada(secao) {
  const mapa = secao.querySelector('.escada__mapa');
  const modelo = mapa.querySelector('img');
  const faixas = [];
  let ate = 100;
  QUINAS.forEach((de) => {
    const f = modelo.cloneNode(); f.alt = ''; f.className = 'escada__faixa'; f.setAttribute('aria-hidden', 'true');
    f.style.setProperty('--de', `${de}%`); f.style.setProperty('--ate', `${ate}%`);
    mapa.append(f); faixas.push(f); ate = de;
  });
  modelo.style.visibility = 'hidden';       // a foto inteira fica só para leitor de tela e sem JS
  let pedido = 0;
  const medir = () => {
    pedido = 0;
    const r = secao.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    // o primeiro degrau já está no chão quando a seção chega; os outros chegam até 75% da rolagem,
    // um depois do outro, cada um em 9% dela
    faixas.forEach((f, i) => {
      const inicio = -0.09 + (i / faixas.length) * 0.75;
      const t = Math.min(1, Math.max(0, (p - inicio) / 0.09));
      f.style.setProperty('--t', (1 - (1 - t) ** 3).toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!pedido) pedido = requestAnimationFrame(medir); }, { passive: true });
  addEventListener('resize', medir);
  medir();
}
