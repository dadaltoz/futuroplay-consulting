// O derrame: a granola sai do pacote do herói, cai, quica e pousa em cima da palavra GRANOLA.
// - Ao abrir: o pacote inclina e derrama uma porção.
// - Um toque (ou clique) no pacote: ele sacode e derrama mais um punhado.
// - Rolar a página faz os pedaços pularem; no computador, o mouse empurra os pedaços.
// - Movimento reduzido: os pedaços aparecem já pousados, parados (a conta roda escondida antes de desenhar).
// Os pedaços são recortes da foto real da embalagem (public/img/pecas/), nunca desenho de código.
// Antes de derramar, o pacote se ABRE: a faixa de cima da foto real (acima do zíper, na linha do "abre fácil")
// rasga e sai voando. É a mesma foto em duas camadas recortadas (clip-path); o rótulo não é redesenhado.

// Altura da linha do rasgo, em fração da foto do pacote: logo acima do zíper, levando a tesoura do "abre fácil"
const LINHA_DO_RASGO = 0.112;

// Linha serrilhada do rasgo, de 0 a 100% da largura (sorteada uma vez por visita)
function linhaRasgada() {
  const pontos = [];
  for (let x = 0; x <= 100; x += 2.5) {
    const y = LINHA_DO_RASGO * 100 + (Math.random() - 0.5) * 1.3 + (x / 100) * 0.4;
    pontos.push([x, y]);
  }
  return pontos;
}

// Monta a camada da faixa (cópia da mesma foto) e corta as duas pela linha do rasgo
function prepararRasgo(botaoPacote) {
  const corpo = botaoPacote.querySelector('img');
  const faixa = corpo.cloneNode();
  faixa.removeAttribute('fetchpriority');
  faixa.className = 'heroi__faixa';
  faixa.alt = '';
  faixa.setAttribute('aria-hidden', 'true');
  botaoPacote.append(faixa);
  const linha = linhaRasgada();
  const txt = (pts) => pts.map(([x, y]) => `${x}% ${y}%`).join(', ');
  // Corpo: da linha do rasgo para baixo. Faixa: da linha para cima.
  // (o corpo passa da borda da foto para a sombra do pacote não ser cortada)
  const y0 = linha[0][1], y1 = linha[linha.length - 1][1];
  const cortarCorpo = `polygon(-30% -30%, 0% -30%, 0% ${y0}%, ${txt(linha)}, 100% ${y1}%, 100% -30%, 130% -30%, 130% 150%, -30% 150%)`;
  const cortarFaixa = `polygon(0% 0%, 100% 0%, ${txt([...linha].reverse())})`;
  return {
    abrir(imediato) {
      corpo.style.clipPath = cortarCorpo;
      faixa.style.clipPath = cortarFaixa;
      botaoPacote.classList.add('aberto');
      botaoPacote.style.setProperty('--rasgo', `${LINHA_DO_RASGO * 100}%`);
      if (imediato) { faixa.remove(); return Promise.resolve(); }
      faixa.classList.add('voando');
      return new Promise((ok) => setTimeout(() => { faixa.remove(); ok(); }, 900));
    },
  };
}

// Cada tipo de pedaço: arquivo, tamanho na tela (px no computador; o celular encolhe) e quanto aparece no sorteio
const PECAS = [
  { arquivo: 'caju', tamanho: 74, peso: 3 },
  { arquivo: 'castanha-do-para', tamanho: 88, peso: 3 },
  { arquivo: 'amendoa', tamanho: 64, peso: 3 },
  { arquivo: 'flocos-de-milho', tamanho: 50, peso: 3 },
  { arquivo: 'flocos-de-milho-2', tamanho: 50, peso: 2 },
  { arquivo: 'aveia-1', tamanho: 30, peso: 4 },
  { arquivo: 'aveia-2', tamanho: 36, peso: 4 },
  { arquivo: 'aveia-3', tamanho: 30, peso: 4 },
  { arquivo: 'aveia-4', tamanho: 40, peso: 4 },
];
const GRAVIDADE = 0.5;        // px por quadro², na escala do computador
const QUIQUE = 0.32;          // quanto da velocidade volta depois de bater no chão
const ATRITO = 0.82;          // o quanto o chão segura o pedaço de lado
const MAXIMO = 70;            // pedaços na tela; acima disso os mais antigos somem
const PORCAO_INICIAL = 24;    // pedaços do derrame ao abrir
const PUNHADO = 10;           // pedaços a cada sacudida

