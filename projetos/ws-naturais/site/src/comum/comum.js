// O que toda aba faz: gaveta do celular, topo que some ao descer, surgir ao entrar,
// e o painel escondido ?ajuste. Sem JavaScript, tudo continua visível e navegável.
import '../estilo/base.css';
import '../estilo/topo.css';
import '../estilo/toque.css';

document.documentElement.classList.add('js');
export const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gaveta de abas (celular). O botão "Abas" da barra de baixo aciona a mesma gaveta.
const botao = document.querySelector('[data-abrir-menu]');
const gaveta = document.querySelector('[data-gaveta]');
const doPolegar = document.querySelector('[data-polegar-abas]');
const topo = document.querySelector('[data-topo]');
function abrirOuFechar(abrir) {
  gaveta.hidden = !abrir;
  [botao, doPolegar].forEach((b) => b && b.setAttribute('aria-expanded', String(abrir)));
  document.body.style.overflow = abrir ? 'hidden' : '';
  if (abrir) gaveta.querySelector('a')?.focus();
}
if (gaveta) {
  [botao, doPolegar].forEach((b) => b && b.addEventListener('click', () => abrirOuFechar(gaveta.hidden)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !gaveta.hidden) { abrirOuFechar(false); (doPolegar || botao)?.focus(); } });
}

// Topo: some quando a pessoa desce, volta quando sobe
let ultimo = scrollY;
addEventListener('scroll', () => {
  if (!topo) return;
  const y = scrollY;
  topo.classList.toggle('escondido', y > 200 && y > ultimo);
  topo.classList.toggle('rolado', y > 24);   // depois de rolar, o topo ganha o fundo do trecho atrás dele (nunca fica por cima do texto)
  ultimo = y;
}, { passive: true });

// Topo sobre fundo escuro: troca o logo azul pelo claro (trechos marcados com data-fundo="escuro")
function conferirFundo() {
  if (!topo) return;
  const atras = document.elementsFromPoint(innerWidth / 2, 44).filter((x) => !topo.contains(x));
  const el = atras.find((x) => x.closest('[data-fundo]'));
  topo.classList.toggle('sobre-escuro', !!el && el.closest('[data-fundo]').dataset.fundo === 'escuro');
  // a cor do fundo do topo é a do primeiro trecho opaco atrás dele (a cor da aba, do pacote ou o creme da página)
  let cor = '';
  for (const x of atras) {
    for (let a = x; a && a !== document.documentElement; a = a.parentElement) {
      const c = getComputedStyle(a).backgroundColor;
      if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) { cor = c; break; }
    }
    if (cor) break;
  }
  topo.style.setProperty('--fundo-topo', cor || 'var(--creme)');
}
addEventListener('scroll', conferirFundo, { passive: true });
addEventListener('load', conferirFundo);
conferirFundo();
export { conferirFundo };

// Surgir ao entrar
const surge = document.querySelectorAll('.surge');
if ('IntersectionObserver' in window && !movimentoReduzido) {
  const io = new IntersectionObserver((itens) => itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add('dentro'); io.unobserve(i.target); } }), { rootMargin: '0px 0px -8% 0px' });
  surge.forEach((s) => io.observe(s));
} else surge.forEach((s) => s.classList.add('dentro'));

