// Cabeçalho e rodapé de todas as abas. O vite.config.js troca <!--cabecalho:aba--> e <!--rodape--> por isto.
// Também troca <img data-foto="nome" ...> pelo src/srcset certo, lendo src/dados/imagens.json.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CONTATOS } from './contatos.js';

const ABAS = [
  ['produtos', 'Produtos', '/produtos.html'],
  ['receitas', 'Receitas', '/receitas.html'],
  ['a-ws', 'A WS', '/a-ws.html'],
  ['noticias', 'Notícias', '/noticias.html'],
  ['contato', 'Fale com a gente', '/contato.html'],
];

export function cabecalho(aba) {
  const links = ABAS.map(([id, nome, href]) =>
    `<a href="${href}"${id === aba ? ' aria-current="page"' : ''}>${nome}</a>`).join('');
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo" data-topo>
  <a class="topo__marca" href="/" aria-label="WS Naturais, página inicial"><img class="topo__logo" src="/img/logo.png" width="124" height="100" alt=""><img class="topo__logo topo__logo--claro" src="/img/logo-claro.png" width="124" height="99" alt=""></a>
  <nav class="topo__abas" aria-label="Abas do site">${links}</nav>
  <a class="botao botao--contorno topo__revender" data-toque="abrir" href="/contato.html#revender">Quero revender</a>
  <button class="topo__menu" type="button" aria-expanded="false" aria-controls="gaveta" data-abrir-menu>Abas</button>
</header>
<div class="gaveta" id="gaveta" data-gaveta hidden>
  <nav aria-label="Abas do site (celular)"><a href="/">Início</a>${links}</nav>
</div>
<nav class="polegar" aria-label="Atalhos">
  <a href="/produtos.html"${aba === 'produtos' ? ' aria-current="page"' : ''}>Produtos</a>
  <a href="/contato.html#revender"${aba === 'contato' ? ' aria-current="page"' : ''}>Quero revender</a>
  <button type="button" data-polegar-abas aria-expanded="false" aria-controls="gaveta">Abas</button>
</nav>`;
}

export function rodape() {
  const ano = 2026;
  return `<footer class="rodape">
  <div class="rodape__marca">
    <img src="/img/logo-claro.png" width="124" height="98" alt="WS Naturais" loading="lazy">
    <p class="rodape__slogan">Saudável como a vida deve ser.</p>
  </div>
  <div class="rodape__col">
    <h2>Fale com a gente</h2>
    <p>${CONTATOS.razao}<br>${CONTATOS.endereco}</p>
    <p><a href="mailto:${CONTATOS.email}">${CONTATOS.email}</a><br><a href="${CONTATOS.telefoneLink}">${CONTATOS.telefone}</a></p>
  </div>
  <div class="rodape__col">
    <h2>Abas</h2>
    <p><a href="/">Início</a><br>${ABAS.map(([, n, h]) => `<a href="${h}">${n}</a>`).join('<br>')}<br><a href="https://wsnaturais.com.br/politica-de-privacidade/">Política de Privacidade</a></p>
  </div>
  <div class="rodape__col">
    <h2>Redes</h2>
    <p><a href="${CONTATOS.instagram}" rel="noopener">Instagram</a><br><a href="${CONTATOS.facebook}" rel="noopener">Facebook</a><br><a href="${CONTATOS.linkedin}" rel="noopener">LinkedIn</a><br><a href="${CONTATOS.youtube}" rel="noopener">YouTube</a></p>
  </div>
  <p class="rodape__fim">© WS Naturais ${ano}. Proposta · Real Forte Lab. Fotos marcadas como "imagem ilustrativa" foram criadas sobre o produto real e serão trocadas por fotos da empresa.</p>
</footer>`;
}

// <img data-foto="nome" data-largura="720" sizes="..."> → src, srcset, width e height reais
let IMAGENS = null;
export function trocarFotos(html, raiz) {
  if (!IMAGENS) IMAGENS = JSON.parse(readFileSync(resolve(raiz, 'src/dados/imagens.json'), 'utf8'));
  return html.replace(/<img([^>]*?)\sdata-foto="([^"]+)"([^>]*)>/g, (tudo, antes, nome, depois) => {
    const img = IMAGENS[nome];
    if (!img) throw new Error(`Imagem que não existe em imagens.json: ${nome}`);
    const resto = antes + depois;
    const pedida = Number((resto.match(/data-largura="(\d+)"/) || [])[1] || 720);
    const ws = img.larguras;
    const w = ws.find((x) => x >= pedida) || ws[ws.length - 1];
    const limpo = resto.replace(/\sdata-largura="\d+"/, '');
    return `<img${limpo} src="/img/${img.arq}-${w}.webp" srcset="${ws.map((x) => `/img/${img.arq}-${x}.webp ${x}w`).join(', ')}" width="${img.w}" height="${img.h}">`;
  });
}