export function iniciarDerrame({ heroi, palavra, botaoPacote, dica, parado }) {
  const rasgo = prepararRasgo(botaoPacote);
  const tela = document.createElement('canvas');
  tela.className = 'heroi__granola';
  tela.setAttribute('aria-hidden', 'true');
  heroi.append(tela);
  const ctx = tela.getContext('2d');

  let largura = 0, altura = 0, escala = 1, dpr = 1;
  let chao = new Float32Array(0);   // altura do chão em cada coluna de pixel (topo das letras ou base do pacote)
  let boca = { x: 0, y: 0 };        // abertura do pacote, de onde a granola sai
  let pecas = [];
  let animando = false;
  let visivel = true;
  let saiPelosLados = false;     // no celular, sim

  // As figuras: cada recorte é carregado uma vez e guardado com um leve halo escuro (dá profundidade sem sombra de lado)
  const figuras = PECAS.map((p) => {
    const img = new Image();
    img.src = `/img/pecas/${p.arquivo}.webp`;
    return { ...p, img, pronta: img.decode().then(() => true).catch(() => false) };
  });
  const sorteio = figuras.flatMap((f) => Array(f.peso).fill(f));

  // ---------------------------------------------------------------- medir o palco
  function medir() {
    const r = heroi.getBoundingClientRect();
    largura = Math.round(r.width); altura = Math.round(r.height);
    dpr = Math.min(2, devicePixelRatio || 1);
    escala = Math.min(1.1, Math.max(0.58, largura / 1440));
    saiPelosLados = largura < 700;
    tela.width = largura * dpr; tela.height = altura * dpr;
    tela.style.width = largura + 'px'; tela.style.height = altura + 'px';
    medirChao(r);
    const p = botaoPacote.getBoundingClientRect();
    boca = { x: p.left - r.left + p.width * 0.62, y: p.top - r.top + p.height * (LINHA_DO_RASGO + 0.01), largura: p.width * 0.6 };
  }

  // O chão é a palavra GRANOLA de verdade: ela é escrita escondida com a mesma fonte, e cada coluna
  // guarda o pixel mais alto da letra. Na faixa do pacote, o chão é a base do pacote (a granola cai na frente dele).
  function medirChao(r) {
    chao = new Float32Array(largura).fill(altura - 4);
    const estilo = getComputedStyle(palavra);
    const caixa = palavra.getBoundingClientRect();
    const rascunho = document.createElement('canvas');
    rascunho.width = largura; rascunho.height = altura;
    const c = rascunho.getContext('2d', { willReadFrequently: true });
    c.font = `${estilo.fontWeight} ${estilo.fontSize} ${estilo.fontFamily}`;
    if ('letterSpacing' in c) c.letterSpacing = estilo.letterSpacing;
    const texto = palavra.textContent.toUpperCase();
    const m = c.measureText(texto);
    const alturaFonte = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
    const base = caixa.top - r.top + (caixa.height - alturaFonte) / 2 + m.fontBoundingBoxAscent;
    const esquerda = caixa.left - r.left + (caixa.width - m.width) / 2;
    c.fillText(texto, esquerda, base);
    const px = c.getImageData(0, 0, largura, altura).data;
    const topoLetra = new Float32Array(largura).fill(Infinity);
    for (let x = 0; x < largura; x++) {
      for (let y = 0; y < altura; y++) {
        if (px[(y * largura + x) * 4 + 3] > 120) { topoLetra[x] = y; break; }
      }
    }
    // Fecha os vãos entre as letras (um pedaço não some entre o G e o R): o chão de cada coluna é o mais alto num raio de 18 px
    const raio = 18;
    for (let x = 0; x < largura; x++) {
      let alto = Infinity;
      for (let k = Math.max(0, x - raio); k <= Math.min(largura - 1, x + raio); k++) alto = Math.min(alto, topoLetra[k]);
      if (alto < Infinity) chao[x] = alto;
    }
    // Na faixa do pacote, a granola desce na frente dele até a base
    const p = botaoPacote.getBoundingClientRect();
    const baseDoPacote = p.bottom - r.top - p.height * 0.03;
    for (let x = Math.max(0, Math.floor(p.left - r.left + p.width * 0.08)); x < Math.min(largura, p.right - r.left - p.width * 0.08); x++) {
      chao[x] = Math.max(chao[x], baseDoPacote);
    }
  }

  const chaoEm = (x) => chao[Math.min(largura - 1, Math.max(0, Math.round(x)))] ?? altura;

  // ---------------------------------------------------------------- criar pedaços
  function soltar(quantos, { forca = 1, lado = 1 } = {}) {
    for (let i = 0; i < quantos; i++) {
      const f = sorteio[Math.floor(Math.random() * sorteio.length)];
      const proporcao = f.img.naturalWidth / f.img.naturalHeight || 1;
      const maior = f.tamanho * escala * (0.85 + Math.random() * 0.3);
      const w = proporcao >= 1 ? maior : maior * proporcao;
      const h = proporcao >= 1 ? maior / proporcao : maior;
      pecas.push({
        f, w, h, r: Math.min(w, h) * 0.5 + Math.abs(w - h) * 0.18,
        x: boca.x + (Math.random() - 0.5) * boca.largura * 0.6,
        y: boca.y + (Math.random() - 0.5) * 10 * escala,
        vx: (lado * (3.2 + Math.random() * 5.6) + (Math.random() - 0.5) * 2) * forca * escala,
        vy: (-5 - Math.random() * 5) * forca * escala,
        giro: Math.random() * Math.PI * 2,
        vgiro: (Math.random() - 0.5) * 0.25,
        dormindo: 0, apagando: 1,
        nasce: i * 2,           // entra em fila (quadros de espera), como um fio de granola saindo do pacote
      });
    }
    // Acima do máximo, os mais antigos vão apagando
    const sobra = pecas.length - MAXIMO;
    for (let i = 0; i < sobra; i++) pecas[i].apagando = Math.min(pecas[i].apagando, 0.99);
    acordar();
  }

  // ---------------------------------------------------------------- um passo da física
  function passo() {
    const g = GRAVIDADE * escala;
    let acordados = 0;
    for (const p of pecas) {
      if (p.nasce > 0) { p.nasce--; acordados++; continue; }
      if (p.apagando < 1) p.apagando -= 0.04;
      if (p.dormindo > 40) continue;
      p.vy += g;
      // Se a coluna seguinte tem chão bem mais alto que o pedaço (a lateral de uma letra), ela é parede: o pedaço volta
      const proximoX = p.x + p.vx;
      if (chaoEm(proximoX) < p.y + p.r * 0.55 - 10 * escala) p.vx = -p.vx * 0.4;
      else p.x = proximoX;
      p.y += p.vy; p.giro += p.vgiro;
      // Laterais do herói: no computador são parede; no celular o pedaço sai da tela
      if (!saiPelosLados) {
        if (p.x < p.r) { p.x = p.r; p.vx = Math.abs(p.vx) * 0.5; }
        if (p.x > largura - p.r) { p.x = largura - p.r; p.vx = -Math.abs(p.vx) * 0.5; }
      } else if (p.x < -80 || p.x > largura + 80) p.apagando = 0;
      // Chão: o topo da letra (ou a base do pacote) naquela coluna
      const piso = chaoEm(p.x);
      if (p.y + p.r * 0.55 > piso) {
        p.y = piso - p.r * 0.55;
        if (p.vy > 0) p.vy = -p.vy * QUIQUE;
        p.vx *= ATRITO;
        // Ladeira: na curva do O ou na ponta do A, o pedaço escorrega para o lado mais baixo
        const inclinacao = (chaoEm(p.x + 6) - chaoEm(p.x - 6)) / 12;
        p.vx += Math.max(-1, Math.min(1, inclinacao)) * g * 1.6;
        p.vgiro = p.vx / (p.r || 1) * 0.6;
      }
      const lento = Math.abs(p.vx) + Math.abs(p.vy) < 0.35 * escala;
      p.dormindo = lento ? p.dormindo + 1 : 0;
      if (p.dormindo <= 40) acordados++;
    }
    // Pedaço não atravessa pedaço: empurra os dois para fora (empilha em vez de sobrepor)
    for (let i = 0; i < pecas.length; i++) {
      const a = pecas[i]; if (a.nasce > 0) continue;
      for (let j = i + 1; j < pecas.length; j++) {
        const b = pecas[j]; if (b.nasce > 0) continue;
        const dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * 0.78;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < min * min) {
          const d = Math.sqrt(d2), empurra = (min - d) / 2, nx = dx / d, ny = dy / d;
          a.x -= nx * empurra; a.y -= ny * empurra; b.x += nx * empurra; b.y += ny * empurra;
          if (a.dormindo > 40 && Math.abs(empurra) > 0.6) a.dormindo = 0;
          if (b.dormindo > 40 && Math.abs(empurra) > 0.6) b.dormindo = 0;
        }
      }
    }
    pecas = pecas.filter((p) => p.apagando > 0 && p.y < altura + 200);
    return acordados;
  }

  // ---------------------------------------------------------------- desenhar
  function desenhar() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, largura, altura);
    for (const p of pecas) {
      if (p.nasce > 0 || !p.f.img.complete) continue;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.apagando));
      ctx.translate(p.x, p.y); ctx.rotate(p.giro);
      // Sombra curta de contato (a luz do herói vem de cima)
      ctx.shadowColor = 'rgba(0, 8, 30, .55)'; ctx.shadowBlur = 8 * escala; ctx.shadowOffsetY = 0;
      ctx.drawImage(p.f.img, -p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
  }

  function quadro() {
    const acordados = passo();
    desenhar();
    if (acordados > 0 && visivel) requestAnimationFrame(quadro);
    else animando = false;
  }
  function acordar() {
    if (parado) return;
    if (!animando && visivel) { animando = true; requestAnimationFrame(quadro); }
  }

  // ---------------------------------------------------------------- gestos
  // Toque no pacote: sacode e derrama um punhado para os dois lados
  botaoPacote.addEventListener('click', () => {
    if (parado || !botaoPacote.classList.contains('aberto')) return;
    botaoPacote.classList.remove('sacudindo'); void botaoPacote.offsetWidth; botaoPacote.classList.add('sacudindo');
    soltar(Math.ceil(PUNHADO / 2), { forca: 1.25, lado: 1 });
    soltar(Math.floor(PUNHADO / 2), { forca: 1.25, lado: -1 });
    dica?.classList.add('usada');
  });

  // Rolar faz os pedaços pularem (mais rápido rola, mais alto pulam)
  let ultimaRolagem = scrollY;
  addEventListener('scroll', () => {
    const delta = scrollY - ultimaRolagem; ultimaRolagem = scrollY;
    if (parado || !visivel || Math.abs(delta) < 2) return;
    const impulso = Math.min(9, Math.abs(delta) * 0.16) * escala;
    for (const p of pecas) {
      if (p.nasce > 0) continue;
      p.vy -= impulso * (0.6 + Math.random() * 0.6);
      p.vx += (Math.random() - 0.5) * impulso * 0.6;
      p.vgiro += (Math.random() - 0.5) * 0.2;
      p.dormindo = 0;
    }
    acordar();
  }, { passive: true });

  // No computador, o mouse empurra os pedaços (no celular o dedo fica livre para rolar)
  let mouse = null;
  heroi.addEventListener('pointermove', (e) => {
    if (parado || e.pointerType !== 'mouse') return;
    const r = heroi.getBoundingClientRect();
    const agora = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (mouse) {
      const vx = agora.x - mouse.x, vy = agora.y - mouse.y;
      for (const p of pecas) {
        const dx = p.x - agora.x, dy = p.y - agora.y;
        if (dx * dx + dy * dy < (p.r + 26) ** 2) {
          p.vx += vx * 0.35; p.vy += Math.min(0, vy * 0.35) - 2.2 * escala;
          p.vgiro += vx * 0.01; p.dormindo = 0;
        }
      }
      acordar();
    }
    mouse = agora;
  });
  heroi.addEventListener('pointerleave', () => { mouse = null; });

  // Fora da tela, a conta para
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) acordar(); }).observe(heroi);

  // Mudou o tamanho da janela: mede de novo e acorda todo mundo para assentar no chão novo
  let espera;
  addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const antes = largura;
      medir();
      const fator = largura / (antes || largura);
      for (const p of pecas) { p.x *= fator; p.y = Math.min(p.y, chaoEm(p.x) - p.r); p.dormindo = 0; }
      if (parado) assentarParado(); else acordar();
    }, 150);
  });

  // Movimento reduzido: a mesma conta, rodada escondida até tudo pousar, e um desenho só
  function assentarParado() {
    for (let i = 0; i < 900; i++) if (passo() === 0 && i > 120) break;
    desenhar();
  }

  // ---------------------------------------------------------------- começo
  return Promise.all([document.fonts.ready, ...figuras.map((f) => f.pronta)]).then(() => {
    medir();
    if (parado) {
      rasgo.abrir(true);
      soltar(PORCAO_INICIAL, { forca: 1, lado: 1 });
      for (const p of pecas) p.nasce = 0;
      assentarParado();
      return;
    }
    // O pacote inclina e derrama uma porção para a direita, depois volta
    // 1) rasga a faixa de cima  2) inclina e derrama pela boca aberta  3) volta e mostra a dica
    const porcao = saiPelosLados ? 16 : PORCAO_INICIAL;
    return rasgo.abrir(false).then(() => {
      botaoPacote.classList.add('derramando');
      setTimeout(() => soltar(Math.round(porcao * 0.6), { forca: 1, lado: 1 }), 300);
      setTimeout(() => soltar(Math.round(porcao * 0.4), { forca: 1, lado: -1 }), 750);
      setTimeout(() => { botaoPacote.classList.remove('derramando'); dica?.classList.add('aparece'); }, 1500);
    });
  });
}
