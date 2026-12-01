/* =====================================================================
   REALFORT SQUAD NO PAINEL (tela Início)

   O painel do Squad é o de realfort-squad/ (a foto aprovada + interface de vidro no jeito Apple).
   O montar.py traz de lá três coisas: SQUAD_CSS, SQUAD_HTML e a função iniciarSquad(RAIZ, PONTE).
   Aqui ele é colocado na tela, numa "sombra" (shadow DOM): o CSS do painel não mexe no Squad e o do Squad
   não mexe no painel. A PONTE (abaixo) liga o Squad aos dados de verdade:
   - empresa do topo = a escolhida no Início (guardada só neste navegador); setores = os dela, com a cor da saúde;
   - Report gera o relatório do setor ou da empresa em PDF (os mesmos geradores dos botões do painel),
     mostra a prévia (jeito Quick Look) e só salva se você aprovar;
   - Sherlock e Data respondem com os números do painel; os outros anotam o pedido (ferramenta ainda não ligada);
   - a barra de menu do Mac leva para as outras telas do painel.
   No Início o Squad é o painel principal do Real Forte Lab: fica no meio da tela, com a barra lateral do Lab ao lado
   (empresas, RF Intelligence, Biblioteca, RF Sinais, Ajustes), como era o painel de antes.
   Modo apresentação (#ap-<empresa>): tela cheia, só a empresa apresentada aparece; Esc volta para a página dela.
   ===================================================================== */

/* ---------- Base (usada também pela galáxia da Biblioteca e pelo PDF) ---------- */
// A galáxia da Biblioteca precisa de 3D (Three.js + WebGL); sem isso a Biblioteca fica só com a lista
let temWebGL = null;
function campoDisponivel() {
  if (temWebGL != null) return temWebGL;
  try { const c = document.createElement('canvas'); temWebGL = !!(window.THREE && window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (x) { temWebGL = false; }
  return temWebGL;
}
const movimentoReduzido = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
/* A logo é clara (feita para fundo escuro)? Mede o brilho médio dos pontos que aparecem (não transparentes).
   Logo clara vai em cartão azul-marinho; logo escura, em cartão branco. Usada no PDF do relatório. */
function logoEhClara(img) {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 48; const q = c.getContext('2d'); q.drawImage(img, 0, 0, 48, 48);
    const d = q.getImageData(0, 0, 48, 48).data; let soma = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; soma += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; n++; }
    if (n < 40) return false;
    // logo sem transparência (fundo pintado): olha só a borda para saber a cor do fundo
    const cheia = n > 48 * 48 * 0.9;
    if (cheia) { let b = 0, nb = 0; for (let k = 0; k < 48; k++) [[k, 0], [k, 47], [0, k], [47, k]].forEach(([x, y]) => { const i = (y * 48 + x) * 4; b += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; nb++; }); return b / nb < 0.35 ? 'fundoEscuro' : false; }
    return soma / n > 0.72;
  } catch (x) { return false; }
}

/* ---------- O Squad na tela ---------- */
const SQ = { host: null, api: null, ap: '' };   // host = o elemento que guarda a sombra; api = o que iniciarSquad devolve; ap = empresa em apresentação
// Navegador novo o bastante (sombra + unidades de contêiner)? Senão o Início volta a ser a lista de empresas
function squadDisponivel() {
  return !!(document.body && document.body.attachShadow && window.CSS && CSS.supports && CSS.supports('container-type', 'inline-size'));
}
function empresaDoSquad() { return SQ.ap ? empresaPorId(SQ.ap) : empresaDoEscritorio(empresasAtivas()); }
// Empresa que aparece no Squad: a escolhida no Início (guardada só neste navegador) ou a primeira
function empresaDoEscritorio(ativas) {
  let id = UI.escritorioEmpresa;
  if (!id) { try { id = localStorage.getItem('rf-escritorio-empresa') || ''; } catch (x) { id = ''; } }
  return ativas.find((e) => e.id === id) || ativas[0] || null;
}
function escolherEmpresaDoEscritorio(id) {
  UI.escritorioEmpresa = id;
  try { localStorage.setItem('rf-escritorio-empresa', id); } catch (x) { /* sem guardar: volta para a primeira no F5 */ }
}
// O Squad é montado uma vez só e mudado de lugar: entra no #squad-lugar que a tela Início (ou a apresentação) desenha
/* O Squad é pesado (foto grande + animação). Ele só começa depois que o Claude responder sobre o microfone,
   para a página estar leve nesse momento, como no RF Voz novo que grava. No máximo 6 s de espera. */
