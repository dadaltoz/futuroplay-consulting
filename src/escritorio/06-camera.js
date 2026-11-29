/* =====================================================================
   CÂMERA, CLIQUES E A INTERFACE DE VIDRO (Dynamic Island, etiquetas, painéis e folhas)
   Mouse: arrastar gira, botão direito (ou Shift) arrasta, rolar aproxima.
   Toque: um dedo gira, dois dedos aproximam e arrastam.
   A câmera fica no alto, quase parada: dá para girar um pouco e aproximar.
   Clique num robô: a etiqueta dele vira um painel (e volta para a etiqueta ao fechar).
   Clique num módulo do holograma: abre a folha de Setores naquele setor.
   A interface aparece só quando precisa: sem pedido, a tela fica limpa.
   ===================================================================== */

const CAM = { alvo: null, raio: 34, theta: 0, phi: 1.0, anim: null, auto: false };
const LIMITE = { theta: 0.38, phiMin: 0.45, phiMax: 1.0, raioMin: 8, raioMax: 62 };
function visaoGeral() {
  const asp = CAMPO.el ? Math.max(0.3, CAMPO.el.clientWidth / Math.max(1, CAMPO.el.clientHeight)) : 1.6;
  const raio = Math.min(LIMITE.raioMax, 35 * Math.max(1, 1.6 / asp));
  return { alvo: new THREE.Vector3(0, 0, 0.9), raio, theta: 0, phi: asp < 1 ? 0.62 : 0.74 };
}
function posicionarCamera() {
  const c = CAMPO.camera, s = Math.sin(CAM.phi);
  c.position.set(CAM.alvo.x + s * Math.sin(CAM.theta) * CAM.raio, CAM.alvo.y + Math.cos(CAM.phi) * CAM.raio, CAM.alvo.z + s * Math.cos(CAM.theta) * CAM.raio);
  c.lookAt(CAM.alvo);
}
function animarCamera(destino, ms) {
  if (movimentoReduzido() || !ms) { CAM.alvo.copy(destino.alvo); CAM.raio = destino.raio; CAM.theta = destino.theta; CAM.phi = destino.phi; CAM.anim = null; return; }
  CAM.anim = { de: { alvo: CAM.alvo.clone(), raio: CAM.raio, theta: CAM.theta, phi: CAM.phi }, para: destino, t0: performance.now(), ms };
}
function passoCamera() {
  const A = CAM.anim;
  if (A) {
    const k = Math.min(1, (performance.now() - A.t0) / A.ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    CAM.alvo.lerpVectors(A.de.alvo, A.para.alvo, e); CAM.raio = misturar(A.de.raio, A.para.raio, e); CAM.theta = misturar(A.de.theta, A.para.theta, e); CAM.phi = misturar(A.de.phi, A.para.phi, e);
    if (k >= 1) CAM.anim = null;
  } else if (CAMPO.ap && !CAM.mexeu) {   // apresentação: a câmera passeia devagar sozinha
    CAM.theta = Math.sin(CAMPO.t * 0.05) * 0.3; CAM.phi = 0.72 + Math.sin(CAMPO.t * 0.07) * 0.05;
  }
  posicionarCamera();
}
function recentrarCampo() { CAM.mexeu = false; animarCamera(visaoGeral(), 900); }
// Olhar de perto a cápsula de um agente (ou a Central, para o Atlas)
function verCapsula(id) {
  CAM.mexeu = true;
  if (id === 'atlas') { animarCamera({ alvo: new THREE.Vector3(HUB.atlas.x, 1.1, HUB.atlas.z), raio: 10, theta: 0, phi: 0.95 }, 1100); return; }
  const c = CAMPO.capsulas.get(id); if (!c) return;
  const [x, z] = c.centro; animarCamera({ alvo: new THREE.Vector3(x, 0.9, z + 0.3), raio: 11, theta: 0, phi: 0.85 }, 1100);
}
function verSala(id) {
  const s = CAMPO.salas && CAMPO.salas.get(id); if (!s) return;
  CAM.mexeu = true; const [x, z] = s.centro;
  animarCamera({ alvo: new THREE.Vector3(x, s.y, z), raio: 9, theta: 0, phi: 0.8 }, 1100);
}

/* ---------- Mouse e toque ---------- */
function ligarControles(el) {
  const ponteiros = new Map(); let arraste = null, pinca = null;
  const limitar = () => {
    CAM.theta = Math.max(-LIMITE.theta, Math.min(LIMITE.theta, CAM.theta)); CAM.phi = Math.max(LIMITE.phiMin, Math.min(LIMITE.phiMax, CAM.phi));
    CAM.raio = Math.max(LIMITE.raioMin, Math.min(LIMITE.raioMax, CAM.raio));
    CAM.alvo.x = Math.max(-12, Math.min(12, CAM.alvo.x)); CAM.alvo.z = Math.max(-10, Math.min(10, CAM.alvo.z)); CAM.alvo.y = Math.max(0, Math.min(3, CAM.alvo.y));
  };
  const arrastarCena = (dx, dy) => {
    const k = CAM.raio * 0.0016, c = Math.cos(CAM.theta), s = Math.sin(CAM.theta);
    CAM.alvo.x -= (dx * c - dy * s * 1.4) * k; CAM.alvo.z -= (-dx * s - dy * c * 1.4) * k;
  };
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId); ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    CAM.anim = null; arraste = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, mover: e.button === 2 || e.shiftKey, t: performance.now() };
    if (ponteiros.size === 2) { const [a, b] = [...ponteiros.values()]; pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
  });
  el.addEventListener('pointermove', (e) => {
    const p = ponteiros.get(e.pointerId);
    if (!p) { passarPorCima(e); return; }
    p.x = e.clientX; p.y = e.clientY;
    if (ponteiros.size === 2 && pinca) {
      const [a, b] = [...ponteiros.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      CAM.raio *= pinca.d / Math.max(1, d); arrastarCena(mx - pinca.mx, my - pinca.my); pinca = { d, mx, my }; CAM.mexeu = true; limitar(); return;
    }
    if (!arraste) return;
    const dx = e.clientX - arraste.x, dy = e.clientY - arraste.y; arraste.x = e.clientX; arraste.y = e.clientY;
    if (Math.hypot(e.clientX - arraste.x0, e.clientY - arraste.y0) > 4) { CAM.mexeu = true; esconderDica(); }
    if (arraste.mover) arrastarCena(dx, dy); else { CAM.theta -= dx * 0.0042; CAM.phi -= dy * 0.0034; }
    limitar();
  });
  const soltar = (e) => {
    const p = ponteiros.get(e.pointerId); ponteiros.delete(e.pointerId); if (ponteiros.size < 2) pinca = null;
    if (arraste && p && ponteiros.size === 0) {
      const curto = Math.hypot(e.clientX - arraste.x0, e.clientY - arraste.y0) < 6 && performance.now() - arraste.t < 600;
      if (curto && e.type === 'pointerup') clicar(e);
      arraste = null;
    }
  };
  el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
  el.addEventListener('pointerleave', () => { if (!ponteiros.size) { marcarSala(null); esconderDica(); } });
  el.addEventListener('wheel', (e) => { e.preventDefault(); CAM.anim = null; CAM.mexeu = true; CAM.raio *= Math.exp(e.deltaY * 0.0011); limitar(); }, { passive: false });
}
// O que está debaixo do ponteiro (robô primeiro, depois sala)
function apontado(e) {
  const r = CAMPO.el.getBoundingClientRect(), v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  CAMPO.raio.setFromCamera(v, CAMPO.camera);
  const alvos = [...CAMPO.robos.values()].map((x) => x.alvo).concat(CAMPO.salas ? [...CAMPO.salas.values()].map((s) => s.caixa) : []);
  const hit = CAMPO.raio.intersectObjects(alvos, false)[0];
  return hit ? hit.object.userData : null;
}
function passarPorCima(e) {
  const u = apontado(e);
  CAMPO.el.style.cursor = u ? 'pointer' : 'grab';
  CAMPO.roboApontado = u && u.tipo === 'robo' ? u.id : '';
  if (u && u.tipo === 'sala') { marcarSala(u.id); mostrarDica(e, u.nome, `${u.D.nomeSaude} · ${plural(u.D.abertos, 'gargalo aberto', 'gargalos abertos')}`); }
  else { marcarSala(UI_SQ.setorAberto || null); esconderDica(); }
}
function marcarSala(id) {
  if (CAMPO.salaMarcada === id) return; CAMPO.salaMarcada = id;
  if (CAMPO.salas) CAMPO.salas.forEach((s, k) => { s.alvoBrilho = k === id ? 1 : 0; });
}
function clicar(e) {
  const u = apontado(e);
  if (!u) { fecharPainel(); return; }
  if (u.tipo === 'robo') { abrirPainel(u.id); return; }
  if (u.tipo === 'sala' && !CAMPO.ap) abrirFolha('setores', u.setorId);
}

