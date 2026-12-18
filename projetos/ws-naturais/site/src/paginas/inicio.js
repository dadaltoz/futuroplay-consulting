// Início: abertura, a janela (câmera entra na granola do pacote), a fileira que repinta a página.
// Sem JavaScript ou com movimento reduzido, tudo aparece parado e em ordem (nada some).
import { movimentoReduzido, repintar, letraSobre, progresso, conferirFundo, fundoLegivel } from '../comum/comum.js';
import '../estilo/paginas.css';
import '../estilo/inicio.css';
import { iniciarDerrame } from '../secoes/derrame/derrame.js';
import { criarOnda } from '../secoes/fileira/onda.js';
import { carregarFiguras, criarPalco, COMPORTAMENTOS } from '../comum/materia.js';
import MATERIA from '../dados/materia.json';
import { ligarVoo } from '../comum/voo.js';

// o pacote da fileira voa até a ficha (e volta para o lugar dele)
ligarVoo((slug) => document.querySelector(`.fileira__item[data-slug="${slug}"] > a img`));

const raiz = document.documentElement;
if (!movimentoReduzido) raiz.classList.add('movimento');
const noCelular = () => matchMedia('(max-width: 860px)').matches;
const limitar = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => x * x * (3 - 2 * x);   // começa e termina devagar

// ---------------------------------------------------------------- abertura: o selo WS, uma vez por visita, pula no clique
if (!movimentoReduzido && !sessionStorage.getItem('ws-abertura')) {
  sessionStorage.setItem('ws-abertura', '1');
  const ab = document.createElement('div');
  ab.className = 'abertura';
  ab.setAttribute('aria-hidden', 'true');
  ab.innerHTML = '<img src="/img/selo-ws.png" alt="" width="450" height="294">';
  document.body.prepend(ab);
  const sair = () => { ab.classList.add('saindo'); setTimeout(() => ab.remove(), 750); };
  const tempo = setTimeout(sair, 1000);                 // 1,0 s parado + 0,7 s abrindo = 1,7 s
  ab.addEventListener('click', () => { clearTimeout(tempo); sair(); });
  addEventListener('keydown', () => { clearTimeout(tempo); sair(); }, { once: true });
}

// ---------------------------------------------------------------- 1 · o derrame: a granola sai do pacote e pousa na palavra
const heroi = document.querySelector('.heroi');
if (heroi) {
  // Espera a abertura sair (se houver) para o derrame acontecer à vista
  const atraso = document.querySelector('.abertura') ? 1500 : 450;
  setTimeout(() => iniciarDerrame({
    heroi,
    palavra: heroi.querySelector('.heroi__palavra'),
    botaoPacote: heroi.querySelector('[data-sacudir]'),
    dica: heroi.querySelector('[data-dica]'),
    parado: movimentoReduzido,
  }), atraso);
}

// ---------------------------------------------------------------- 2 · a janela
const janela = document.querySelector('[data-janela]');
const pacote = janela?.querySelector('[data-janela-pacote]');
const texto = janela?.querySelector('[data-janela-texto]');
const nomes = janela ? [...janela.querySelectorAll('[data-janela-nomes] li')] : [];
const conta = janela?.querySelector('[data-janela-conta]');
const gramas = janela?.querySelector('[data-gramas]');
const fim = janela?.querySelector('[data-janela-fim]');
const sombra = janela?.querySelector('[data-janela-sombra]');
// Centro da pilha de granola na foto do pacote (fração da imagem); é para lá que a câmera vai
const ALVO = { x: 0.533, y: 0.651 };