let squadLiberado = false;
window.liberarSquad = () => { if (squadLiberado) return; squadLiberado = true; if (document.getElementById('squad-lugar')) mostrarSquad(SQ.ap); };
setTimeout(() => window.liberarSquad(), 6000);
function mostrarSquad(apId) {
  SQ.ap = apId || '';
  if (!squadLiberado) return;   // ainda esperando a resposta do microfone
  const lugar = document.getElementById('squad-lugar'); if (!lugar) return;
  if (!SQ.host) {
    SQ.host = document.createElement('div'); SQ.host.id = 'squad-host'; SQ.host.setAttribute('aria-label', 'Realfort Squad');
    const sombra = SQ.host.attachShadow({ mode: 'open' });
    sombra.innerHTML = '<style>' + SQUAD_CSS + '</style>' + SQUAD_HTML;
    lugar.appendChild(SQ.host);
    SQ.api = iniciarSquad(sombra, PONTE_SQUAD);
  } else if (SQ.host.parentNode !== lugar) lugar.appendChild(SQ.host);
  centralizarNoCelular(lugar);
  SQ.host.hidden = false;
  document.body.classList.add('squad-aberto'); document.body.classList.toggle('apresentando', !!SQ.ap);
  SQ.api.atualizar();
}
// celular: o card é mais largo que a tela (dá para arrastar); começa centralizado no Atlas
function centralizarNoCelular(lugar) {
  requestAnimationFrame(() => {
    if (lugar.dataset.centrado === '1' || !lugar.isConnected || lugar.scrollWidth <= lugar.clientWidth + 4) return;
    lugar.scrollLeft = (lugar.scrollWidth - lugar.clientWidth) / 2; lugar.dataset.centrado = '1';
  });
}
window.addEventListener('resize', () => { const l = document.getElementById('squad-lugar'); if (l) { delete l.dataset.centrado; centralizarNoCelular(l); } });
function esconderSquad() {
  document.body.classList.remove('squad-aberto', 'apresentando');
  if (!SQ.host || SQ.host.hidden) return;
  SQ.api.fecharTudo(); SQ.host.hidden = true; SQ.ap = '';
  document.body.appendChild(SQ.host);   // fica guardado (escondido) até voltar ao Início
}
// gargalo resolvido: se o Squad estiver na tela, o time comemora
function comemorarNoSquad() { if (SQ.api && SQ.host && !SQ.host.hidden) SQ.api.comemorar(); }

