// Cabeçalho e rodapé escritos UMA vez e colados em cada aba na hora do build.
// Assim o site funciona sem JavaScript no navegador e ninguém precisa repetir HTML.
export const ABAS = [
  { id: 'inicio', nome: 'Início', href: '/' },
  { id: 'pedras', nome: 'Pedras', href: '/pedras.html' },
  { id: 'pedreiras', nome: 'Pedreiras', href: '/pedreiras.html' },
  { id: 'marmoraria', nome: 'Marmoraria', href: '/marmoraria.html' },
  { id: 'a-marbrasa', nome: 'A Marbrasa', href: '/a-marbrasa.html' },
  { id: 'contato', nome: 'Contato', href: '/contato.html' },
];
export const CONTATO = {
  telefone: '+55 (28) 2101-5255', telefoneLink: 'tel:+552821015255',
  email: 'marbrasa@marbrasa.com.br',
  whatsapp: '5528999136971',
  endereco: 'Avenida Francisco Mardegan, 631, Bairro Marbrasa, Cachoeiro de Itapemirim/ES',
  instagram: 'https://www.instagram.com/marbrasaoficial/',
  linkedin: 'https://br.linkedin.com/company/marbrasa',
  facebook: 'https://www.facebook.com/marbrasa',
  youtube: 'https://www.youtube.com/@marbrasa9146',
};
export const zap = (texto) => `https://api.whatsapp.com/send?phone=${CONTATO.whatsapp}&text=${encodeURIComponent(texto)}`;

// A régua: as 17 barras do símbolo. 6 delas são as abas (barras 2, 5, 8, 11, 14 e 17).
// Barras de posição par (1ª, 3ª…) ficam baixas e as outras altas, como no logo.
export function cabecalho(abaAtual, tom) {
  const barras = [];
  for (let i = 0; i < 17; i++) {
    const aba = (i - 1) % 3 === 0 ? ABAS[(i - 1) / 3] : null;
    const alta = i % 2 === 1;
    if (aba) {
      const atual = aba.id === abaAtual;
      barras.push(`<a class="regua__barra regua__barra--aba${alta ? ' alta' : ''}${atual ? ' atual' : ''}" href="${aba.href}"${atual ? ' aria-current="page"' : ''}><span class="regua__nome">${aba.nome}</span></a>`);
    } else {
      barras.push(`<span class="regua__barra${alta ? ' alta' : ''}" aria-hidden="true"></span>`);
    }
  }
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo topo--${tom}" data-topo>
  <a class="topo__marca" href="/" aria-label="Marbrasa, página inicial"><img src="/marca/logo-branco.png" alt="Marbrasa" width="900" height="379"></a>
  <nav class="regua" aria-label="Abas do site">${barras.join('')}</nav>
  <a class="topo__zap" href="${zap('Olá! Vim pelo site e quero falar com vendas.')}" target="_blank" rel="noopener">Falar com vendas</a>
  <button class="topo__abrir" type="button" aria-expanded="false" aria-controls="gaveta" data-abrir-menu>
    <span class="topo__icone" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> Abas
  </button>
</header>
<div class="gaveta" id="gaveta" hidden data-gaveta>
  <nav aria-label="Abas do site (celular)"><ol>${ABAS.map((a, i) => `<li><a href="${a.href}"${a.id === abaAtual ? ' aria-current="page"' : ''}><span class="num">${String(i + 1).padStart(2, '0')}</span>${a.nome}</a></li>`).join('')}</ol></nav>
  <a class="botao botao--cheio" href="${zap('Olá! Vim pelo site e quero falar com vendas.')}" target="_blank" rel="noopener">Falar com vendas</a>
</div>
<div class="polegar" data-polegar>
  <button class="polegar__abas" type="button" aria-controls="gaveta" data-polegar-abas><span class="topo__icone" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> Abas</button>
  <a class="polegar__vendas" href="${zap('Olá! Vim pelo site e quero falar com vendas.')}" target="_blank" rel="noopener">Falar com vendas</a>
</div>`;
}

export function rodape() {
  const c = CONTATO;
  return `<footer class="rodape">
  <div class="rodape__grade">
    <div>
      <img src="/marca/logo-branco.png" alt="Marbrasa" width="900" height="379" loading="lazy">
      <p style="margin-top:20px">Do bloco ao projeto. 57 anos transformando rochas naturais em possibilidades.</p>
    </div>
    <div><h2>Fale com a gente</h2><ul>
      <li><a href="${c.telefoneLink}">${c.telefone}</a></li>
      <li><a href="mailto:${c.email}">${c.email}</a></li>
      <li><a href="${zap('Olá! Vim pelo site e quero falar com vendas.')}" target="_blank" rel="noopener">Falar com vendas (WhatsApp)</a></li>
    </ul></div>
    <div><h2>Onde estamos</h2><p>${c.endereco}.</p></div>
    <div><h2>Acompanhe</h2><ul>
      <li><a href="${c.instagram}" target="_blank" rel="noopener">Instagram @marbrasaoficial</a></li>
      <li><a href="${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a href="${c.youtube}" target="_blank" rel="noopener">YouTube</a></li>
      <li><a href="${c.facebook}" target="_blank" rel="noopener">Facebook</a></li>
    </ul></div>
  </div>
  <div class="rodape__fim"><span>Marbrasa · Cachoeiro de Itapemirim, Espírito Santo</span><span>Proposta · Real Forte Lab · não é o site oficial</span></div>
</footer>`;
}
