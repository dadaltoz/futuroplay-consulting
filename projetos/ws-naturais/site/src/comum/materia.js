// MOTOR DA MATÉRIA: pedaços reais do produto (recortes da foto da embalagem) caindo com física.
// Usado no herói (o derrame), na fileira (o sabor novo se espalha) e no topo de cada ficha (a matéria do produto).
//
// O que faz parecer filmado, e não animação de código (skill: references/efeitos-realistas.md):
// - três profundidades: "longe" (menor, mais escura, atrás), "meio" (a que pousa) e "perto" (maior, desfocada, passa rápido);
// - rastro de velocidade: o pedaço rápido deixa dois fantasmas na direção de onde veio;
// - sombra de contato: onde o pedaço vai pousar, uma sombra que escurece e encolhe conforme ele chega perto;
// - poeira: ao bater com força, sobem migalhas da cor do próprio pedaço;
// - cada matéria cai do seu jeito (COMPORTAMENTOS): a granola pesa, o floco plana, a chia quica, o açúcar escorre.
// Com movimento reduzido, a conta roda escondida e só o quadro final (tudo pousado) é desenhado.

export const COMPORTAMENTOS = {
  //          gravidade, quique, atrito no chão, freio do ar, balanço de lado, vira de lado (floco), tamanho na tela (px)
  pesado:  { g: 0.50, quique: 0.32, atrito: 0.82, ar: 0.000, balanco: 0.00, vira: false, tamanho: 46 },
  plana:   { g: 0.16, quique: 0.12, atrito: 0.70, ar: 0.045, balanco: 0.30, vira: true,  tamanho: 40 },
  miudo:   { g: 0.50, quique: 0.52, atrito: 0.90, ar: 0.000, balanco: 0.00, vira: false, tamanho: 15 },
  escorre: { g: 0.45, quique: 0.04, atrito: 0.55, ar: 0.000, balanco: 0.00, vira: false, tamanho: 11 },
};
// Quantos pedaços cada matéria solta de uma vez (o miúdo e o que escorre são muitos e pequenos)
export const PORCAO = { pesado: 22, plana: 18, miudo: 70, escorre: 120 };

const PROFUNDIDADES = {
  longe: { escala: 0.62, chance: 0.18 },
  meio:  { escala: 1.00, chance: 0.72 },
  perto: { escala: 1.45, chance: 0.10 },
};

// Carrega as figuras (recortes) e prepara as versões de longe (escura) e de perto (desfocada), uma vez só
export function carregarFiguras(lista) {
  const filtroNoCanvas = 'filter' in CanvasRenderingContext2D.prototype;
  return Promise.all(lista.map((f) => new Promise((ok) => {
    const img = new Image();
    img.onload = () => {
      const versao = (filtro) => {
        if (!filtroNoCanvas) return img;
        const c = document.createElement('canvas');
        const folga = 8;
        c.width = img.naturalWidth + folga * 2; c.height = img.naturalHeight + folga * 2;
        const x = c.getContext('2d'); x.filter = filtro; x.drawImage(img, folga, folga);
        c.folga = folga;
        return c;
      };
      // cor média do pedaço: é a cor da poeira dele
      const amostra = document.createElement('canvas'); amostra.width = amostra.height = 1;
      const a = amostra.getContext('2d', { willReadFrequently: true }); a.drawImage(img, 0, 0, 1, 1);
      const [r, g, b] = a.getImageData(0, 0, 1, 1).data;
      ok({ ...f, img, longe: versao('brightness(.55) saturate(.8) blur(.6px)'), perto: versao('blur(3px)'), cor: `${r},${g},${b}` });
    };
    img.onerror = () => ok(null);
    img.src = f.src;
  }))).then((todas) => todas.filter(Boolean));
}