/* ---------- A PONTE: o que o Squad pergunta ao painel ---------- */
const COR_SAUDE_CSS = { saudavel: '#2fbf71', atencao: '#f0b429', critico: '#f0523f', andamento: '#4d8ff0', sem: '#8796ad' };
const PONTE_SQUAD = {
  apresentando: () => !!SQ.ap,
  cliente: () => { const e = empresaDoSquad(); return e ? { id: e.id, nome: e.nome } : null; },
  // a lista de empresas nunca aparece no modo apresentação (privacidade do cliente)
  clientes: () => (SQ.ap ? [] : empresasAtivas().map((e) => ({ id: e.id, nome: e.nome }))),
  escolherCliente: (id) => { escolherEmpresaDoEscritorio(id); SQ.api.atualizar(); },
  novaEmpresa: () => formEmpresa(null),
  editarEmpresa: () => { const e = empresaDoSquad(); if (e) formEmpresa(e); },
  setores: () => {
    const e = empresaDoSquad(); if (!e) return [];
    return setoresDa(e.id).map((s) => { const d = diagnosticoDe(s); return { id: s.id, nome: s.nome, cor: COR_SAUDE_CSS[d.saude] || COR_SAUDE_CSS.sem, saude: (SAUDE[d.saude] || SAUDE.sem).nome }; });
  },
  // telas do painel no menu Janela (e na busca)
  paginas: () => [
    { nome: 'RF Intelligence', hash: '#ia' }, { nome: 'Biblioteca de soluções', hash: '#biblioteca' },
    { nome: 'RF Sinais', hash: '#sinais', selo: sinaisNovos() ? String(sinaisNovos()) : '' },
    { nome: 'Ajustes do painel', hash: '#ajustes' },
    { nome: 'RF Voz (reuniões)', hash: '#reunioes' }, { nome: 'Leitor de planilha', hash: '#planilha' }, { nome: 'Fábrica de ferramentas', hash: '#fabrica' }, { nome: 'Mapa mental', hash: '#mapa' }
  ],
  abrir: (hash) => { location.hash = hash; },
  qualRelatorio: (texto, setorId) => qualRelatorio(texto, setorId),
  relatorio: (p) => (p.tipo === 'setor' ? pdfDoSetor(p.id) : pdfDaEmpresa(p.id)),
  previa: (G, avatar, fim) => abrirPreviaPDF(G, avatar, fim),
  responder: (id, texto) => respostaDoTime(id, texto),
  // Builder: qual setor o pedido quer (o citado ou o marcado em Setores); abre as Oportunidades do setor e começa a ler
  setorDoPedido: (texto, setorId) => { const p = qualRelatorio(texto, setorId); if (p.tipo === 'setor' || p.duvida) return p;
    const e = empresaDoSquad(); return { duvida: e && setoresDa(e.id).length ? `De qual setor? Setores da ${nomeCurto(e)}: ${setoresDa(e.id).map((s) => s.nome).join(', ')}.` : 'Esta empresa ainda não tem setores.' }; },
  ferramentas: (setorId) => { location.hash = 'so-' + setorId; setTimeout(() => sugerirFerramentas(setorId), 350); },
  escolherAgente: (texto, agentes) => escolherAgentePelaIA(texto, agentes),
  // Sugestões prontas na gaveta de cada agente (parte-estudio.js). Apresentando para o cliente: nenhuma (nada de outra tela)
  sugestoes: (agenteId, setorId) => (SQ.ap ? [] : sugestoesDoAgente(agenteId, (empresaDoSquad() || {}).id, setorId)),
  preparar: (s) => prepararSugestao(s),   // trabalha sem mudar de tela; o escritório mostra pronto e o Lucas toca em Abrir
  prepararFerramentas: (setorId) => prepararFerramentas(setorId),
  // Pedido que é de um espaço do Estúdio (reunião, planilha, construir ferramenta)
  atalho: (texto) => (SQ.ap ? null : atalhoDoEstudio(texto)),
  // Atlas conversa de verdade (IA com as ferramentas do painel; parte-estudio.js). Sem IA: o caminho antigo
  iaLigada: () => atlasLigado(),
  entregas: (lista) => { ILHA.agentes = lista; atualizarIlha(); },   // a ilha do topo mostra os agentes trabalhando em qualquer tela
  // microfone do Atlas: o ditado do Claude (o do navegador é bloqueado dentro do Claude)
  ditado: { ligado: () => ditadoLigado(), comecar: (alvo) => ditarPara(alvo), parar: () => pararDitado() },
  conversar: (texto, agenteId, cb) => conversarComAtlas(texto, agenteId, cb),
  backup: () => baixarBackup(),
  sairApresentacao: () => { if (SQ.ap) location.hash = 'e-' + SQ.ap; }
};

