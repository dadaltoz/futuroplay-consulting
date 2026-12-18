// ============================================================================
// O TEAR · peça-assinatura do Início
// A chapa de Forest Wave começa fosca (a mesma foto, sem brilho: é o que o
// polimento tira). As 17 barras do símbolo da Marbrasa descem como as lâminas
// do tear e deixam o próprio símbolo polido na pedra. Depois, a pessoa pole o
// resto com o mouse ou o dedo. Sem JS: a chapa aparece polida e pronto.
// Ajuste fino ao vivo: abra a página com ?ajuste no endereço.
// ============================================================================
import { gsap } from 'gsap';

// Geometria medida do símbolo (arquivo ico-marbrasa.png, 512 px): posição x de
// cada barra, largura e as duas alturas que se alternam. NUNCA redesenhar.
const SIMBOLO = {
  x: [18, 47, 76, 104, 133, 161, 190, 218, 247, 276, 304, 333, 361, 390, 418, 447, 475],
  largura: 18.5,
  baixa: [167, 395],   // 1ª, 3ª, 5ª… barra
  alta: [99, 330],     // 2ª, 4ª, 6ª… barra
  inicio: 18, fim: 493.5, topo: 99, base: 395,
};

// Valores do movimento. O painel ?ajuste muda estes números ao vivo.
const AJUSTE = { queda: 0.85, intervalo: 0.035, sumir: 0.3, pincel: 70, brilho: 0.16 };

