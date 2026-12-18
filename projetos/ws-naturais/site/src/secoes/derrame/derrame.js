// O derrame: a granola sai do pacote do herói, cai, quica e pousa em cima da palavra GRANOLA.
// - Ao abrir: o pacote inclina e derrama uma porção; depois uma faixa de luz atravessa o plástico.
// - Um toque (ou clique) no pacote: ele sacode e derrama mais um punhado.
// - Rolar a página faz os pedaços pularem; no computador, o mouse empurra os pedaços e inclina o pacote.
// - Movimento reduzido: os pedaços aparecem já pousados, parados.
// A física, as três profundidades, o rastro, a sombra de contato e a poeira ficam no motor (src/comum/materia.js).
// Os pedaços são recortes da foto real da embalagem (public/img/pecas/), nunca desenho de código.
// O pacote do herói já está ABERTO: a boca vem da foto do ChatGPT (ilustrativa) e o rótulo inteiro
// vem da embalagem real (ferramentas/montar_pacote_aberto.py). A granola sai pela boca.
import { carregarFiguras, criarPalco } from '../../comum/materia.js';

// Onde fica a boca na foto do pacote aberto (fração da imagem)
const BOCA = { x: 0.5, y: 0.085, largura: 0.78 };

// Cada pedaço: arquivo, tamanho na tela (px no computador; o celular encolhe) e quanto aparece no sorteio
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
const PORCAO_INICIAL = 26;    // pedaços do derrame ao abrir
const PUNHADO = 12;           // pedaços a cada sacudida
const INCLINACAO_MAXIMA = 7;  // graus que o pacote inclina seguindo o mouse

export function iniciarDerrame({ heroi, palavra, botaoPacote, dica, parado }) {
  let boca = { x: 0, y: 0, largura: 0 };

  // O chão é a palavra GRANOLA de verdade: ela é escrita escondida com a mesma fonte, e cada coluna
  // guarda o pixel mais alto da letra. Na faixa do pacote, o chão é a base do pacote (a granola cai na frente dele).
  function medirChao({ largura, altura }, r) {
    // fora da palavra e do pacote não há chão: o pedaço que erra a palavra cai para fora da tela (nunca pousa no texto nem no botão)
    const chao = new Float32Array(largura).fill(altura + 400);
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
    c.fillText(texto, caixa.left - r.left + (caixa.width - m.width) / 2, base);
    const px = c.getImageData(0, 0, largura, altura).data;
    const topoLetra = new Float32Array(largura).fill(Infinity);
    for (let x = 0; x < largura; x++) {
      for (let y = 0; y < altura; y++) if (px[(y * largura + x) * 4 + 3] > 120) { topoLetra[x] = y; break; }
    }
    // fecha os vãos entre as letras (um pedaço não some entre o G e o R)
    const raio = 18;
    for (let x = 0; x < largura; x++) {
      let alto = Infinity;
      for (let k = Math.max(0, x - raio); k <= Math.min(largura - 1, x + raio); k++) alto = Math.min(alto, topoLetra[k]);
      if (alto < Infinity) chao[x] = alto;
    }
    const p = botaoPacote.getBoundingClientRect();
    const baseDoPacote = p.bottom - r.top - p.height * 0.03;
    for (let x = Math.max(0, Math.floor(p.left - r.left + p.width * 0.08)); x < Math.min(largura, p.right - r.left - p.width * 0.08); x++) {
      chao[x] = Math.max(chao[x], baseDoPacote);
    }
    boca = { x: p.left - r.left + p.width * BOCA.x, y: p.top - r.top + p.height * BOCA.y, largura: p.width * BOCA.largura * 0.6 };
    return chao;
  }

  const palco = criarPalco({ hospedeiro: heroi, classe: 'heroi__granola', parado, maximo: 44, chao: medirChao });

  // ---------------------------------------------------------------- a luz e a inclinação do pacote
  const brilho = document.createElement('span');
  brilho.className = 'heroi__brilho';
  brilho.setAttribute('aria-hidden', 'true');
  botaoPacote.append(brilho);
  brilho.addEventListener('animationend', () => brilho.classList.remove('passa'));   // depois de passar, a luz volta a seguir o mouse
  const passarLuz = () => { brilho.classList.remove('passa'); void brilho.offsetWidth; brilho.classList.add('passa'); };

  let mouse = null;
  heroi.addEventListener('pointermove', (e) => {
    if (parado || e.pointerType !== 'mouse') return;
    const r = heroi.getBoundingClientRect();
    const agora = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (mouse) palco.empurrar(agora.x, agora.y, agora.x - mouse.x, agora.y - mouse.y);
    mouse = agora;
    // o pacote olha para o mouse, pouco, como um produto na mão; a luz anda do lado oposto
    const p = botaoPacote.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (p.left + p.width / 2)) / (r.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (p.top + p.height / 2)) / (r.height / 2)));
    botaoPacote.style.setProperty('--incl-y', `${(nx * INCLINACAO_MAXIMA).toFixed(2)}deg`);
    botaoPacote.style.setProperty('--incl-x', `${(-ny * INCLINACAO_MAXIMA * 0.6).toFixed(2)}deg`);
    brilho.style.setProperty('--luz', `${(50 - nx * 60).toFixed(1)}%`);
  });
  heroi.addEventListener('pointerleave', () => {
    mouse = null;
    botaoPacote.style.setProperty('--incl-y', '0deg'); botaoPacote.style.setProperty('--incl-x', '0deg');
  });

  // ---------------------------------------------------------------- gestos
  botaoPacote.addEventListener('click', () => {
    if (parado) return;
    botaoPacote.classList.remove('sacudindo'); void botaoPacote.offsetWidth; botaoPacote.classList.add('sacudindo');
    palco.soltar(figuras, Math.ceil(PUNHADO / 2), { de: boca, forca: 1.25, lado: 1 });
    palco.soltar(figuras, Math.floor(PUNHADO / 2), { de: boca, forca: 1.25, lado: -1 });
    passarLuz();
    dica?.classList.add('usada');
  });

  let ultimaRolagem = scrollY;
  addEventListener('scroll', () => { const d = scrollY - ultimaRolagem; ultimaRolagem = scrollY; palco.sacudirPorRolagem(d); }, { passive: true });

  let espera;
  addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(() => { const antes = palco.estado.largura; palco.medir(); palco.reposicionar(palco.estado.largura / (antes || 1)); }, 150);
  });

  // ---------------------------------------------------------------- começo
  let figuras = [];
  return Promise.all([
    document.fonts.ready,
    carregarFiguras(PECAS.map((p) => ({ src: `/img/pecas/${p.arquivo}.webp`, tamanho: p.tamanho, peso: p.peso }))),
  ]).then(([, prontas]) => {
    figuras = prontas.flatMap((f) => Array(f.peso).fill(f));   // o sorteio respeita o peso de cada pedaço
    palco.medir();
    if (parado) {
      palco.soltar(figuras, PORCAO_INICIAL, { de: boca, lado: 1, profundidade: false });
      palco.assentarParado();
      return;
    }
    const porcao = palco.estado.saiPelosLados ? 16 : PORCAO_INICIAL;
    botaoPacote.classList.add('derramando');
    setTimeout(() => palco.soltar(figuras, Math.round(porcao * 0.6), { de: boca, lado: 1 }), 300);
    setTimeout(() => palco.soltar(figuras, Math.round(porcao * 0.4), { de: boca, lado: -1 }), 750);
    setTimeout(() => { botaoPacote.classList.remove('derramando'); dica?.classList.add('aparece'); passarLuz(); }, 1500);
  });
}