// Qual relatório o pedido quer: o setor citado, a empresa toda, ou o setor marcado em Setores
function qualRelatorio(texto, setorId) {
  const e = empresaDoSquad(); if (!e) return { duvida: 'Escolha uma empresa no topo antes de pedir o relatório.' };
  const t = normal(texto), setores = setoresDa(e.id);
  const escapar = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // primeiro o nome inteiro do setor; depois uma palavra forte do nome (4 letras ou mais)
  const achado = setores.find((s) => t.includes(normal(s.nome)))
    || setores.find((s) => normal(s.nome).split(/\s+/).filter((w) => w.length >= 4).some((w) => new RegExp('\\b' + escapar(w)).test(t)));
  if (achado) return { tipo: 'setor', id: achado.id, nome: achado.nome };
  if (/empresa|diagnost|geral|complet|todos os setores|inteir/.test(t) || !setores.length) return { tipo: 'empresa', id: e.id, nome: e.nome };
  const marcado = setores.find((s) => s.id === setorId);
  if (marcado) return { tipo: 'setor', id: marcado.id, nome: marcado.nome };
  return { duvida: `De qual setor? Ou é o relatório da empresa toda? Setores da ${nomeCurto(e)}: ${setores.map((s) => s.nome).join(', ')}.` };
}
// Respostas de verdade, só com o que está no painel (nada inventado). null = esse agente não tem como responder isso ainda
function respostaDoTime(id, texto) {
  const e = empresaDoSquad(); if (!e) return null;
  const t = normal(texto);
  if (id === 'sherlock' && /gargal|problema|trava|pior|maior|causa|investig|por que|porque|motivo/.test(t)) {
    const abertos = gargalosDa(e.id).filter((g) => situacaoDe(g) !== 'Resolvido');
    if (!abertos.length) return `A ${nomeCurto(e)} não tem gargalo aberto no painel.`;
    const peso = (g) => numero(g.horasAntes) || 0;
    const g = abertos.slice().sort((a, b) => peso(b) - peso(a))[0], s = setorPorId(g.setorId);
    return `O que o painel mostra: o maior gargalo aberto da ${nomeCurto(e)} é “${g.titulo}”${s ? `, em ${s.nome}` : ''}${peso(g) ? `, com ${fmtHoras(peso(g))} h/mês antes da melhoria` : ''}. São ${plural(abertos.length, 'gargalo aberto', 'gargalos abertos')} no total.`;
  }
  if (id === 'data' && /hora|nota|quant|numero|indicador|check|total|resolv|dado/.test(t)) {
    const horas = somaHoras(itensDa(e.id)), ck = checkupDa(e.id), c = contagem(gargalosDa(e.id));
    return `Na ${nomeCurto(e)}: ${horas ? fmtHoras(horas) + ' h/mês devolvidas' : 'nenhuma hora devolvida anotada ainda'}; nota do check-up ${ck.nota == null ? 'ainda sem nota' : ck.nota}; ${plural(c['Resolvido'], 'gargalo resolvido', 'gargalos resolvidos')} e ${plural(gargalosDa(e.id).length - c['Resolvido'], 'aberto', 'abertos')}.`;
  }
  return null;
}
// Nenhuma palavra bateu: a IA do painel escolhe o agente (devolve '' se nenhum servir ou se a IA não estiver ligada)
function escolherAgentePelaIA(texto, agentes) {
  if (!(typeof ia !== 'undefined' && ia && ia.json)) return Promise.resolve('');
  return ia.json(`Você é o Atlas, coordenador de um time de agentes. Escolha quem atende o pedido abaixo.
Agentes: ${agentes.filter((a) => a.id !== 'atlas').map((a) => `${a.id} (${a.faz})`).join('; ')}
Pedido: "${String(texto).replace(/"/g, "'")}"
Responda só JSON: {"agente": "id"}. Se nenhum servir, {"agente": ""}.`).then((r) => String((r && r.agente) || '').toLowerCase().trim(), () => '');
}

/* ---------- Prévia do PDF (jeito Quick Look): páginas de verdade, Fechar e Salvar… ----------
   Salvar… = aviso do Claude e depois a janela do Mac para escolher a pasta (Mesa ou outra). Nada é salvo sem você aprovar.
   F5 descarta a prévia. */