export function iniciarTear(secao) {
  const tela = secao.querySelector('[data-tela]');
  const imgPolida = secao.querySelector('[data-polido]');
  const caixaLaminas = secao.querySelector('[data-laminas]');
  const medidor = secao.querySelector('[data-medidor]');
  const porcento = secao.querySelector('[data-porcento]');
  const acabamento = secao.querySelector('[data-acabamento]');
  const botaoTudo = secao.querySelector('[data-polir-tudo]');
  const dica = secao.querySelector('[data-dica]');
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = tela.getContext('2d');
  const mascara = document.createElement('canvas');   // branco = polido
  const mctx = mascara.getContext('2d');
  const amostra = document.createElement('canvas');   // miniatura para medir o polido
  amostra.width = 48; amostra.height = 27;
  const actx = amostra.getContext('2d', { willReadFrequently: true });

  let L = 0, A = 0, dpr = 1;            // largura e altura da seção em px CSS
  let barras = [];                       // retângulos das 17 barras na tela
  let sujo = true, brilhoX = -1, pronto = false, liberado = false, ultimo = null;

  // Onde as barras ficam na tela de agora (recalcula a cada mudança de tamanho)
  function medir() {
    const r = secao.getBoundingClientRect();
    const novaL = Math.round(r.width), novaA = Math.round(r.height);
    const antiga = L ? (() => { const c = document.createElement('canvas'); c.width = mascara.width; c.height = mascara.height; c.getContext('2d').drawImage(mascara, 0, 0); return c; })() : null;
    L = novaL; A = novaA; dpr = Math.min(devicePixelRatio || 1, 1.5);
    tela.width = Math.round(L * dpr); tela.height = Math.round(A * dpr);
    mascara.width = Math.round(L / 2); mascara.height = Math.round(A / 2);
    if (antiga) mctx.drawImage(antiga, 0, 0, mascara.width, mascara.height);
    const celular = L < 700;
    const margem = L * (celular ? 0.06 : 0.07);
    const escalaX = (L - 2 * margem) / (SIMBOLO.fim - SIMBOLO.inicio);
    const [y0, y1] = celular ? [0.27, 0.58] : [0.13, 0.5];   // faixa vertical do símbolo na chapa
    const escalaY = (A * (y1 - y0)) / (SIMBOLO.base - SIMBOLO.topo);
    barras = SIMBOLO.x.map((x, i) => {
      const [t, b] = i % 2 === 0 ? SIMBOLO.baixa : SIMBOLO.alta;
      return { x: margem + (x - SIMBOLO.inicio) * escalaX, l: SIMBOLO.largura * escalaX, topo: A * y0 + (t - SIMBOLO.topo) * escalaY, base: A * y0 + (b - SIMBOLO.topo) * escalaY };
    });
    sujo = true;
  }

  // Pinta na máscara a parte polida da barra i, do topo dela até "ate"
  function polirFaixa(i, ate) {
    const b = barras[i]; const fim = Math.min(ate, b.base);
    if (fim <= b.topo) return;
    mctx.fillStyle = '#fff';
    mctx.fillRect(b.x / 2, b.topo / 2, b.l / 2, (fim - b.topo) / 2);
    sujo = true;
  }

  // Imagem "cobrindo" a área, igual ao object-fit: cover
  function desenharCobrindo(img) {
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = Math.max(L / iw, A / ih); const w = iw * s, h = ih * s;
    ctx.drawImage(img, (L - w) / 2, (A - h) / 2, w, h);
  }

  function desenhar() {
    if (sujo && imgPolida.complete && imgPolida.naturalWidth) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, L, A);
      ctx.drawImage(mascara, 0, 0, L, A);
      ctx.globalCompositeOperation = 'source-in';
      desenharCobrindo(imgPolida);
      if (brilhoX >= 0 && !reduzido) {   // a luz que varre só o que está polido
        ctx.globalCompositeOperation = 'source-atop';
        const x = brilhoX * (L * 1.6) - L * 0.3;
        const g = ctx.createLinearGradient(x - L * 0.18, 0, x + L * 0.18, A * 0.3);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${AJUSTE.brilho})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, L, A);
      }
      ctx.globalCompositeOperation = 'source-over';
      sujo = false;
    }
    requestAnimationFrame(desenhar);
  }

  function varrerBrilho(duracao) {
    if (reduzido) return;
    const o = { x: 0 };
    gsap.to(o, { x: 1, duration: duracao, ease: 'power1.inOut', onUpdate: () => { brilhoX = o.x; sujo = true; }, onComplete: () => { brilhoX = -1; sujo = true; } });
  }

  // Quanto da chapa já está polido (0 a 1)
  function medirPolido() {
    actx.clearRect(0, 0, 48, 27); actx.drawImage(mascara, 0, 0, 48, 27);
    const d = actx.getImageData(0, 0, 48, 27).data; let soma = 0;
    for (let k = 3; k < d.length; k += 4) soma += d[k];
    return soma / (255 * 48 * 27);
  }
  let medindo = 0;
  function atualizarMedidor() {
    if (pronto || medindo) return;
    medindo = setTimeout(() => {
      medindo = 0; const p = medirPolido();
      medidor.querySelector('i').style.setProperty('--polido', p.toFixed(3));
      porcento.textContent = `${Math.round(p * 100)} %`;
      if (p > 0.9) terminar();
    }, 200);
  }

  function terminar() {
    if (pronto) return; pronto = true;
    mctx.fillStyle = '#fff'; mctx.fillRect(0, 0, mascara.width, mascara.height); sujo = true;
    medidor.querySelector('i').style.setProperty('--polido', '1'); porcento.textContent = '100 %';
    acabamento.innerHTML = 'Acabamento: <b>polido</b>';
    secao.classList.add('pronto'); botaoTudo.hidden = true;
    dica.innerHTML = 'Polida. <a class="seta" href="/pedras.html#forest-wave">Ver a ficha do Forest Wave</a>';
    varrerBrilho(1.2);
  }

  // A mão que pole: pincel macio, ligando os pontos para não falhar
  function pincel(x, y) {
    const r = AJUSTE.pincel * (L < 700 ? 0.8 : 1) / 2;
    const passos = ultimo ? Math.ceil(Math.hypot(x - ultimo.x, y - ultimo.y) / (r * 0.5)) : 1;
    for (let s = 1; s <= passos; s++) {
      const px = ultimo ? ultimo.x + ((x - ultimo.x) * s) / passos : x;
      const py = ultimo ? ultimo.y + ((y - ultimo.y) * s) / passos : y;
      const g = mctx.createRadialGradient(px / 2, py / 2, 0, px / 2, py / 2, r);
      g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      mctx.fillStyle = g; mctx.beginPath(); mctx.arc(px / 2, py / 2, r, 0, Math.PI * 2); mctx.fill();
    }
    ultimo = { x, y }; sujo = true; atualizarMedidor();
  }
  const pos = (e) => { const r = tela.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let tocando = false;
  tela.addEventListener('pointerdown', (e) => { tocando = true; ultimo = null; if (liberado) pincel(...pos(e)); });
  addEventListener('pointerup', () => { tocando = false; ultimo = null; });
  tela.addEventListener('pointerleave', () => { ultimo = null; });
  tela.addEventListener('pointermove', (e) => {
    if (!liberado || pronto) return;
    if (e.pointerType !== 'mouse' && !tocando) return;
    pincel(...pos(e));
  });

  // Botão: a politriz passa na chapa inteira, da esquerda para a direita
  botaoTudo.addEventListener('click', () => {
    const o = { t: 0 };
    if (reduzido) return terminar();
    gsap.to(o, { t: 1, duration: 1.1, ease: 'power2.inOut', onUpdate: () => {
      mctx.fillStyle = '#fff'; mctx.fillRect(0, 0, (mascara.width + 40) * o.t, mascara.height); sujo = true;
    }, onComplete: terminar });
  });

  function liberar() {
    liberado = true;
    caixaLaminas.innerHTML = '';
    medidor.hidden = false; botaoTudo.hidden = false; dica.hidden = false;
    acabamento.innerHTML = 'Acabamento: <b>levigado</b> → <b>polido</b>';
    atualizarMedidor();
  }

  // A abertura: as lâminas descem e deixam o símbolo polido (até 1,8 s, pula com clique)
  let linha = null;
  function abertura() {
    acabamento.innerHTML = 'Acabamento: <b>levigado</b>';
    mctx.clearRect(0, 0, mascara.width, mascara.height);
    if (reduzido) { barras.forEach((_, i) => polirFaixa(i, Infinity)); return liberar(); }
    caixaLaminas.innerHTML = barras.map(() => '<i></i>').join('');
    const laminas = [...caixaLaminas.children];
    linha = gsap.timeline({ onComplete: () => { varrerBrilho(0.9); liberar(); } });
    barras.forEach((b, i) => {
      const el = laminas[i]; const h = b.base - b.topo; const o = { p: 0 };
      Object.assign(el.style, { left: `${b.x}px`, width: `${b.l}px`, height: `${h}px` });
      const y0 = -(h + 40), y1 = b.topo;
      el.style.transform = `translateY(${y0}px)`;
      linha.to(o, { p: 1, duration: AJUSTE.queda, ease: 'expo.in', onUpdate: () => {
        const y = y0 + (y1 - y0) * o.p; el.style.transform = `translateY(${y}px)`; polirFaixa(i, y + h);
      } }, i * AJUSTE.intervalo);
      linha.to(el, { opacity: 0, duration: AJUSTE.sumir, ease: 'power1.out' }, i * AJUSTE.intervalo + AJUSTE.queda);
    });
  }
  // Pular a abertura: um clique ou uma tecla
  const pular = () => { if (linha && linha.progress() < 1) linha.progress(1); };
  secao.addEventListener('click', pular);
  addEventListener('keydown', pular, { once: true });

  let espera;
  addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(medir, 120); });

  // Começa quando a foto polida estiver pronta
  const comecar = () => { medir(); abertura(); requestAnimationFrame(desenhar); };
  const quandoPronta = () => (imgPolida.decode ? imgPolida.decode() : Promise.resolve()).then(comecar, comecar);
  // Se o tear não é a primeira seção (o bloco vem antes), as lâminas só descem quando ele aparece
  if (secao.previousElementSibling) {
    const olho = new IntersectionObserver(([v]) => { if (v.isIntersecting) { olho.disconnect(); quandoPronta(); } }, { threshold: 0.45 });
    olho.observe(secao);
  } else quandoPronta();

  // Painel ?ajuste: o Lucas afina o ritmo olhando
  if (new URLSearchParams(location.search).has('ajuste')) painelDeAjuste(() => { pronto = false; liberado = false; secao.classList.remove('pronto'); abertura(); });
}

