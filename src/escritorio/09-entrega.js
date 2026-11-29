/* =====================================================================
   ENTREGA DE DOCUMENTOS DO REPORT (pedido do Lucas)

   O que faz: você pede ao Atlas um relatório ("Report, relatório do setor Comercial" ou
   "Report, relatório da empresa"). O Report vai até a estação, gera o PDF de verdade (os mesmos
   geradores dos botões do painel), mostra a prévia fiel (pdf.js) e só salva se você aprovar.
   Salvar… abre o aviso do Claude e depois a janela do Mac para escolher a pasta (Mesa ou outra).

   Só dois documentos: relatório do SETOR (relatório de passagem) e relatório da EMPRESA
   (diagnóstico operacional). Nada mais.
   Sem dado: se o pedido não diz qual setor, o Report pergunta. O que estiver em branco no
   relatório do setor aparece como aviso na prévia (quem preenche é o Lucas, na aba Relatório).
   F5: a prévia some e nada fica salvo. O arquivo só existe se você clicou em Salvar.
   ===================================================================== */

const ENTREGA = { atual: null, el: null };   // o documento esperando sua aprovação e a janela da prévia
const PDFJS_WORKER = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

// Qual documento o pedido quer: setor (pelo nome), empresa toda, ou pergunta de volta
function documentoPedido(texto) {
  const e = typeof empresaPorId === 'function' && empresaPorId(CAMPO.empresaId);
  if (!e) return { duvida: 'Escolha uma empresa no hub antes de pedir o relatório.' };
  const t = normal(texto), setores = setoresDa(e.id);
  const escapar = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // primeiro o nome inteiro do setor; depois uma palavra forte do nome (4 letras ou mais)
  const achado = setores.find((s) => t.includes(normal(s.nome)))
    || setores.find((s) => normal(s.nome).split(/\s+/).filter((w) => w.length >= 4).some((w) => new RegExp('\\b' + escapar(w)).test(t)));
  if (achado) return { tipo: 'setor', id: achado.id, nome: achado.nome };
  if (/empresa|diagnost|geral|complet|todos os setores|inteir/.test(t)) return { tipo: 'empresa', id: e.id, nome: e.nome };
  return { duvida: `De qual setor? Ou é o relatório da empresa toda? Setores da ${nomeCurto(e)}: ${setores.map((s) => s.nome).join(', ') || 'nenhum cadastrado ainda'}.` };
}

// Registra como o pedido terminou (ilha, painel do agente, histórico)
function fecharPedido(r, etapa, texto, tipo, extra) {
  const T = r.tarefa; if (!T) return;
  T.etapa = etapa; T.desde = CAMPO.t;
  r.ultimo = { texto: T.texto, resultado: texto, link: (extra && extra.link) || '' };
  CAMPO.resultado = Object.assign({ id: r.id, texto, link: '', tipo, quando: CAMPO.t }, extra || {});
  const h = (CAMPO.historico || []).filter((x) => x.id === r.id && !x.resultado).pop(); if (h) h.resultado = texto;
  renderIlha(true); if (CAMPO.cartaoDe === r.id) renderPainel(true);
}