// Cor de letra que dá leitura sobre a cor do pacote (creme ou azul, o que tiver mais contraste)
function luminancia(hex) {
  const [r, g, b] = hex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function letraSobre(hex) {
  const L = luminancia(hex);
  const comCreme = (luminancia('F6FBEF') + 0.05) / (L + 0.05);
  const comAzul = (L + 0.05) / (luminancia('001A7D') + 0.05);
  return comCreme >= comAzul ? 'var(--creme)' : 'var(--azul)';
}
// FUNDO LEGÍVEL: a cor do pacote vira fundo, mas a letra tem de passar (contraste 5,2 ou mais: folga para a transição e a textura do fundo).
// Se não passa, o fundo escurece (letra creme) ou clareia (letra azul) aos poucos até passar.
// A letra nunca muda para caber no fundo; quem se ajusta é o fundo.
export function fundoLegivel(hex) {
  let [r, g, b] = hex.replace('#', '').match(/\w\w/g).map((x) => parseInt(x, 16));
  const creme = letraSobre(hex.replace('#', '')) === 'var(--creme)';
  const alvo = creme ? 0 : 255;
  const contraste = (h) => {
    const L = luminancia(h);
    return creme ? (luminancia('F6FBEF') + 0.05) / (L + 0.05) : (L + 0.05) / (luminancia('001A7D') + 0.05);
  };
  const paraHex = () => [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');
  for (let i = 0; i < 30 && contraste(paraHex()) < 5.2; i++) {
    r += (alvo - r) * 0.05; g += (alvo - g) * 0.05; b += (alvo - b) * 0.05;
  }
  return '#' + paraHex().toUpperCase();
}
// REPINTAR: a página (ou um trecho) toma a cor do pacote, ajustada para a letra passar
export function repintar(el, hex) {
  const cor = fundoLegivel(hex);
  el.style.setProperty('--pacote', cor);
  el.style.setProperty('--sobre-pacote', letraSobre(cor.replace('#', '')));
}

// Progresso de um trecho preso (0 no começo, 1 no fim)
export function progresso(secao) {
  const r = secao.getBoundingClientRect();
  const total = r.height - innerHeight;
  return total <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / total));
}

// Painel escondido: com ?ajuste no endereço, muda ao vivo duração, curva e tempo da troca de cor
if (new URLSearchParams(location.search).has('ajuste')) {
  const p = document.createElement('div');
  p.className = 'ajuste';
  p.innerHTML = `<strong>Ajuste do movimento</strong>
    <label>Duração <input type="range" min="0.2" max="1.4" step="0.05" value="0.55" data-var="--dur" data-un="s"></label>
    <label>Troca de cor <input type="range" min="0.2" max="1.6" step="0.05" value="0.7" data-var="--dur-cor" data-un="s"></label>
    <label>Curva <select data-var="--curva"><option value="cubic-bezier(.2,.8,.2,1)">macia</option><option value="cubic-bezier(.7,0,.2,1)">firme</option><option value="linear">linear</option></select></label>`;
  p.style.cssText = 'position:fixed;z-index:999;right:12px;top:90px;background:#fff;color:#001A7D;padding:12px 14px;border-radius:12px;font:13px/1.6 system-ui;display:grid;gap:4px;box-shadow:0 6px 24px #0003';
  p.addEventListener('input', (e) => { const t = e.target; document.documentElement.style.setProperty(t.dataset.var, t.value + (t.dataset.un || '')); });
  document.body.append(p);
}

// PALAVRA DE PONTA A PONTA: a palavra marcada com data-encher ganha o tamanho exato para ocupar a largura
// da coluna (como GRANOLA no herói). Mede depois que as letras carregam e de novo quando a tela muda de largura.
function encherPalavras() {
  document.querySelectorAll('[data-encher]').forEach((el) => {
    el.style.fontSize = '';
    const alvo = el.parentElement.clientWidth;
    const base = parseFloat(getComputedStyle(el).fontSize);
    const largura = el.getBoundingClientRect().width;
    if (!alvo || !largura) return;
    const maximo = Number(el.dataset.encherMaximo) || Infinity;   // em px: para a palavra curta não virar um muro
    const tamanho = Math.min(maximo, base * (alvo * 0.995) / largura);
    el.style.fontSize = `${tamanho}px`;
    el.closest('section')?.style.setProperty('--tam-palavra', `${tamanho * 0.82}px`);   // a altura da palavra, para a peça encostar na medida
  });
}
if (document.querySelector('[data-encher]')) {
  encherPalavras();
  document.fonts?.ready.then(encherPalavras);
  let espera;
  addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(encherPalavras, 120); });
}
export { encherPalavras };

// Memória da sessão (abertura vista, ficha já aberta). Na prévia privada o navegador pode bloquear o
// sessionStorage e dar erro; aqui o erro vira "não lembro" e a página segue funcionando.
export function lembrar(chave) { try { return sessionStorage.getItem(chave) === '1'; } catch { return false; } }
export function guardar(chave) { try { sessionStorage.setItem(chave, '1'); } catch { /* sem memória: tudo bem */ } }