/* =====================================================================
   A INTERFACE DE VIDRO (por cima do 3D)
   - Pílula da marca (esquerda): troca de empresa, nova empresa, apresentar.
   - Dynamic Island (meio, no alto): repouso → aberta (escrever) / ouvindo → entendendo → delegado →
     trabalhando → concluído. Ela muda de tamanho conforme o estado (CSS faz a mola).
   - Botões (direita): Setores, Time de IA, recentrar, efeitos leves.
   - Etiquetas perto dos robôs: só aparecem com pedido de verdade (cor do agente) ou quando o mouse passa
     (cinza = rotina livre). Clicar abre o painel do agente, que nasce da etiqueta e volta para ela.
   - Folhas (direita): Setores (os módulos do holograma em cartões) e Time de IA.
   ===================================================================== */
const UI_SQ = { ilhaAberta: false, chaveIlha: '', folha: '', setorAberto: '', agenteFolha: '', painel: '', chavePainel: '' };
const ICONES_SQ = {
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  enviar: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  setores: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
  time: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5M15 14.5c2.6-.2 4.6 1.3 5.2 4"/></svg>',
  recentrar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
  leve: '<svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
  fechar: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  seta: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  voltar: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const rostoSQ = (cls) => `<span class="sq-rosto ${cls || ''}" aria-hidden="true"><i></i><i></i></span>`;
const avatarSQ = (id) => { const a = agentePorId(id); return `<span class="sq-av" style="--cor:${a.css}">${esc(a.nome[0])}</span>`; };
// O que o agente faz quando está trabalhando num pedido (a etiqueta e o painel usam)
const VERBO = { atlas: 'Coordenando', builder: 'Montando a estrutura', report: 'Criando o documento', sherlock: 'Investigando o gargalo', fix: 'Executando a demanda', scout: 'Pesquisando', data: 'Analisando os números', pixel: 'Criando o visual' };
function rotuloDoPedido(r) {
  const T = r.tarefa; if (!T) return '';
  return { chamado: 'Entendeu o pedido', indo: 'Indo para a estação', trabalhando: VERBO[r.id], concluido: 'Concluído', aguardando: 'Precisa de uma ferramenta' }[T.etapa] || '';
}
// Ferramentas de cada agente, sem enfeite: o que está ligado hoje e o que não está
function ferramentasDe(id) {
  if (id === 'sherlock') return [['Leitura dos gargalos do painel', true], ['Investigação com IA e evidências', false]];
  if (id === 'data') return [['Leitura dos números do painel', true], ['Planilhas e projeções', false]];
  if (id === 'report') return [['Relatório do setor em PDF', true], ['Relatório da empresa em PDF', true], ['Prévia e Salvar… (janela do Mac)', true]];
  if (id === 'atlas') return [['Entender o pedido e chamar o agente', true], ['Ações no Mac (Dynamic Island)', false]];
  return [[{ builder: 'Criar setores e empresas', fix: 'Ações no Mac', scout: 'Pesquisa na internet', pixel: 'Gerar imagens' }[id], false]];
}

function camadaHTML(lugar) {
  if (CAMPO.sq && lugar.contains(CAMPO.sq)) return;
  const sq = document.createElement('div'); sq.className = 'sq' + (CAMPO.leve ? ' sq-leve' : ''); CAMPO.sq = sq; lugar.appendChild(sq);
  const e = empresaPorId(CAMPO.empresaId || lugar.dataset.empresa || '');
  sq.innerHTML = `
    <div class="sq-marca vidro">
      <img src="${SIMBOLO_RF}" alt="" class="sq-simbolo"><b>Realfort Squad</b>
      <button type="button" class="sq-empresa" data-sq="empresas" aria-haspopup="true">${esc(e ? e.nome : 'Nenhuma empresa')}${ICONES_SQ.seta}</button>
    </div>
    <div class="sq-pop vidro" hidden></div>
    <div class="sq-ilha" data-estado="repouso" role="region" aria-label="Atlas"></div>
    <div class="sq-acoes">
      <button type="button" class="sq-bt vidro" data-sq="setores" title="Setores">${ICONES_SQ.setores}<span>Setores</span></button>
      <button type="button" class="sq-bt vidro" data-sq="time" title="Time de IA">${ICONES_SQ.time}<span>Time de IA</span></button>
      <button type="button" class="sq-bt vidro so-icone" data-sq="recentrar" title="Recentrar a câmera" aria-label="Recentrar">${ICONES_SQ.recentrar}</button>
      <button type="button" class="sq-bt vidro so-icone ${CAMPO.leve ? 'ligado' : ''}" data-sq="leve" title="Efeitos leves: menos brilho e transparência (bom para bateria)" aria-label="Efeitos leves">${ICONES_SQ.leve}</button>
    </div>
    <div class="sq-etiquetas"></div>
    <div class="sq-painel vidro" hidden></div>
    <aside class="sq-folha vidro" hidden></aside>
    <div class="sq-dica vidro" hidden></div>`;
  CAMPO.ilha = sq.querySelector('.sq-ilha'); CAMPO.dica = sq.querySelector('.sq-dica');
  // uma etiqueta por robô (fica escondida até ter motivo)
  const et = sq.querySelector('.sq-etiquetas');
  AGENTES.forEach((a) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sq-etiqueta vidro'; b.dataset.agente = a.id; b.style.setProperty('--cor', a.css); b.hidden = true; b.innerHTML = '<i></i><b></b><span></span>'; et.appendChild(b); });
  sq.addEventListener('click', cliqueNaCamada);
  sq.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { if (UI_SQ.ilhaAberta) fecharIlha(); else if (UI_SQ.painel) fecharPainel(); else if (UI_SQ.folha) fecharFolha(); } });
  sq.addEventListener('submit', (ev) => { ev.preventDefault(); const c = sq.querySelector('.sq-ilha input'); const v = c ? c.value.trim() : ''; if (!v) return; UI_SQ.ilhaAberta = false; c.blur(); pedirAoAtlas(v); renderIlha(true); });
  sq.addEventListener('focusin', (ev) => { if (ev.target.matches('.sq-ilha input')) { CAMPO.ouvindo = true; } });
  sq.addEventListener('focusout', (ev) => { if (ev.target.matches('.sq-ilha input')) setTimeout(() => { if (!sq.contains(document.activeElement) || !document.activeElement.matches('.sq-ilha input')) CAMPO.ouvindo = false; }, 200); });
  UI_SQ.chaveIlha = ''; renderIlha(true);
  if (UI_SQ.folha) abrirFolha(UI_SQ.folha, UI_SQ.setorAberto, true);
  if (UI_SQ.painel) { const id = UI_SQ.painel; UI_SQ.painel = ''; abrirPainel(id, true); }
}
function cliqueNaCamada(ev) {
  const b = ev.target.closest('[data-sq]'); const sq = CAMPO.sq;
  if (!b) { if (ev.target.closest('.sq-ilha') && !UI_SQ.ilhaAberta && ['repouso', 'fala', 'executando'].includes(CAMPO.ilha.dataset.estado)) abrirIlha(); return; }
  const o = b.dataset.sq;
  if (o === 'empresas') { const p = sq.querySelector('.sq-pop'); if (!p.hidden) { p.hidden = true; return; } montarPopEmpresas(p); p.hidden = false; return; }
  if (o === 'escolher') { sq.querySelector('.sq-pop').hidden = true; escolherEmpresaDoEscritorio(b.dataset.id); render(true); return; }
  if (o === 'setores' || o === 'time') { if (UI_SQ.folha === o) fecharFolha(); else abrirFolha(o); return; }
  if (o === 'recentrar') { recentrarCampo(); return; }
  if (o === 'leve') { aplicarLeve(!CAMPO.leve); b.classList.toggle('ligado', CAMPO.leve); return; }
  if (o === 'fecharFolha') { fecharFolha(); return; }
  if (o === 'setor') { UI_SQ.setorAberto = UI_SQ.setorAberto === b.dataset.id ? '' : b.dataset.id; marcarSala(UI_SQ.setorAberto || null); if (UI_SQ.setorAberto) verSala(UI_SQ.setorAberto); abrirFolha('setores', UI_SQ.setorAberto, true); return; }
  if (o === 'agenteFolha') { UI_SQ.agenteFolha = b.dataset.id; abrirFolha('time', '', true); return; }
  if (o === 'voltarTime') { UI_SQ.agenteFolha = ''; abrirFolha('time', '', true); return; }
  if (o === 'mic') { ev.stopPropagation(); alternarMicrofone(); return; }
  if (o === 'abrirIlha') { abrirIlha(); return; }
  if (o === 'sugestao') { UI_SQ.ilhaAberta = false; pedirAoAtlas(b.dataset.texto); renderIlha(true); return; }
  if (o === 'fecharResultado') { if (CAMPO.resultado) CAMPO.resultado.visto = true; renderIlha(true); return; }
  if (o === 'conversar') { abrirIlha(agentePorId(b.dataset.id).nome + ', '); return; }
  if (o === 'verEstacao') { verCapsula(b.dataset.id); return; }
  if (o === 'liberar') { dispensarAgente(CAMPO.robos.get(b.dataset.id)); renderPainel(true); return; }
  if (o === 'fecharPainel') { fecharPainel(); return; }
  if (o === 'verPrevia') { abrirPrevia(); return; }
  if (o === 'etiqueta') { abrirPainel(b.dataset.id); }
}
// Etiquetas: o clique vem do botão (que não tem data-sq, para não repetir)
document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('.sq-etiqueta'); if (b) abrirPainel(b.dataset.agente); });
function montarPopEmpresas(p) {
  const ativas = typeof empresasAtivas === 'function' ? empresasAtivas() : [];
  p.innerHTML = `<div class="sq-pop-tit">Empresa no hub</div>${ativas.map((x) => `<button type="button" class="sq-pop-it ${x.id === CAMPO.empresaId ? 'atual' : ''}" data-sq="escolher" data-id="${esc(x.id)}"><span>${esc(x.nome)}</span>${x.id === CAMPO.empresaId ? ICONES_SQ.ok : ''}</button>`).join('') || '<p class="sq-pop-vazio">Nenhuma empresa cadastrada.</p>'}
    <div class="sq-pop-sep"></div>
    <button type="button" class="sq-pop-it so-editor" data-acao="novaEmpresa"><span>Nova empresa</span></button>
    ${CAMPO.empresaId ? `<a class="sq-pop-it" href="#ap-${esc(CAMPO.empresaId)}"><span>Apresentar esta empresa</span></a><a class="sq-pop-it" href="#e-${esc(CAMPO.empresaId)}"><span>Abrir a página da empresa</span></a>` : ''}`;
}