// O trabalho de verdade do Report na estação: gera o PDF e abre a prévia
async function entregarDocumento(r) {
  const T = r.tarefa, D = T.resposta.documento;
  if (D.duvida) {
    await esperar(1200); if (r.tarefa !== T) return;
    mostrarBalao(r, 'duvida', 3);
    falarAtlas(`Report: ${D.duvida}`, 10);
    fecharPedido(r, 'informacao', D.duvida, 'aviso');
    return;
  }
  const inicio = performance.now(); let G;
  try { G = D.tipo === 'setor' ? await pdfDoSetor(D.id) : await pdfDaEmpresa(D.id); }
  catch (x) { G = { erro: 'Não deu para gerar o PDF agora (' + String((x && x.message) || x) + ').' }; }
  // tempo mínimo na estação, só para dar para ver o Report trabalhando (o PDF já está pronto)
  await esperar(Math.max(0, 2600 - (performance.now() - inicio)));
  if (r.tarefa !== T) return;   // foi liberado no meio
  if (G.erro) { mostrarBalao(r, 'atencao', 3); falarAtlas(`Report: ${G.erro}`, 8); fecharPedido(r, 'falha', G.erro, 'aviso'); return; }
  T.etapa = 'aprovacao'; T.desde = CAMPO.t;
  ENTREGA.atual = Object.assign({ r, T }, G);
  mostrarBalao(r, 'estrela', 3); pular(r, 0.2);
  falarAtlas(`Report: ${G.titulo} pronto. Veja como ficou e aprove para salvar.`, 6);
  CAMPO.resultado = { id: r.id, texto: `${G.titulo} pronto. Esperando você aprovar.`, tipo: 'ok', previa: true, quando: CAMPO.t };
  renderIlha(true); if (CAMPO.cartaoDe === r.id) renderPainel(true);
  abrirPrevia();
}

