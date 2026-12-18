// A WS: a câmera recua da placa da fachada até a fábrica inteira; o botão do vídeo.
import { movimentoReduzido, progresso } from '../comum/comum.js';
import '../estilo/paginas.css';
import '../estilo/a-ws.css';

const raiz = document.documentElement;
if (!movimentoReduzido) raiz.classList.add('movimento');
const limitar = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => x * x * (3 - 2 * x);

// Onde está a placa "Saudável como a vida deve ser" na foto aérea (fração da imagem)
const PLACA = { x: 0.21, y: 0.45 };
const recua = document.querySelector('[data-recua]');
// No celular a foto aérea (larga) aparece inteira, sem prender: presa na vertical ela só mostrava telhado.
if (recua && raiz.classList.contains('movimento') && !matchMedia('(max-width: 860px)').matches) {
  const foto = recua.querySelector('[data-recua-foto]');
  const texto = recua.querySelector('[data-recua-texto]');
  const legenda = recua.querySelector('[data-recua-legenda]');
  const desenhar = () => {
    const p = progresso(recua);
    const t = suave(limitar((p - 0.05) / 0.7));       // 1 = a fábrica inteira
    const inicio = matchMedia('(max-width: 860px)').matches ? 1.35 : 1.45;   // zoom curto: a foto aérea nunca passa do tamanho real dela (nada borrado)
    const escala = inicio + (1 - inicio) * t;
    // A foto cobre o palco (object-fit: cover): converte a posição da placa na imagem para a posição na caixa
    const w = foto.offsetWidth, h = foto.offsetHeight;
    const ri = foto.naturalWidth && foto.naturalHeight ? foto.naturalWidth / foto.naturalHeight : 6954 / 2975;
    const rc = w / h;
    const px = rc < ri ? 0.5 + (PLACA.x - 0.5) * (ri / rc) : PLACA.x;
    const py = rc > ri ? 0.5 + (PLACA.y - 0.5) * (rc / ri) : PLACA.y;
    // leva a placa para o meio, sem deixar aparecer a borda da foto
    const folgaX = (escala - 1) * w / 2, folgaY = (escala - 1) * h / 2;
    const dx = Math.max(-folgaX, Math.min(folgaX, (0.5 - px) * w * escala));
    const dy = Math.max(-folgaY, Math.min(folgaY, (0.5 - py) * h * escala));
    foto.style.transform = `translate(${dx}px, ${dy}px) scale(${escala})`;
    texto.style.opacity = String(limitar((p - 0.55) / 0.2));
    texto.style.transform = `translateY(${(1 - limitar((p - 0.55) / 0.2)) * 24}px)`;
    legenda.style.opacity = String(limitar((p - 0.7) / 0.15));
  };
  let pedido = false;
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; desenhar(); }); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  foto.addEventListener('load', pedir);
  pedir();
}

// Vídeo: o botão grande toca e some; os controles do navegador continuam lá
const video = document.querySelector('[data-video]');
const tocar = document.querySelector('[data-tocar]');
if (video && tocar) {
  video.removeAttribute('controls');
  tocar.addEventListener('click', () => { video.setAttribute('controls', ''); video.play(); tocar.hidden = true; });
  video.addEventListener('play', () => { tocar.hidden = true; video.setAttribute('controls', ''); });
}
