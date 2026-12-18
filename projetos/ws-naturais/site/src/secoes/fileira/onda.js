// A COR QUE ENCHE: na troca de sabor da fileira, a cor da embalagem nova sobe pela tela como iogurte num copo.
// A borda ondula e tem um brilho de superfície; a onda balança e assenta. No fim, o fundo da seção passa a ser
// a cor nova (repintar) e a onda some sem emenda.
// Com movimento reduzido, quem chama não usa a onda: a cor troca direto.

const DURACAO = 760;   // ms para a cor encher a tela

export function criarOnda(palco) {
  const tela = document.createElement('canvas');
  tela.className = 'fileira__onda';
  tela.setAttribute('aria-hidden', 'true');
  palco.prepend(tela);
  const ctx = tela.getContext('2d');
  let atual = null;   // { cor, inicio, terminar }

  function medir() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const r = palco.getBoundingClientRect();
    tela.width = Math.round(r.width * dpr); tela.height = Math.round(r.height * dpr);
    tela.style.width = r.width + 'px'; tela.style.height = r.height + 'px';
    return { w: r.width, h: r.height, dpr };
  }

  function quadro(agora) {
    if (!atual) return;
    const { w, h, dpr } = atual.medida;
    const t = Math.min(1, (agora - atual.inicio) / DURACAO);
    const sobe = 1 - (1 - t) ** 3;                         // começa rápido e chega devagar, como líquido
    const nivel = h * (1 - sobe) - 40 * (1 - sobe);         // passa um pouco do topo para a borda sumir
    const amplitude = Math.min(34, w * 0.025) * (1 - t * 0.85);
    const onda = (x) => nivel + Math.sin(x / w * Math.PI * 2.2 + t * 7) * amplitude + Math.sin(x / w * Math.PI * 5.1 - t * 9) * amplitude * 0.35;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 12) ctx.lineTo(x, onda(x));
    ctx.lineTo(w, h); ctx.closePath();
    ctx.fillStyle = atual.cor; ctx.fill();
    // o brilho da superfície: uma linha clara na borda e um véu claro logo abaixo dela
    ctx.save(); ctx.clip();
    const brilho = ctx.createLinearGradient(0, nivel - amplitude, 0, nivel + 90);
    brilho.addColorStop(0, 'rgba(255,255,255,.20)'); brilho.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = brilho; ctx.fillRect(0, nivel - amplitude - 4, w, 100 + amplitude);
    ctx.restore();
    ctx.beginPath();
    for (let x = 0; x <= w; x += 12) ctx[x ? 'lineTo' : 'moveTo'](x, onda(x));
    ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 2; ctx.stroke();
    if (t < 1) requestAnimationFrame(quadro);
    else terminar();
  }

  function terminar() {
    if (!atual) return;
    const fim = atual.terminar;
    atual = null;
    fim();                                            // o fundo vira a cor nova…
    requestAnimationFrame(() => ctx.clearRect(0, 0, tela.width, tela.height));   // …e a onda some no quadro seguinte
  }

  return {
    // Enche com a cor nova; ao terminar, chama aoTerminar (que repinta a seção). Uma onda nova termina a anterior.
    servir(cor, aoTerminar) {
      terminar();
      atual = { cor, inicio: performance.now(), terminar: aoTerminar, medida: medir() };
      requestAnimationFrame(quadro);
    },
  };
}