function desenharJanela() {
  const p = progresso(janela);
  const zoom = suave(limitar((p - 0.08) / 0.42));                     // 0,08 a 0,50: a câmera entra
  const escala = 1 + (noCelular() ? 1.7 : 1.6) * zoom;
  const w = pacote.offsetWidth, h = pacote.offsetHeight;
  // a escala acontece em volta da pilha; depois ela é trazida para o meio da tela
  // no computador a pilha para um pouco à direita, para o texto do fim caber à esquerda
  const dx = (ALVO.x - 0.5) * w * zoom - (noCelular() ? 0 : innerWidth * 0.1 * zoom);
  const dy = (ALVO.y - 0.54) * h * zoom + (noCelular() ? innerHeight * 0.2 * zoom : 0);
  pacote.style.transform = `translate(${-dx}px, ${-dy}px) scale(${escala})`;
  texto.style.opacity = String(1 - limitar(zoom / 0.35));
  // os nomes aparecem um por um, presos ao pedaço da foto
  const r = pacote.getBoundingClientRect();
  const palco = janela.firstElementChild.getBoundingClientRect();
  const fase = limitar((p - 0.46) / 0.34);
  // no celular a tela é estreita: um nome nunca cobre outro nem o contador (troca de lado ou, sem lugar, fica de fora)
  const ocupados = [];
  if (noCelular()) { const c = conta.getBoundingClientRect(); ocupados.push({ l: c.left - palco.left, t: c.top - palco.top, r: c.right - palco.left, b: c.bottom - palco.top }); }
  const bate = (a) => ocupados.some((o) => a.l < o.r + 4 && a.r > o.l - 4 && a.t < o.b + 4 && a.b > o.t - 4);
  nomes.forEach((li, i) => {
    const x = r.left - palco.left + Number(li.dataset.x) * r.width;
    const y = r.top - palco.top + Number(li.dataset.y) * r.height;
    // o nome vai para a esquerda do ponto quando não cabe à direita (e o contrário)
    const larg = li.offsetWidth, borda = palco.width - 8;
    if (li.dataset.ladoFixo === undefined) li.dataset.ladoFixo = li.dataset.lado || '';
    li.dataset.lado = li.dataset.ladoFixo === 'esq' ? (x - larg < 8 ? '' : 'esq') : (x + larg > borda ? 'esq' : '');
    const topo = y - li.offsetHeight - (noCelular() ? 16 : 22);
    let semLugar = false;
    if (noCelular()) {
      const caixa = (lado) => ({ l: lado === 'esq' ? x - larg : x, r: lado === 'esq' ? x : x + larg, t: topo, b: topo + li.offsetHeight });
      if (bate(caixa(li.dataset.lado))) {
        const outro = li.dataset.lado === 'esq' ? '' : 'esq';
        const c = caixa(outro);
        if (c.l >= 8 && c.r <= borda && !bate(c)) li.dataset.lado = outro;
        else semLugar = true;
      }
      if (!semLugar) ocupados.push(caixa(li.dataset.lado));
    }
    li.style.setProperty('--x', `${x}px`);
    li.style.setProperty('--y', `${topo}px`);
    li.classList.toggle('visto', !semLugar && fase > i / nomes.length);
  });
  // o contador anda até a porção do rótulo (40 g)
  const g = Math.round(40 * limitar((p - 0.46) / 0.38));
  gramas.textContent = String(g);
  conta.classList.toggle('visto', p > 0.44);
  fim.classList.toggle('visto', p > 0.86);
  sombra.classList.toggle('visto', p > 0.84);
}
if (janela && raiz.classList.contains('movimento')) {
  gramas.textContent = '0';
  let pedido = false;
  const quadro = () => { pedido = false; desenharJanela(); };
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  pacote.querySelector('img').addEventListener('load', pedir);
  pedir();
}

