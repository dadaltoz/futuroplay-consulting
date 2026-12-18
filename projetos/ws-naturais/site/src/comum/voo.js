// O PACOTE VOA PARA A FICHA (ideia 10).
// Usa a transição entre páginas do próprio navegador (CSS @view-transition em base.css).
// O pacote que a pessoa clicou leva o nome "pacote"; na ficha, a foto grande tem o mesmo nome,
// então o navegador faz o pacote voar de um lugar ao outro. Na volta (botão voltar), o caminho se inverte.
// Navegador sem esse recurso só troca de página, como sempre. Com movimento reduzido, o CSS desliga a transição.

const NOME = 'pacote';

// só um elemento por página pode ter o nome; limpa quem tinha antes
function limparNomes() {
  document.querySelectorAll('[data-voo-nomeado]').forEach((el) => {
    el.style.viewTransitionName = '';
    delete el.dataset.vooNomeado;
  });
}

function nomear(el) {
  limparNomes();
  el.style.viewTransitionName = NOME;
  el.dataset.vooNomeado = '';
}

// o pacote só voa se estiver visível na tela; voar de fora da tela parece erro
function visivel(el) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
}

// o slug do produto a partir de um endereço /produtos/<slug>.html
const slugDe = (url) => (new URL(url, location.href).pathname.match(/^\/produtos\/([^/]+)\.html$/) || [])[1];

/**
 * Liga o voo numa página com vários pacotes (vitrine, fileira do Início).
 * @param {(slug: string) => Element | null} acharFoto devolve a foto do pacote daquele produto nesta página
 */
export function ligarVoo(acharFoto) {
  // IDA: o clique num link de ficha nomeia a foto daquele produto
  document.addEventListener('click', (ev) => {
    const link = ev.target.closest('a[href]');
    if (!link || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const slug = slugDe(link.href);
    if (!slug) return;
    // a foto dentro do próprio link clicado vence; senão, a foto daquele produto nesta página
    const foto = link.querySelector('img') || acharFoto(slug);
    if (foto && visivel(foto)) nomear(foto);
  });

  // VOLTA: chegando de uma ficha, a foto daquele produto recebe o nome para o pacote pousar no lugar dele
  addEventListener('pagereveal', (ev) => {
    if (!ev.viewTransition) return;
    const veioDe = window.navigation?.activation?.from?.url;
    const slug = veioDe && slugDe(veioDe);
    const foto = slug && acharFoto(slug);
    if (foto && visivel(foto)) {
      nomear(foto);
      ev.viewTransition.finished.finally(limparNomes);
    } else {
      limparNomes();
    }
  });

  // voltou pelo cache do navegador: tira o nome que ficou da ida
  addEventListener('pageshow', (ev) => { if (ev.persisted) limparNomes(); });
}
