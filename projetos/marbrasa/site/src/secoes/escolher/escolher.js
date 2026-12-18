// Escolha a sua pedra: o fim do Início é a escolha (regra 9 da skill site-de-outro-mundo).
// As 27 chapas reais ficam num arco. A rolagem gira o arco; a chapa da frente acende,
// mostra o nome, a família e a origem (da ficha), e pinta o fundo da seção com a cor
// medida da própria foto (cores.json, gerado por ferramentas/escolher.py).
// Só roda no computador com movimento liberado; no resto fica a lista de base.
import cores from './cores.json';

export function iniciarEscolher(secao) {
  const larga = matchMedia('(min-width:900px)').matches;
  const chapas = [...secao.querySelectorAll('.escolher__chapa')];
  const familias = [...secao.querySelectorAll('.escolher__familia')];
  const pintar = (slug) => {
    const c = cores[slug]; if (!c) return;
    secao.style.setProperty('--fundo', c.fundo);
    secao.style.setProperty('--tinta', c.clara ? 'var(--grafite)' : 'var(--giz)');
    secao.classList.toggle('clara', c.clara);
  };

  // Celular: sem arco. A chapa que chega ao centro da fileira pinta o fundo (o mesmo gesto, com o dedo).
  if (!larga) {
    const olho = new IntersectionObserver((vistas) => {
      vistas.forEach((v) => { if (v.isIntersecting) pintar(v.target.dataset.slug); });
    }, { root: null, rootMargin: '0px -40% 0px -40%', threshold: 0.5 });
    chapas.forEach((c) => olho.observe(c));
    return;
  }

  const N = chapas.length;
  const largura = Math.min(400, innerWidth * 0.27);
  secao.classList.add('escolher--arco');
  secao.style.setProperty('--passos', N - 1);
  secao.style.setProperty('--largura-chapa', `${largura}px`);
  // No arco, o teclado usa o painel da frente (botão da ficha e índice); as chapas saem da ordem do Tab
  chapas.forEach((c) => { c.querySelector('a').tabIndex = -1; });
  secao.querySelector('[data-dica-arco]').hidden = false;
  // no arco a dica da fileira (deslizar de lado) não vale: some
  secao.querySelector('[data-dica-fileira]').hidden = true;

  // O painel da frente: família, nome, origem e os botões, sempre da chapa da frente
  const frente = secao.querySelector('[data-frente]');
  frente.hidden = false;
  const indice = familias.map((f) => `<li><button type="button" data-ir="${f.dataset.familia}">${f.querySelector('h3').firstChild.textContent.trim()}</button></li>`).join('');
  frente.innerHTML = `<p class="frente__familia"></p><h3></h3><p class="dado"></p>
    <div class="botoes"><a class="botao botao--cheio" data-ficha href="#">Ver a ficha</a></div>
    <ul class="escolher__indice">${indice}</ul>`;
  const [pFamilia, h3, pDado] = [frente.querySelector('.frente__familia'), frente.querySelector('h3'), frente.querySelector('.dado')];
  const botaoFicha = frente.querySelector('[data-ficha]');

  let atual = -1;
  function mostrar(i) {
    if (i === atual) return; atual = i;
    const c = chapas[i], fam = c.closest('.escolher__familia');
    h3.textContent = c.querySelector('.escolher__nome b').textContent;
    const origem = c.querySelector('.escolher__origem').textContent;
    pDado.textContent = c.querySelector('.escolher__nome span').textContent + (origem ? ` · ${origem}` : '');
    pFamilia.textContent = fam.querySelector('p').textContent;
    botaoFicha.href = c.querySelector('a').getAttribute('href');
    frente.querySelectorAll('[data-ir]').forEach((b) => b.setAttribute('aria-current', b.dataset.ir === fam.dataset.familia));
    pintar(c.dataset.slug);
  }

  // Rolagem → a fileira corre. A chapa do centro fica de frente e inteira; as vizinhas
  // viram para dentro e recuam, como chapas num cavalete visto de frente (um arco).
  function rolar() {
    const r = secao.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const pos = p * (N - 1);
    chapas.forEach((c, i) => {
      const d = i - pos, ad = Math.abs(d), lado = Math.sign(d);
      const x = lado * (ad < 1 ? ad * largura * .66 : largura * .66 + (ad - 1) * largura * .34);
      const giro = -lado * Math.min(ad, 1) * 40;
      const z = -Math.min(ad, 1) * 220 - Math.max(0, ad - 1) * 60;
      c.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${giro}deg)`;
      c.style.zIndex = String(100 - Math.round(ad * 10));
      c.style.setProperty('--vis', d < -2.2 || d > 3.4 ? 0 : 1);   // à esquerda fica o texto: o arco mostra menos chapas desse lado
      c.style.setProperty('--luz', ad < .5 ? 1 : Math.max(.45, .82 - ad * .12));
    });
    mostrar(Math.round(pos));
  }
  addEventListener('scroll', () => requestAnimationFrame(rolar), { passive: true });
  rolar();

  // Índice das famílias: leva a rolagem até a primeira chapa daquela família
  frente.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]'); if (!b) return;
    const i = chapas.findIndex((c) => c.closest('.escolher__familia').dataset.familia === b.dataset.ir);
    const topo = secao.offsetTop + (i / (N - 1)) * (secao.offsetHeight - innerHeight);
    scrollTo({ top: topo + 2, behavior: 'smooth' });
  });
}