function painelDeAjuste(repetir) {
  const campos = [
    ['queda', 'Queda das lâminas (s)', 0.3, 1.6, 0.05],
    ['intervalo', 'Intervalo entre lâminas (s)', 0, 0.12, 0.005],
    ['sumir', 'Lâmina some em (s)', 0.1, 0.8, 0.05],
    ['pincel', 'Tamanho do pincel (px)', 30, 160, 5],
    ['brilho', 'Força da luz que varre', 0, 0.4, 0.01],
  ];
  const caixa = document.createElement('div');
  caixa.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:99;background:#fff;color:#141416;padding:12px 14px;font:13px/1.4 system-ui;border:1px solid #ccc;width:240px';
  caixa.innerHTML = '<b>Ajuste do tear</b>' + campos.map(([k, rot, min, max, p]) => `<label style="display:block;margin-top:8px">${rot}: <span data-v="${k}">${AJUSTE[k]}</span><input type="range" min="${min}" max="${max}" step="${p}" value="${AJUSTE[k]}" data-k="${k}" style="width:100%"></label>`).join('') + '<button type="button" style="margin-top:10px">Repetir a abertura</button>';
  caixa.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; AJUSTE[k] = +e.target.value; caixa.querySelector(`[data-v="${k}"]`).textContent = e.target.value; });
  caixa.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); repetir(); });
  document.body.appendChild(caixa);
}