/* ---------- Dynamic Island ---------- */
function abrirIlha(texto) {
  UI_SQ.ilhaAberta = true; renderIlha(true);
  const c = CAMPO.ilha.querySelector('input'); if (c) { c.value = texto || ''; c.focus(); c.setSelectionRange(c.value.length, c.value.length); }
}
function fecharIlha() { UI_SQ.ilhaAberta = false; CAMPO.ouvindo = false; renderIlha(true); }
function estadoDaIlha() {
  if (CAMPO.gravando) return 'ouvindo';
  if (UI_SQ.ilhaAberta) return 'aberta';
  if (CAMPO.pensando || (CAMPO.pensandoAte && CAMPO.t < CAMPO.pensandoAte)) return 'pensando';
  const R = CAMPO.resultado; if (R && !R.visto && CAMPO.t - R.quando < 16) return 'concluido';
  if (CAMPO.pedido && CAMPO.pedido.agentes.length && CAMPO.t - CAMPO.pedido.quando < 3.4) return 'delegado';
  if (CAMPO.robos && robosComTarefa().some((r) => ['chamado', 'indo', 'trabalhando'].includes(r.tarefa.etapa))) return 'executando';
  if (CAMPO.falaAtlas && CAMPO.t < CAMPO.falaAtlas.ate && CAMPO.falaAtlas.semAgente) return 'fala';
  return 'repouso';
}
function renderIlha(forcar) {
  const I = CAMPO.ilha; if (!I) return;
  const est = estadoDaIlha(), P = CAMPO.pedido, R = CAMPO.resultado;
  const ocupados = CAMPO.robos ? robosComTarefa().filter((r) => ['chamado', 'indo', 'trabalhando'].includes(r.tarefa.etapa)) : [];
  const chave = [est, P && P.quando, R && R.quando, ocupados.map((r) => r.id + r.tarefa.etapa).join(','), CAMPO.falaAtlas && CAMPO.falaAtlas.texto].join('|');
  if (!forcar && chave === UI_SQ.chaveIlha) return;
  if (est === 'aberta' && I.dataset.estado === 'aberta' && !forcar) return;   // não apaga o que está sendo escrito
  UI_SQ.chaveIlha = chave; I.dataset.estado = est;
  const mic = `<button type="button" class="sq-ilha-mic" data-sq="mic" aria-label="${CAMPO.gravando ? 'Parar de ouvir' : 'Falar com o Atlas'}">${ICONES_SQ.mic}</button>`;
  let h = '';
  if (est === 'repouso') h = `${rostoSQ()}<span class="sq-ilha-txt"><b>Atlas</b></span>${mic}`;
  else if (est === 'aberta') {
    const nome = (empresaPorId(CAMPO.empresaId) || {}).nome;
    const sug = ['Sherlock, qual o maior gargalo?', 'Data, quantas horas já devolvemos?', 'Report, faça um relatório do setor'];
    h = `<form class="sq-ilha-form">${rostoSQ('atento')}<input name="pedido" maxlength="300" placeholder="Peça ao Atlas${nome ? ' · ' + esc(nome) : ''}" aria-label="Pedido para o Atlas" autocomplete="off">${mic}<button type="submit" class="sq-ilha-env" aria-label="Mandar">${ICONES_SQ.enviar}</button></form>
      <div class="sq-sugestoes">${sug.map((s) => `<button type="button" data-sq="sugestao" data-texto="${esc(s)}">${esc(s)}</button>`).join('')}</div>`;
  }
  else if (est === 'ouvindo') h = `${rostoSQ('ouvindo')}<span class="sq-onda" aria-hidden="true">${'<i></i>'.repeat(14)}</span><span class="sq-ilha-txt sq-transcricao">${esc(CAMPO.transcricao || 'Ouvindo…')}</span>${mic}`;
  else if (est === 'pensando') h = `${rostoSQ('pensando')}<span class="sq-ilha-txt"><b>Atlas</b><span class="sq-brilho">Entendendo o pedido</span></span>`;
  else if (est === 'delegado') h = `<span class="sq-avs">${P.agentes.map(avatarSQ).join('')}</span><span class="sq-ilha-txt"><b>${esc(P.agentes.map((id) => agentePorId(id).nome).join(', '))}</b><span>${esc(P.texto)}</span></span>`;
  else if (est === 'executando') h = `<span class="sq-avs">${ocupados.map((r) => avatarSQ(r.id)).join('')}</span><span class="sq-ilha-txt"><b>${esc(ocupados.length === 1 ? ocupados[0].a.nome : ocupados.length + ' agentes')}</b><span>${esc(ocupados.length === 1 ? rotuloDoPedido(ocupados[0]) : 'Trabalhando')}</span></span><span class="sq-girando" aria-label="trabalhando"></span>`;
  else if (est === 'concluido') {
    const ok = R.tipo === 'ok';
    h = `<div class="sq-ilha-res">${avatarSQ(R.id)}<div><b>${esc(agentePorId(R.id).nome)} ${ok ? 'concluiu' : 'recebeu o pedido'}</b><p>${esc(R.texto)}</p>
      <div class="sq-ilha-bts">${R.previa && ENTREGA.atual && !ENTREGA.el ? '<button type="button" class="sq-b1" data-sq="verPrevia">Ver o PDF</button>' : ''}${R.link ? `<a class="sq-b1" href="${esc(R.link)}">Ver no painel</a>` : ''}<button type="button" class="sq-b2" data-sq="fecharResultado">${ok ? 'Fechar' : 'Entendi'}</button></div></div></div>`;
  }
  else if (est === 'fala') h = `${rostoSQ()}<span class="sq-ilha-txt"><span>${esc(CAMPO.falaAtlas.texto)}</span></span>`;
  I.innerHTML = h;
  if (est === 'aberta') { const c = I.querySelector('input'); if (c && document.activeElement !== c) setTimeout(() => c.focus(), 30); }
}
// Microfone: ditado do navegador (pt-BR). Só grava enquanto a ilha mostra "ouvindo"
function alternarMicrofone() {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (CAMPO.gravando) { try { CAMPO.gravando.stop(); } catch (x) { /* já parou */ } return; }
  if (!Rec) { CAMPO.falaAtlas = { texto: 'Este navegador não deixa usar o microfone aqui. Toque na ilha e escreva o pedido.', ate: CAMPO.t + 6, semAgente: true }; renderIlha(true); return; }
  const rec = new Rec(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false;
  CAMPO.gravando = rec; CAMPO.ouvindo = true; CAMPO.transcricao = ''; UI_SQ.ilhaAberta = false; renderIlha(true);
  rec.onresult = (ev) => { CAMPO.transcricao = [...ev.results].map((r) => r[0].transcript).join(' '); const s = CAMPO.ilha.querySelector('.sq-transcricao'); if (s) s.textContent = CAMPO.transcricao; };
  rec.onerror = () => { /* fim do ditado */ };
  rec.onend = () => { const v = (CAMPO.transcricao || '').trim(); CAMPO.gravando = null; CAMPO.ouvindo = false; CAMPO.transcricao = ''; if (v) pedirAoAtlas(v); renderIlha(true); };
  try { rec.start(); } catch (x) { rec.onend(); }
}
function atualizarFalaAtlas() { renderIlha(false); }

/* ---------- Etiquetas flutuantes perto dos robôs (a cada quadro) ---------- */
function atualizarEtiquetas() {
  const sq = CAMPO.sq; if (!sq || !CAMPO.robos) return;
  const ret = CAMPO.el.getBoundingClientRect(), v = CAMPO._v || (CAMPO._v = new THREE.Vector3());
  sq.querySelectorAll('.sq-etiqueta').forEach((el) => {
    const r = CAMPO.robos.get(el.dataset.agente); if (!r) return;
    const comPedido = !!r.tarefa, apontado = CAMPO.roboApontado === r.id;
    const mostrar = (comPedido || apontado) && UI_SQ.painel !== r.id && !CAMPO.ap;
    if (!mostrar) { if (!el.hidden) el.hidden = true; return; }
    v.set(r.g.position.x, r.g.position.y + (r.alturaCabeca + r.corpo.position.y) * ESCALA_ROBO + 0.55, r.g.position.z).project(CAMPO.camera);
    const x = (v.x + 1) / 2 * ret.width, y = (1 - v.y) / 2 * ret.height;
    el.hidden = false; el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    const etapa = r.tarefa ? r.tarefa.etapa : 'livre';
    if (el.dataset.etapa !== etapa || el.dataset.txt !== (comPedido ? rotuloDoPedido(r) : textoDoEstado(r))) {
      el.dataset.etapa = etapa; el.dataset.txt = comPedido ? rotuloDoPedido(r) : textoDoEstado(r);
      el.classList.toggle('livre', !comPedido);
      el.querySelector('b').textContent = r.a.nome; el.querySelector('span').textContent = el.dataset.txt;
    }
  });
}

/* ---------- Painel do agente (nasce da etiqueta, volta para ela) ---------- */
function abrirCartao(id) { abrirPainel(id); }   // nome antigo (a faixa do time e o 05 ainda chamam assim)
function abrirPainel(id, semAnimacao) {
  const sq = CAMPO.sq, r = CAMPO.robos && CAMPO.robos.get(id); if (!sq || !r) return;
  const p = sq.querySelector('.sq-painel'), ret = CAMPO.el.getBoundingClientRect(), v = new THREE.Vector3();
  v.set(r.g.position.x, r.g.position.y + (r.alturaCabeca + r.corpo.position.y) * ESCALA_ROBO + 0.55, r.g.position.z).project(CAMPO.camera);
  const ox = (v.x + 1) / 2 * ret.width, oy = (1 - v.y) / 2 * ret.height, W = Math.min(340, ret.width - 24);
  const left = Math.max(12, Math.min(ret.width - W - 12, ox - W / 2)), top = Math.max(76, Math.min(ret.height - 420, oy - 30));
  p.style.left = left + 'px'; p.style.top = top + 'px'; p.style.width = W + 'px'; p.style.transformOrigin = `${ox - left}px ${oy - top}px`;
  UI_SQ.painel = id; CAMPO.cartaoDe = id; UI_SQ.chavePainel = ''; renderPainel(true);
  p.hidden = false; p.classList.remove('aberto'); void p.offsetWidth; if (semAnimacao) p.classList.add('sem-anim'); p.classList.add('aberto');
}
function fecharPainel() {
  const sq = CAMPO.sq; if (!sq || !UI_SQ.painel) return; const p = sq.querySelector('.sq-painel');
  p.classList.remove('aberto', 'sem-anim'); const id = UI_SQ.painel; UI_SQ.painel = ''; CAMPO.cartaoDe = '';
  setTimeout(() => { if (!UI_SQ.painel) p.hidden = true; }, movimentoReduzido() ? 0 : 260);
  if (id) CAMPO.roboApontado = '';
}
function renderPainel(forcar) {
  const sq = CAMPO.sq, id = UI_SQ.painel; if (!sq || !id) return; const r = CAMPO.robos.get(id), a = r.a, T = r.tarefa;
  const chave = [estadoDoRobo(r), T && T.etapa, r.ultimo && r.ultimo.resultado].join('|');   /* o texto da rotina livre muda sozinho, sem recriar os botões */
  if (!forcar && chave === UI_SQ.chavePainel) return; UI_SQ.chavePainel = chave;
  const ordem = ['chamado', 'indo', 'trabalhando', 'fim'], atual = T ? (['concluido', 'aguardando', 'aprovacao', 'informacao', 'cancelado', 'falha'].includes(T.etapa) ? 3 : ordem.indexOf(T.etapa)) : -1;
  const ultimaEtapa = { aguardando: 'Aguardando ferramenta', aprovacao: 'Esperando sua aprovação', informacao: 'Esperando sua resposta', cancelado: 'Cancelado', falha: 'Não conseguiu' }[T && T.etapa] || 'Resultado';
  const etapas = T ? [['Pedido recebido'], ['Na estação'], [VERBO[id]], [ultimaEtapa]].map(([nome], i) => `<li class="${i < atual || (i === 3 && T.etapa === 'concluido') ? 'feito' : i === atual ? 'agora' : ''}">${nome}</li>`).join('') : '';
  const foto = retratoDo(id);
  sq.querySelector('.sq-painel').innerHTML = `
    <button type="button" class="sq-x" data-sq="fecharPainel" aria-label="Fechar">${ICONES_SQ.fechar}</button>
    <header class="sq-p-cab" style="--cor:${a.css}">${foto ? `<img src="${foto}" alt="">` : avatarSQ(id)}<div><h3>${esc(a.nome)}</h3><p>${esc(a.papel)}</p><span class="sq-estado ${T ? 'tarefa' : ''}">${esc(estadoDoRobo(r))}</span></div></header>
    ${T ? `<section><h4>Pedido</h4><p class="sq-p-pedido">“${esc(T.texto)}”</p><ol class="sq-etapas">${etapas}</ol></section>` : `<section><h4>Agora</h4><p data-rotina>${esc(textoDoEstado(r))}</p><p class="sq-nota">Rotina livre: é só o robô circulando, não é trabalho.</p></section>`}
    ${r.ultimo ? `<section><h4>Resultado</h4><p>${esc(r.ultimo.resultado)}</p>${r.ultimo.link ? `<a class="sq-link" href="${esc(r.ultimo.link)}">Ver no painel</a>` : ''}</section>` : ''}
    <section><h4>Ferramentas</h4><ul class="sq-ferr">${ferramentasDe(id).map(([n, ok]) => `<li class="${ok ? 'ok' : ''}">${esc(n)}<small>${ok ? 'ligada' : 'ainda não ligada'}</small></li>`).join('')}</ul></section>
    <footer class="sq-p-bts">${id !== 'atlas' ? `<button type="button" data-sq="conversar" data-id="${id}">Pedir ao ${esc(a.nome)}</button>` : `<button type="button" data-sq="abrirIlha">Falar com o Atlas</button>`}<button type="button" data-sq="verEstacao" data-id="${id}">${id === 'atlas' ? 'Ver o Atlas' : 'Ver a estação'}</button>${T && T.etapa === 'aprovacao' && ENTREGA.atual && !ENTREGA.el ? `<button type="button" data-sq="verPrevia">Ver o PDF</button>` : ''}${T && T.etapa !== 'aprovacao' ? `<button type="button" data-sq="liberar" data-id="${id}">Liberar</button>` : ''}</footer>`;
}

/* ---------- Folhas: Setores e Time de IA ---------- */
function abrirFolha(qual, setorId, semAnimacao) {
  const sq = CAMPO.sq; if (!sq) return; const f = sq.querySelector('.sq-folha');
  UI_SQ.folha = qual; if (qual === 'setores' && setorId != null) UI_SQ.setorAberto = setorId || UI_SQ.setorAberto;
  sq.querySelectorAll('[data-sq="setores"],[data-sq="time"]').forEach((b) => b.classList.toggle('ligado', b.dataset.sq === qual));
  if (qual === 'setores') { marcarSala(UI_SQ.setorAberto || null); f.innerHTML = htmlFolhaSetores(); }
  else f.innerHTML = htmlFolhaTime();
  if (f.hidden || !semAnimacao) { f.hidden = false; f.classList.remove('aberta'); void f.offsetWidth; } f.classList.add('aberta');
}
function fecharFolha() {
  const sq = CAMPO.sq; if (!sq) return; const f = sq.querySelector('.sq-folha'); UI_SQ.folha = ''; UI_SQ.agenteFolha = ''; UI_SQ.setorAberto = ''; marcarSala(null);
  sq.querySelectorAll('[data-sq="setores"],[data-sq="time"]').forEach((b) => b.classList.remove('ligado'));
  f.classList.remove('aberta'); setTimeout(() => { if (!UI_SQ.folha) f.hidden = true; }, movimentoReduzido() ? 0 : 300);
}
function atualizarPainelSetores() { if (UI_SQ.folha === 'setores') abrirFolha('setores', UI_SQ.setorAberto, true); }
function htmlFolhaSetores() {
  const e = empresaPorId(CAMPO.empresaId), setores = e ? setoresDa(e.id) : [];
  const cab = `<header class="sq-f-cab"><div><h3>Setores</h3><p>${e ? esc(e.nome) + ' · ' + plural(setores.length, 'setor', 'setores') : 'Nenhuma empresa no hub'}</p></div><button type="button" class="sq-x" data-sq="fecharFolha" aria-label="Fechar">${ICONES_SQ.fechar}</button></header>`;
  if (!e) return cab + `<div class="sq-f-vazio"><p>Cadastre a primeira empresa: cada setor dela vira um módulo no holograma do Atlas.</p><button type="button" class="sq-b1 so-editor" data-acao="novaEmpresa">Nova empresa</button></div>`;
  if (!setores.length) return cab + `<div class="sq-f-vazio"><p>Esta empresa ainda não tem setores. Cadastre na página da empresa.</p><a class="sq-b1" href="#e-${esc(e.id)}">Abrir a empresa</a></div>`;
  return cab + `<div class="sq-mods">${setores.map((s) => { const D = dadosDaSala(s), ab = UI_SQ.setorAberto === s.id;
    return `<div class="sq-mod ${ab ? 'aberto' : ''}" style="--saude:${COR_SAUDE_CSS[D.saude]}"><button type="button" class="sq-mod-cab" data-sq="setor" data-id="${esc(s.id)}"><i></i><b>${esc(s.nome)}</b><span>${esc(D.nomeSaude)}</span></button>
      ${ab ? `<div class="sq-mod-corpo"><dl><div><dt>Nota do check-up</dt><dd>${D.nota == null ? '—' : D.nota}</dd></div><div><dt>Gargalos abertos</dt><dd>${D.abertos}</dd></div><div><dt>Oportunidades</dt><dd>${D.oport}</dd></div><div><dt>Horas devolvidas/mês</dt><dd>${D.horas ? fmtHoras(D.horas) : '—'}</dd></div></dl><a class="sq-b1" href="#s-${esc(s.id)}">Abrir o setor</a></div>` : ''}</div>`; }).join('')}</div>`;
}
function htmlFolhaTime() {
  const cab = (t, sub, voltar) => `<header class="sq-f-cab">${voltar ? `<button type="button" class="sq-x" data-sq="voltarTime" aria-label="Voltar">${ICONES_SQ.voltar}</button>` : ''}<div><h3>${esc(t)}</h3><p>${esc(sub)}</p></div><button type="button" class="sq-x" data-sq="fecharFolha" aria-label="Fechar">${ICONES_SQ.fechar}</button></header>`;
  const id = UI_SQ.agenteFolha;
  if (!id) return cab('Time de IA', 'Oito agentes. Toque em um para ver o que ele faz.') + `<div class="sq-time">${AGENTES.map((a) => { const r = CAMPO.robos && CAMPO.robos.get(a.id), foto = retratoDo(a.id);
    return `<button type="button" class="sq-ag" data-sq="agenteFolha" data-id="${a.id}" style="--cor:${a.css}">${foto ? `<img src="${foto}" alt="">` : avatarSQ(a.id)}<b>${esc(a.nome)}</b><span>${esc(a.papel)}</span><em data-estado="${a.id}" class="${r && r.tarefa ? 'tarefa' : ''}">${esc(r ? estadoDoRobo(r) : 'Disponível')}</em></button>`; }).join('')}</div>`;
  const a = agentePorId(id), r = CAMPO.robos.get(id), hist = (CAMPO.historico || []).filter((h) => h.id === id).slice(-6).reverse(), foto = retratoDo(id);
  return cab(a.nome, a.papel, true) + `<div class="sq-ag-detalhe" style="--cor:${a.css}">${foto ? `<img src="${foto}" alt="">` : ''}<p class="sq-jeito">${esc(a.jeito)}</p>
    <section><h4>Agora</h4><p data-agora="${id}">${esc(estadoDoRobo(r))} · ${esc(textoDoEstado(r))}</p></section>
    <section><h4>O que vai fazer</h4><ul>${a.faz.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
    <section><h4>Ferramentas</h4><ul class="sq-ferr">${ferramentasDe(id).map(([n, ok]) => `<li class="${ok ? 'ok' : ''}">${esc(n)}<small>${ok ? 'ligada' : 'ainda não ligada'}</small></li>`).join('')}</ul></section>
    <section><h4>Permissões</h4><p>Lê os dados do painel desta empresa. Não grava nada, não acessa o Mac e não manda mensagem.</p></section>
    <section><h4>Pedidos nesta sessão</h4>${hist.length ? `<ul class="sq-hist">${hist.map((h) => `<li><b>“${esc(h.texto)}”</b><span>${esc(h.resultado || 'Em andamento')}</span></li>`).join('')}</ul>` : '<p class="sq-nota">Nenhum pedido ainda. O histórico some ao recarregar a página.</p>'}</section>
    <footer class="sq-p-bts">${id !== 'atlas' ? `<button type="button" data-sq="conversar" data-id="${id}">Pedir ao ${esc(a.nome)}</button>` : `<button type="button" data-sq="abrirIlha">Falar com o Atlas</button>`}<button type="button" data-sq="verEstacao" data-id="${id}">Ver no hub</button></footer></div>`;
}
// Efeitos leves: sem brilho e sem desfoque (guardado só neste navegador)
function aplicarLeve(on) {
  CAMPO.leve = !!on; try { localStorage.setItem('rf-squad-leve', on ? '1' : ''); } catch (x) { /* sem guardar */ }
  if (CAMPO.sq) CAMPO.sq.classList.toggle('sq-leve', CAMPO.leve);
  if (CAMPO.renderer) { CAMPO.renderer.setPixelRatio(on ? 1 : Math.min(window.devicePixelRatio || 1, telaPequena() ? 1.5 : 1.75)); CAMPO.w = 0; ajustarTamanho(); }
}
try { CAMPO.leve = localStorage.getItem('rf-squad-leve') === '1'; } catch (x) { CAMPO.leve = false; }

/* ---------- Dica do ponteiro ---------- */
function mostrarDica(e, titulo, linha) {
  const d = CAMPO.dica; if (!d) return; const r = CAMPO.lugar.getBoundingClientRect();
  d.innerHTML = `<b>${esc(titulo)}</b><span>${esc(linha)}</span>`; d.hidden = false;
  d.style.left = Math.min(r.width - 230, e.clientX - r.left + 16) + 'px'; d.style.top = (e.clientY - r.top + 14) + 'px';
}
function esconderDica() { if (CAMPO.dica) CAMPO.dica.hidden = true; }
// Chamado pelo laço algumas vezes por segundo: ilha, painel e a folha do time acompanham o estado real
function atualizarTextosDoTime() {
  renderIlha(false); renderPainel(false);
  if (UI_SQ.painel && CAMPO.sq) { const p = CAMPO.sq.querySelector('.sq-painel [data-rotina]'); const r = CAMPO.robos.get(UI_SQ.painel); if (p && r) { const txt = textoDoEstado(r); if (p.textContent !== txt) p.textContent = txt; } }
  /* folha do time: troca só os textos de estado (recriar os botões tiraria o botão de baixo do dedo) */
  if (UI_SQ.folha === 'time' && CAMPO.sq) {
    CAMPO.sq.querySelectorAll('.sq-folha [data-estado]').forEach((em) => { const r = CAMPO.robos.get(em.dataset.estado); if (!r) return;
      const txt = estadoDoRobo(r); if (em.textContent !== txt) em.textContent = txt; em.classList.toggle('tarefa', !!r.tarefa); });
    const agora = CAMPO.sq.querySelector('.sq-folha [data-agora]');
    if (agora) { const r = CAMPO.robos.get(agora.dataset.agora); const txt = estadoDoRobo(r) + ' · ' + textoDoEstado(r); if (agora.textContent !== txt) agora.textContent = txt; }
  }
}