export function criarPalco({ hospedeiro, classe, parado, maximo = 90, chao, comPoeira = true }) {
  const tela = document.createElement('canvas');
  tela.className = classe;
  tela.setAttribute('aria-hidden', 'true');
  hospedeiro.append(tela);
  const ctx = tela.getContext('2d');

  const estado = { largura: 0, altura: 0, escala: 1, dpr: 1, chao: new Float32Array(0), visivel: true, saiPelosLados: false };
  let pecas = [], poeira = [], animando = false;

  function medir() {
    const r = hospedeiro.getBoundingClientRect();
    estado.largura = Math.round(r.width); estado.altura = Math.round(r.height);
    estado.dpr = Math.min(2, devicePixelRatio || 1);
    estado.escala = Math.min(1.1, Math.max(0.58, estado.largura / 1440));
    estado.saiPelosLados = estado.largura < 700;
    tela.width = estado.largura * estado.dpr; tela.height = estado.altura * estado.dpr;
    tela.style.width = estado.largura + 'px'; tela.style.height = estado.altura + 'px';
    estado.chao = chao ? chao(estado, r) : new Float32Array(estado.largura).fill(estado.altura + 400);
  }
  const chaoEm = (x) => estado.chao[Math.min(estado.largura - 1, Math.max(0, Math.round(x)))] ?? estado.altura;

  // ---------------------------------------------------------------- soltar
  // de: {x, y, largura} de onde sai; lado: 1 direita, -1 esquerda, 0 só cai; forca: multiplica a velocidade
  function soltar(figuras, quantos, { de, lado = 1, forca = 1, comportamento = 'pesado', profundidade = true, fila = 2, tamanho } = {}) {
    if (!figuras.length) return;
    const c = COMPORTAMENTOS[comportamento];
    const base = (tamanho || c.tamanho) * estado.escala;
    for (let i = 0; i < quantos; i++) {
      const f = figuras[Math.floor(Math.random() * figuras.length)];
      const z = !profundidade ? 'meio' : sortearProfundidade();
      const prop = f.img.naturalWidth / f.img.naturalHeight || 1;
      const maior = (f.tamanho || base) * (f.tamanho ? estado.escala : 1) * PROFUNDIDADES[z].escala * (0.75 + Math.random() * 0.5);
      const w = prop >= 1 ? maior : maior * prop, h = prop >= 1 ? maior / prop : maior;
      pecas.push({
        f, c, z, w, h, r: Math.min(w, h) * 0.5 + Math.abs(w - h) * 0.18,
        x: de.x + (Math.random() - 0.5) * de.largura,
        y: de.y + (Math.random() - 0.5) * 10 * estado.escala,
        vx: ((lado || (Math.random() - 0.5) * 0.6) * (3.2 + Math.random() * 5.6) + (Math.random() - 0.5) * 2) * forca * estado.escala * (z === 'perto' ? 1.4 : 1),
        vy: lado ? (-5 - Math.random() * 5) * forca * estado.escala : Math.random() * 2 * estado.escala,
        giro: Math.random() * Math.PI * 2, vgiro: (Math.random() - 0.5) * 0.25,
        vira: Math.random() * Math.PI, vvira: 0.06 + Math.random() * 0.1, fase: Math.random() * 6.28,
        espelho: Math.random() < 0.5 ? -1 : 1,   // metade espelhada: o mesmo recorte não parece cópia
        dormindo: 0, apagando: 1, nasce: Math.floor(i * fila / (comportamento === 'escorre' || comportamento === 'miudo' ? 4 : 1)),
      });
    }
    const sobra = pecas.length - maximo;
    for (let i = 0; i < sobra; i++) pecas[i].apagando = Math.min(pecas[i].apagando, 0.99);
    acordar();
  }
  function sortearProfundidade() {
    const s = Math.random();
    return s < PROFUNDIDADES.longe.chance ? 'longe' : s < PROFUNDIDADES.longe.chance + PROFUNDIDADES.perto.chance ? 'perto' : 'meio';
  }

  // ---------------------------------------------------------------- um passo da física
  let tempo = 0;
  function passo() {
    tempo++;
    const { escala, largura, altura } = estado;
    let acordados = 0;
    for (const p of pecas) {
      if (p.nasce > 0) { p.nasce--; acordados++; continue; }
      if (p.apagando < 1) p.apagando -= 0.04;
      if (p.dormindo > 40) continue;
      const c = p.c, g = c.g * escala;
      p.vy += g;
      if (c.ar) { p.vx *= 1 - c.ar; p.vy *= 1 - c.ar * 0.6; }
      if (c.balanco) p.vx += Math.sin(tempo * 0.07 + p.fase) * c.balanco * escala * 0.25;
      if (c.vira) p.vira += p.vvira;
      // longe e perto não pousam: passam pela cena (a de longe some antes do chão, atrás das coisas)
      if (p.z !== 'meio') {
        p.x += p.vx; p.y += p.vy; p.giro += p.vgiro;
        if (p.z === 'longe' && p.y > chaoEm(p.x) - 60 * escala) p.apagando = Math.min(p.apagando, 0.96);
        if (p.y > altura + 120 || p.x < -150 || p.x > largura + 150) p.apagando = 0;
        acordados++;
        continue;
      }
      const proximoX = p.x + p.vx;
      if (chaoEm(proximoX) < p.y + p.r * 0.55 - 10 * escala) p.vx = -p.vx * 0.4;   // a lateral de uma letra é parede
      else p.x = proximoX;
      const vyAntes = p.vy;
      p.y += p.vy; p.giro += p.vgiro;
      if (!estado.saiPelosLados) {
        if (p.x < p.r) { p.x = p.r; p.vx = Math.abs(p.vx) * 0.5; }
        if (p.x > largura - p.r) { p.x = largura - p.r; p.vx = -Math.abs(p.vx) * 0.5; }
      } else if (p.x < -80 || p.x > largura + 80) p.apagando = 0;
      const piso = chaoEm(p.x);
      if (p.y + p.r * 0.55 > piso) {
        p.y = piso - p.r * 0.55;
        if (p.vy > 0) p.vy = -p.vy * c.quique;
        p.vx *= c.atrito;
        const inclinacao = (chaoEm(p.x + 6) - chaoEm(p.x - 6)) / 12;     // ladeira: escorrega para o lado mais baixo
        p.vx += Math.max(-1, Math.min(1, inclinacao)) * g * 1.6;
        p.vgiro = p.vx / (p.r || 1) * 0.6;
        if (c.vira) p.vvira *= 0.5;
        if (comPoeira && vyAntes > 5 * escala && p.w > 20 * escala) levantarPoeira(p, vyAntes);
      }
      const lento = Math.abs(p.vx) + Math.abs(p.vy) < 0.35 * escala;
      p.dormindo = lento ? p.dormindo + 1 : 0;
      if (p.dormindo <= 40) acordados++;
    }
    // pedaço não atravessa pedaço: empilha (só os do meio, que são os que pousam)
    const meio = pecas.filter((p) => p.z === 'meio' && p.nasce <= 0);
    for (let i = 0; i < meio.length; i++) {
      const a = meio[i];
      for (let j = i + 1; j < meio.length; j++) {
        const b = meio[j];
        const dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * 0.78;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < min * min) {
          const d = Math.sqrt(d2), empurra = (min - d) / 2, nx = dx / d, ny = dy / d;
          a.x -= nx * empurra; a.y -= ny * empurra; b.x += nx * empurra; b.y += ny * empurra;
          // atrito entre pedaços: o de cima perde velocidade em vez de escorregar para longe; é isso que forma monte
          const deCima = ny > 0 ? a : b;
          if (Math.abs(ny) > 0.35) {
            deCima.vx *= deCima.c.atrito;
            if (deCima.vy > 0) deCima.vy *= 0.6;
          }
          if (a.dormindo > 40 && empurra > 0.6) a.dormindo = 0;
          if (b.dormindo > 40 && empurra > 0.6) b.dormindo = 0;
        }
      }
    }
    for (const m of poeira) { m.x += m.vx; m.y += m.vy; m.vy += 0.08 * escala; m.vx *= 0.96; m.vida--; }
    poeira = poeira.filter((m) => m.vida > 0);
    if (poeira.length) acordados++;
    pecas = pecas.filter((p) => p.apagando > 0 && p.y < altura + 200);
    return acordados;
  }

  function levantarPoeira(p, forca) {
    const n = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const vida = 22 + Math.random() * 18;
      poeira.push({
        x: p.x + (Math.random() - 0.5) * p.w * 0.6, y: p.y + p.r * 0.4,
        vx: (Math.random() - 0.5) * 2.2 * estado.escala, vy: -(0.6 + Math.random() * forca * 0.18),
        r: (0.8 + Math.random() * 1.6) * estado.escala, vida, total: vida, cor: p.f.cor,
      });
    }
  }

  // ---------------------------------------------------------------- desenhar
  function desenharPeca(p, alfa) {
    const fonte = p.z === 'longe' ? p.f.longe : p.z === 'perto' ? p.f.perto : p.f.img;
    const folga = fonte.folga || 0;
    const sx = p.w / p.f.img.naturalWidth, sy = p.h / p.f.img.naturalHeight;
    ctx.save();
    ctx.globalAlpha = alfa;
    ctx.translate(p.x, p.y); ctx.rotate(p.giro);
    ctx.scale(p.espelho, 1);
    if (p.c.vira) ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.vira)));   // o floco vira de lado e afina
    ctx.drawImage(fonte, -p.w / 2 - folga * sx, -p.h / 2 - folga * sy, p.w + folga * 2 * sx, p.h + folga * 2 * sy);
    ctx.restore();
  }
  function desenhar() {
    const { dpr, largura, altura, escala } = estado;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, largura, altura);
    const prontas = pecas.filter((p) => p.nasce <= 0);
    // 1) os de longe, atrás de tudo
    for (const p of prontas) if (p.z === 'longe') desenharPeca(p, Math.max(0, Math.min(1, p.apagando)) * 0.9);
    // 2) a sombra de contato dos que vão pousar
    for (const p of prontas) {
      if (p.z !== 'meio') continue;
      const piso = chaoEm(p.x);
      const distancia = piso - (p.y + p.r * 0.55);
      if (distancia > 160 * escala || piso > altura) continue;
      const perto = 1 - Math.max(0, distancia) / (160 * escala);
      const rx = p.w * (0.35 + 0.25 * perto), ry = Math.max(1.5, rx * 0.22);
      const grad = ctx.createRadialGradient(p.x, piso - 1, 0, p.x, piso - 1, rx);
      grad.addColorStop(0, `rgba(0, 8, 30, ${0.42 * perto * Math.min(1, p.apagando)})`);
      grad.addColorStop(1, 'rgba(0, 8, 30, 0)');
      ctx.save(); ctx.translate(0, piso - 1); ctx.scale(1, ry / rx); ctx.translate(0, -(piso - 1));
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, piso - 1, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    // 3) os do meio, com o rastro de velocidade quando estão rápidos
    for (const p of prontas) {
      if (p.z !== 'meio') continue;
      const alfa = Math.max(0, Math.min(1, p.apagando));
      const v = Math.hypot(p.vx, p.vy);
      if (v > 7 * escala && p.dormindo === 0) {
        const { x, y } = p;
        p.x = x - p.vx * 0.66; p.y = y - p.vy * 0.66; desenharPeca(p, alfa * 0.14);
        p.x = x - p.vx * 0.33; p.y = y - p.vy * 0.33; desenharPeca(p, alfa * 0.26);
        p.x = x; p.y = y;
      }
      ctx.save(); ctx.shadowColor = 'rgba(0, 8, 30, .45)'; ctx.shadowBlur = 6 * escala;
      desenharPeca(p, alfa); ctx.restore();
    }
    // 4) a poeira
    for (const m of poeira) {
      ctx.fillStyle = `rgba(${m.cor}, ${0.75 * m.vida / m.total})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    }
    // 5) os de perto, na frente, desfocados
    for (const p of prontas) if (p.z === 'perto') desenharPeca(p, Math.max(0, Math.min(1, p.apagando)));
  }

  function quadro() {
    const acordados = passo();
    desenhar();
    if (acordados > 0 && estado.visivel) requestAnimationFrame(quadro);
    else animando = false;
  }
  function acordar() {
    if (parado) return;
    if (!animando && estado.visivel) { animando = true; requestAnimationFrame(quadro); }
  }
  // Movimento reduzido: tudo pousa escondido; só os do meio ficam (o desenho final)
  function assentarParado() {
    for (const p of pecas) { p.nasce = 0; p.z = 'meio'; }
    for (let i = 0; i < 1200; i++) if (passo() === 0 && i > 120) break;
    desenhar();
  }

  // Rolar faz os pedaços pularem; o mouse (só no computador) empurra
  function sacudirPorRolagem(delta) {
    if (parado || !estado.visivel || Math.abs(delta) < 2) return;
    const impulso = Math.min(9, Math.abs(delta) * 0.16) * estado.escala;
    for (const p of pecas) {
      if (p.nasce > 0 || p.z !== 'meio') continue;
      p.vy -= impulso * (0.6 + Math.random() * 0.6);
      p.vx += (Math.random() - 0.5) * impulso * 0.6;
      p.vgiro += (Math.random() - 0.5) * 0.2;
      p.dormindo = 0;
    }
    acordar();
  }
  function empurrar(x, y, vx, vy) {
    if (parado) return;
    for (const p of pecas) {
      if (p.z !== 'meio') continue;
      const dx = p.x - x, dy = p.y - y;
      if (dx * dx + dy * dy < (p.r + 26) ** 2) {
        p.vx += vx * 0.35; p.vy += Math.min(0, vy * 0.35) - 2.2 * estado.escala;
        p.vgiro += vx * 0.01; p.dormindo = 0;
      }
    }
    acordar();
  }

  new IntersectionObserver(([e]) => { estado.visivel = e.isIntersecting; if (estado.visivel) acordar(); }).observe(hospedeiro);

  return {
    estado, medir, soltar, acordar, assentarParado, sacudirPorRolagem, empurrar, chaoEm,
    get pecas() { return pecas; },
    reposicionar(fator) {
      for (const p of pecas) { p.x *= fator; p.y = Math.min(p.y, chaoEm(p.x) - p.r); p.dormindo = 0; }
      if (parado) assentarParado(); else acordar();
    },
  };
}