const PDFJS_WORKER = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
const PREVIA = { el: null, G: null, fim: null };
function abrirPreviaPDF(G, avatar, fim) {
  fecharPreviaPDF();
  PREVIA.G = G; PREVIA.fim = fim || {};
  const podeSalvar = !!downloads;
  const el = document.createElement('div'); el.className = 'ql';
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Prévia: ' + G.titulo);
  el.innerHTML = `<div class="ql-fundo" data-ql="fechar"></div>
    <div class="ql-janela">
      <header class="ql-cab">${avatar ? `<img class="ql-av" src="${esc(avatar)}" alt="">` : ''}<div class="ql-tit"><b>${esc(G.titulo)}</b><span>${esc(G.nome)} · <span class="ql-pags">abrindo as páginas…</span></span></div>
        <div class="ql-bts"><button type="button" class="ql-b2" data-ql="fechar">Fechar</button><button type="button" class="ql-b1" data-ql="salvar" ${podeSalvar ? '' : 'disabled'}>Salvar…</button></div></header>
      ${G.falta && G.falta.length ? `<p class="ql-aviso">Em branco neste relatório: ${esc(G.falta.join(', '))}. Sai como “não preenchido”. Quem preenche é você, na <a href="${esc(G.link)}" data-ql="fechar">aba Relatório do setor</a>.</p>` : ''}
      ${podeSalvar ? '' : '<p class="ql-aviso">Salvar funciona com o painel aberto no app Claude.</p>'}
      <p class="ql-msg" aria-live="polite" hidden></p>
      <div class="ql-paginas" tabindex="0" aria-label="Páginas do PDF"></div>
    </div>`;
  document.body.appendChild(el); PREVIA.el = el;
  void el.offsetWidth; el.classList.add('aberto');
  el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-ql]'); if (!b) return; if (b.dataset.ql === 'salvar') salvarPreviaPDF(); else fecharPreviaPDF(); });
  document.addEventListener('keydown', teclaNaPrevia, true);
  const s = el.querySelector('[data-ql="salvar"]'); if (!s.disabled) s.focus();
  desenharPaginasPDF(G, el);
}
function teclaNaPrevia(ev) { if (ev.key === 'Escape' && PREVIA.el) { ev.stopPropagation(); ev.preventDefault(); fecharPreviaPDF(); } }
async function desenharPaginasPDF(G, el) {
  const caixa = el.querySelector('.ql-paginas'), contador = el.querySelector('.ql-pags'), lib = window.pdfjsLib;
  const semPrevia = (motivo) => { caixa.innerHTML = `<p class="ql-vazio">${esc(motivo)} O PDF está pronto: você ainda pode salvar.</p>`; contador.textContent = 'sem prévia'; };
  if (!lib) { semPrevia('A prévia não carregou (a biblioteca de PDF não abriu; confira a internet).'); return; }
  try {
    if (!lib.GlobalWorkerOptions.workerSrc) lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await lib.getDocument({ data: new Uint8Array(await G.blob.arrayBuffer()) }).promise;
    G.paginas = pdf.numPages; contador.textContent = plural(pdf.numPages, 'página', 'páginas');
    const largura = Math.max(240, Math.min(caixa.clientWidth - 32, 820)), dpr = Math.min(2, window.devicePixelRatio || 1);
    for (let i = 1; i <= pdf.numPages; i++) {
      if (PREVIA.el !== el) return;   // a prévia foi fechada no meio
      const pagina = await pdf.getPage(i), base = pagina.getViewport({ scale: 1 }), vista = pagina.getViewport({ scale: (largura / base.width) * dpr });
      const c = document.createElement('canvas'); c.width = Math.round(vista.width); c.height = Math.round(vista.height);
      c.style.width = largura + 'px'; c.className = 'ql-pagina'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Página ${i} de ${pdf.numPages}`);
      caixa.appendChild(c);
      await pagina.render({ canvasContext: c.getContext('2d'), viewport: vista }).promise;
    }
    G.desenhadas = pdf.numPages;
  } catch (x) { semPrevia(`Não deu para mostrar a prévia (${String((x && x.message) || x)}).`); }
}
function mensagemNaPrevia(texto, tipo) { const m = PREVIA.el && PREVIA.el.querySelector('.ql-msg'); if (!m) return; m.textContent = texto; m.dataset.tipo = tipo || ''; m.hidden = !texto; }
async function salvarPreviaPDF() {
  const G = PREVIA.G, fim = PREVIA.fim; if (!G || !downloads) return;
  const b = PREVIA.el.querySelector('[data-ql="salvar"]'); b.disabled = true; b.textContent = 'Salvando…'; mensagemNaPrevia('');
  try {
    await downloads.save({ filename: G.nome, data: G.blob });
    fecharPreviaPDF(); if (fim.salvo) fim.salvo();
  } catch (x) {
    const k = x && x.code;
    mensagemNaPrevia(k === 'declined' ? 'Você cancelou no aviso do Claude. O PDF continua aqui: dá para salvar de novo.'
      : k === 'rate_limited' ? 'Já tem um aviso de salvar aberto. Responda ele primeiro.' : 'Não deu para salvar agora. Tente de novo.', 'erro');
    b.disabled = false; b.textContent = 'Salvar…';
  }
}
function fecharPreviaPDF() {
  document.removeEventListener('keydown', teclaNaPrevia, true);
  const el = PREVIA.el; PREVIA.el = null; PREVIA.G = null; PREVIA.fim = null;
  if (el) { el.classList.remove('aberto'); el.classList.add('saindo'); setTimeout(() => el.remove(), movimentoReduzido() ? 0 : 220); }
}
