// Ficha de produto: a cor do pacote já vem no HTML (gerado por ferramentas/paginas.py).
// A MATÉRIA DO PRODUTO: ao abrir a ficha, a matéria daquele produto cai em volta do pacote e assenta na base dele,
// cada uma do seu jeito (a granola pesa, o floco de aveia plana, a chia quica miúda, o açúcar escorre como areia).
// Os pedaços saem da janela real da própria embalagem (ferramentas/materia.py → src/dados/materia.json).
// Um toque no pacote derrama mais. Com movimento reduzido, a matéria já aparece assentada.
// O óleo de coco não tem pedaço (é líquido transparente no pote): a ficha dele fica em silêncio.
import { movimentoReduzido, lembrar, guardar } from '../comum/comum.js';
import '../estilo/paginas.css';
import { carregarFiguras, criarPalco, PORCAO, COMPORTAMENTOS } from '../comum/materia.js';
import MATERIA from '../dados/materia.json';

const topo = document.querySelector('.ficha-topo');
const pacote = topo?.querySelector('.ficha-topo__pacote img');
const slug = location.pathname.split('/').pop().replace(/\.html$/, '');
const materia = MATERIA[slug];
// A matéria cai só na primeira visita a cada ficha na sessão; ao voltar, ela já está pousada (menos repetição).
const jaAbriu = lembrar(`ws-ficha-${slug}`);
guardar(`ws-ficha-${slug}`);

// Na ficha, o "Quero revender" do menu e da barra de baixo já leva o produto escolhido para o formulário.
document.querySelectorAll('a[href$="contato.html#revender"]').forEach((a) => { a.href = a.getAttribute('href').replace('#revender', `?produto=${slug}#revender`); });

if (topo && pacote && materia && materia.pecas.length) {
  const comportamento = materia.comportamento;

  // O chão: na coluna do pacote, a base dele (a matéria assenta ao pé da embalagem); fora dela, o fim da seção
  function medirChao({ largura, altura }, r) {
    const chao = new Float32Array(largura).fill(altura - 6);
    const p = pacote.getBoundingClientRect();
    // no celular o texto fica logo abaixo do pacote: o monte sobe um pouco para não encostar na trilha "Produtos / ..."
    const texto = topo.querySelector('.ficha-topo__texto')?.getBoundingClientRect();
    const empilhado = texto && texto.top >= p.bottom - 10;
    const base = p.bottom - r.top + p.height * (empilhado ? -0.05 : 0.01);   // no computador, um pouco à frente da base, como numa foto de estúdio
    for (let x = Math.max(0, Math.floor(p.left - r.left)); x < Math.min(largura, p.right - r.left); x++) chao[x] = base;
    return chao;
  }
  const palco = criarPalco({ hospedeiro: topo, classe: 'ficha-topo__materia', parado: movimentoReduzido || jaAbriu, maximo: Math.round(PORCAO[comportamento] * 2.4), chao: medirChao });

  const deCima = () => {
    const p = pacote.getBoundingClientRect(), r = topo.getBoundingClientRect();
    // cai num fio estreito sobre o meio do pacote: assim forma um montinho, e não uma camada fina
    return { x: p.left - r.left + p.width / 2, y: p.top - r.top - 30, largura: p.width * 0.45 };
  };

  Promise.all([
    carregarFiguras(materia.pecas.map(([arq]) => ({ src: `/img/${arq}.webp` }))),
    pacote.decode().catch(() => {}),
  ]).then(([figuras]) => {
    if (!figuras.length) return;
    palco.medir();
    // na ficha a matéria aparece maior que na fileira (é a protagonista da página) e em maior quantidade
    const estreito = topo.getBoundingClientRect().width < 700;
    const porcao = Math.round(PORCAO[comportamento] * (estreito ? 0.6 : 0.85));   // monte baixo: não cobre o texto do rótulo (no celular, menos ainda)
    const tamanho = COMPORTAMENTOS[comportamento].tamanho * 1.4;
    palco.soltar(figuras, porcao, { de: deCima(), lado: 0, comportamento, fila: 3, tamanho, profundidade: !movimentoReduzido });
    if (movimentoReduzido) { palco.assentarParado(); return; }

    // um toque no pacote derrama mais um pouco
    pacote.style.cursor = 'pointer';
    pacote.addEventListener('click', () => {
      palco.medir();
      palco.soltar(figuras, Math.ceil(porcao / 2), { de: deCima(), lado: 0, comportamento, fila: 2, tamanho });
    });
    let ultima = scrollY;
    addEventListener('scroll', () => { const d = scrollY - ultima; ultima = scrollY; palco.sacudirPorRolagem(d * 0.5); }, { passive: true });
    let espera;
    addEventListener('resize', () => {
      clearTimeout(espera);
      espera = setTimeout(() => { const antes = palco.estado.largura; palco.medir(); palco.reposicionar(palco.estado.largura / (antes || 1)); }, 150);
    });
  });
}