// ---------------------------------------------------------------- 4 · a fileira: REPINTAR com a cor do pacote em cena
const fileira = document.querySelector('[data-fileira]');
const trilho = fileira?.querySelector('[data-fileira-trilho]');
const itens = fileira ? [...trilho.children] : [];
const contador = fileira?.querySelector('[data-fileira-n]');
let ativo = -1;
// Com movimento: a cor nova sobe como iogurte (onda) e o pacote novo espalha a matéria dele (recortes da própria janela)
const comMovimento = fileira && raiz.classList.contains('movimento');
const palcoFileira = fileira?.querySelector('.fileira__palco');
const onda = comMovimento ? criarOnda(palcoFileira) : null;
const espalha = comMovimento ? criarPalco({ hospedeiro: palcoFileira, classe: 'fileira__materia', parado: false, maximo: 60, comPoeira: false }) : null;
const figurasDe = {};   // slug -> promessa das figuras (carrega só quando o sabor chega perto)
function figuras(slug) {
  if (!figurasDe[slug]) {
    const m = MATERIA[slug];
    figurasDe[slug] = m ? carregarFiguras(m.pecas.map(([arq, w, h]) => ({ src: `/img/${arq}.webp` }))) : Promise.resolve([]);
  }
  return figurasDe[slug];
}
let ultimoEspalhar = 0;
function espalhar(item) {
  const agora = performance.now();
  if (agora - ultimoEspalhar < 380) return;          // rolando muito rápido, não vira chuva
  ultimoEspalhar = agora;
  const slug = item.dataset.slug;
  figuras(slug).then((fig) => {
    if (!fig.length || itens[ativo] !== item) return;
    espalha.medir();
    const r = item.querySelector('img').getBoundingClientRect(), p = palcoFileira.getBoundingClientRect();
    const de = { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height * 0.3, largura: r.width * 0.5 };
    const comportamento = MATERIA[slug].comportamento;
    const tamanho = COMPORTAMENTOS[comportamento].tamanho * 0.9;
    // poucos pedaços e pouca força para o lado: caem em volta do próprio pacote e saem por baixo, sem passar pelo texto
    espalha.soltar(fig, 5, { de, lado: 1, forca: 0.45, comportamento, tamanho, fila: 1 });
    espalha.soltar(fig, 5, { de, lado: -1, forca: 0.45, comportamento, tamanho, fila: 1 });
  });
}
function pintar(i) {
  const cor = itens[i].dataset.cor;
  repintar(fileira, cor);
  fileira.dataset.fundo = letraSobre(cor.replace('#', '')).includes('creme') ? 'escuro' : 'claro';
  conferirFundo();
}
function ativar(i) {
  if (i === ativo || !itens[i]) return;
  const primeira = ativo === -1;
  ativo = i;
  itens.forEach((it, j) => it.classList.toggle('ativo', j === i));
  contador.textContent = String(i + 1);
  if (!onda || primeira) { pintar(i); return; }
  // a onda enche com a cor já ajustada para a letra (a mesma que o fundo vai ter), e então o fundo vira ela
  onda.servir(fundoLegivel(itens[i].dataset.cor), () => {
    fileira.style.transition = 'none';
    pintar(i);
    requestAnimationFrame(() => { fileira.style.transition = ''; });
  });
  espalhar(itens[i]);
  // o sabor seguinte já vai carregando
  if (itens[i + 1]) figuras(itens[i + 1].dataset.slug);
}
function pertoDoMeio() {
  const meio = innerWidth / 2;
  let melhor = 0, dist = Infinity;
  itens.forEach((it, i) => {
    const r = it.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - meio);
    if (d < dist) { dist = d; melhor = i; }
  });
  return melhor;
}
function desenharFileira() {
  if (raiz.classList.contains('movimento') && !noCelular()) {
    // a rolagem vertical empurra o trilho para o lado: o pacote em cena fica sempre no meio da tela
    const p = progresso(fileira);
    const pos = p * (itens.length - 1);
    const i = Math.floor(pos), f = pos - i;
    const centro = (it) => it.offsetLeft + it.offsetWidth / 2;
    const c = centro(itens[i]) + (itens[i + 1] ? (centro(itens[i + 1]) - centro(itens[i])) * f : 0);
    trilho.style.transform = `translateX(${innerWidth / 2 - c}px)`;
    ativar(Math.round(pos));
  } else {
    trilho.style.transform = '';
    ativar(pertoDoMeio());
  }
}
if (fileira) {
  ativar(0);
  let pedido = false;
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; desenharFileira(); }); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  trilho.addEventListener('scroll', pedir, { passive: true });   // no celular o trilho desliza com o dedo
  pedir();
}