/* ---------- Prévia (jeito Quick Look): páginas de verdade do PDF, Salvar… e Cancelar ---------- */
function abrirPrevia() {
  const E = ENTREGA.atual; if (!E) return;
  if (ENTREGA.el) ENTREGA.el.remove();
  const el = document.createElement('div'); el.className = 'ql';
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Prévia: ' + E.titulo);
  const podeSalvar = typeof downloads !== 'undefined' && !!downloads;
  el.innerHTML = `<div class="ql-fundo"></div>
    <div class="ql-janela">
      <header class="ql-cab">${avatarSQ('report')}<div class="ql-tit"><b>${esc(E.titulo)}</b><span>${esc(E.nome)} · <span class="ql-pags">abrindo as páginas…</span></span></div>
        <div class="ql-bts"><button type="button" class="ql-b2" data-ql="cancelar">Cancelar</button><button type="button" class="ql-b1" data-ql="salvar" ${podeSalvar ? '' : 'disabled'}>Salvar…</button></div></header>
      ${E.falta && E.falta.length ? `<p class="ql-aviso">Em branco neste relatório: ${esc(E.falta.join(', '))}. Sai como “não preenchido”. Quem preenche é você, na <a href="${esc(E.link)}" data-ql="cancelar">aba Relatório do setor</a>.</p>` : ''}
      ${podeSalvar ? '' : '<p class="ql-aviso">Salvar funciona com o painel aberto no app Claude.</p>'}
      <p class="ql-msg" aria-live="polite" hidden></p>
      <div class="ql-paginas" tabindex="0" aria-label="Páginas do PDF"></div>
    </div>`;
  document.body.appendChild(el); ENTREGA.el = el;
  void el.offsetWidth; el.classList.add('aberto');
  el.addEventListener('click', cliqueNaPrevia);
  document.addEventListener('keydown', teclaNaPrevia);
  const b = el.querySelector('[data-ql="salvar"]'); if (!b.disabled) b.focus();
  desenharPaginas(E, el);
}
async function desenharPaginas(E, el) {
  const caixa = el.querySelector('.ql-paginas'), contador = el.querySelector('.ql-pags'), lib = window.pdfjsLib;
  const semPrevia = (motivo) => { caixa.innerHTML = `<p class="ql-vazio">${esc(motivo)} O PDF está pronto: você ainda pode salvar.</p>`; contador.textContent = 'sem prévia'; };
  if (!lib) { semPrevia('A prévia não carregou (a biblioteca de PDF não abriu; confira a internet).'); return; }
  try {
    if (!lib.GlobalWorkerOptions.workerSrc) lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await lib.getDocument({ data: new Uint8Array(await E.blob.arrayBuffer()) }).promise;
    E.paginas = pdf.numPages; contador.textContent = plural(pdf.numPages, 'página', 'páginas');
    const largura = Math.max(240, Math.min(caixa.clientWidth - 32, 820)), dpr = Math.min(2, window.devicePixelRatio || 1);
    for (let i = 1; i <= pdf.numPages; i++) {
      if (ENTREGA.el !== el) return;   // a prévia foi fechada no meio
      const pagina = await pdf.getPage(i), base = pagina.getViewport({ scale: 1 }), vista = pagina.getViewport({ scale: (largura / base.width) * dpr });
      const c = document.createElement('canvas'); c.width = Math.round(vista.width); c.height = Math.round(vista.height);
      c.style.width = largura + 'px'; c.className = 'ql-pagina'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Página ${i} de ${pdf.numPages}`);
      caixa.appendChild(c);
      await pagina.render({ canvasContext: c.getContext('2d'), viewport: vista }).promise;
    }
    E.desenhadas = pdf.numPages;
  } catch (x) { semPrevia(`Não deu para mostrar a prévia (${String((x && x.message) || x)}).`); }
}
function mensagemNaPrevia(texto, tipo) { const m = ENTREGA.el && ENTREGA.el.querySelector('.ql-msg'); if (!m) return; m.textContent = texto; m.dataset.tipo = tipo || ''; m.hidden = !texto; }
function cliqueNaPrevia(ev) {
  const b = ev.target.closest('[data-ql]'); if (!b) return;
  if (b.dataset.ql === 'salvar') salvarPrevia();
  else if (b.dataset.ql === 'cancelar') terminarEntrega('cancelado');
}
function teclaNaPrevia(ev) { if (ev.key === 'Escape' && ENTREGA.el) { ev.stopPropagation(); ev.preventDefault(); terminarEntrega('cancelado'); } }
// Salvar…: aviso do Claude e depois a janela do Mac (Mesa ou outra pasta)
async function salvarPrevia() {
  const E = ENTREGA.atual; if (!E || typeof downloads === 'undefined' || !downloads) return;
  const b = ENTREGA.el.querySelector('[data-ql="salvar"]'); b.disabled = true; b.textContent = 'Salvando…'; mensagemNaPrevia('');
  try {
    await downloads.save({ filename: E.nome, data: E.blob });
    terminarEntrega('salvo');
  } catch (x) {
    const k = x && x.code;
    mensagemNaPrevia(k === 'declined' ? 'Você cancelou no aviso do Claude. O PDF continua aqui: dá para salvar de novo.'
      : k === 'rate_limited' ? 'Já tem um aviso de salvar aberto. Responda ele primeiro.'
      : 'Não deu para salvar agora. Tente de novo.', 'erro');
    b.disabled = false; b.textContent = 'Salvar…';
  }
}
// Fecha a prévia e conta para o hub como terminou (salvo ou cancelado)
function terminarEntrega(como) {
  const E = ENTREGA.atual, el = ENTREGA.el;
  document.removeEventListener('keydown', teclaNaPrevia);
  if (el) { el.classList.remove('aberto'); el.classList.add('saindo'); setTimeout(() => el.remove(), movimentoReduzido() ? 0 : 220); }
  ENTREGA.el = null; ENTREGA.atual = null;
  if (!E || E.r.tarefa !== E.T) return;
  if (como === 'salvo') {
    mostrarBalao(E.r, 'coracao', 3); pular(E.r, 0.25);
    const texto = `${E.titulo} entregue. Fica na pasta que você escolher na janela do Mac.`;
    falarAtlas('Report: entregue. Escolha a pasta na janela do Mac.', 6);
    fecharPedido(E.r, 'concluido', texto, 'ok', { link: E.link });
  } else {
    falarAtlas('Report: cancelado. Nada foi salvo.', 5);
    fecharPedido(E.r, 'cancelado', `${E.titulo}: cancelado. Nada foi salvo.`, 'aviso');
  }
}
