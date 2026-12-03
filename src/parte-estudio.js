/* =====================================================================
   Estúdio do Squad: três espaços em que os agentes trabalham de verdade (pedido do Lucas, 30/11)
   - Reuniões (#reunioes, #rn-<id>, #rn-nova): grava ou cola a conversa; o time lê e devolve resumo, combinados,
     o que trava, números ditos, ferramentas e perguntas. Toda citação é conferida na transcrição.
   - Leitor de planilha (#planilha): o Data lê o arquivo que a área exporta. As contas são do código;
     a IA só escreve os achados citando os fatos calculados (F1, F2…).
   - Fábrica de ferramentas (#fabrica): o Builder constrói a página (arquivo único) a partir do pedido;
     prévia isolada, pedir ajuste, baixar o .html.
   Regra que vale para os três: a animação dos agentes é ambiente; o RESULTADO é sempre verdade
   (citação que não está no texto, número que não está no fato, evidência que não existe: descartados).
   Este arquivo entra ANTES de parte-app.js (o montar.py embrulha num <script>). Ele só declara funções;
   S, UI, ia, gravar etc. são de parte-app.js e só são usados quando as funções rodam.
   ===================================================================== */

/* ---------- 0. O time (nome, função e rosto recortado da foto do escritório) ---------- */
const TIME = {
  atlas: { nome: 'Atlas', funcao: 'Coordenação' }, sherlock: { nome: 'Sherlock', funcao: 'Investigação' },
  data: { nome: 'Data', funcao: 'Análise de dados' }, builder: { nome: 'Builder', funcao: 'Construção' },
  report: { nome: 'Report', funcao: 'Relatórios' }, scout: { nome: 'Scout', funcao: 'Pesquisa' },
  pixel: { nome: 'Pixel', funcao: 'Criação visual' }, fix: { nome: 'Fix', funcao: 'Execução' }
};
// Rosto do agente (AVATARES vem do montar.py, recortado da foto do Squad)
function rosto(id, classe) {
  const src = (typeof AVATARES !== 'undefined' && AVATARES[id]) || '';
  return src ? `<img class="rosto ${classe || ''}" src="${src}" alt="" draggable="false">` : `<span class="rosto vazio ${classe || ''}"></span>`;
}
// Cabeçalho de cartão de agente: rosto, nome, função e o que ele entregou
function cabAgente(id, titulo, extra) {
  const a = TIME[id] || { nome: id, funcao: '' };
  return `<div class="ag-cab">${rosto(id)}<div class="ag-nome"><b>${esc(a.nome)}</b><span>${esc(titulo || a.funcao)}</span></div>${extra || ''}</div>`;
}
// Estado das telas do Estúdio (nada aqui é salvo: o que fica é o que vai para o armazenamento ou é baixado)
const ES = {
  rn: { aba: 'resumo', rascunho: null, analisando: '', etapa: 0, chat: {}, busca: '', destaque: '', perguntando: false, setorDe: {} },
  dit: { esperandoFoco: false, obj: undefined, pedindo: false, tentativas: 0, ultimaTentativa: 0, agendado: null, perm: '', estado: 'idle', parcial: '', inicio: 0, relogio: null },
  pl: null, plIA: null, plTexto: '',
  fb: { pedido: null, versoes: [], atual: -1, estado: 'parado', codigo: '', erro: '', ver: 'previa', tela: 'computador', ajuste: '' }
};
// Texto comparável: sem acento, sem pontuação, minúsculo, espaços simples (para conferir citações)
function comparavel(t) { return normal(t).replace(/[“”"'‘’«»]/g, '').replace(/[^\p{L}\p{N}%]+/gu, ' ').trim(); }
// A citação existe no texto? (literal, depois de tirar acento e pontuação)
function citacaoExiste(trecho, texto) { const c = comparavel(trecho); return c.length >= 8 && comparavel(texto).includes(c); }
// Etapas que aparecem enquanto o time trabalha (ambiente; o resultado de verdade chega depois)
function salaDoTime(etapas, atual, titulo) {
  return `<div class="sala-time" aria-live="polite"><div class="sala-cab"><span class="ponto-vivo"></span><b>${esc(titulo)}</b></div><ol>${etapas.map((e, i) =>
    `<li class="${i < atual ? 'feito' : i === atual ? 'agora' : ''}">${rosto(e[0])}<div><b>${esc(TIME[e[0]].nome)}</b><span>${esc(e[1])}</span></div><i class="estado">${i < atual ? icone('ok') : i === atual ? '<span class="digitando"><i></i><i></i><i></i></span>' : ''}</i></li>`).join('')}</ol></div>`;
}
// Faz as etapas andarem enquanto a IA responde (no máximo até a penúltima: a última só acende quando chega o resultado)
function andarEtapas(obj, chave, total, ms) {
  const t = setInterval(() => { if (!obj[chave]) { clearInterval(t); return; } if (obj.etapa < total - 1) { obj.etapa++; if (!digitando()) render(true); } else clearInterval(t); }, ms);
  return t;
}
const fmtNum = (n, casas) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: casas == null ? 2 : casas });
const contarPalavras = (t) => (String(t || '').match(/\S+/g) || []).length;

/* =====================================================================
   1. RF VOZ: reuniões (o "Plaud" da Real Forte; nome escolhido para o Lucas)
   ENTRA: título, data, empresa e setor (opcionais), quem estava (opcional) e a transcrição:
          gravada aqui (ditado do Claude, no navegador), colada (iPhone: Notas ou Gravador) ou um arquivo
          .txt / .vtt / .srt (Teams, Meet, Zoom).
   SAI:   a reunião guardada (coleção "reunioes") e, quando pedir, a leitura do time:
          Atlas (resumo, pontos e combinados), Sherlock (o que trava), Data (números DITOS), Builder (ferramentas),
          Report (ata em PDF) e perguntas em aberto. Cada item traz o trecho da conversa; se o trecho não está
          na transcrição, o item é descartado e a tela diz quantos foram.
   EM BRANCO: responsável e prazo do combinado, quando ninguém falou (aparece "não foi dito").
   SEM DADO: sem transcrição não analisa; a tela diz como conseguir.
   F5: o que foi guardado fica; o rascunho não guardado e a conversa do "Pergunte à reunião" somem.
   ===================================================================== */
const LIMITE_TRANSCRICAO = 150000;   // caracteres (uma reunião de 2 h dá uns 120 mil). Mais que isso: mandar em partes
const reunioesOrdenadas = () => (S.reunioes || []).slice().sort((a, b) => String(b.data || b.criadoEm).localeCompare(String(a.data || a.criadoEm)));
const reuniaoPorId = (id) => (S.reunioes || []).find((r) => r.id === id);
// Limpa a transcrição que veio de arquivo de legenda (WEBVTT / SRT): tira números de bloco e horários
function limparLegenda(texto) {
  const linhas = String(texto || '').replace(/\r/g, '').split('\n');
  if (!/^WEBVTT/.test(linhas[0] || '') && !linhas.some((l) => /-->/.test(l))) return String(texto || '').replace(/\r/g, '');
  const saida = []; let ultimo = '';
  linhas.forEach((l) => {
    const t = l.trim();
    if (!t || /^WEBVTT/.test(t) || /^NOTE\b/.test(t) || /-->/.test(t) || /^\d+$/.test(t)) return;
    const limpo = t.replace(/<v\s+([^>]+)>/g, '$1: ').replace(/<[^>]+>/g, '').trim();
    if (limpo && limpo !== ultimo) saida.push(limpo); ultimo = limpo;
  });
  return saida.join('\n');
}
// Falas: "Nome: texto" vira fala de alguém; o resto vira parágrafo sem nome
function falasDa(texto) {
  return String(texto || '').split(/\n+/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = l.match(/^([A-ZÀ-Ý][\p{L} .'-]{0,28}?):\s+(.+)$/u);
    return m ? { quem: m[1].trim(), texto: m[2] } : { quem: '', texto: l };
  });
}
// Mapa da conversa: uma barra por fala, do tamanho dela, na cor de quem falou (é o texto de verdade, não enfeite)
function mapaConversa(texto) {
  const falas = falasDa(texto); if (!falas.length) return '';
  const pessoas = [...new Set(falas.map((f) => f.quem).filter(Boolean))].slice(0, 6);
  const CORES = ['var(--accent)', 'var(--navy-3)', 'var(--st-resolvido)', 'var(--st-apresentado)', 'var(--st-execucao)', '#8E5BD6'];
  // cada fala vira barras proporcionais ao tamanho dela (cerca de 140 no total); a altura vem do tamanho das palavras daquele pedaço
  const total = falas.reduce((t, f) => t + f.texto.length, 0) || 1, porBarra = Math.max(1, total / 140);
  const barras = falas.map((f) => {
    const k = pessoas.indexOf(f.quem), cor = k >= 0 ? CORES[k] : 'var(--faint)', partes = Math.max(1, Math.round(f.texto.length / porBarra));
    const palavras = f.texto.split(/\s+/), porParte = Math.max(1, Math.ceil(palavras.length / partes));
    return Array.from({ length: partes }, (_, j) => { const pedaco = palavras.slice(j * porParte, (j + 1) * porParte); const media = pedaco.length ? pedaco.join('').length / pedaco.length : 3;
      return `<i style="height:${Math.round(Math.min(100, Math.max(14, media * 13)))}%;background:${cor}"></i>`; }).join('');
  }).join('');
  const leg = pessoas.length ? `<div class="mapa-leg">${pessoas.map((p, k) => `<span><i style="background:${CORES[k]}"></i>${esc(p)}</span>`).join('')}</div>` : '';
  return `<div class="mapa-conversa" role="img" aria-label="Mapa da conversa: ${plural(falas.length, 'fala', 'falas')}"><div class="mapa-barras">${barras}</div>${leg}</div>`;
}

function telaReunioes(id) {
  garantirDitado(true);   // entrou no RF Voz: pergunta de novo se da outra vez veio "não tem"
  const lista = reunioesOrdenadas();
  const r = id && id !== 'nova' ? reuniaoPorId(id) : null;
  const itens = lista.map((x) => { const e = empresaPorId(x.empresaId), s = setorPorId(x.setorId);
    return `<a class="rn-item ${r && r.id === x.id ? 'ativo' : ''}" href="#rn-${esc(x.id)}"><div class="rn-item-t"><b>${esc(x.titulo || 'Reunião sem título')}</b><span>${esc(dataBR(x.data))}${e ? ' · ' + esc(e.nome) : ''}${s ? ' · ' + esc(s.nome) : ''}</span></div>
      ${x.analise ? `<span class="rn-time" title="Lida pelo time">${['atlas', 'sherlock', 'data', 'builder'].map((k) => rosto(k)).join('')}</span>` : '<span class="rn-nao-lida">não lida</span>'}
      <button class="rn-item-lixo so-editor" data-acao="apagarReuniao" data-id="${esc(x.id)}" aria-label="Excluir “${esc(x.titulo || 'reunião')}”" title="Excluir">${icone('lixo')}</button></a>`; }).join('');
  const lado = `<aside class="rn-lista"><a class="rn-nova ${id === 'nova' ? 'ativo' : ''}" href="#rn-nova"><span class="rec"></span>Nova reunião</a>
    ${itens || '<p class="vazio-mini">Nenhuma reunião guardada ainda.</p>'}</aside>`;
  let miolo;
  if (id === 'nova') miolo = formNovaReuniao();
  else if (r) miolo = detalheReuniao(r);
  else if (id) miolo = `<div class="vazio"><h3>Reunião não encontrada</h3><p>Ela pode ter sido apagada.</p><a class="btn" href="#reunioes">Voltar</a></div>`;
  else miolo = `<div class="rn-boas">${rosto('atlas', 'grande')}<h2>Grave, cole ou suba a conversa.</h2><p class="sub">O Atlas distribui para o time: resumo e combinados, o que trava (Sherlock), números ditos (Data), ferramentas (Builder) e a ata em PDF (Report). Tudo com o trecho da conversa de onde saiu.</p>
      <a class="btn acento" href="#rn-nova"><span class="rec"></span>Nova reunião</a></div>`;
  return `<header class="cab"><div><p class="olho">Reuniões · o Atlas coordena o time</p><h1>RF Voz</h1><p class="sub">A conversa vira resumo, combinados e o que trava, conferidos na própria transcrição.</p></div></header>
    <div class="estudio rn">${lado}<section class="rn-miolo">${miolo}</section></div>${rodapeEstudio('reunioes')}`;
}
function rascunhoReuniao() {
  if (!ES.rn.rascunho) { const ctx = UI.iaCtx || {}; ES.rn.rascunho = { titulo: '', data: hojeISO(), empresaId: ctx.empresaId || '', setorId: ctx.setorId || '', participantes: '', transcricao: '', tipo: 'acompanhamento', documentos: [] }; }
  return ES.rn.rascunho;
}
function opcoesEmpresa(sel) { return `<option value="">Nenhuma</option>${empresasAtivas().map((e) => `<option value="${esc(e.id)}" ${e.id === sel ? 'selected' : ''}>${esc(e.nome)}</option>`).join('')}`; }
function opcoesSetor(empresaId, sel) { return `<option value="">${empresaId ? 'Empresa toda' : 'Escolha a empresa'}</option>${empresaId ? setoresDa(empresaId).map((s) => `<option value="${esc(s.id)}" ${s.id === sel ? 'selected' : ''}>${esc(s.nome)}</option>`).join('') : ''}`; }
/* Gravador do RF Voz (o mesmo do RF Voz novo, pedido do Lucas): o botão vermelho fica sempre na tela;
   apagado enquanto o microfone do Claude liga, ou se o Claude não liberar (aí é colar o texto). */
function rotuloGravador() {
  const D = ES.dit;
  if (D.obj) return D.estado === 'starting' ? 'Abrindo o microfone…' : D.estado === 'listening' ? 'Gravando…' : D.estado === 'finishing' ? 'Terminando…' : 'Gravar';
  if (D.esperandoFoco) return 'Toque para ligar o microfone';
  return D.obj === undefined || D.pedindo || D.tentativas < 4 ? 'Ligando o microfone do Claude…' : 'O Claude não liberou o microfone aqui';
}
function ajudaGravador() {
  const D = ES.dit;
  if (D.obj) return D.estado !== 'idle' ? 'A caixa abaixo enche sozinha.' : `O Claude escreve o que é falado perto do microfone. Até ${LIMITE_DITADO_MIN} minutos por vez.`;
  if (D.esperandoFoco) return 'O Claude libera o microfone depois de um toque no painel. Depois, toque de novo para gravar.';
  return D.obj === undefined || D.pedindo || D.tentativas < 4 ? 'Só um instante.' : 'Cole o texto da reunião na caixa abaixo, ou suba o arquivo. O time lê do mesmo jeito.';
}
function relogioGravacao() {
  if (!ES.dit.inicio || ES.dit.estado === 'idle' || !ES.dit.relogio) return '00:00';   // parado: zerado (pedido do Lucas)
  const seg = Math.floor((Date.now() - ES.dit.inicio) / 1000); return `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`;
}
function tipoReuniaoHTML(R) {
  const diag = R.tipo === 'diagnostico', ja = diag && R.setorId ? diagnosticosDoSetor(R.setorId).length : 0;
  return `<div class="rn-tipo"><div class="vistas" role="group" aria-label="Tipo da reunião">
      <button type="button" data-acao="tipoReuniao" data-id="diagnostico" aria-pressed="${diag}">Diagnóstico do setor</button><button type="button" data-acao="tipoReuniao" data-id="acompanhamento" aria-pressed="${!diag}">Acompanhamento</button></div>
    <span class="meta">${diag ? (ja ? `Este setor já tem diagnóstico: esta conversa junta com ${ja === 1 ? 'ele' : 'eles'}.` : 'Primeiro contato com o setor: o Scout monta o diagnóstico.') : 'O time procura combinados, o que trava, números e ferramentas.'}</span></div>
    ${diag ? `<details class="rn-guia" open><summary>${rosto('scout', 'mini')}Guia da conversa</summary><ol>${GUIA_DIAGNOSTICO.map(([, t, dica]) => `<li><b>${esc(t)}</b> <span>${esc(dica)}</span></li>`).join('')}</ol></details>` : ''}`;
}
function formNovaReuniao() {
  const R = rascunhoReuniao(), D = ES.dit, gravando = D.estado !== 'idle';
  const n = contarPalavras(R.transcricao);
  return `<div class="painel rn-form" data-form-reuniao>
    <div class="rn-form-topo"><input type="text" id="rn-titulo" class="rn-titulo-campo" placeholder="Título da reunião" value="${esc(R.titulo)}" aria-label="Título da reunião"></div>
    <div class="rn-campos">
      <label>Data<input type="date" id="rn-data" value="${esc(R.data)}"></label>
      <label>Empresa<select id="rn-empresa">${opcoesEmpresa(R.empresaId)}</select></label>
      <label>Setor<select id="rn-setor" ${R.empresaId ? '' : 'disabled'}>${opcoesSetor(R.empresaId, R.setorId)}</select></label>
      <label class="largo"><span>Quem estava <small>(opcional)</small></span><input type="text" id="rn-participantes" value="${esc(R.participantes)}" placeholder="Ex.: Lucas, gerente de logística, conferente"></label>
    </div>
    ${tipoReuniaoHTML(R)}
    <div class="rn-gravador ${gravando ? 'gravando' : ''}" id="rn-gravador">
      <button class="rn-rec" data-acao="${D.obj ? 'gravarReuniao' : 'ligarMicrofone'}" aria-label="${D.obj ? (gravando ? 'Parar a gravação' : 'Gravar') : 'Ligar o microfone'}" ${D.obj || D.esperandoFoco ? '' : 'disabled'}><span></span></button>
      <div class="rn-rec-info"><b id="rn-rec-rotulo">${esc(rotuloGravador())}</b><span id="rn-rec-tempo">${esc(ajudaGravador())}</span></div>
      <div class="rn-onda" aria-hidden="true">${'<i></i>'.repeat(28)}</div>
      <span class="rn-relogio" id="rn-relogio">${esc(relogioGravacao())}</span>
    </div>
    <div class="rn-texto">
      <div class="rn-texto-barra"><b>Transcrição</b><span class="meta" id="rn-contagem">${n ? plural(n, 'palavra', 'palavras') : 'vazia'}</span>
        <label class="btn peq">${icone('subir')}Subir arquivo<input type="file" id="rn-arquivo" accept=".txt,.vtt,.srt,.md,text/plain,text/vtt" hidden></label></div>
      <textarea id="rn-transcricao" data-crescer placeholder="Cole aqui o texto da conversa. Se tiver o nome de quem fala no começo da linha (Ana: …), o time separa as falas.">${esc(R.transcricao)}</textarea>
      <p class="rn-parcial" id="rn-parcial" ${D.parcial ? '' : 'hidden'}>${esc(D.parcial)}</p>
    </div>
    ${documentosHTML(R.documentos || [], '')}
    <div class="rn-form-rodape"><span class="meta">Nada é guardado até você tocar em Guardar. Recarregar a página apaga o rascunho e os documentos juntados.</span>
      <span class="acoes"><a class="btn fantasma" href="#reunioes" data-acao="descartarRascunhoReuniao">Descartar</a><button class="btn so-editor" data-acao="guardarReuniao">Guardar</button><button class="btn acento so-editor" data-acao="guardarEAnalisar">${icone('ia')}Guardar e analisar com o time</button></span></div>
  </div>`;
}
/* Quando o ditado do Claude não aparece, o aviso diz o caminho certo para o aparelho de quem está usando.
   O ditado do Claude existe no Chrome/Edge pelo claude.ai e no app do Claude no computador (atualizado),
   só na janela principal, ao lado da conversa. Não existe no celular nem no Safari. */
function semDitado() {
  const ua = navigator.userAgent || '';
  const celular = /iPhone|iPad|iPod|Android/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const appClaude = /Claude|Electron/i.test(ua);
  const safari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|CriOS|FxiOS/.test(ua);
  if (celular) return { titulo: 'Gravar aqui não existe no celular', texto: 'Toque na caixa da transcrição e use o microfone do teclado: ele escreve a conversa. Ou grave no app Notas ou Gravador (iPhone com iOS 18 ou mais novo) e cole a transcrição.' };
  if (appClaude) return { titulo: 'Gravar aqui não apareceu no app do Claude', texto: 'Atualize o app do Claude e abra o painel na janela principal, ao lado da conversa (em janela separada ele não aparece). Ou abra o link no Chrome pelo claude.ai. Enquanto isso, clique na caixa da transcrição e use o ditado do Mac (Fn duas vezes).' };
  if (safari) return { titulo: 'Gravar aqui não existe no Safari', texto: 'Abra o link no Chrome pelo claude.ai, ou clique na caixa da transcrição e use o ditado do Mac (tecla 🎤 ou Fn duas vezes): ele escreve a conversa.' };
  return { titulo: 'Gravar aqui não está disponível neste navegador', texto: 'Abra o link no Chrome ou no Edge pelo claude.ai, ou no app do Claude atualizado (janela principal). Ou cole a transcrição na caixa.' };
}
// Ditado do Claude: liga uma vez; o que chega vai para o rascunho e para a caixa, sem redesenhar a tela
/* Ditado do Claude compartilhado (pedido do Lucas: "por que o microfone não funciona?").
   O reconhecimento de voz do navegador é bloqueado dentro do Claude; o ditado do Claude funciona (Chrome/Edge no claude.ai;
   e no app do Claude no computador atualizado, na janela principal; não existe no celular nem no Safari). Pega uma vez, logo que o painel abre. */
/* Pede o ditado ao Claude. Até a v111 isso só acontecia ao entrar no RF Voz e funcionava no app do Claude;
   pedir no instante em que o painel abre pode chegar antes de o app estar pronto e voltar "não tem".
   Por isso: o primeiro pedido espera o painel assentar, e um "não tem" é perguntado de novo (no máximo 4 vezes,
   com 3 s entre uma e outra) ao entrar no RF Voz. */
const PRIMEIRO_PEDIDO_MS = 2500;
function garantirDitado(agora) {
  const D = ES.dit;
  if (D.obj || D.pedindo) return;
  if (D.obj === null && (D.tentativas >= 4 || Date.now() - D.ultimaTentativa < 3000)) return;
  /* SÓ COM A PÁGINA EM FOCO (achado de 01/12): pedido com a página "sem foco" volta "não tem" e o Claude guarda essa
     resposta até recarregar. Com a senha, o toque nela dava o foco antes; sem senha, o Lab espera o 1º toque no painel. */
  if (!document.hasFocus()) { esperarFoco(); return; }
  if (!agora && !D.tentativas && performance.now() < PRIMEIRO_PEDIDO_MS) { if (!D.agendado) D.agendado = setTimeout(() => { D.agendado = null; garantirDitado(true); }, PRIMEIRO_PEDIDO_MS - performance.now()); return; }
  D.pedindo = true; D.tentativas = (D.tentativas || 0) + 1; D.ultimaTentativa = Date.now();
  usar('dictation').then((d) => { D.pedindo = false; D.obj = d || null; if (d) ligarDitado(d); else lerSituacaoDitado(); agendarRender();
    if (!d && D.tentativas < 4 && /^#(reunioes|rn-)/.test(location.hash)) setTimeout(() => garantirDitado(true), 3100);   /* parado no RF Voz: pergunta de novo sozinho */
  });
}
// Espera o 1º toque, clique ou tecla no painel (ou a janela vir para a frente) e só então pede o microfone
function esperarFoco() {
  const D = ES.dit; if (D.esperandoFoco) return; D.esperandoFoco = true; agendarRender();
  const soltar = () => { clearInterval(vigia); window.removeEventListener('focus', pedir); document.removeEventListener('pointerdown', pedir, true); document.removeEventListener('keydown', pedir, true); D.esperandoFoco = false; };
  function pedir(ev) { if (ev.type === 'focus' && !document.hasFocus()) return; soltar(); setTimeout(() => { garantirDitado(true); agendarRender(); }, 0); }
  const vigia = setInterval(() => { if (document.hasFocus()) { soltar(); garantirDitado(true); agendarRender(); } }, 400);
  window.addEventListener('focus', pedir); document.addEventListener('pointerdown', pedir, true); document.addEventListener('keydown', pedir, true);
}
/* Sem ditado: pergunta ao Claude a situação do microfone deste painel (não abre pergunta nenhuma ao usuário).
   denied = alguém recusou o microfone para este painel (resolve no botão Liberar); unavailable = o Claude não oferece aqui. */
const SITUACAO_DITADO = { denied: 'o microfone foi recusado para este painel. Toque em Liberar o microfone.', prompt: 'o microfone ainda não foi liberado para este painel.', granted: 'liberado, mas o ditado não carregou. Recarregue a página.', unavailable: 'o ditado não é oferecido nesta janela (janela separada, app antigo, conta fora da organização ou idioma que o ditado não atende).' };
function lerSituacaoDitado() {
  usar('permissions').then((p) => p ? p.state('dictation') : 'unavailable').catch(() => 'unavailable')
    .then((st) => { ES.dit.perm = st || 'unavailable'; agendarRender(); });
}
// Botão "Liberar o microfone": recusado → abre o painel de permissões do Claude; ainda não perguntado → pergunta
async function liberarMicrofone() {
  const p = await usar('permissions'); if (!p) { toast('Abra o menu Permissões do artifact (no topo do painel) e ligue o Ditado.', 'erro'); return; }
  try { if (ES.dit.perm === 'denied') await p.manage(); else await p.request(['dictation']); }
  catch (x) { toast('Abra o menu Permissões do artifact (no topo do painel) e ligue o Ditado.', 'erro'); return; }
  const st = await p.state('dictation').catch(() => 'unavailable'); ES.dit.perm = st;
  if (st === 'granted') { ES.dit.obj = undefined; ES.dit.tentativas = 0; garantirDitado(true); toast('Microfone liberado. Se o Gravar aqui não aparecer, recarregue a página.'); }
  agendarRender();
}
const ditadoLigado = () => !!ES.dit.obj;
// Começa a ouvir para outro lugar (Atlas, RF Intelligence). TEM de ser chamado direto do clique (sem esperar nada antes).
function ditarPara(alvo) {
  const d = ES.dit.obj; if (!d) return false;
  ES.dit.alvo = alvo;
  d.start({ language: 'pt-BR' }).catch((x) => { const k = x && x.code; ES.dit.alvo = null; if (alvo.erro) alvo.erro(k, MOTIVO_DITADO[k] || MOTIVO_DITADO.upstream_error); });
  return true;
}
function pararDitado() { return ES.dit.obj && ES.dit.estado !== 'idle' ? ES.dit.obj.stop().catch(() => {}) : Promise.resolve(); }
const MOTIVO_DITADO = { not_granted: 'O microfone não foi liberado para o painel. Libere em Permissões do artifact, ou escreva.', unavailable: 'O ditado não está disponível aqui (Chrome ou Edge pelo claude.ai, ou o app do Claude atualizado, na janela principal).',
  rate_limited: 'Muitos ditados ao mesmo tempo. Espere um pouco e tente de novo.', upstream_error: 'O microfone ou o serviço de voz falhou. Tente de novo.', dismissed: '', stopped: '' };
function ligarDitado(d) {
  // outro lugar pediu o ditado (Atlas, RF Intelligence): o texto vai para ele e a reunião não é tocada
  d.onFinal(({ text }) => { if (ES.dit.alvo && ES.dit.alvo.final) ES.dit.alvo.final(text); });
  d.onPartial(({ text }) => { if (ES.dit.alvo && ES.dit.alvo.parcial) ES.dit.alvo.parcial(text); });
  d.onState(({ state, reason }) => { const a = ES.dit.alvo; if (!a) return; ES.dit.estado = state; if (a.estado) a.estado(state, reason); if (state === 'idle') setTimeout(() => { if (ES.dit.alvo === a) ES.dit.alvo = null; }, 0); });   /* solta depois: a reunião não recebe esse fim */
  d.onFinal(({ text }) => { if (ES.dit.alvo) return;
    const R = rascunhoReuniao(); R.transcricao = (R.transcricao ? R.transcricao + text : text.replace(/^\s+/, ''));
    const caixa = document.getElementById('rn-transcricao'); if (caixa) { caixa.value = R.transcricao; crescer(caixa); }
    const c = document.getElementById('rn-contagem'); if (c) c.textContent = plural(contarPalavras(R.transcricao), 'palavra', 'palavras');
  });
  d.onPartial(({ text }) => { if (ES.dit.alvo) return; ES.dit.parcial = text; const p = document.getElementById('rn-parcial'); if (p) { p.textContent = text; p.hidden = !text; } atualizarIlha(); });
  d.onState(({ state, reason }) => {
    if (ES.dit.alvo) return;
    ES.dit.estado = state;
    const g = document.getElementById('rn-gravador'); if (g) g.classList.toggle('gravando', state !== 'idle');
    const rot = document.getElementById('rn-rec-rotulo'); if (rot) rot.textContent = rotuloGravador();
    if (state !== 'idle') ES.dit.parouPor = '';
    if (state === 'idle' && (reason === 'time_limit' || reason === 'hidden')) ES.dit.parouPor = reason;   // a ilha oferece Continuar
    setTimeout(atualizarIlha, 0);
    if (state === 'listening' && !ES.dit.relogio) { ES.dit.inicio = Date.now(); ES.dit.relogio = setInterval(mostrarTempoGravacao, 1000); mostrarTempoGravacao(); }
    if (state === 'idle') {
      clearInterval(ES.dit.relogio); ES.dit.relogio = null; ES.dit.parcial = ''; const p = document.getElementById('rn-parcial'); if (p) p.hidden = true;
      ES.dit.inicio = 0; ES.dit.ultimoTempo = ''; const rel = document.getElementById('rn-relogio'); if (rel) rel.textContent = '00:00';   /* acabou: o relógio volta a zero */
      const t = document.getElementById('rn-rec-tempo'); if (t) t.textContent = ajudaGravador();
      const MOTIVO = { hidden: 'A gravação parou porque a página saiu da tela. Toque em Gravar para continuar.', time_limit: 'Chegou aos 60 minutos. Toque em Gravar para continuar na mesma transcrição.',
        not_granted: 'O microfone não foi liberado para o painel. Dá para colar a transcrição do iPhone.', unavailable: 'Gravar aqui não está disponível para a sua conta. Cole a transcrição do iPhone.',
        rate_limited: 'Muitos ditados ao mesmo tempo. Espere um pouco e grave de novo.', upstream_error: 'O microfone ou o serviço de voz falhou. O que já foi escrito ficou na caixa.' };
      if (MOTIVO[reason]) toast(MOTIVO[reason], reason === 'hidden' || reason === 'time_limit' ? '' : 'erro');
    }
  });
}
/* ---------- Ilha da reunião (pedido do Lucas): gravando e andando pelo Lab, uma ilha de vidro no topo, jeito Dynamic Island ----------
   Mostra: ponto vermelho pulsando, o título, o tempo, a onda e as últimas palavras ouvidas (abre ao passar o mouse ou tocar).
   Botões: Voltar (para a reunião) e Parar. Aos 55 min avisa que faltam 5 (o Claude para sozinho aos 60).
   Se parou por tempo ou porque a página saiu da tela: "Pausada" com Continuar (o ditado tem de começar de um clique).
   Não aparece na própria tela da reunião (lá já tem o gravador). Nada é guardado aqui: o texto está no rascunho da reunião. */
const LIMITE_DITADO_MIN = 60;   // limite do próprio Claude para um ditado (não é regra de negócio)
const ILHA = { agentes: [] };   // entregas do Squad (o escritório conta por PONTE.entregas)
function atualizarIlha() {
  let el = document.getElementById('ilha');
  const gravando = ES.dit.obj && ES.dit.estado !== 'idle' && !ES.dit.alvo, pausada = !gravando && !!ES.dit.parouPor && !!(ES.rn.rascunho && temTexto(ES.rn.rascunho.transcricao));
  const reuniao = (gravando || pausada) && location.hash !== '#rn-nova';
  // agentes: em qualquer tela, menos no Início (lá a etiqueta do próprio agente já mostra, e a ilha cobriria a pílula do Atlas)
  const noInicio = rotaAtual().v === 'inicio';
  const agentes = noInicio || SQ.ap ? [] : ILHA.agentes.slice(0, 3);
  if (!reuniao && !agentes.length) { if (el) { el.classList.remove('on'); el.classList.add('saindo'); } return; }
  if (!el) {
    el = document.createElement('div'); el.id = 'ilha'; el.className = 'ilha'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-ilha]');
      if (!b) return;   // sem a transcrição na ilha, não tem o que abrir
      const acao = b.dataset.ilha;
      if (acao === 'voltar') location.hash = 'rn-nova';
      else if (acao === 'parar') { if (ES.dit.obj) ES.dit.obj.stop().catch(() => {}); ES.dit.parouPor = ''; toast('Gravação parada. A transcrição está na reunião, esperando você guardar.', '', { rotulo: 'Ver', fn: () => { location.hash = 'rn-nova'; } }); }
      else if (acao === 'continuar') gravarReuniao();   /* direto do clique: o ditado só começa assim */
      else if (acao === 'fechar') { ES.dit.parouPor = ''; atualizarIlha(); }
      else if ((acao === 'abrir' || acao === 'tirar') && SQ.api && SQ.api.entrega) SQ.api.entrega(b.dataset.id, acao === 'abrir');
    });
    document.body.appendChild(el);
  }
  const R = ES.rn.rascunho || {}, seg = gravando && ES.dit.inicio ? Math.floor((Date.now() - ES.dit.inicio) / 1000) : 0;
  const tempo = `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`, perto = seg >= (LIMITE_DITADO_MIN - 5) * 60;
  const titulo = (R.titulo || '').trim() || 'Reunião sem título';
  const chave = [reuniao && gravando, reuniao && pausada, titulo, perto, ES.dit.parouPor, agentes.map((a) => a.id + a.estado + a.titulo).join(',')].join('|');
  if (el.dataset.chave !== chave) {   // monta de novo só quando muda o que aparece (o tempo e as palavras mudam no lugar, sem piscar)
    el.dataset.chave = chave;
    /* pedido do Lucas: andando pelo Lab, a ilha mostra só "Gravando", os segundos e Voltar (a transcrição fica na tela da reunião) */
    const linhaReuniao = !reuniao ? '' : `<div class="ilha-linha">
        <span class="ilha-ponto ${gravando ? 'vivo' : ''}"></span>
        <div class="ilha-tx"><b>${gravando ? 'Gravando' : 'Gravação pausada'}</b></div>
        ${gravando ? `<span class="ilha-tempo ${perto ? 'perto' : ''}" data-ilha-tempo></span>` : ''}
        <button type="button" class="ilha-bt claro" data-ilha="voltar">Voltar</button>
        ${gravando ? '' : '<button type="button" class="ilha-bt laranja" data-ilha="continuar">Continuar</button><button type="button" class="ilha-x" data-ilha="fechar" aria-label="Dispensar">×</button>'}
      </div>`;
    const linhasAgentes = agentes.map((a) => `<div class="ilha-linha ilha-agente ${a.estado}">
        <span class="ilha-rosto">${rosto(a.agente)}<i class="ilha-selo">${a.estado === 'trabalhando' ? '<span class="ilha-spin"></span>' : a.estado === 'pronto' ? '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#34C759"/><path d="M4.6 8.3l2.2 2.2 4.4-4.7" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#FF9F0A"/><path d="M8 4.2v4.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.4" r="1" fill="#fff"/></svg>'}</i></span>
        <div class="ilha-tx"><b>${esc(a.nome || TIME[a.agente].nome)} · ${a.estado === 'trabalhando' ? 'trabalhando…' : a.estado === 'pronto' ? 'pronto' : 'não deu certo'}</b><small>${esc(a.estado === 'erro' && a.erro ? a.erro : a.titulo)}</small></div>
        ${a.estado === 'pronto' ? `<button type="button" class="ilha-bt laranja" data-ilha="abrir" data-id="${esc(a.id)}">Abrir</button>` : ''}
        ${a.estado !== 'trabalhando' ? `<button type="button" class="ilha-x" data-ilha="tirar" data-id="${esc(a.id)}" aria-label="Dispensar">×</button>` : ''}
      </div>`).join('');
    el.innerHTML = linhaReuniao + (linhaReuniao && linhasAgentes ? '<hr class="ilha-div">' : '') + linhasAgentes;
  }
  if (reuniao) {
    const t = el.querySelector('[data-ilha-tempo]'); if (t) t.textContent = tempo;
  }
  el.classList.remove('saindo'); el.classList.add('on'); el.classList.toggle('pausada', !!(reuniao && pausada)); el.classList.toggle('so-agentes', !reuniao);
}
window.addEventListener('hashchange', () => setTimeout(atualizarIlha, 0));
function mostrarTempoGravacao() {
  atualizarIlha();
  ES.dit.ultimoTempo = relogioGravacao();
  const r = document.getElementById('rn-relogio'); if (r) r.textContent = ES.dit.ultimoTempo;
  const t = document.getElementById('rn-rec-tempo'); if (t) t.textContent = ajudaGravador();
}
function gravarReuniao() {
  const d = ES.dit.obj; if (!d) return;
  ES.dit.parouPor = '';
  if (ES.dit.estado !== 'idle') { d.stop().catch(() => {}); return; }
  ES.dit.alvo = null;   // a gravação é da reunião
  // start() tem de sair direto do clique, antes de qualquer espera
  d.start({ language: 'pt-BR' }).catch((x) => {
    const k = x && x.code;
    if (k === 'not_granted') toast('O microfone não foi liberado. Cole a transcrição do iPhone.', 'erro');
    else if (k === 'dismissed' || k === 'stopped') { /* a pessoa fechou ou parou: nada a dizer */ }
    else if (k === 'unavailable') { ES.dit.obj = null; toast('Gravar aqui não está disponível nesta visualização.', 'erro'); render(true); }
    else toast('Não deu para abrir o microfone agora.', 'erro');
  });
}
// Lê o que está na tela do formulário (a tela não redesenha enquanto se digita)
function lerFormReuniao() {
  const R = rascunhoReuniao(), v = (id) => { const el = document.getElementById(id); return el ? el.value : null; };
  ['titulo', 'data', 'participantes', 'transcricao'].forEach((k) => { const x = v('rn-' + k); if (x != null) R[k] = x; });
  return R;
}
async function guardarReuniao(analisar) {
  if (ES.dit.estado !== 'idle' && ES.dit.obj) await ES.dit.obj.stop().catch(() => {});
  const R = lerFormReuniao(), texto = limparLegenda(R.transcricao).trim();
  if (!texto) { toast('Cole, suba ou grave a transcrição primeiro.'); const c = document.getElementById('rn-transcricao'); if (c) c.focus(); return; }
  if (texto.length > LIMITE_TRANSCRICAO) { toast(`A transcrição tem ${fmtNum(texto.length, 0)} caracteres. Divida em partes de até ${fmtNum(LIMITE_TRANSCRICAO, 0)}.`, 'erro'); return; }
  const id = novoId('rn'), agora = agoraISO();
  const titulo = R.titulo.trim() || `Reunião de ${dataBR(R.data || hojeISO())}`;
  try {
    const documentos = (R.documentos || []).length ? await guardarDocumentos(R.documentos) : [];
    const extra = { tipo: R.tipo === 'diagnostico' ? 'diagnostico' : 'acompanhamento' }; if (documentos.length) extra.documentos = documentos;
    await gravar('reunioes', id, Object.assign({ titulo, data: R.data || hojeISO(), empresaId: R.empresaId || '', setorId: R.setorId || '', participantes: R.participantes.trim(), transcricao: texto, criadoEm: agora, atualizadoEm: agora }, extra));
    ES.rn.rascunho = null; ES.rn.aba = 'resumo';
    location.hash = 'rn-' + id;
    if (analisar) setTimeout(() => analisarReuniao(id), 80);
    else toast('Reunião guardada.');
  } catch (x) { toast(x.message, 'erro'); }
}

/* ---------- Leitura do time (uma chamada à IA, conferida pelo código) ---------- */
function promptReuniao(r) {
  const e = empresaPorId(r.empresaId), s = setorPorId(r.setorId);
  return `Você é o Atlas, coordenador do time de IA da Real Forte Consultoria (consultoria de processos). O consultor (Lucas) gravou uma reunião.
Distribua a leitura para o time e devolva um JSON. Cada agente faz uma parte:
- Atlas: resumo (3 a 5 frases), as PAUTAS da conversa na ordem em que apareceram (cada assunto tratado, até 8), pontos principais e combinados (decisões e tarefas que foram acertadas).
- Sherlock: o que trava o trabalho (gargalos: retrabalho, espera, erro, controle no papel, informação que não chega).
- Data: números que foram DITOS na conversa (quantidades, valores, prazos, percentuais), com o que eles medem.
- Builder: ferramentas simples que o Lucas mesmo constrói (Excel, Google Sheets ou página no navegador) para o que apareceu.
- Perguntas em aberto: o que ficou sem resposta e para qual área perguntar.${ehDiagnostico(r) ? promptDiagnostico() : ''}

REGRAS (obrigatórias):
- Todo item tem "trecho": um pedaço COPIADO LITERALMENTE da transcrição${(r.documentos || []).length ? ' ou de um dos DOCUMENTOS' : ''} (de 6 a 30 palavras), de onde ele saiu. Sem trecho literal, não inclua o item.
- Não invente nada: nem número, nem nome, nem prazo, nem responsável. "responsavel" e "prazo" só se foram ditos; senão "".
- Em "numeros", "valor" tem de aparecer igual dentro do "trecho". Nenhuma conta sua.
- Regra de negócio (preço, desconto, prazo de entrega, validade, jornada, meta) é de outra área: não decida, vire pergunta com "para_quem".
- Português do Brasil, frases curtas, com as palavras que as pessoas usaram. Listas vazias quando não houver.

Formato (só o JSON):
{"resumo":"","pautas":[{"tema":"até 6 palavras","texto":"o que foi dito sobre isso, 1 frase","trecho":""}],"pontos":[{"texto":"","trecho":""}],"combinados":[{"texto":"","responsavel":"","prazo":"","trecho":""}],
"gargalos":[{"titulo":"até 10 palavras","observacao":"1 a 2 frases","trecho":""}],
"numeros":[{"valor":"","sobre":"","trecho":""}],
"ferramentas":[{"nome":"até 6 palavras","problema":"","feita_em":"Excel | Google Sheets | Página no navegador","trecho":""}],
"perguntas":[{"pergunta":"","para_quem":"área ou função","trecho":""}]${ehDiagnostico(r) ? FORMATO_DIAGNOSTICO : ''}}

CONTEXTO: ${JSON.stringify({ titulo: r.titulo, data: dataBR(r.data), empresa: e ? e.nome : '', segmento: e ? e.segmento || '' : '', setor: s ? s.nome : '', quem_estava: r.participantes || '' })}

TRANSCRIÇÃO:
${r.transcricao}${(r.documentos || []).length ? `

DOCUMENTOS (mostrados na reunião; use para entender e citar, com o trecho literal):
${documentosParaPrompt(r.documentos)}` : ''}`;
}
// Confere cada item: trecho tem de estar na transcrição; número tem de estar no trecho. Devolve a análise limpa e quantos caíram.
function conferirAnalise(bruto, transcricao, documentos) {
  const docs = (documentos || []).filter((d) => d.texto);
  const ondeExiste = (t) => citacaoExiste(t, transcricao) || docs.some((d) => citacaoExiste(t, d.texto));
  const fonteDe = (t) => citacaoExiste(t, transcricao) ? '' : ((docs.find((d) => citacaoExiste(t, d.texto)) || {}).nome || '');
  const todoTexto = transcricao + '\n' + docs.map((d) => d.texto).join('\n');
  const lista = (k) => (bruto && Array.isArray(bruto[k]) ? bruto[k] : []).filter((x) => x && typeof x === 'object');
  const str = (v) => String(v == null ? '' : v).trim();
  let descartados = 0;
  const filtra = (k, campos, extra) => lista(k).map((x) => { const o = { trecho: str(x.trecho) }; campos.forEach((c) => { o[c] = str(x[c]); }); return o; })
    .filter((x) => { const ok = campos.some((c) => x[c]) && ondeExiste(x.trecho) && (!extra || extra(x)); if (!ok) descartados++; else if (fonteDe(x.trecho)) x.fonte = fonteDe(x.trecho); return ok; });
  const numeroNoTrecho = (x) => { const v = comparavel(x.valor).replace(/\s+/g, ''); return v && /\d/.test(v) && comparavel(x.trecho).replace(/\s+/g, '').includes(v); };
  const a = {
    resumo: str(bruto && bruto.resumo),
    pautas: filtra('pautas', ['tema', 'texto']).slice(0, 8),
    pontos: filtra('pontos', ['texto']).slice(0, 8),
    combinados: filtra('combinados', ['texto', 'responsavel', 'prazo']).slice(0, 12),
    gargalos: filtra('gargalos', ['titulo', 'observacao']).slice(0, 8),
    numeros: filtra('numeros', ['valor', 'sobre'], numeroNoTrecho).slice(0, 12),
    ferramentas: filtra('ferramentas', ['nome', 'problema', 'feita_em']).map((x) => Object.assign(x, { feita_em: FEITA_EM.find((f) => normal(f) === normal(x.feita_em)) || 'Página no navegador' })).slice(0, 5),
    perguntas: filtra('perguntas', ['pergunta', 'para_quem']).slice(0, 8)
  };
  // responsável e prazo só valem se aparecem na própria transcrição (senão ficam em branco)
  a.combinados.forEach((c) => { if (c.responsavel && !comparavel(todoTexto).includes(comparavel(c.responsavel))) c.responsavel = ''; if (c.prazo && !comparavel(todoTexto).includes(comparavel(c.prazo))) c.prazo = ''; });
  if (bruto && bruto.diagnostico) { a.diagnostico = conferirDiagnostico(bruto.diagnostico, ondeExiste, fonteDe, todoTexto); descartados += a.diagnostico.descartados; }
  a.descartados = descartados;
  return a;
}
const ETAPAS_REUNIAO = [['atlas', 'Lendo a conversa inteira e separando para o time…'], ['sherlock', 'Procurando o que trava o trabalho…'], ['data', 'Anotando os números que foram ditos…'],
  ['builder', 'Pensando no que dá para construir…'], ['atlas', 'Juntando os combinados e as perguntas…'], ['report', 'Conferindo cada trecho na transcrição…']];
const etapasDaReuniao = (r) => ehDiagnostico(r) ? [ETAPAS_REUNIAO[0], ['scout', 'Montando o diagnóstico do setor: quem é quem, o passo a passo…']].concat(ETAPAS_REUNIAO.slice(1)) : ETAPAS_REUNIAO;
async function analisarReuniao(id) {
  const r = reuniaoPorId(id); if (!r || ES.rn.analisando) return;
  if (!ia) { toast('A IA não está ligada nesta visualização. Abra o painel pelo Claude.', 'erro'); return; }
  ES.rn.analisando = id; ES.rn.etapa = 0; ES.rn.aba = 'resumo'; render(true);
  const etapas = etapasDaReuniao(r);
  const t = andarEtapas(ES.rn, 'analisando', etapas.length, 2600);
  try {
    // fotos juntadas vão como imagem (se o Claude aceitar imagens aqui)
    let opcoes;
    const fotos = (r.documentos || []).filter((d) => d.imagem);
    if (fotos.length) { try { const lim = ia.limits ? await ia.limits() : null; if (lim && lim.images) { const blobs = (await Promise.all(fotos.slice(0, 5).map((d) => blobDoDocumento(d).catch(() => null)))).filter(Boolean); if (blobs.length) opcoes = { images: blobs }; } } catch (_) { /* sem fotos, segue com o texto */ } }
    const bruto = await (opcoes ? ia.json(promptReuniao(r), opcoes) : ia.json(promptReuniao(r)));
    const analise = conferirAnalise(bruto, r.transcricao, r.documentos);
    ES.rn.etapa = etapas.length; render(true); await esperar(500);
    await gravar('reunioes', r.id, Object.assign({}, reuniaoPorId(r.id) || r, { analise, analisadaEm: agoraISO(), atualizadoEm: agoraISO() }));
    toast(analise.descartados ? `Leitura pronta. ${plural(analise.descartados, 'item foi descartado', 'itens foram descartados')}: o trecho não estava na transcrição.` : 'Leitura pronta. Todos os trechos conferidos.');
  } catch (x) { if (!(x && x.code === 'cancelled')) toast(mensagemErroIA(x), 'erro'); }
  finally { clearInterval(t); ES.rn.analisando = ''; render(true); }
}

function detalheReuniao(r) {
  const e = empresaPorId(r.empresaId), s = setorPorId(r.setorId), A = r.analise, n = contarPalavras(r.transcricao);
  const lendo = ES.rn.analisando === r.id;
  const abas = [['resumo', 'Leitura do time'], ['transcricao', 'Transcrição'], ['pergunte', 'Pergunte à reunião']];
  let corpo;
  if (lendo) corpo = salaDoTime(etapasDaReuniao(r), ES.rn.etapa, ehDiagnostico(r) ? 'O time está lendo o diagnóstico' : 'O time está lendo a reunião');
  else if (ES.rn.aba === 'transcricao') corpo = transcricaoHTML(r);
  else if (ES.rn.aba === 'pergunte') corpo = pergunteHTML(r);
  else corpo = A ? leituraHTML(r) : `<div class="rn-chamar">${['atlas', 'sherlock', 'data', 'builder', 'report'].map((k) => rosto(k)).join('')}<h3>O time ainda não leu esta reunião</h3>
      <p class="sub">Resumo, combinados, o que trava, números ditos, ferramentas e a ata em PDF. Cada item vem com o trecho da conversa.</p>
      <button class="btn acento" data-acao="analisarReuniao" data-id="${esc(r.id)}" ${ia ? '' : 'disabled'}>${icone('ia')}Analisar com o time</button>${ia ? '' : '<p class="meta">A IA liga com o painel aberto pelo Claude.</p>'}</div>`;
  return `<article class="rn-detalhe">
    <div class="rn-det-cab"><div><p class="olho">${ehDiagnostico(r) ? '<span class="tag diag">Diagnóstico do setor</span> ' : ''}${esc(dataBR(r.data))}${e ? ' · ' + esc(e.nome) : ''}${s ? ' · ' + esc(s.nome) : ''}</p><h2 class="rn-det-titulo">${esc(r.titulo)}</h2>
      <p class="meta">${plural(n, 'palavra', 'palavras')}${r.participantes ? ' · ' + esc(r.participantes) : ''}${A ? ' · lida ' + esc(relativo(r.analisadaEm)) : ''}</p></div>
      <div class="acoes">${A && !lendo ? `<button class="btn" data-acao="ataReuniao" data-id="${esc(r.id)}">${rosto('report', 'mini')}Ata em PDF</button><button class="btn fantasma so-editor" data-acao="analisarReuniao" data-id="${esc(r.id)}" ${ia ? '' : 'disabled'}>Ler de novo</button>` : ''}
        <button class="btn so-editor" data-acao="editarReuniao" data-id="${esc(r.id)}">${icone('lapis')}Editar</button><button class="btn perigo so-editor" data-acao="apagarReuniao" data-id="${esc(r.id)}">${icone('lixo')}Excluir</button></div></div>
    ${lendo ? '' : documentosHTML(r.documentos || [], r.id)}
    ${mapaConversa(r.transcricao)}
    ${lendo ? '' : `<div class="abas" role="tablist">${abas.map(([k, nome]) => `<button class="aba ${ES.rn.aba === k ? 'ativa' : ''}" data-acao="abaReuniao" data-id="${k}" role="tab" aria-selected="${ES.rn.aba === k}">${nome}</button>`).join('')}</div>`}
    ${corpo}
  </article>`;
}
// Trecho que abre a transcrição no ponto certo
const botaoTrecho = (trecho, fonte) => !trecho ? '' : fonte ? `<span class="trecho doc" title="Do documento ${esc(fonte)}">${icone('clipe')}${esc(fonte)}: “${esc(trecho)}”</span>` : `<button class="trecho" data-acao="verTrecho" data-trecho="${esc(trecho)}" title="Ver na transcrição">“${esc(trecho)}”</button>`;
function leituraHTML(r) {
  const A = r.analise, s = setorPorId(r.setorId), e = empresaPorId(r.empresaId);
  const setorAlvo = ES.rn.setorDe[r.id] || r.setorId || '';
  const escolherSetor = e && !r.setorId ? `<label class="rn-setor-alvo">Guardar no setor <select data-setor-reuniao="${esc(r.id)}">${opcoesSetor(e.id, setorAlvo).replace('Empresa toda', 'Escolha')}</select></label>` : '';
  const guardar = (tipo, i, feito) => feito ? `<span class="pill s-resolvido">Guardado</span>` : !e ? '<span class="meta">Ligue a reunião a uma empresa para guardar</span>'
    : `<button class="btn peq so-editor" data-acao="guardarDaReuniao" data-id="${esc(r.id)}" data-tipo="${tipo}" data-i="${i}">${icone('mais')}${tipo === 'gargalo' ? 'Guardar como gargalo' : 'Guardar como oportunidade'}</button>`;
  const vazio = (t) => `<p class="vazio-mini">${t}</p>`;
  const cards = [];
  cards.push(`<section class="ag-card largo">${cabAgente('atlas', 'Resumo e pontos principais')}<p class="rn-resumo">${esc(A.resumo || 'Sem resumo.')}</p>
    ${A.pontos.length ? `<ul class="rn-itens">${A.pontos.map((p) => `<li><span>${esc(p.texto)}</span>${botaoTrecho(p.trecho, p.fonte)}</li>`).join('')}</ul>` : ''}</section>`);
  if ((A.pautas || []).length) cards.push(`<section class="ag-card largo">${cabAgente('atlas', 'Pautas da conversa', `<span class="ag-conta">${A.pautas.length}</span>`)}
    <ol class="rn-pautas">${A.pautas.map((p) => `<li><b>${esc(p.tema)}</b><span>${esc(p.texto)}</span>${botaoTrecho(p.trecho, p.fonte)}</li>`).join('')}</ol></section>`);
  cards.push(`<section class="ag-card largo">${cabAgente('atlas', 'Combinados', A.combinados.length ? `<button class="btn peq" data-acao="copiarCombinados" data-id="${esc(r.id)}">${icone('copiar')}Copiar</button>` : '')}
    ${A.combinados.length ? `<div class="rn-tabela"><div class="rn-linha cab"><span>O que ficou combinado</span><span>Quem</span><span>Quando</span></div>${A.combinados.map((c) =>
      `<div class="rn-linha"><span>${esc(c.texto)}${botaoTrecho(c.trecho, c.fonte)}</span><span class="${c.responsavel ? '' : 'nao-dito'}">${esc(c.responsavel || 'não foi dito')}</span><span class="${c.prazo ? '' : 'nao-dito'}">${esc(c.prazo || 'não foi dito')}</span></div>`).join('')}</div>`
      : vazio('Nenhum combinado claro nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('sherlock', 'O que trava', `<span class="ag-conta">${A.gargalos.length}</span>`)}${escolherSetor}
    ${A.gargalos.length ? A.gargalos.map((g, i) => `<div class="rn-achado"><b>${esc(g.titulo)}</b><p>${esc(g.observacao)}</p>${botaoTrecho(g.trecho, g.fonte)}<div class="rn-achado-pe">${guardar('gargalo', i, (r.guardados || []).includes('g' + i))}</div></div>`).join('') : vazio('O Sherlock não achou trava dita com clareza.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('data', 'Números ditos', `<span class="ag-conta">${A.numeros.length}</span>`)}
    ${A.numeros.length ? `<ul class="rn-numeros">${A.numeros.map((x) => `<li><b>${esc(x.valor)}</b><span>${esc(x.sobre)}</span>${botaoTrecho(x.trecho, x.fonte)}</li>`).join('')}</ul><p class="meta">Só o que foi falado. Nenhuma conta foi feita.</p>` : vazio('Ninguém citou número nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('builder', 'Ferramentas que dá para construir', `<span class="ag-conta">${A.ferramentas.length}</span>`)}
    ${A.ferramentas.length ? A.ferramentas.map((f, i) => `<div class="rn-achado"><span class="tag oport">${esc(f.feita_em)}</span><b>${esc(f.nome)}</b><p>${esc(f.problema)}</p>${botaoTrecho(f.trecho, f.fonte)}
      <div class="rn-achado-pe">${guardar('oportunidade', i, (r.guardados || []).includes('f' + i))}<button class="btn peq acento" data-acao="construirDaReuniao" data-id="${esc(r.id)}" data-i="${i}">${icone('ia')}Construir</button></div></div>`).join('') : vazio('Nada que peça ferramenta nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('atlas', 'Perguntas em aberto', `<span class="ag-conta">${A.perguntas.length}</span>`)}
    ${A.perguntas.length ? `<ul class="rn-itens">${A.perguntas.map((p) => `<li><span>${esc(p.pergunta)} <em class="para-quem">para ${esc(p.para_quem)}</em></span>${botaoTrecho(p.trecho, p.fonte)}</li>`).join('')}</ul>` : vazio('Nada ficou em aberto.')}</section>`);
  if (A.diagnostico) { const D = A.diagnostico, cob = new Set((D.guia || []).map((g) => g.topico));
    cards.unshift(`<section class="ag-card largo diag-na-reuniao">${cabAgente('scout', 'Diagnóstico do setor', `<span class="ag-conta">${cob.size}/${GUIA_DIAGNOSTICO.length}</span>`)}
      <p>${esc((D.sobre[0] || {}).texto || 'O Scout montou o diagnóstico desta conversa.')}</p>
      <p class="meta">${[[D.passo_a_passo.length, 'etapa', 'etapas'], [D.pessoas.length, 'pessoa', 'pessoas'], [D.ferramentas_usadas.length, 'ferramenta', 'ferramentas'], [D.queriam_ter.length, 'desejo', 'desejos'], [D.aprendi.length, 'aprendizado', 'aprendizados']].filter(([n]) => n).map(([n, um, v]) => plural(n, um, v)).join(' · ')}${GUIA_DIAGNOSTICO.length - cob.size ? ` · faltou perguntar ${plural(GUIA_DIAGNOSTICO.length - cob.size, 'tópico', 'tópicos')} do guia` : ''}</p>
      ${s ? `<div class="acoes"><a class="btn acento" href="#s-${esc(s.id)}">${rosto('scout', 'mini')}Ver o diagnóstico completo do setor</a></div>` : '<p class="meta">Ligue a reunião a um setor (Editar) para o diagnóstico aparecer na aba do setor.</p>'}</section>`); }
  cards.push(`<section class="ag-card report">${cabAgente('report', 'Ata da reunião')}<p>Resumo, combinados, o que trava e as perguntas, num PDF com a marca da Real Forte. Você vê antes e só salva se aprovar.</p>
    <div class="acoes"><button class="btn primario" data-acao="ataReuniao" data-id="${esc(r.id)}">${icone('pdf')}Gerar a ata</button><button class="btn" data-acao="copiarResumoReuniao" data-id="${esc(r.id)}">${icone('copiar')}Copiar o resumo</button></div></section>`);
  return `${A.descartados ? `<p class="rn-conferencia">${icone('ok')}<span><b>Conferido.</b> ${plural(A.descartados, 'item foi descartado', 'itens foram descartados')} porque o trecho citado não estava na transcrição.</span></p>` : `<p class="rn-conferencia">${icone('ok')}<span><b>Conferido.</b> Cada item abaixo tem o trecho da conversa de onde saiu. Toque no trecho para ver.</span></p>`}
    <div class="ag-grade">${cards.join('')}</div>`;
}
function transcricaoHTML(r) {
  const busca = comparavel(ES.rn.busca), alvo = ES.rn.destaque ? comparavel(ES.rn.destaque) : '';
  // marca o trecho (sem acento e pontuação) dentro da fala: procura no texto comparável e devolve o pedaço original
  const marcar = (texto) => {
    let html = esc(texto);
    const tenta = (c, classe) => {
      if (!c) return;
      const base = comparavel(texto); const i = base.indexOf(c); if (i < 0) return;
      // mapeia posição do comparável para o original contando "palavras"
      const palavras = texto.split(/(\s+)/); let acc = '', ini = -1, fim = -1, pos = 0;
      for (let k = 0; k < palavras.length; k++) {
        const w = palavras[k]; const cw = comparavel(w); if (!cw) { continue; }
        const p = (acc ? acc + ' ' : '') + cw;
        if (ini < 0 && p.length > i) ini = k;
        acc = p;
        if (ini >= 0 && acc.length >= i + c.length) { fim = k; break; }
        pos++;
      }
      if (ini < 0) return;
      if (fim < 0) fim = palavras.length - 1;
      html = esc(palavras.slice(0, ini).join('')) + `<mark class="${classe}">` + esc(palavras.slice(ini, fim + 1).join('')) + '</mark>' + esc(palavras.slice(fim + 1).join(''));
    };
    if (alvo && comparavel(texto).includes(alvo)) tenta(alvo, 'alvo'); else if (alvo) { /* trecho de várias falas: marca a fala que começa o trecho */ }
    else if (busca) tenta(busca, '');
    return html;
  };
  const falas = falasDa(r.transcricao);
  const alvoFala = alvo ? falas.findIndex((f) => comparavel(f.texto).includes(alvo) || alvo.startsWith(comparavel(f.texto).slice(0, 40))) : -1;
  return `<div class="rn-transcricao"><div class="busca-quadro">${icone('busca')}<input type="text" id="rn-busca" placeholder="Procurar na conversa" value="${esc(ES.rn.busca)}" aria-label="Procurar na conversa"></div>
    <div class="rn-falas">${falas.map((f, i) => { const achou = busca && comparavel(f.texto).includes(busca);
      return `<p class="rn-fala ${i === alvoFala ? 'alvo' : ''} ${busca && !achou ? 'apagada' : ''}" ${i === alvoFala ? 'id="rn-alvo"' : ''}>${f.quem ? `<b>${esc(f.quem)}</b>` : ''}<span>${marcar(f.texto)}</span></p>`; }).join('')}</div></div>`;
}
function pergunteHTML(r) {
  const chat = ES.rn.chat[r.id] || [];
  const exemplos = ['O que ficou combinado sobre prazos?', 'Quem reclamou de quê?', 'Qual foi a maior dificuldade citada?'];
  return `<div class="rn-chat">${rosto('atlas', 'grande')}
    ${chat.length ? `<div class="rn-msgs">${chat.map((m) => m.eu ? `<div class="rn-msg eu">${esc(m.texto)}</div>`
      : `<div class="rn-msg">${rosto('atlas', 'mini')}<div><p>${esc(m.texto)}</p>${(m.trechos || []).map((t) => `<div class="rn-cit ${t.ok ? 'ok' : 'nao'}">${t.ok ? icone('ok') : icone('alerta')}${t.ok ? botaoTrecho(t.texto) : `<span>“${esc(t.texto)}” — não achei este trecho na transcrição; não confie nele.</span>`}</div>`).join('')}</div></div>`).join('')}
      ${ES.rn.perguntando ? `<div class="rn-msg">${rosto('atlas', 'mini')}<span class="digitando"><i></i><i></i><i></i></span></div>` : ''}</div>`
      : `<p class="sub">Pergunte qualquer coisa sobre esta conversa. O Atlas só responde com o que foi dito, e mostra o trecho.</p><div class="rn-exemplos">${exemplos.map((x) => `<button class="chip" data-acao="perguntarReuniao" data-id="${esc(r.id)}" data-texto="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}
    <form class="rn-perguntar" data-form="perguntaReuniao" data-id="${esc(r.id)}"><input type="text" id="rn-pergunta" placeholder="Pergunte à reunião…" autocomplete="off" ${ia ? '' : 'disabled'}><button class="btn acento" ${ia ? '' : 'disabled'}>Perguntar</button></form></div>`;
}
async function perguntarReuniao(id, texto) {
  const r = reuniaoPorId(id); if (!r || !ia || ES.rn.perguntando || !temTexto(texto)) return;
  const chat = ES.rn.chat[id] = ES.rn.chat[id] || [];
  chat.push({ eu: true, texto }); ES.rn.perguntando = true; render(true);
  try {
    const resp = await ia.json(`Responda à pergunta usando SÓ a transcrição abaixo. Se a resposta não está nela, diga "Isso não foi dito nesta reunião." Português do Brasil, curto.
Em "trechos", copie LITERALMENTE de 1 a 3 pedaços da transcrição (6 a 30 palavras) que sustentam a resposta.
Formato: {"resposta":"","trechos":[""]}
PERGUNTA: ${texto}
TRANSCRIÇÃO:
${r.transcricao}`);
    const trechos = (resp && Array.isArray(resp.trechos) ? resp.trechos : []).map((t) => String(t || '').trim()).filter(Boolean).slice(0, 3).map((t) => ({ texto: t, ok: citacaoExiste(t, r.transcricao) }));
    chat.push({ texto: String((resp && resp.resposta) || 'Sem resposta.'), trechos });
  } catch (x) { chat.push({ texto: mensagemErroIA(x), trechos: [] }); }
  finally { ES.rn.perguntando = false; render(true); const c = document.getElementById('rn-pergunta'); if (c) c.focus(); }
}
async function guardarDaReuniao(id, alvo) {
  const r = reuniaoPorId(id); if (!r || !r.analise) return;
  const tipo = alvo.dataset.tipo, i = Number(alvo.dataset.i);
  const setorId = r.setorId || ES.rn.setorDe[r.id] || '';
  const s = setorPorId(setorId);
  if (!s) { toast('Escolha o setor onde guardar (no alto do cartão do Sherlock).'); const sel = document.querySelector(`[data-setor-reuniao="${r.id}"]`); if (sel) sel.focus(); return; }
  const x = tipo === 'gargalo' ? r.analise.gargalos[i] : r.analise.ferramentas[i]; if (!x) return;
  const agora = agoraISO(), origem = `Na reunião “${r.titulo}” (${dataBR(r.data)}): “${x.trecho}”`;
  try {
    await gravar('gargalos', novoId('g'), Object.assign({ empresaId: s.empresaId, setorId: s.id, titulo: tipo === 'gargalo' ? x.titulo : x.nome,
      observacao: (tipo === 'gargalo' ? x.observacao : x.problema) + '\n\n' + origem, proposta: tipo === 'gargalo' ? '' : `Ferramenta (${x.feita_em}): ${x.nome}.`, situacao: 'Aberto', origemIA: true,
      criadoEm: agora, atualizadoEm: agora, movimentos: [{ em: agora, texto: (tipo === 'gargalo' ? 'Encontrado pelo Sherlock' : 'Sugerida pelo Builder') + ' na reunião ' + r.titulo }] }, tipo === 'gargalo' ? {} : { tipo: 'oportunidade' }));
    await gravar('reunioes', r.id, Object.assign({}, reuniaoPorId(r.id), { guardados: [...new Set((r.guardados || []).concat((tipo === 'gargalo' ? 'g' : 'f') + i))] }));
    toast(tipo === 'gargalo' ? 'Guardado nos gargalos do setor.' : 'Guardada nas oportunidades do setor.', '', { rotulo: 'Ver', fn: () => { location.hash = (tipo === 'gargalo' ? 'sg-' : 'so-') + s.id; } });
  } catch (erro) { toast(erro.message, 'erro'); }
}
function textoCombinados(r) {
  const A = r.analise;
  return `${r.titulo} (${dataBR(r.data)})\n\nCombinados:\n` + A.combinados.map((c) => `- ${c.texto}${c.responsavel ? ' — ' + c.responsavel : ''}${c.prazo ? ' (' + c.prazo + ')' : ''}`).join('\n') +
    (A.perguntas.length ? `\n\nEm aberto:\n` + A.perguntas.map((p) => `- ${p.pergunta} (para ${p.para_quem})`).join('\n') : '');
}
/* ---------- Relatório do RF Voz (a ata) — pedido do Lucas: "super inteligente e bonito, é o que a Real Forte vai usar" ----------
   O QUE TEM: capa azul-marinho com a logo da Real Forte e a da empresa, os números da reunião (palavras, falas, quem falou,
   pautas, combinados), o resumo, as pautas na ordem da conversa,
   pontos principais, combinados (quem e quando só se foi dito), o que trava (com o trecho), números ditos, ferramentas,
   perguntas em aberto e a nota de conferência. "Feito por (nome)" em todas as páginas, sem foto.
   CUIDADOS (erros que já aconteceram em outros PDFs): nenhum texto é cortado (todo texto passa por quebrarTexto e, se não
   couber, a letra diminui até um mínimo e o bloco cresce); um cartão nunca começa sem caber inteiro na página (vai para a
   próxima); título de seção nunca fica sozinho no pé da página. Seção vazia não aparece. */
async function ataReuniao(id) {
  const r = reuniaoPorId(id); if (!r || !r.analise) return;
  if (!window.jspdf) { toast('O gerador de PDF não carregou. Confira a internet e recarregue.', 'erro'); return; }
  try {
    const e = empresaPorId(r.empresaId);
    const [claro, empresa] = await Promise.all([imagemParaPDF(LOGO.claro), imagemParaPDF(logoDe(e))]);
    const blob = montarAtaPDF(window.jspdf.jsPDF, r, { claro, empresa });
    abrirPreviaPDF({ blob, nome: `Ata - ${nomeArquivo(r.titulo)} - ${r.data || hojeISO()}.pdf`, titulo: 'Ata: ' + r.titulo }, (typeof AVATARES !== 'undefined' && AVATARES.report) || '', { salvo: () => toast('Ata salva.') });
  } catch (x) { toast('Não deu para montar a ata (' + (x && x.message || x) + ').', 'erro'); }
}
function montarAtaPDF(JsPDF, r, logos) {
  logos = logos || {};
  const A = Object.assign({ pautas: [], pontos: [], combinados: [], gargalos: [], numeros: [], ferramentas: [], perguntas: [] }, r.analise || {});
  const e = empresaPorId(r.empresaId), s = setorPorId(r.setorId), T = limparTextoPDF, autor = nomeConsultor();
  const doc = new JsPDF({ unit: 'mm', format: 'a4' });
  const L = 210, ALT = 297, M = 16, U = L - 2 * M, TOPO = 24, BAIXO = ALT - 18;
  const COR = { navy: [15, 35, 66], navy2: [30, 58, 104], laranja: [217, 104, 26], laranjaSoft: [252, 239, 228], tinta: [20, 28, 44], cinza: [108, 114, 128], claro: [178, 193, 216],
    linha: [229, 231, 236], fundo: [246, 247, 250], branco: [255, 255, 255], vermelho: [210, 64, 52], verde: [31, 138, 76], azul: [47, 94, 168], roxo: [142, 91, 214] };
  const PALETA = [COR.laranja, COR.navy2, COR.verde, COR.azul, COR.roxo, [168, 110, 18]];
  const fonte = (est, tam) => { doc.setFont('helvetica', est || 'normal'); doc.setFontSize(tam); };
  const cor = (c) => doc.setTextColor(...c), preencher = (c) => doc.setFillColor(...c), tracar = (c) => doc.setDrawColor(...c);
  const alturaLinha = (tam) => tam * 0.42;   // mm por linha (entrelinha confortável)
  // quebra o texto na largura; se passar de maxLinhas, diminui a letra até o mínimo (nunca corta)
  const quebrarTexto = (texto, larg, tam, est, maxLinhas, minimo) => {
    let t = tam, ls;
    for (;;) { fonte(est, t); ls = doc.splitTextToSize(T(texto), larg); if (!maxLinhas || ls.length <= maxLinhas || t <= (minimo || tam)) break; t = Math.max(minimo || tam, t - 0.5); }
    return { ls, tam: t, alt: ls.length * alturaLinha(t) };
  };
  let y = 0;
  const novaPagina = () => { doc.addPage(); y = TOPO + 4; };
  const garantir = (h) => { if (y + h > BAIXO) novaPagina(); };
  const escrever = (q, x, est, c) => { fonte(est, q.tam); cor(c || COR.tinta); q.ls.forEach((l, k) => doc.text(l, x, y + alturaLinha(q.tam) * (k + 0.78))); };
  // título de seção: só começa se couber junto com o primeiro bloco dela (nada de título órfão no pé da página)
  const secao = (titulo, primeiroBloco, conta) => {
    garantir(16 + Math.min(primeiroBloco || 20, 80)); y += 4;
    preencher(COR.laranja); doc.roundedRect(M, y + 0.6, 3.2, 6.2, 1.2, 1.2, 'F');
    fonte('bold', 13.5); cor(COR.navy); doc.text(T(titulo), M + 6, y + 5.6);
    if (conta != null) { const w = doc.getTextWidth(T(titulo)); fonte('bold', 9); const tw = doc.getTextWidth(String(conta)) + 5; preencher(COR.fundo); doc.roundedRect(M + 8 + w, y + 1.4, tw, 5.2, 2.6, 2.6, 'F'); cor(COR.cinza); doc.text(String(conta), M + 8 + w + tw / 2, y + 5, { align: 'center' }); }
    y += 11;
  };
  // trecho da conversa (citação) com régua laranja
  const trechoQ = (t, larg) => quebrarTexto('"' + t + '"', larg - 5, 8.6, 'italic', 4, 7.4);
  const desenharTrecho = (q, x) => { preencher(COR.laranja); doc.rect(x, y + 0.5, 0.8, q.alt - 0.6, 'F'); escrever(q, x + 4, 'italic', COR.cinza); y += q.alt; };

  /* ===== Capa ===== */
  const temLogoEmpresa = !!(logos.empresa && logos.empresa.data);
  preencher(COR.navy); doc.rect(0, 0, L, 86, 'F');
  preencher(COR.navy2); doc.circle(L - 8, -6, 60, 'F');
  preencher(COR.navy); doc.circle(L - 8, -6, 44, 'F');
  preencher(COR.laranja); doc.rect(0, 86, L, 1.4, 'F');
  if (logos.claro && logos.claro.data) { const h = 9; doc.addImage(logos.claro.data, 'PNG', M, 13, h * logos.claro.proporcao, h); }
  if (temLogoEmpresa) {   // logo da empresa num cartão (claro ou escuro, conforme a logo)
    const ce = logos.empresa, cw = 46, ch = 24, cx = L - M - cw, cy = 11; preencher(ce.fundo || COR.branco); doc.roundedRect(cx, cy, cw, ch, 3, 3, 'F');
    let w = cw - 8, h = w / ce.proporcao; if (h > ch - 6) { h = ch - 6; w = h * ce.proporcao; } doc.addImage(ce.data, 'PNG', cx + (cw - w) / 2, cy + (ch - h) / 2, w, h);
  }
  fonte('bold', 8.5); cor(COR.laranja); doc.text('ATA DE REUNIÃO  ·  RF VOZ', M, 37, { charSpace: 0.9 });
  y = 41; const tit = quebrarTexto(r.titulo || 'Reunião', temLogoEmpresa ? U - 10 : U, 24, 'bold', 2, 15);
  escrever(tit, M, 'bold', COR.branco); y += tit.alt + 2;
  fonte('normal', 10.5); cor(COR.claro);
  const onde = [dataBR(r.data), e && e.nome, s && s.nome].filter(Boolean).join('   ·   ');
  doc.text(T(onde), M, Math.min(y + 4, 80));
  y = 96;
  if (temTexto(r.participantes)) { const q = quebrarTexto('Quem estava: ' + r.participantes, U, 9.5, 'normal', 3, 8.5); escrever(q, M, 'normal', COR.cinza); y += q.alt + 4; }
  // números da reunião (contas do código, da transcrição e da leitura conferida)
  const falas = falasDa(r.transcricao);   /* "Quem falou" saiu a pedido do Lucas: o ditado não separa quem fala */
  const kpis = [[contarPalavras(r.transcricao).toLocaleString('pt-BR'), 'palavras'], [String(falas.length), falas.length === 1 ? 'fala' : 'falas'],
    [String((A.pautas || []).length), (A.pautas || []).length === 1 ? 'pauta' : 'pautas'], [String(A.combinados.length), A.combinados.length === 1 ? 'combinado' : 'combinados']];
  const kw = (U - 3 * 4) / 4;
  kpis.forEach(([n, rot], k) => { const x = M + k * (kw + 4); preencher(COR.fundo); doc.roundedRect(x, y, kw, 22, 3, 3, 'F');
    fonte('bold', 18); cor(COR.navy); doc.text(T(n), x + 5, y + 10.5); fonte('normal', 8.5); cor(COR.cinza); doc.text(T(rot), x + 5, y + 17); });
  y += 30;
  // resumo em destaque
  if (temTexto(A.resumo)) {
    const q = quebrarTexto(A.resumo, U - 14, 11.2, 'normal', 14, 9.5), h = q.alt + 14;
    garantir(h); preencher(COR.laranjaSoft); doc.roundedRect(M, y, U, h, 3, 3, 'F'); preencher(COR.laranja); doc.roundedRect(M, y, 2.4, h, 1.2, 1.2, 'F');
    fonte('bold', 8.5); cor(COR.laranja); doc.text('RESUMO', M + 8, y + 7, { charSpace: 0.7 }); y += 10; escrever(q, M + 8, 'normal', COR.tinta); y += q.alt + 8;
  }
  /* ===== Pautas ===== */
  if (A.pautas.length) {
    const blocos = A.pautas.map((p) => ({ t: quebrarTexto(p.tema, U - 14, 11, 'bold', 2, 9.5), x: quebrarTexto(p.texto, U - 14, 9.8, 'normal', 6, 8.6) }));
    secao('Pautas da conversa', blocos[0].t.alt + blocos[0].x.alt + 6, A.pautas.length);
    blocos.forEach((b, k) => { const h = b.t.alt + b.x.alt + 5; garantir(h);
      preencher(COR.navy); doc.circle(M + 3.6, y + 3.4, 3.6, 'F'); fonte('bold', 9); cor(COR.branco); doc.text(String(k + 1), M + 3.6, y + 4.6, { align: 'center' });
      if (k < blocos.length - 1) { tracar(COR.linha); doc.setLineWidth(0.4); doc.line(M + 3.6, y + 7.6, M + 3.6, y + h + 0.5); }
      escrever(b.t, M + 12, 'bold', COR.navy); y += b.t.alt + 0.5; escrever(b.x, M + 12, 'normal', COR.tinta); y += b.x.alt + 4.5; });
  }
  /* ===== Pontos principais ===== */
  if (A.pontos.length) {
    const qs = A.pontos.map((p) => quebrarTexto(p.texto, U - 8, 10.2, 'normal', 6, 8.8));
    secao('Pontos principais', qs[0].alt + 3);
    qs.forEach((q) => { garantir(q.alt + 3); preencher(COR.laranja); doc.circle(M + 1.6, y + 2.6, 1.1, 'F'); escrever(q, M + 6, 'normal', COR.tinta); y += q.alt + 2.6; });
  }
  /* ===== Combinados ===== */
  secao('Combinados', 22, A.combinados.length);
  if (A.combinados.length) {
    doc.autoTable({ startY: y, margin: { left: M, right: M, top: TOPO + 4, bottom: ALT - BAIXO + 2 }, theme: 'plain', head: [['O que ficou combinado', 'Quem', 'Quando']],
      body: A.combinados.map((c) => [T(c.texto), T(c.responsavel || 'não foi dito'), T(c.prazo || 'não foi dito')]),
      styles: { font: 'helvetica', fontSize: 9.6, cellPadding: { top: 3, bottom: 3, left: 2.5, right: 2.5 }, textColor: COR.tinta, lineColor: COR.linha, lineWidth: { bottom: 0.25 }, overflow: 'linebreak', valign: 'top' },
      headStyles: { textColor: COR.cinza, fontStyle: 'bold', fontSize: 8.4, fillColor: COR.fundo }, columnStyles: { 0: { cellWidth: U - 76 }, 1: { cellWidth: 40 }, 2: { cellWidth: 36 } },
      didParseCell: (d) => { if (d.section === 'body' && d.column.index > 0 && /não foi dito/.test(String(d.cell.raw))) { d.cell.styles.textColor = COR.cinza; d.cell.styles.fontStyle = 'italic'; } } });
    y = doc.lastAutoTable.finalY + 6;
  } else { const q = quebrarTexto('Nenhum combinado claro nesta conversa.', U, 9.8, 'italic'); escrever(q, M, 'italic', COR.cinza); y += q.alt + 4; }
  /* ===== O que trava ===== */
  if (A.gargalos.length) {
    const cards = A.gargalos.map((g) => ({ t: quebrarTexto(g.titulo, U - 14, 11, 'bold', 3, 9.5), o: quebrarTexto(g.observacao, U - 14, 9.8, 'normal', 8, 8.6), q: trechoQ(g.trecho, U - 14) }));
    const alt = (c) => c.t.alt + c.o.alt + c.q.alt + 13;
    secao('O que trava', alt(cards[0]), A.gargalos.length);
    cards.forEach((c) => { const h = alt(c); garantir(h + 3);
      preencher(COR.branco); tracar(COR.linha); doc.setLineWidth(0.3); doc.roundedRect(M, y, U, h, 3, 3, 'FD'); preencher(COR.vermelho); doc.roundedRect(M, y, 2.2, h, 1.1, 1.1, 'F');
      const y0 = y; y += 5; escrever(c.t, M + 8, 'bold', COR.navy); y += c.t.alt + 1; escrever(c.o, M + 8, 'normal', COR.tinta); y += c.o.alt + 2.5; desenharTrecho(c.q, M + 8); y = y0 + h + 4; });
  }
  /* ===== Números ditos ===== */
  if (A.numeros.length) {
    const cw = (U - 5) / 2, cards = A.numeros.map((n) => ({ v: quebrarTexto(n.valor, cw - 10, 15, 'bold', 2, 11), s: quebrarTexto(n.sobre, cw - 10, 9.4, 'normal', 5, 8.4) }));
    const alt = (c) => c.v.alt + c.s.alt + 10;
    secao('Números ditos na reunião', alt(cards[0]), A.numeros.length);
    for (let k = 0; k < cards.length; k += 2) {
      const par = cards.slice(k, k + 2), h = Math.max(...par.map(alt)); garantir(h + 4);
      par.forEach((c, j) => { const x = M + j * (cw + 5), y0 = y; preencher(COR.fundo); doc.roundedRect(x, y, cw, h, 3, 3, 'F');
        y = y0 + 4; escrever(c.v, x + 5, 'bold', COR.laranja); y += c.v.alt + 1; escrever(c.s, x + 5, 'normal', COR.tinta); y = y0; });
      y += h + 4;
    }
    fonte('italic', 8); cor(COR.cinza); garantir(6); doc.text('Só o que foi falado. Nenhuma conta foi feita.', M, y + 1); y += 6;
  }
  /* ===== Ferramentas ===== */
  if (A.ferramentas.length) {
    const cards = A.ferramentas.map((f) => ({ t: quebrarTexto(f.nome, U - 50, 11, 'bold', 2, 9.5), p: quebrarTexto(f.problema, U - 14, 9.8, 'normal', 6, 8.6), f: f.feita_em }));
    const alt = (c) => c.t.alt + c.p.alt + 11;
    secao('Ferramentas que dá para construir', alt(cards[0]), A.ferramentas.length);
    cards.forEach((c) => { const h = alt(c); garantir(h + 3); const y0 = y;
      preencher(COR.fundo); doc.roundedRect(M, y, U, h, 3, 3, 'F');
      fonte('bold', 7.8); const tw = doc.getTextWidth(T(c.f)) + 6; preencher(COR.laranjaSoft); doc.roundedRect(L - M - tw - 5, y + 4, tw, 5.4, 2.7, 2.7, 'F'); cor(COR.laranja); doc.text(T(c.f), L - M - 5 - tw / 2, y + 7.7, { align: 'center' });
      y += 5; escrever(c.t, M + 6, 'bold', COR.navy); y += c.t.alt + 1.5; escrever(c.p, M + 6, 'normal', COR.tinta); y = y0 + h + 3; });
  }
  /* ===== Perguntas em aberto ===== */
  if (A.perguntas.length) {
    const qs = A.perguntas.map((p) => ({ q: quebrarTexto(p.pergunta, U - 12, 10.2, 'normal', 6, 8.8), para: p.para_quem }));
    secao('Perguntas em aberto', qs[0].q.alt + 9, A.perguntas.length);
    qs.forEach((p) => { const h = p.q.alt + 8; garantir(h + 2);
      fonte('bold', 12); cor(COR.laranja); doc.text('?', M + 1, y + 4.6); escrever(p.q, M + 7, 'normal', COR.tinta); y += p.q.alt + 1;
      fonte('bold', 8.2); cor(COR.navy); doc.text(T('Para: ' + p.para), M + 7, y + 3.6); y += 7; });
  }
  /* ===== Conferência ===== */
  { const q = quebrarTexto(`Cada item desta ata traz um trecho da conversa e foi conferido na transcrição.${A.descartados ? ` ${A.descartados} ${A.descartados === 1 ? 'item ficou' : 'itens ficaram'} de fora por não aparecer no que foi dito.` : ''} Responsável e prazo só aparecem quando foram falados.`, U - 12, 8.6, 'normal', 4, 8);
    garantir(q.alt + 10); y += 3; preencher(COR.fundo); doc.roundedRect(M, y, U, q.alt + 7, 3, 3, 'F'); y += 3.5; escrever(q, M + 6, 'normal', COR.cinza); y += q.alt + 4; }

  /* ===== Cabeçalho (páginas de dentro) e rodapé (todas) ===== */
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    if (p > 1) {
      preencher(COR.navy); doc.rect(0, 0, L, 14, 'F'); preencher(COR.laranja); doc.rect(0, 14, L, 0.7, 'F');
      // o título do cabeçalho nunca encosta na logo: mede a largura livre e, se passar, termina em "..."
      const hLogo = 6.5, wLogo = logos.claro && logos.claro.data ? hLogo * logos.claro.proporcao : 0, livre = U - wLogo - 10;
      fonte('bold', 8.2); cor(COR.branco); let cab = T('ATA  ·  ' + (r.titulo || ''));
      if (doc.getTextWidth(cab) > livre) { while (cab.length > 4 && doc.getTextWidth(cab + '...') > livre) cab = cab.slice(0, -1); cab = cab.trim() + '...'; }
      doc.text(cab, M, 8.8);
      if (wLogo) doc.addImage(logos.claro.data, 'PNG', L - M - wLogo, 3.8, wLogo, hLogo);
    }
    tracar(COR.linha); doc.setLineWidth(0.3); doc.line(M, ALT - 12, L - M, ALT - 12);
    fonte('normal', 8); cor(COR.cinza);
    doc.text(T([autor ? 'Feito por ' + autor : '', 'Real Forte Consultoria', dataBR(r.data)].filter(Boolean).join('   ·   ')), M, ALT - 7.5);
    doc.text(`${p} / ${total}`, L - M, ALT - 7.5, { align: 'right' });
  }
  return doc.output('blob');
}

/* =====================================================================
   2. LEITOR DE PLANILHA (Data)
   ENTRA: o arquivo que a área exporta (.xlsx, .csv) ou as linhas copiadas do Excel/Sheets e coladas.
          Primeira linha = nomes das colunas.
   SAI:   o que o CÓDIGO calcula (cada fato com um código F1, F2…): linhas, colunas vazias, linhas repetidas,
          soma/média/mediana/mín/máx de cada coluna de número, fora da curva (regra do quartil, 1,5×),
          concentração por categoria (quantas somam 80%), dias da semana, meses, primeira metade × segunda.
          Gráficos simples. Depois, se pedir, o Data escreve até 3 achados e 3 perguntas citando os fatos;
          achado sem fato ou com número que não está nos fatos é descartado.
   EM BRANCO: "limite para o valor" (quem declara é o responsável pelo setor). Preenchido, conta as linhas acima.
   SEM DADO: arquivo vazio ou sem cabeçalho: avisa e não calcula.
   F5: tudo some (a planilha não é guardada); só fica o achado que você guardar como gargalo ou oportunidade.
   ===================================================================== */
const LIMITE_LINHAS = 60000;
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
// Número escrito do jeito brasileiro ou americano, com R$, % e espaços ("1.234,56", "R$ 1.234", "12%", "1234.5")
function numeroCelula(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  let t = String(v == null ? '' : v).trim().replace(/^R\$\s*/i, '').replace(/\s/g, '').replace(/%$/, '');
  if (!t || !/^[-+(]?[\d.,]+\)?$/.test(t)) return null;
  const neg = /^\(.*\)$/.test(t) || t.startsWith('-'); t = t.replace(/[()+-]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');   // 1.234.567 = milhar
  const n = Number(t); return Number.isFinite(n) ? (neg ? -n : n) : null;
}
// Data: 31/12/2025, 31/12/25, 2025-12-31 (com ou sem hora) ou o número de série do Excel (coluna marcada como data)
function dataCelula(v, serialVale) {
  if (v == null || v === '') return null;
  if (typeof v === 'number' || (serialVale && /^\d{5}(\.\d+)?$/.test(String(v).trim()))) { const n = Number(v); if (n > 20000 && n < 80000) { const d = new Date(Math.round((n - 25569) * 86400000)); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); } return null; }
  const t = String(v).trim(); let m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})(?:\s.*)?$/);
  if (m) { let a = Number(m[3]); if (a < 100) a += 2000; const d = new Date(a, Number(m[2]) - 1, Number(m[1])); return d.getMonth() === Number(m[2]) - 1 ? d : null; }
  m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) { const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])); return d.getMonth() === Number(m[2]) - 1 ? d : null; }
  return null;
}
// CSV ou texto colado: acha o separador (tabulação, ponto e vírgula ou vírgula) e respeita aspas
function lerTextoTabela(texto) {
  const t = String(texto || '').replace(/^﻿/, '').replace(/\r\n?/g, '\n').replace(/\n+$/, '');
  if (!t.trim()) return [];
  const primeira = t.split('\n')[0];
  const sep = ['\t', ';', ','].map((c) => [c, primeira.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const linhas = []; let linha = [], campo = '', aspas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) { if (c === '"' && t[i + 1] === '"') { campo += '"'; i++; } else if (c === '"') aspas = false; else campo += c; }
    else if (c === '"' && campo === '') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; if (linhas.length > LIMITE_LINHAS + 1) break; }
    else campo += c;
  }
  if (campo !== '' || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas;
}
// .xlsx sem biblioteca: o arquivo é um zip; o navegador descompacta (DecompressionStream) e o código lê o XML da 1ª aba
async function lerXlsx(buffer) {
  const b = new Uint8Array(buffer), dv = new DataView(buffer);
  let fimDir = -1; for (let i = b.length - 22; i >= Math.max(0, b.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { fimDir = i; break; }
  if (fimDir < 0) throw new Error('não parece um .xlsx');
  const qtd = dv.getUint16(fimDir + 10, true); let p = dv.getUint32(fimDir + 16, true); const arquivos = {};
  for (let k = 0; k < qtd; k++) {
    const metodo = dv.getUint16(p + 10, true), tam = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), ne = dv.getUint16(p + 30, true), nc = dv.getUint16(p + 32, true), local = dv.getUint32(p + 42, true);
    arquivos[new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl))] = { metodo, tam, local }; p += 46 + nl + ne + nc;
  }
  const abrir = async (nome) => {
    const a = arquivos[nome]; if (!a) return '';
    const ini = a.local + 30 + dv.getUint16(a.local + 26, true) + dv.getUint16(a.local + 28, true), dados = b.subarray(ini, ini + a.tam);
    if (a.metodo === 0) return new TextDecoder().decode(dados);
    if (typeof DecompressionStream === 'undefined') throw new Error('este navegador não abre .xlsx; salve como CSV');
    return await new Response(new Blob([dados]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  };
  const xml = (t) => new DOMParser().parseFromString(t, 'application/xml');
  const wb = xml(await abrir('xl/workbook.xml')), rels = xml(await abrir('xl/_rels/workbook.xml.rels'));
  const aba = wb.getElementsByTagName('sheet')[0], rid = aba && (aba.getAttribute('r:id') || aba.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'));
  let alvo = 'xl/worksheets/sheet1.xml';
  [...rels.getElementsByTagName('Relationship')].forEach((r) => { if (r.getAttribute('Id') === rid) { const t = r.getAttribute('Target'); alvo = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, ''); } });
  const textos = [...xml(await abrir('xl/sharedStrings.xml')).getElementsByTagName('si')].map((si) => [...si.getElementsByTagName('t')].map((t) => t.textContent).join(''));
  const folha = xml(await abrir(alvo)), linhas = [];
  const coluna = (ref) => { let n = 0; for (const c of ref.replace(/\d+/g, '')) n = n * 26 + (c.charCodeAt(0) - 64); return n - 1; };
  [...folha.getElementsByTagName('row')].slice(0, LIMITE_LINHAS + 1).forEach((row) => {
    const linha = [];
    [...row.getElementsByTagName('c')].forEach((c) => {
      const t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0], is = c.getElementsByTagName('is')[0];
      let valor = v ? v.textContent : '';
      if (t === 's') valor = textos[Number(valor)] || ''; else if (t === 'inlineStr') valor = is ? is.textContent : ''; else if (t === 'b') valor = valor === '1' ? 'VERDADEIRO' : 'FALSO';
      else if (!t || t === 'n') valor = valor === '' ? '' : Number(valor);
      linha[coluna(c.getAttribute('r') || 'A1')] = valor;
    });
    linhas.push(Array.from(linha, (x) => (x == null ? '' : x)));
  });
  return linhas;
}
// Monta a planilha a partir das linhas: cabeçalho, tipo de cada coluna (o Lucas pode trocar) e as escolhas iniciais
function montarPlanilha(linhas, nome) {
  const limpas = linhas.filter((l) => l.some((c) => String(c).trim() !== ''));
  if (limpas.length < 2) throw new Error('Precisa ter a linha dos nomes das colunas e pelo menos uma linha de dados.');
  const larg = Math.max(...limpas.map((l) => l.length));
  const cab = Array.from({ length: larg }, (_, i) => String(limpas[0][i] == null ? '' : limpas[0][i]).trim() || `Coluna ${i + 1}`);
  const dados = limpas.slice(1, LIMITE_LINHAS + 1).map((l) => Array.from({ length: larg }, (_, i) => (l[i] == null ? '' : l[i])));
  const tipos = cab.map((nomeCol, i) => tipoDaColuna(nomeCol, dados.map((l) => l[i])));
  const P = { nome, cab, dados, tipos, cortada: limpas.length - 1 > LIMITE_LINHAS, valor: -1, data: -1, grupo: -1, limite: '' };
  P.valor = tipos.findIndex((t, i) => t === 'numero' && !/c[oó]d|^id$|n[uú]mero|cep|cnpj|cpf|telefone|nota fiscal|^nf/i.test(cab[i]));
  if (P.valor < 0) P.valor = tipos.indexOf('numero');
  P.data = tipos.indexOf('data');
  P.grupo = tipos.indexOf('categoria');
  return P;
}
function tipoDaColuna(nomeCol, valores) {
  const cheios = valores.filter((v) => String(v).trim() !== ''); if (!cheios.length) return 'texto';
  const pareceData = /data|dt\b|venc|emiss|entrega|dia\b|criad|pedido em/i.test(nomeCol);
  const datas = cheios.filter((v) => dataCelula(v, pareceData)).length, nums = cheios.filter((v) => numeroCelula(v) != null).length;
  if (datas / cheios.length >= 0.8 && (pareceData || typeof cheios[0] !== 'number')) return 'data';
  if (nums / cheios.length >= 0.8) return 'numero';
  const distintos = new Set(cheios.map((v) => normal(v))).size;
  return distintos <= Math.max(40, cheios.length * 0.5) ? 'categoria' : 'texto';
}
// As contas. Cada fato tem um código (F1…) e um texto pronto; os gráficos usam os mesmos números
function calcularPlanilha(P) {
  const fatos = [], fato = (texto, extra) => { const id = 'F' + (fatos.length + 1); fatos.push(Object.assign({ id, texto }, extra || {})); return id; };
  const n = P.dados.length, R = { fatos, graficos: {} };
  fato(`A planilha tem ${fmtNum(n, 0)} linhas e ${P.cab.length} colunas${P.cortada ? ` (cortada em ${fmtNum(LIMITE_LINHAS, 0)} linhas)` : ''}.`);
  const chaves = P.dados.map((l) => l.map((c) => normal(c)).join('|')); const vistas = new Set(); let rep = 0; chaves.forEach((k) => { if (vistas.has(k)) rep++; else vistas.add(k); });
  if (rep) fato(`${fmtNum(rep, 0)} ${rep === 1 ? 'linha aparece repetida' : 'linhas aparecem repetidas'} (igual a outra em todas as colunas).`, { tipo: 'repetidas', qtd: rep });
  P.cab.forEach((c, i) => { const vaz = P.dados.filter((l) => String(l[i]).trim() === '').length; if (vaz && vaz / n >= 0.05) fato(`A coluna “${c}” está vazia em ${fmtNum(vaz, 0)} de ${fmtNum(n, 0)} linhas (${fmtNum(vaz / n * 100, 0)}%).`, { tipo: 'vazias' }); });
  const nomeV = P.valor >= 0 ? P.cab[P.valor] : '';
  const valorDe = (l) => (P.valor >= 0 ? numeroCelula(l[P.valor]) : null);
  // colunas de número
  P.tipos.forEach((t, i) => {
    if (t !== 'numero') return;
    const v = P.dados.map((l) => numeroCelula(l[i])).filter((x) => x != null).sort((a, b) => a - b); if (!v.length) return;
    const soma = v.reduce((a, b) => a + b, 0), q = (p) => { const k = (v.length - 1) * p, b = Math.floor(k); return v[b] + (v[Math.min(b + 1, v.length - 1)] - v[b]) * (k - b); };
    fato(`“${P.cab[i]}”: soma ${fmtNum(soma)}, média ${fmtNum(soma / v.length)}, mediana ${fmtNum(q(0.5))}, menor ${fmtNum(v[0])}, maior ${fmtNum(v[v.length - 1])}.`);
    const q1 = q(0.25), q3 = q(0.75), teto = q3 + 1.5 * (q3 - q1), piso = q1 - 1.5 * (q3 - q1);
    const fora = P.dados.map((l, k) => ({ k, x: numeroCelula(l[i]) })).filter((o) => o.x != null && (o.x > teto || o.x < piso)).sort((a, b) => b.x - a.x);
    if (fora.length && q3 > q1) {
      const id = fato(`“${P.cab[i]}”: ${fmtNum(fora.length, 0)} ${fora.length === 1 ? 'linha está' : 'linhas estão'} fora da curva (acima de ${fmtNum(teto)} ou abaixo de ${fmtNum(piso)}). A maior: ${fmtNum(fora[0].x)} (linha ${fora[0].k + 2}).`, { tipo: 'fora' });
      if (i === P.valor) R.foraDaCurva = { id, linhas: fora.slice(0, 6).map((o) => ({ linha: o.k + 2, valor: o.x, resumo: P.cab.map((c, j) => { if (j === i) return ''; const v = P.dados[o.k][j]; if (P.tipos[j] === 'data') { const d = dataCelula(v, true); return d ? d.toLocaleDateString('pt-BR') : String(v); } return String(v).trim(); }).filter(Boolean).slice(0, 3).join(' · ') })) };
    }
    const neg = v.filter((x) => x < 0).length; if (neg) fato(`“${P.cab[i]}” tem ${fmtNum(neg, 0)} ${neg === 1 ? 'valor negativo' : 'valores negativos'}.`);
  });
  // limite declarado pelo responsável do setor
  const lim = numeroCelula(P.limite);
  if (lim != null && P.valor >= 0) { const acima = P.dados.filter((l) => { const x = valorDe(l); return x != null && x > lim; }).length; R.acimaLimite = acima; fato(`${fmtNum(acima, 0)} de ${fmtNum(n, 0)} linhas têm “${nomeV}” acima do limite declarado (${fmtNum(lim)}).`, { tipo: 'limite' }); }
  // concentração por categoria
  if (P.grupo >= 0) {
    const mapa = new Map(); P.dados.forEach((l) => { const g = String(l[P.grupo]).trim() || '(vazio)'; const x = P.valor >= 0 ? (valorDe(l) || 0) : 1; mapa.set(g, (mapa.get(g) || 0) + x); });
    const lista = [...mapa.entries()].sort((a, b) => b[1] - a[1]), total = lista.reduce((a, b) => a + b[1], 0);
    if (lista.length > 1 && total > 0) {
      let acc = 0, k80 = 0; for (const [, x] of lista) { acc += x; k80++; if (acc / total >= 0.8) break; }
      const medida = P.valor >= 0 ? `de “${nomeV}”` : 'das linhas';
      const id = fato(`Por “${P.cab[P.grupo]}”: ${lista.length} grupos. O maior é “${lista[0][0]}”, com ${fmtNum(lista[0][1] / total * 100, 1)}% ${medida}. ${k80} de ${lista.length} grupos somam 80% ${medida}.`, { tipo: 'concentracao' });
      R.graficos.grupo = { id, titulo: `${P.valor >= 0 ? nomeV : 'Linhas'} por ${P.cab[P.grupo]}`, barras: lista.slice(0, 8).map(([rot, x]) => ({ rot, x, pct: x / total * 100 })), resto: lista.length > 8 ? lista.length - 8 : 0 };
    }
  }
  // datas: período, dia da semana, mês, primeira metade × segunda
  if (P.data >= 0) {
    const serial = P.tipos[P.data] === 'data';
    const comData = P.dados.map((l) => ({ d: dataCelula(l[P.data], serial), x: P.valor >= 0 ? valorDe(l) : 1 })), validas = comData.filter((o) => o.d);
    const invalidas = P.dados.filter((l) => String(l[P.data]).trim() !== '').length - validas.length;
    if (invalidas > 0) fato(`${fmtNum(invalidas, 0)} ${invalidas === 1 ? 'linha tem' : 'linhas têm'} “${P.cab[P.data]}” que não é data.`, { tipo: 'invalidas' });
    if (validas.length) {
      validas.sort((a, b) => a.d - b.d); const ini = validas[0].d, fim = validas[validas.length - 1].d;
      fato(`Período: de ${ini.toLocaleDateString('pt-BR')} a ${fim.toLocaleDateString('pt-BR')}.`);
      const medida = P.valor >= 0 ? `de “${nomeV}”` : 'das linhas';
      const porDia = Array(7).fill(0); validas.forEach((o) => { porDia[o.d.getDay()] += o.x || 0; }); const totalD = porDia.reduce((a, b) => a + b, 0);
      if (totalD > 0) { const top = porDia.indexOf(Math.max(...porDia)); const id = fato(`${DIAS[top]} concentra ${fmtNum(porDia[top] / totalD * 100, 1)}% ${medida}.`, { tipo: 'dia' });
        R.graficos.dias = { id, titulo: `${P.valor >= 0 ? nomeV : 'Linhas'} por dia da semana`, barras: [1, 2, 3, 4, 5, 6, 0].map((k) => ({ rot: DIAS[k].slice(0, 3), x: porDia[k], pct: porDia[k] / totalD * 100 })) }; }
      const porMes = new Map(); validas.forEach((o) => { const k = o.d.getFullYear() * 12 + o.d.getMonth(); porMes.set(k, (porMes.get(k) || 0) + (o.x || 0)); });
      if (porMes.size > 1) {
        const meses = [...porMes.entries()].sort((a, b) => a[0] - b[0]);
        const id = fato(`Por mês: ${meses.map(([k, x]) => `${MESES[k % 12]}/${String(Math.floor(k / 12)).slice(2)} ${fmtNum(x)}`).join(', ')}.`, { tipo: 'mes' });
        R.graficos.meses = { id, titulo: `${P.valor >= 0 ? nomeV : 'Linhas'} por mês`, barras: meses.slice(-12).map(([k, x]) => ({ rot: `${MESES[k % 12]}/${String(Math.floor(k / 12)).slice(2)}`, x })) };
      }
      const meio = new Date((ini.getTime() + fim.getTime()) / 2);
      const a = validas.filter((o) => o.d <= meio).reduce((s, o) => s + (o.x || 0), 0), b = validas.filter((o) => o.d > meio).reduce((s, o) => s + (o.x || 0), 0);
      if (a > 0 && fim - ini > 13 * 86400000) fato(`Comparando a primeira metade do período com a segunda, ${P.valor >= 0 ? `“${nomeV}”` : 'o número de linhas'} foi de ${fmtNum(a)} para ${fmtNum(b)} (${b >= a ? '+' : ''}${fmtNum((b - a) / a * 100, 1)}%).`, { tipo: 'metades' });
    }
  }
  return R;
}
// Gráfico de barras em SVG (barra arredondada, a maior em laranja, as outras em azul-marinho claro)
function graficoBarras(G, horizontal) {
  if (!G || !G.barras.length) return '';
  const max = Math.max(...G.barras.map((b) => b.x), 0) || 1, top = G.barras.reduce((m, b, i) => (b.x > G.barras[m].x ? i : m), 0);
  if (horizontal) return `<figure class="grafico-h"><figcaption>${esc(G.titulo)}<span class="tag">${esc(G.id)}</span></figcaption>${G.barras.map((b, i) =>
    `<div class="gh"><span class="gh-rot" title="${esc(b.rot)}">${esc(b.rot)}</span><span class="gh-barra"><i class="${i === top ? 'top' : ''}" style="width:${Math.max(1.5, b.x / max * 100)}%"></i></span><b>${b.pct != null ? fmtNum(b.pct, 1) + '%' : fmtNum(b.x)}</b></div>`).join('')}
    ${G.resto ? `<p class="meta">e mais ${G.resto} ${G.resto === 1 ? 'grupo' : 'grupos'}</p>` : ''}</figure>`;
  return `<figure class="grafico-v"><figcaption>${esc(G.titulo)}<span class="tag">${esc(G.id)}</span></figcaption><div class="gv-barras">${G.barras.map((b, i) =>
    `<div class="gv" title="${esc(b.rot)}: ${esc(fmtNum(b.x))}"><span class="gv-trilho"><i class="${i === top ? 'top' : ''}" style="height:${Math.max(2, b.x / max * 100)}%"></i></span><small>${esc(b.rot)}</small></div>`).join('')}</div></figure>`;
}
function telaPlanilha() {
  const P = ES.pl;
  const cab = `<header class="cab"><div><p class="olho">Data · análise de dados</p><h1>Leitor de planilha</h1><p class="sub">Suba o arquivo que a área exporta. O código faz as contas; o Data escreve o que elas mostram, citando cada número.</p></div>
    ${P ? `<div class="acoes"><button class="btn" data-acao="trocarPlanilha">${icone('subir')}Trocar planilha</button></div>` : ''}</header>`;
  if (!P) return `${cab}<div class="pl-entrada">
    <label class="pl-solta" id="pl-solta">${rosto('data', 'grande')}<b>Arraste a planilha aqui</b><span>ou toque para escolher · .xlsx ou .csv</span><input type="file" id="pl-arquivo" accept=".xlsx,.csv,.tsv,.txt,text/csv" hidden></label>
    <div class="pl-colar"><b>Ou cole as linhas</b><p class="meta">No Excel ou no Sheets: selecione com o cabeçalho, copie e cole aqui.</p><textarea id="pl-texto" placeholder="Cole aqui (a primeira linha são os nomes das colunas)">${esc(ES.plTexto)}</textarea><button class="btn acento" data-acao="lerColagem">Ler</button></div>
  </div>${rodapeEstudio('planilha')}`;
  const R = P.calc, n = P.dados.length;
  const opc = (tipo, sel, vazio) => `<option value="-1">${vazio}</option>` + P.cab.map((c, i) => (tipo.includes(P.tipos[i]) ? `<option value="${i}" ${i === sel ? 'selected' : ''}>${esc(c)}</option>` : '')).join('');
  const TIPOS = { numero: 'Número', data: 'Data', categoria: 'Categoria', texto: 'Texto' };
  const somaV = P.valor >= 0 ? P.dados.reduce((s, l) => s + (numeroCelula(l[P.valor]) || 0), 0) : null;
  const rep = (R.fatos.find((f) => f.tipo === 'repetidas') || {}).qtd || 0;
  const kpis = [[fmtNum(n, 0), 'linhas'], [P.cab.length, 'colunas'], somaV != null ? [fmtNum(somaV), 'soma de ' + P.cab[P.valor]] : null, [fmtNum(rep, 0), 'linhas repetidas'], R.acimaLimite != null ? [fmtNum(R.acimaLimite, 0), 'acima do limite'] : null].filter(Boolean);
  return `${cab}<div class="pl estudio">
    <div class="pl-arquivo">${icone('grade')}<div><b>${esc(P.nome)}</b><span class="meta">${plural(n, 'linha', 'linhas')} · ${plural(P.cab.length, 'coluna', 'colunas')}${P.cortada ? ' · lidas só as primeiras ' + fmtNum(LIMITE_LINHAS, 0) : ''}</span></div></div>
    <section class="painel pl-colunas"><div class="pl-sec-cab"><h3>Colunas</h3><span class="meta">O Data adivinhou o tipo. Se errou, troque.</span></div>
      <div class="pl-chips">${P.cab.map((c, i) => `<label class="pl-chip t-${P.tipos[i]}"><span>${esc(c)}</span><select data-pl-tipo="${i}" aria-label="Tipo de ${esc(c)}">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}" ${k === P.tipos[i] ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="pl-escolhas">
        <label>Valor para somar<select data-pl="valor">${opc(['numero'], P.valor, 'Contar linhas')}</select></label>
        <label>Agrupar por<select data-pl="grupo">${opc(['categoria', 'texto'], P.grupo, 'Não agrupar')}</select></label>
        <label>Data<select data-pl="data">${opc(['data'], P.data, 'Sem data')}</select></label>
        <label>Limite para o valor <small>quem declara: o responsável pelo setor</small><input type="text" data-pl="limite" value="${esc(P.limite)}" placeholder="em branco" inputmode="decimal" ${P.valor >= 0 ? '' : 'disabled'}></label>
      </div></section>
    <div class="pl-kpis">${kpis.map(([v, r]) => `<div class="kpi"><span class="kpi-num">${esc(String(v))}</span><span class="kpi-nota">${esc(r)}</span></div>`).join('')}</div>
    <div class="pl-graficos">${graficoBarras(R.graficos.grupo, true)}${graficoBarras(R.graficos.dias)}${graficoBarras(R.graficos.meses)}</div>
    ${R.foraDaCurva ? `<section class="painel pl-fora"><div class="pl-sec-cab"><h3>Fora da curva</h3><span class="tag">${R.foraDaCurva.id}</span></div>${R.foraDaCurva.linhas.map((o) => `<div class="pl-fora-l"><b>${fmtNum(o.valor)}</b><span>linha ${o.linha}${o.resumo ? ' · ' + esc(o.resumo) : ''}</span></div>`).join('')}</section>` : ''}
    ${leituraDoData()}
    <details class="painel pl-fatos"><summary><b>Fatos calculados</b> <span class="meta">${R.fatos.length} · o Data só pode citar estes</span></summary><ol>${R.fatos.map((f) => `<li><span class="tag">${f.id}</span>${esc(f.texto)}</li>`).join('')}</ol></details>
  </div>${rodapeEstudio('planilha')}`;
}
const ETAPAS_PLANILHA = [['data', 'Lendo os fatos que o código calculou…'], ['data', 'Procurando o que chama atenção…'], ['sherlock', 'Separando o que pode ser trava…'], ['data', 'Conferindo cada número nos fatos…']];
function leituraDoData() {
  const L = ES.plIA;
  if (L && L.estado === 'lendo') return salaDoTime(ETAPAS_PLANILHA, L.etapa || 0, 'O Data está lendo a planilha');
  if (!L || L.estado !== 'pronto') return `<section class="ag-card pl-chamar">${cabAgente('data', 'Leitura do Data')}<p>Até 3 achados e 3 perguntas para levar ao setor, cada um citando os fatos calculados. Se um número não estiver nos fatos, o achado cai.</p>
    ${L && L.erro ? `<p class="erro-form">${esc(L.erro)}</p>` : ''}<button class="btn acento" data-acao="leituraPlanilha" ${ia ? '' : 'disabled'}>${icone('ia')}Pedir a leitura do Data</button>${ia ? '' : '<p class="meta">A IA liga com o painel aberto pelo Claude.</p>'}</section>`;
  const e = empresaPorId(L.empresaId);
  const destino = `<div class="pl-destino"><label>Empresa<select data-pl-destino="empresa">${opcoesEmpresa(L.empresaId)}</select></label><label>Setor<select data-pl-destino="setor" ${e ? '' : 'disabled'}>${opcoesSetor(L.empresaId, L.setorId).replace('Empresa toda', 'Escolha')}</select></label></div>`;
  return `<section class="ag-card largo pl-leitura">${cabAgente('data', 'Leitura do Data', `<button class="btn peq" data-acao="copiarLeituraPlanilha">${icone('copiar')}Copiar</button>`)}
    ${L.descartados ? `<p class="rn-conferencia">${icone('ok')}<span><b>Conferido.</b> ${plural(L.descartados, 'item caiu', 'itens caíram')}: citava fato que não existe ou número que não está nos fatos.</span></p>` : `<p class="rn-conferencia">${icone('ok')}<span><b>Conferido.</b> Cada número abaixo está nos fatos citados.</span></p>`}
    ${L.achados.length ? L.achados.map((a, i) => `<div class="rn-achado"><span class="tag ${a.tipo === 'oportunidade' ? 'oport' : ''}">${a.tipo === 'gargalo' ? 'Pode ser gargalo' : a.tipo === 'oportunidade' ? 'Oportunidade' : 'Observação'}</span><b>${esc(a.titulo)}</b><p>${esc(a.explicacao)}</p>
      <p class="pl-cita">${a.fatos.map((f) => `<span class="tag" title="${esc((ES.pl.calc.fatos.find((x) => x.id === f) || {}).texto || '')}">${f}</span>`).join('')}</p>
      ${a.tipo !== 'observacao' ? `<div class="rn-achado-pe">${a.guardado ? '<span class="pill s-resolvido">Guardado</span>' : `<button class="btn peq so-editor" data-acao="guardarDaPlanilha" data-id="${i}">${icone('mais')}Guardar como ${a.tipo === 'gargalo' ? 'gargalo' : 'oportunidade'}</button>`}</div>` : ''}</div>`).join('') : '<p class="vazio-mini">O Data não achou nada que os fatos sustentem.</p>'}
    ${L.perguntas.length ? `<h4>Perguntas para levar</h4><ul class="rn-itens">${L.perguntas.map((p) => `<li><span>${esc(p.pergunta)} <em class="para-quem">para ${esc(p.para_quem)}</em></span></li>`).join('')}</ul>` : ''}
    ${L.achados.some((a) => a.tipo !== 'observacao') ? destino : ''}</section>`;
}
async function abrirArquivoPlanilha(arq) {
  if (!arq) return;
  try {
    const linhas = /\.xlsx$/i.test(arq.name) ? await lerXlsx(await arq.arrayBuffer()) : lerTextoTabela(await arq.text());
    novaPlanilha(linhas, arq.name);
  } catch (x) { toast('Não deu para ler: ' + (x && x.message || x) + '. Tente salvar como CSV.', 'erro'); }
}
function novaPlanilha(linhas, nome) {
  try { const P = montarPlanilha(linhas, nome); P.calc = calcularPlanilha(P); ES.pl = P; ES.plIA = null; ES.plTexto = ''; render(true); window.scrollTo(0, 0); }
  catch (x) { toast(x.message, 'erro'); }
}
function recalcularPlanilha() { if (!ES.pl) return; ES.pl.calc = calcularPlanilha(ES.pl); if (ES.plIA && ES.plIA.estado === 'pronto') ES.plIA = Object.assign(ES.plIA, { velha: true }); render(true); }
async function leituraPlanilha() {
  const P = ES.pl; if (!P || !ia || (ES.plIA && ES.plIA.estado === 'lendo')) return;
  const ctx = UI.iaCtx || {};
  ES.plIA = { estado: 'lendo', lendo: true, etapa: 0, empresaId: ctx.empresaId || '', setorId: ctx.setorId || '' }; render(true);
  const t = andarEtapas(ES.plIA, 'lendo', ETAPAS_PLANILHA.length, 2200);
  const amostra = [P.cab].concat(P.dados.slice(0, 12)).map((l) => l.map((c) => String(c).slice(0, 40)).join(' | ')).join('\n');
  const prompt = `Você é o Data, analista de dados do time de IA da Real Forte Consultoria. O consultor subiu a planilha "${P.nome}".
O CÓDIGO já fez as contas. Os FATOS abaixo são a única fonte de números. Escreva até 3 achados e até 3 perguntas para levar ao setor.
Regras:
- Cada achado cita os códigos dos fatos que usa (ex.: ["F3","F5"]). Todo número que você escrever tem de aparecer IGUAL nesses fatos. Não faça conta nova.
- "tipo": "gargalo" (algo que atrapalha ou gera retrabalho), "oportunidade" (algo que dá para melhorar ou automatizar) ou "observacao".
- Não diga se um número é bom ou ruim sem uma meta declarada: meta, limite e prazo são de quem responde pelo setor (vire pergunta).
- Português do Brasil, frases curtas. Não invente o que a planilha significa: se o nome da coluna não deixa claro, pergunte.
Formato (só JSON): {"achados":[{"titulo":"até 10 palavras","explicacao":"1 a 2 frases","fatos":["F1"],"tipo":"gargalo"}],"perguntas":[{"pergunta":"","para_quem":"área ou função","fatos":["F2"]}]}
FATOS:
${P.calc.fatos.map((f) => f.id + ': ' + f.texto).join('\n')}
AMOSTRA (primeiras linhas, só para entender as colunas):
${amostra}`;
  try {
    const r = await ia.json(prompt);
    const ids = new Set(P.calc.fatos.map((f) => f.id)); let descartados = 0;
    // todo número escrito pela IA tem de estar no texto dos fatos citados
    const numerosOk = (texto, fatos) => { const base = fatos.map((f) => (P.calc.fatos.find((x) => x.id === f) || {}).texto || '').join(' ').replace(/\s/g, '');
      return (String(texto).match(/\d[\d.,]*/g) || []).every((num) => base.includes(num.replace(/[.,]$/, ''))); };
    const achados = (r && Array.isArray(r.achados) ? r.achados : []).map((a) => ({ titulo: String(a.titulo || '').trim(), explicacao: String(a.explicacao || '').trim(),
      fatos: [...new Set((Array.isArray(a.fatos) ? a.fatos : []).map(String).filter((f) => ids.has(f)))], tipo: ['gargalo', 'oportunidade'].includes(a.tipo) ? a.tipo : 'observacao' }))
      .filter((a) => { const ok = a.titulo && a.fatos.length && numerosOk(a.titulo + ' ' + a.explicacao, a.fatos); if (!ok) descartados++; return ok; }).slice(0, 3);
    const perguntas = (r && Array.isArray(r.perguntas) ? r.perguntas : []).map((p) => ({ pergunta: String(p.pergunta || '').trim(), para_quem: String(p.para_quem || '').trim() || 'responsável pelo setor' })).filter((p) => p.pergunta).slice(0, 3);
    ES.plIA = Object.assign(ES.plIA, { estado: 'pronto', achados, perguntas, descartados });
  } catch (x) { ES.plIA = Object.assign(ES.plIA || {}, { estado: x && x.code === 'cancelled' ? '' : 'erro', erro: mensagemErroIA(x) }); }
  finally { clearInterval(t); if (ES.plIA) ES.plIA.lendo = false; render(true); }
}
async function guardarDaPlanilha(i) {
  const L = ES.plIA, a = L && L.achados[Number(i)], s = L && setorPorId(L.setorId); if (!a || a.guardado) return;
  if (!s) { toast('Escolha a empresa e o setor no fim do cartão do Data.'); const sel = document.querySelector('[data-pl-destino="empresa"]'); if (sel) sel.focus(); return; }
  const agora = agoraISO(), fatos = a.fatos.map((f) => f + ': ' + (ES.pl.calc.fatos.find((x) => x.id === f) || {}).texto).join('\n');
  try {
    await gravar('gargalos', novoId('g'), Object.assign({ empresaId: s.empresaId, setorId: s.id, titulo: a.titulo, observacao: `${a.explicacao}\n\nDa planilha “${ES.pl.nome}”:\n${fatos}`, proposta: '', situacao: 'Aberto', origemIA: true,
      criadoEm: agora, atualizadoEm: agora, movimentos: [{ em: agora, texto: 'Encontrado pelo Data na planilha ' + ES.pl.nome }] }, a.tipo === 'oportunidade' ? { tipo: 'oportunidade' } : {}));
    a.guardado = true; toast('Guardado no setor ' + s.nome + '.', '', { rotulo: 'Ver', fn: () => { location.hash = (a.tipo === 'oportunidade' ? 'so-' : 'sg-') + s.id; } }); render(true);
  } catch (erro) { toast(erro.message, 'erro'); }
}

/* =====================================================================
   3. FÁBRICA DE FERRAMENTAS (Builder)
   ENTRA: nome da ferramenta, setor (opcional), quem usa, o que ela precisa fazer (ou a especificação que o Builder
          escreveu) e, se tiver, 3 a 5 linhas do arquivo que a área exporta, com o cabeçalho.
   SAI:   uma página HTML de arquivo único, nas regras do Lucas (campos de regra em branco com quem declara, bloco
          "Como usar" de seis linhas, português, sem internet, sem login). Prévia isolada (a página não enxerga o
          painel), Pedir ajuste (nova versão), Baixar .html, Copiar o código. O código confere as regras e mostra.
   EM BRANCO: tudo o que é regra de negócio dentro da ferramenta (o Builder é mandado deixar vazio; a conferência
          avisa se achar campo com número já preenchido).
   SEM DADO: sem descrição, não constrói. Resposta cortada: o Builder continua de onde parou (até 2 vezes).
   F5: some tudo. O que guarda é o .html baixado (dá para abrir de novo aqui e pedir ajuste).
   ===================================================================== */
function pedidoFabrica() {
  if (!ES.fb.pedido) { const ctx = UI.iaCtx || {}; ES.fb.pedido = { nome: '', empresaId: ctx.empresaId || '', setorId: ctx.setorId || '', quem: '', descricao: '', exemplo: '' }; }
  return ES.fb.pedido;
}
function lerFormFabrica() {
  const P = pedidoFabrica();
  [['nome', 'fb-nome'], ['quem', 'fb-quem'], ['descricao', 'fb-descricao'], ['exemplo', 'fb-exemplo']].forEach(([k, id]) => { const el = document.getElementById(id); if (el) P[k] = el.value; });
  return P;
}
const REGRAS_FABRICA = `REGRAS DO LUCAS (obrigatórias):
1. Arquivo único: HTML, CSS e JavaScript no mesmo arquivo. Nenhum <script src>, nenhuma fonte, imagem ou biblioteca de fora, nada de fetch ou internet. Funciona aberto do computador, sem internet.
2. Nada de login, cadastro, senha, banco de dados ou painel de administrador.
3. Entrada: a pessoa cola as linhas copiadas do Excel ou do Google Sheets (tabulação, ponto e vírgula ou vírgula) ou escolhe um arquivo .csv. Primeira linha = nomes das colunas. Se faltar uma coluna, a tela diz em português qual faltou e não calcula nada.
4. Nenhuma regra de negócio inventada: percentual, prazo, limite, meta, faixa ou valor vira campo de entrada VAZIO, com rótulo dizendo quem declara (ex.: "Limite de dias — quem declara: a logística"). Sem o campo preenchido, a conta que depende dele não aparece e a tela avisa o que falta.
5. O que guarda o trabalho é o arquivo que a pessoa baixa: botão "Baixar .csv" com o resultado (separado por ponto e vírgula, com acentos certos). Recarregar a página volta em branco; diga isso no rodapé.
6. No fim da página, um bloco fixo "Como usar" com seis linhas: O que faz · O que colar · De onde sai esse arquivo · O que devolve · Quem responde pela regra · O que fazer quando der erro.
7. Português do Brasil em tudo (rótulos, botões, mensagens), com as palavras da área. Nenhuma sigla nova, nada em inglês na tela.
8. Código comentado em português, nomes de variável que se leem, sem truque. Outra pessoa tem de conseguir abrir e consertar.
9. Visual limpo, jeito Apple: fonte do sistema (-apple-system, "Segoe UI", Roboto, sans-serif), fundo #F5F5F7, cartões brancos com cantos de 16px e sombra bem leve, botões em pílula, cor de ação laranja #D9681A, títulos em azul-marinho #0F2342. Funciona no celular (360px) e no computador. Tema escuro com prefers-color-scheme.
10. Enxuto: até umas 350 linhas.
Responda SÓ com o HTML completo, começando em <!doctype html> e terminando em </html>. Sem explicação e sem cercas de código.`;
function promptFabrica(P) {
  const e = empresaPorId(P.empresaId), s = setorPorId(P.setorId);
  return `Você é o Builder, do time de IA da Real Forte Consultoria. Construa a ferramenta abaixo como UMA página HTML.
FERRAMENTA: ${P.nome || 'sem nome'}
EMPRESA E SETOR: ${[e && e.nome, s && s.nome].filter(Boolean).join(' · ') || 'não informado'}
QUEM USA: ${P.quem || 'não informado'}
O QUE PRECISA FAZER:
${P.descricao}
${temTexto(P.exemplo) ? `EXEMPLO DO ARQUIVO QUE A ÁREA EXPORTA (use estes nomes de coluna):\n${P.exemplo.slice(0, 3000)}\n` : 'Sem exemplo do arquivo: escolha nomes de coluna simples e mostre na tela quais colunas a colagem precisa ter.\n'}
${REGRAS_FABRICA}`;
}
// Tira a página de dentro da resposta (às vezes vem com ``` ou com texto antes)
function extrairHTML(texto) {
  let t = String(texto || '').replace(/^\s*```(?:html)?\s*/i, '').replace(/```\s*$/, '');
  const ini = t.search(/<!doctype html|<html/i); if (ini > 0) t = t.slice(ini);
  const fim = t.toLowerCase().lastIndexOf('</html>'); if (fim >= 0) t = t.slice(0, fim + 7);
  return t.trim();
}
// Conferência das regras (pelo código, não pela IA)
function conferirFerramenta(html) {
  const h = String(html || '');
  return [
    { ok: /<\/html>\s*$/i.test(h), texto: 'A página veio inteira (fecha no fim)' },
    { ok: !/<script[^>]+src\s*=|<link[^>]+href\s*=\s*["']?https?:|@import|url\(\s*["']?https?:|<img[^>]+src\s*=\s*["']?https?:/i.test(h), texto: 'Arquivo único: nada vem da internet' },
    { ok: !/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(h), texto: 'Não manda dado para lugar nenhum' },
    { ok: !/type\s*=\s*["']?password|\blogin\b|\bsenha\b/i.test(h), texto: 'Sem login nem senha' },
    { ok: /como usar/i.test(h) && /quem responde/i.test(h), texto: 'Tem o bloco "Como usar" com quem responde pela regra' },
    { ok: !/<input[^>]*type\s*=\s*["']?number[^>]*value\s*=\s*["']?\d|<input[^>]*value\s*=\s*["']?\d[^>]*type\s*=\s*["']?number/i.test(h), texto: 'Campos de número nascem em branco', aviso: 'Tem campo de número já preenchido: confira se não é regra de negócio.' },
    { ok: /baixar/i.test(h), texto: 'Tem o botão de baixar o resultado' }
  ];
}
const ETAPAS_FABRICA = [['builder', 'Lendo o pedido e as regras do Lucas…'], ['builder', 'Escrevendo a página…'], ['builder', 'Conferindo as regras…']];
async function construirNaFabrica(ajuste) {
  if (!ia) { toast('A IA não está ligada nesta visualização. Abra o painel pelo Claude.', 'erro'); return; }
  if (ES.fb.estado === 'construindo') return;
  const P = lerFormFabrica();
  const atual = ES.fb.versoes[ES.fb.atual];
  if (!ajuste && !temTexto(P.descricao)) { toast('Escreva o que a ferramenta precisa fazer.'); const c = document.getElementById('fb-descricao'); if (c) c.focus(); return; }
  if (ajuste && !atual) return;
  const prompt = ajuste
    ? `Você é o Builder, da Real Forte Consultoria. Abaixo está a versão atual de uma ferramenta (página HTML de arquivo único).
Faça SÓ este ajuste pedido pelo Lucas: ${ajuste}
Mantenha tudo o que funciona e todas as regras.
${REGRAS_FABRICA}
VERSÃO ATUAL:
${atual.html}`
    : promptFabrica(P);
  ES.fb.estado = 'construindo'; ES.fb.codigo = ''; ES.fb.erro = ''; ES.fb.etapa = 1; ES.fb.controle = new AbortController(); render(true);
  const conversa = [{ role: 'user', content: prompt }]; let texto = '';
  try {
    for (let volta = 0; volta < 3; volta++) {
      const antes = texto;
      const r = await ia(volta ? conversa : prompt, { modelTier: 'complex', signal: ES.fb.controle.signal, onText: ({ text }) => { ES.fb.codigo = antes + text; mostrarCodigoAoVivo(); } });
      texto = antes + r.text;
      if (!r.truncated && /<\/html>\s*(```)?\s*$/i.test(texto.trim())) break;
      // cortou no meio: pede para continuar exatamente de onde parou
      conversa.splice(1, conversa.length, { role: 'assistant', content: texto }, { role: 'user', content: 'Continue exatamente de onde parou, sem repetir nada e sem cercas de código, até </html>.' });
    }
    const html = extrairHTML(texto);
    if (!/<html|<!doctype/i.test(html)) throw { code: 'formato' };
    ES.fb.versoes.push({ html, quando: agoraISO(), ajuste: ajuste || '', checks: conferirFerramenta(html) });
    ES.fb.atual = ES.fb.versoes.length - 1; ES.fb.estado = 'pronto'; ES.fb.ver = 'previa'; ES.fb.ajuste = '';
    toast(ajuste ? `Versão ${ES.fb.versoes.length} pronta.` : 'Ferramenta pronta. Teste na prévia antes de baixar.');
  } catch (x) {
    const parou = x && x.code === 'cancelled';   // o Lucas tocou em Parar
    ES.fb.estado = ES.fb.versoes.length ? 'pronto' : parou ? 'parado' : 'erro';
    ES.fb.erro = parou ? '' : x && x.code === 'formato' ? 'A resposta não veio como página. Tente de novo.' : mensagemErroIA(x);
    if (parou) toast('Construção parada.'); else if (ES.fb.versoes.length) toast(ES.fb.erro, 'erro');
  } finally { ES.fb.controle = null; render(true); }
}
function mostrarCodigoAoVivo() {
  const pre = document.getElementById('fb-codigo-vivo'); if (!pre) return;
  pre.textContent = ES.fb.codigo.slice(-6000);
  pre.scrollTop = pre.scrollHeight;
  const c = document.getElementById('fb-linhas'); if (c) c.textContent = plural(ES.fb.codigo.split('\n').length, 'linha escrita', 'linhas escritas');
}
function telaFabrica() {
  const P = pedidoFabrica(), F = ES.fb, V = F.versoes[F.atual];
  const e = empresaPorId(P.empresaId);
  const form = `<section class="painel fb-pedido">${cabAgente('builder', 'O pedido')}
    <label class="fb-campo">Nome da ferramenta<input type="text" id="fb-nome" value="${esc(P.nome)}" placeholder="Ex.: Conferência de carga"></label>
    <div class="fb-duas"><label class="fb-campo">Empresa<select id="fb-empresa">${opcoesEmpresa(P.empresaId)}</select></label><label class="fb-campo">Setor<select id="fb-setor" ${e ? '' : 'disabled'}>${opcoesSetor(P.empresaId, P.setorId)}</select></label></div>
    <label class="fb-campo">Quem usa<input type="text" id="fb-quem" value="${esc(P.quem)}" placeholder="Ex.: conferente da expedição"></label>
    <label class="fb-campo">O que ela precisa fazer<textarea id="fb-descricao" data-crescer placeholder="O que entra, o que sai, o que nasce em branco e quem declara. Pode colar a especificação do Builder.">${esc(P.descricao)}</textarea></label>
    <label class="fb-campo"><span>Linhas do arquivo da área <small>(opcional, com o cabeçalho)</small></span><textarea id="fb-exemplo" class="mono" placeholder="Cole 3 a 5 linhas do relatório que eles exportam">${esc(P.exemplo)}</textarea></label>
    <button class="btn acento fb-construir" data-acao="construirFerramenta" ${ia && F.estado !== 'construindo' ? '' : 'disabled'}>${icone('ia')}${V ? 'Construir de novo do zero' : 'Construir com o Builder'}</button>
    ${ia ? '' : '<p class="meta">A IA liga com o painel aberto pelo Claude.</p>'}
    <label class="fb-abrir">${icone('documento')}Já tem a página? Abra o .html para ajustar<input type="file" id="fb-abrir" accept=".html,.htm,text/html" hidden></label></section>`;
  let palco;
  if (F.estado === 'construindo') palco = `<div class="fb-obra">${salaDoTime(ETAPAS_FABRICA, 1, 'O Builder está construindo')}
      <div class="fb-codigo escuro"><div class="fb-codigo-cab"><span class="semaforo"><i></i><i></i><i></i></span><button class="fb-parar" data-acao="pararFabrica">${icone('parar')}Parar</button><span id="fb-linhas">${plural((F.codigo || '').split('\n').length, 'linha escrita', 'linhas escritas')}</span></div><pre id="fb-codigo-vivo">${esc((F.codigo || '').slice(-6000))}</pre></div></div>`;
  else if (!V) palco = `<div class="fb-vazio">${rosto('builder', 'grande')}<h3>A ferramenta aparece aqui</h3><p class="sub">Escreva o pedido ao lado. O Builder constrói a página, você testa aqui mesmo e baixa o .html.</p>${F.erro ? `<p class="erro-form">${esc(F.erro)}</p>` : ''}</div>`;
  else {
    const nomeArq = nomeArquivo(P.nome || 'ferramenta') + '.html';
    palco = `<div class="fb-barra">
        <div class="vistas" role="group" aria-label="Ver">${[['previa', 'Prévia'], ['codigo', 'Código']].map(([k, n]) => `<button aria-pressed="${F.ver === k}" data-acao="fabricaVer" data-id="${k}">${n}</button>`).join('')}</div>
        ${F.ver === 'previa' ? `<div class="vistas" role="group" aria-label="Tela">${[['computador', 'Computador'], ['celular', 'Celular']].map(([k, n]) => `<button aria-pressed="${F.tela === k}" data-acao="fabricaTela" data-id="${k}">${n}</button>`).join('')}</div>` : ''}
        ${F.versoes.length > 1 ? `<div class="fb-versoes">${F.versoes.map((v, i) => `<button class="chip" aria-pressed="${i === F.atual}" data-acao="fabricaVersao" data-id="${i}" title="${esc(v.ajuste || 'primeira versão')}">v${i + 1}</button>`).join('')}</div>` : ''}
        <span class="acoes"><button class="btn peq" data-acao="copiarFerramenta">${icone('copiar')}Copiar código</button><button class="btn peq primario" data-acao="baixarFerramenta">${icone('baixar')}Baixar .html</button>
          <button class="btn peq fb-fechar" data-acao="fecharFerramenta" title="Fecha esta ferramenta e limpa o pedido">${icone('x')}Fechar e começar outra</button></span></div>
      ${F.ver === 'codigo' ? `<div class="fb-codigo escuro"><div class="fb-codigo-cab"><span class="semaforo"><i></i><i></i><i></i></span><span>${esc(nomeArq)} · ${plural(V.html.split('\n').length, 'linha', 'linhas')}</span></div><pre>${esc(V.html)}</pre></div>`
        : `<div class="fb-janela ${F.tela}"><div class="fb-janela-cab"><span class="semaforo"><i></i><i></i><i></i></span><span class="fb-endereco">${icone('documento')}${esc(nomeArq)}</span></div><iframe id="fb-frame" title="Prévia da ferramenta" sandbox="allow-scripts allow-forms allow-modals allow-downloads"></iframe></div>`}
      <div class="fb-depois">
        <section class="ag-card fb-conf">${cabAgente('builder', 'Conferência das regras')}<ul>${V.checks.map((c) => `<li class="${c.ok ? 'ok' : 'nao'}">${c.ok ? icone('ok') : icone('alerta')}<span>${esc(c.ok ? c.texto : (c.aviso || c.texto + ': não'))}</span></li>`).join('')}</ul><p class="meta">Conferido pelo código. Teste com o arquivo de verdade antes de entregar.</p></section>
        <section class="ag-card fb-ajuste">${cabAgente('builder', 'Pedir ajuste')}<form data-form="ajusteFabrica"><textarea id="fb-ajuste" data-crescer placeholder="Ex.: o botão de baixar some no celular; troque “quantidade” por “volumes”">${esc(F.ajuste)}</textarea><button class="btn acento" ${ia ? '' : 'disabled'}>${icone('ia')}Fazer a versão ${F.versoes.length + 1}</button></form></section>
      </div>`;
  }
  return `<header class="cab"><div><p class="olho">Builder · construção</p><h1>Fábrica de ferramentas</h1><p class="sub">Do pedido à página pronta: arquivo único, abre no navegador, sem internet e sem login. Você testa aqui e baixa.</p></div></header>
    <div class="fb estudio">${form}<section class="fb-palco">${palco}</section></div>${rodapeEstudio('fabrica')}`;
}
async function baixarFerramenta() {
  const V = ES.fb.versoes[ES.fb.atual]; if (!V) return;
  if (!downloads) { toast('Baixar funciona com o painel aberto pelo Claude. Use Copiar código.', 'erro'); return; }
  try { const r = await downloads.save({ filename: nomeArquivo(pedidoFabrica().nome || 'ferramenta') + '.html', data: new Blob([V.html], { type: 'text/html' }) }); if (r && r.status === 'saved') { V.baixada = true; toast('Página salva. Abra no navegador para usar.'); } }
  catch (x) { if (!(x && x.code === 'declined')) toast('Não deu para baixar agora.', 'erro'); }
}
// Leva um pedido pronto para a Fábrica (vindo do Builder no setor ou da reunião)
function levarParaFabrica(p) {
  ES.fb.pedido = Object.assign({ nome: '', empresaId: '', setorId: '', quem: '', descricao: '', exemplo: '' }, p);
  ES.fb.versoes = []; ES.fb.atual = -1; ES.fb.estado = 'parado'; ES.fb.erro = '';
  irPara('fabrica');
}

/* ---------- 4. Coisas comuns ---------- */
/* Pergunta "tem certeza?" numa janela do próprio painel. O confirm() do navegador NÃO funciona dentro do Claude
   (o painel roda numa moldura que bloqueia essas janelinhas e ele devolve "não" sem mostrar nada). Devolve true/false. */
function confirmar(titulo, texto, rotulo, perigo) {
  return new Promise((resolver) => {
    const d = document.getElementById('dlg'); if (!d) { resolver(false); return; }
    if (d.open) d.close();
    d.className = 'dlg';
    d.innerHTML = `<div class="dlg-form"><div class="dlg-cab"><div><h2 id="dlg-titulo">${esc(titulo)}</h2>${texto ? `<p>${esc(texto)}</p>` : ''}</div></div>
      <div class="dlg-rodape"><div class="dir"><button type="button" class="btn" id="conf-nao">Cancelar</button><button type="button" class="btn ${perigo === false ? 'acento' : 'perigo cheio'}" id="conf-sim">${perigo === false ? '' : icone('lixo')}${esc(rotulo || 'Excluir')}</button></div></div></div>`;
    let resposta = false;
    d.addEventListener('close', () => resolver(resposta), { once: true });
    d.querySelector('#conf-nao').onclick = () => d.close();
    d.querySelector('#conf-sim').onclick = () => { resposta = true; d.close(); };
    d.showModal(); d.querySelector('#conf-nao').focus();
  });
}
// Rodapé de cada espaço (a peça se explica sozinha: o que faz, o que entra, de onde sai, o que devolve, quem responde, erro)
function rodapeEstudio(qual) {
  const T = {
    reunioes: ['Resume a reunião e separa combinados, o que trava, números ditos, ferramentas e perguntas.', 'A transcrição: gravada aqui, colada do iPhone ou o arquivo do Teams, Meet ou Zoom.', 'Do app Notas ou do Gravador do iPhone (iOS 18 ou mais novo) ou da gravação da chamada.', 'A leitura do time com o trecho da conversa em cada item e a ata em PDF.', 'Responsável e prazo: quem falou na reunião. Regra de preço, prazo ou jornada: a área dona dela.', 'Item sem trecho conferido é descartado. Se a leitura falhar, toque em Ler de novo.'],
    planilha: ['Lê a planilha, faz as contas e mostra concentração, dias, meses e o que está fora da curva.', 'O .xlsx ou .csv que a área exporta, ou as linhas copiadas (com o cabeçalho).', 'O relatório que a área exporta do sistema dela.', 'Os fatos calculados (F1, F2…), gráficos e a leitura do Data citando os fatos.', 'Limite e meta: o responsável pelo setor. O Data não diz se um número é bom ou ruim.', 'Coluna com tipo errado: troque em Colunas. Arquivo que não abre: salve como CSV.'],
    fabrica: ['Constrói a ferramenta como página de arquivo único, nas regras da Real Forte.', 'O pedido (ou a especificação do Builder) e, se tiver, linhas do arquivo da área.', 'Do setor: o relatório que eles exportam.', 'A página pronta para testar e baixar (.html), com a conferência das regras.', 'Os números da regra ficam em branco na ferramenta: quem declara é a área dona.', 'Algo errado na prévia: Pedir ajuste. Página cortada: o Builder continua sozinho.']
  }[qual];
  const R = ['O que faz', 'O que entra', 'De onde sai', 'O que devolve', 'Quem responde pela regra', 'Quando der erro'];
  return `<details class="como-funciona estudio-como"><summary>Como funciona</summary><dl>${R.map((r, i) => `<dt>${r}</dt><dd>${esc(T[i])}</dd>`).join('')}<dt>Recarregar a página</dt><dd>${qual === 'reunioes' ? 'O que foi guardado fica. O rascunho e o Pergunte à reunião somem.' : qual === 'planilha' ? 'A planilha some (ela não é guardada). Fica só o que você guardou como gargalo ou oportunidade.' : 'Some tudo. O que guarda é o .html baixado; dá para abrir aqui de novo e ajustar.'}</dd></dl></details>`;
}
// Depois de cada desenho da tela: prévia da Fábrica, trecho da reunião, texto da caixa
function posRenderEstudio() {
  garantirDitado();   // o microfone do Atlas e da RF Intelligence também usam o ditado do Claude
  const frame = document.getElementById('fb-frame'), V = ES.fb.versoes[ES.fb.atual];
  if (frame && V) frame.srcdoc = V.html;
  const alvo = document.getElementById('rn-alvo');
  if (alvo && ES.rn.rolar) { ES.rn.rolar = false; alvo.scrollIntoView({ block: 'center', behavior: movimentoReduzido() ? 'auto' : 'smooth' }); }
  if (document.getElementById('fb-codigo-vivo')) mostrarCodigoAoVivo();
  const lugarMapa = document.getElementById('mapa-lugar'); if (lugarMapa) montarMapa(lugarMapa);   // mapa mental da Pixel (vivo, não é refeito a cada redesenho)
}

/* ---------- 5. Sugestões prontas para cada agente (gaveta do Squad) ----------
   Montadas com os dados do painel na hora (nada inventado): o setor mais crítico, a última reunião, o setor com
   mais anotações… Cada uma é um pedido pronto: um toque e o agente faz. */
function setorMaisCritico(empresaId) {
  const ss = setoresDa(empresaId).map((s) => ({ s, n: (diagnosticoDe(s) || {}).nota })).filter((x) => x.n != null).sort((a, b) => a.n - b.n);
  return ss.length ? ss[0].s : null;
}
function sugestoesDoAgente(id, empresaId, setorId) {
  const e = empresaPorId(empresaId), s = setorPorId(setorId) || (e ? setorMaisCritico(e.id) : null);
  const ultima = reunioesOrdenadas().find((r) => !e || r.empresaId === e.id) || null;
  const comNotas = e ? setoresDa(e.id).map((x) => ({ x, n: notasDo(x.id).length + itensDo(x.id).length })).sort((a, b) => b.n - a.n)[0] : null;
  const L = [];
  const add = (texto, porque, o) => L.push(Object.assign({ texto, porque }, o));
  if (id === 'atlas') {
    if (ultima) add(`Resumir “${ultima.titulo}”`, `${dataBR(ultima.data)}${ultima.analise ? ' · já lida pelo time' : ' · ainda não lida'}`, { abrir: 'rn-' + ultima.id, fala: 'Separei a reunião. Toque em Abrir quando quiser.' });
    add('Gravar uma reunião', 'O time lê e devolve resumo e combinados', { abrir: 'rn-nova', fala: 'O RF Voz está pronto para gravar. Toque em Abrir quando quiser.' });
    if (e && s) add(`Qual setor está mais crítico?`, `${e.nome}`, { pedido: 'Sherlock, qual setor está mais crítico?', agente: 'sherlock' });
  } else if (id === 'sherlock') {
    if (s) add(`O que mais trava ${s.nome}?`, 'Lê os gargalos e o check-up do setor', { pedido: `o que mais trava ${s.nome}` });
    if (e) add('Qual setor está mais crítico?', e.nome, { pedido: 'qual setor está mais crítico' });
    if (ultima && ultima.analise) add(`Travas da reunião “${ultima.titulo}”`, plural(ultima.analise.gargalos.length, 'trava achada', 'travas achadas'), { abrir: 'rn-' + ultima.id, fala: 'Separei o que achei na reunião. Toque em Abrir.' });
  } else if (id === 'data') {
    add('Ler uma planilha', '.xlsx ou .csv que a área exporta', { abrir: 'planilha', fala: 'Pronto para ler. Toque em Abrir e manda a planilha.' });
    if (e) add(`Números da ${e.nome}`, 'Horas devolvidas, gargalos e check-up', { pedido: `números da ${e.nome}` });
    if (ultima && ultima.analise && ultima.analise.numeros.length) add(`Números ditos em “${ultima.titulo}”`, plural(ultima.analise.numeros.length, 'número', 'números'), { abrir: 'rn-' + ultima.id, fala: 'Separei os números ditos. Toque em Abrir.' });
  } else if (id === 'builder') {
    if (comNotas && comNotas.n) add(`Ferramentas para ${comNotas.x.nome}`, plural(comNotas.n, 'anotação ou gargalo para ler', 'anotações e gargalos para ler'), { pedido: `ferramentas para ${comNotas.x.nome}` });
    add('Construir uma ferramenta', 'Da ideia à página pronta para baixar', { abrir: 'fabrica', fala: 'Bora construir. A Fábrica está pronta: toque em Abrir quando quiser.' });
    const op = e ? S.gargalos.filter((g) => g.empresaId === e.id && ehOport(g) && situacaoDe(g) === 'Aberto' && /ferramenta/i.test(g.proposta || ''))[0] : null;
    if (op) add(`Construir: ${op.titulo}`, 'Oportunidade guardada, ainda aberta', { fabrica: { nome: op.titulo, empresaId: op.empresaId, setorId: op.setorId, descricao: [op.observacao, op.proposta].filter(Boolean).join('\n') }, fala: 'Peguei a oportunidade e deixei o pedido pronto na Fábrica. Toque em Abrir.' });
  } else if (id === 'report') {
    if (s) add(`Relatório do setor ${s.nome}`, 'PDF com prévia; só salva se você aprovar', { pedido: `relatório do setor ${s.nome}` });
    if (e) add(`Relatório da ${e.nome}`, 'A empresa inteira', { pedido: `relatório da empresa ${e.nome}` });
    if (ultima && ultima.analise) add(`Ata de “${ultima.titulo}”`, dataBR(ultima.data), { ata: ultima.id, fala: 'Montando a ata. Aviso aqui quando estiver pronta.' });
  } else if (id === 'scout') {
    const g = e ? S.gargalos.filter((x) => x.empresaId === e.id && situacaoDe(x) !== 'Resolvido')[0] : null;
    if (g) add(`Já resolvemos algo parecido com “${g.titulo}”?`, 'Procura na Biblioteca de soluções', { abrir: 'biblioteca', busca: g.titulo, fala: 'Procurando na Biblioteca. Aviso aqui quando achar.' });
    add('Abrir a Biblioteca de soluções', 'Tudo o que a Real Forte já resolveu', { abrir: 'biblioteca', fala: 'Separei a Biblioteca. Está pronta ali em cima: toque em Abrir.' });
  } else if (id === 'pixel') {
    if (e) add(`Mapa mental da ${e.nome}`, 'Setores, travas e oportunidades, tudo ligado', { abrir: 'mapa-' + e.id, fala: 'Montando o mapa mental. Aviso aqui quando estiver pronto.' });
    if (e) add(`Apresentar a ${e.nome}`, 'Modo apresentação, sem outras empresas', { abrir: 'ap-' + e.id, fala: 'A apresentação está pronta. Toque em Abrir quando for mostrar.' });
  } else if (id === 'fix') {
    const emExec = e ? S.gargalos.filter((x) => x.empresaId === e.id && situacaoDe(x) === 'Em execução') : [];
    if (emExec.length) add(`${plural(emExec.length, 'melhoria em execução', 'melhorias em execução')}`, e.nome, { abrir: 'sg-' + emExec[0].setorId, fala: 'Separei o que está em execução. Toque em Abrir.' });
    if (s) add(`Gargalos de ${s.nome}`, 'O quadro do setor', { abrir: 'sg-' + s.id, fala: 'Separei os gargalos do setor. Toque em Abrir.' });
  }
  return L.slice(0, 4);
}
// Faz a sugestão (chamada pelo Squad pela PONTE)
/* Prepara o que a sugestão pede, sem mudar de tela: devolve { titulo?, abrir() }. O escritório mostra "trabalhando",
   depois "pronto", e só abre quando o Lucas toca em Abrir (pedido dele: "não me leva até lá sem eu querer"). */
function prepararSugestao(s) {
  if (!s) return Promise.reject(new Error('nada a fazer'));
  if (s.ata) return Promise.resolve({ abrir: () => ataReuniao(s.ata) });
  if (s.fabrica) return Promise.resolve({ abrir: () => levarParaFabrica(s.fabrica) });
  if (s.ferramentas) return prepararFerramentas(s.ferramentas);
  return Promise.resolve({ abrir: () => { if (s.busca) UI.bibBusca = s.busca; location.hash = s.abrir; } });
}
// Builder lê o setor em segundo plano; o resultado fica guardado até o Lucas abrir
async function prepararFerramentas(setorId) {
  const s = setorPorId(setorId); if (!s) throw new Error('setor não encontrado');
  if (!ia) throw new Error('a IA não está ligada');
  await sugerirFerramentas(setorId);
  const F = UI.ferramentas;
  if (!F || F.setorId !== setorId) throw new Error('não deu certo');
  if (F.estado === 'erro') throw new Error(F.erro || 'não deu certo');
  const resultado = F;
  return { titulo: F.estado === 'pronto' && F.lista.length ? `${plural(F.lista.length, 'ferramenta', 'ferramentas')} para ${s.nome}` : `Ferramentas para ${s.nome}`,
    abrir: () => { UI.ferramentas = resultado; location.hash = 'so-' + setorId; } };
}
// Pedido escrito no Squad que é de um dos espaços novos (reunião, planilha, construir)
function atalhoDoEstudio(texto) {
  const t = normal(texto);
  if (/\bmapa mental|\bmapa da\b|\bmapa do\b/.test(t)) { const e = empresaDoSquad(); return { agente: 'pixel', titulo: e ? 'Mapa mental da ' + e.nome : 'Mapa mental', abrir: e ? 'mapa-' + e.id : 'mapa', fala: 'Montando o mapa mental. Aviso aqui quando estiver pronto.' }; }
  if (/\b(reuniao|reunioes|ata|transcri|gravar|gravacao|rf voz)/.test(t)) return { agente: 'atlas', titulo: 'RF Voz', abrir: /nova|gravar|gravacao/.test(t) || !reunioesOrdenadas().length ? 'rn-nova' : 'reunioes', fala: 'Separei o RF Voz. Toque em Abrir quando quiser.' };
  if (/\b(planilha|csv|xlsx|excel|tabela)/.test(t) && !/\bferramenta/.test(t)) return { agente: 'data', titulo: 'Leitor de planilha', abrir: 'planilha', fala: 'Pronto para ler. Toque em Abrir e manda a planilha.' };
  if (/\b(constro|construir|construa|fabrica|cria a ferramenta|criar a ferramenta|faz a ferramenta|fazer a ferramenta)/.test(t)) return { agente: 'builder', titulo: 'Fábrica de ferramentas', abrir: 'fabrica', fala: 'Deixei a Fábrica pronta. Toque em Abrir quando quiser.' };
  return null;
}

/* ---------- 6. Botões (entram no ACOES de parte-app.js) ---------- */
const ACOES_ESTUDIO = {
  liberarMicrofone: () => liberarMicrofone(),
  gravarReuniao: () => gravarReuniao(),
  ligarMicrofone: () => { garantirDitado(true); render(true); },   // o toque já deu o foco: pede o microfone agora
  guardarReuniao: () => guardarReuniao(false),
  guardarEAnalisar: () => guardarReuniao(true),
  descartarRascunhoReuniao: () => { ES.rn.rascunho = null; if (ES.dit.obj && ES.dit.estado !== 'idle') ES.dit.obj.stop().catch(() => {}); location.hash = 'reunioes'; },
  analisarReuniao: (id) => analisarReuniao(id),
  abaReuniao: (k) => { ES.rn.aba = k; ES.rn.destaque = ''; render(true); },
  verTrecho: (_, alvo) => { ES.rn.destaque = alvo.dataset.trecho; ES.rn.aba = 'transcricao'; ES.rn.busca = ''; ES.rn.rolar = true; render(true); },
  perguntarReuniao: (id, alvo) => perguntarReuniao(id, alvo.dataset.texto),
  guardarDaReuniao: (id, alvo) => guardarDaReuniao(id, alvo),
  construirDaReuniao: (id, alvo) => { const r = reuniaoPorId(id), f = r && r.analise && r.analise.ferramentas[Number(alvo.dataset.i)]; if (!f) return;
    levarParaFabrica({ nome: f.nome, empresaId: r.empresaId, setorId: r.setorId || ES.rn.setorDe[r.id] || '', descricao: `${f.problema}\n\nDe onde veio (reunião “${r.titulo}”, ${dataBR(r.data)}): “${f.trecho}”\nFeita em: ${f.feita_em}` }); },
  copiarCombinados: (id) => { const r = reuniaoPorId(id); if (r) copiarTexto(textoCombinados(r), 'Combinados copiados. Cole no WhatsApp ou no e-mail.'); },
  copiarResumoReuniao: (id) => { const r = reuniaoPorId(id); if (r && r.analise) copiarTexto(`${r.titulo} (${dataBR(r.data)})\n\n${r.analise.resumo}\n\n` + r.analise.pontos.map((p) => '- ' + p.texto).join('\n'), 'Resumo copiado.'); },
  ataReuniao: (id) => ataReuniao(id),
  apagarReuniao: async (id) => { const r = reuniaoPorId(id); if (!r || !(await confirmar('Tem certeza de que quer apagar esta reunião?', `“${r.titulo}” (${dataBR(r.data)}): a transcrição e a leitura do time somem do painel. Os gargalos que você já guardou dela continuam.`, 'Apagar'))) return;
    try { await apagarRegistro('reunioes', id); if (location.hash === '#rn-' + id) location.hash = 'reunioes'; else render(true); toast('Reunião excluída.'); } catch (x) { toast(x.message, 'erro'); } },
  lerColagem: () => { const c = document.getElementById('pl-texto'); const t = c ? c.value : ''; if (!t.trim()) { toast('Cole as linhas primeiro.'); if (c) c.focus(); return; } novaPlanilha(lerTextoTabela(t), 'Linhas coladas'); },
  trocarPlanilha: () => { ES.pl = null; ES.plIA = null; render(true); },
  leituraPlanilha: () => leituraPlanilha(),
  guardarDaPlanilha: (i) => guardarDaPlanilha(i),
  copiarLeituraPlanilha: () => { const L = ES.plIA; if (!L) return; copiarTexto(`Leitura do Data · ${ES.pl.nome}\n\n` + L.achados.map((a) => `- ${a.titulo}: ${a.explicacao} (${a.fatos.map((f) => (ES.pl.calc.fatos.find((x) => x.id === f) || {}).texto).join(' ')})`).join('\n') + (L.perguntas.length ? '\n\nPerguntas:\n' + L.perguntas.map((p) => `- ${p.pergunta} (para ${p.para_quem})`).join('\n') : ''), 'Leitura copiada.'); },
  construirFerramenta: () => construirNaFabrica(''),
  fabricaVer: (k) => { ES.fb.ver = k; render(true); },
  fabricaTela: (k) => { ES.fb.tela = k; render(true); },
  fabricaVersao: (i) => { ES.fb.atual = Number(i); render(true); },
  copiarFerramenta: () => { const V = ES.fb.versoes[ES.fb.atual]; if (V) copiarTexto(V.html, 'Código copiado.'); },
  baixarFerramenta: () => baixarFerramenta(),
  pararFabrica: () => { if (ES.fb.controle) ES.fb.controle.abort(); },
  // Fechar e começar outra (pedido do Lucas): some a ferramenta (todas as versões) e o pedido; a tela volta em branco
  fecharFerramenta: async () => {
    const F = ES.fb; if (!F.versoes.length) return;
    if (!F.versoes.some((v) => v.baixada) && !(await confirmar('Fechar esta ferramenta e começar outra?', 'Ela ainda não foi baixada: as versões e o pedido somem.', 'Fechar e começar outra'))) return;
    F.versoes = []; F.atual = -1; F.estado = 'parado'; F.erro = ''; F.ajuste = ''; F.ver = 'previa'; F.pedido = null; render(true); window.scrollTo(0, 0);
    const c = document.getElementById('fb-nome'); if (c) c.focus();
  }
};

/* ---------- 7. Campos dos espaços (salvam no rascunho sem redesenhar a tela) ---------- */
document.addEventListener('input', (ev) => {
  const el = ev.target; if (!el || !el.id) return;
  if (el.id === 'rn-transcricao') { const R = rascunhoReuniao(); R.transcricao = el.value; const c = document.getElementById('rn-contagem'); if (c) c.textContent = R.transcricao.trim() ? plural(contarPalavras(R.transcricao), 'palavra', 'palavras') : 'vazia'; }
  else if (['rn-titulo', 'rn-data', 'rn-participantes'].includes(el.id)) rascunhoReuniao()[el.id.slice(3)] = el.value;
  else if (el.id === 'rn-busca') { ES.rn.busca = el.value; const pos = el.selectionStart; render(true); const n = document.getElementById('rn-busca'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) { /* sem seleção */ } } }
  else if (el.id === 'pl-texto') ES.plTexto = el.value;
  else if (['fb-nome', 'fb-quem', 'fb-descricao', 'fb-exemplo'].includes(el.id)) lerFormFabrica();
  else if (el.id === 'fb-ajuste') ES.fb.ajuste = el.value;
});
document.addEventListener('change', async (ev) => {
  const el = ev.target; if (!el) return;
  if (el.id === 'rn-empresa') { const R = lerFormReuniao(); R.empresaId = el.value; R.setorId = ''; render(true); }
  else if (el.id === 'rn-setor') { rascunhoReuniao().setorId = el.value; }
  else if (el.id === 'rn-arquivo') { const arq = el.files && el.files[0]; el.value = ''; if (!arq) return;
    try { const R = lerFormReuniao(); R.transcricao = limparLegenda(await arq.text()).trim(); if (!R.titulo.trim()) R.titulo = arq.name.replace(/\.[^.]+$/, ''); render(true); toast('Transcrição carregada.'); }
    catch (_) { toast('Não deu para ler esse arquivo.', 'erro'); } }
  else if (el.dataset && el.dataset.setorReuniao) { ES.rn.setorDe[el.dataset.setorReuniao] = el.value; }
  else if (el.id === 'pl-arquivo') { const arq = el.files && el.files[0]; el.value = ''; abrirArquivoPlanilha(arq); }
  else if (el.dataset && el.dataset.plTipo != null) { const P = ES.pl, i = Number(el.dataset.plTipo); P.tipos[i] = el.value;
    if (P.valor === i && el.value !== 'numero') P.valor = -1; if (P.data === i && el.value !== 'data') P.data = -1; if (P.grupo === i && !['categoria', 'texto'].includes(el.value)) P.grupo = -1;
    if (el.value === 'data' && P.data < 0) P.data = i; if (el.value === 'numero' && P.valor < 0) P.valor = i; if (el.value === 'categoria' && P.grupo < 0) P.grupo = i;
    recalcularPlanilha(); }
  else if (el.dataset && el.dataset.pl) { const P = ES.pl; if (el.dataset.pl === 'limite') P.limite = el.value.trim(); else P[el.dataset.pl] = Number(el.value); recalcularPlanilha(); }
  else if (el.dataset && el.dataset.plDestino) { const L = ES.plIA; if (!L) return; if (el.dataset.plDestino === 'empresa') { L.empresaId = el.value; L.setorId = ''; render(true); } else L.setorId = el.value; }
  else if (el.id === 'fb-empresa') { const P = lerFormFabrica(); P.empresaId = el.value; P.setorId = ''; render(true); }
  else if (el.id === 'fb-setor') { pedidoFabrica().setorId = el.value; }
  else if (el.id === 'fb-abrir') { const arq = el.files && el.files[0]; el.value = ''; if (!arq) return;
    try { const html = await arq.text(); const P = lerFormFabrica(); if (!P.nome.trim()) P.nome = arq.name.replace(/\.html?$/i, '');
      ES.fb.versoes.push({ html, quando: agoraISO(), ajuste: 'aberta do arquivo ' + arq.name, checks: conferirFerramenta(html) }); ES.fb.atual = ES.fb.versoes.length - 1; ES.fb.estado = 'pronto'; ES.fb.ver = 'previa'; render(true); }
    catch (_) { toast('Não deu para abrir esse arquivo.', 'erro'); } }
});
document.addEventListener('submit', (ev) => {
  const f = ev.target;
  if (f.matches && f.matches('form[data-form="perguntaReuniao"]')) { ev.preventDefault(); const c = document.getElementById('rn-pergunta'); const t = c.value.trim(); if (!t) return; c.value = ''; perguntarReuniao(f.dataset.id, t); }
  if (f.matches && f.matches('form[data-form="ajusteFabrica"]')) { ev.preventDefault(); const c = document.getElementById('fb-ajuste'); const t = (c && c.value.trim()) || ''; if (!t) { if (c) c.focus(); return; } construirNaFabrica(t); }
});
// Arrastar a planilha para a área
document.addEventListener('dragover', (ev) => { const z = ev.target.closest && ev.target.closest('#pl-solta'); if (z) { ev.preventDefault(); z.classList.add('sobre'); } });
document.addEventListener('dragleave', (ev) => { const z = ev.target.closest && ev.target.closest('#pl-solta'); if (z) z.classList.remove('sobre'); });
document.addEventListener('drop', (ev) => { const z = ev.target.closest && ev.target.closest('#pl-solta'); if (!z) return; ev.preventDefault(); z.classList.remove('sobre'); abrirArquivoPlanilha(ev.dataTransfer.files && ev.dataTransfer.files[0]); });

/* =====================================================================
   8. ATLAS CONVERSA (pedido do Lucas: "que eu possa conversar sobre tudo e ele entenda")
   ENTRA: o que o Lucas escreve ou fala no "Pergunte ao Atlas" (ou manda na gaveta de um agente).
   SAI:   a resposta do Atlas (ou do agente chamado), em português, curta. O Atlas tem memória desta visita
          (as últimas mensagens) e consulta o painel por ferramentas: setor, empresa, gargalo, biblioteca,
          reunião, RF Sinais. Também FAZ: abre telas, gera relatório (com prévia e aprovação), pede ferramentas
          ao Builder, abre o mapa mental do Pixel, troca a empresa do escritório. Cada ferramenta acende o agente dela.
   REGRAS: número, nome e fato do cliente só do painel; regra de negócio de outra área vira pergunta com o dono;
          conhecimento geral pode, mas dito como geral. Apresentando para o cliente: só a empresa apresentada.
   SEM IA: volta o caminho antigo (palavras-chave e respostas prontas do Sherlock e do Data).
   F5: a memória da conversa some.
   ===================================================================== */
const ATLAS = { historico: [], ocupado: false };
const atlasLigado = () => !!(ia && typeof ia === 'function');
// Nome escrito pelo Lucas → setor/empresa do painel (nome inteiro primeiro, depois uma palavra forte)
function acharPorNome(lista, texto) {
  const t = normal(texto); if (!t) return null;
  return lista.find((x) => normal(x.nome) === t) || lista.find((x) => normal(x.nome).includes(t) || t.includes(normal(x.nome)))
    || lista.find((x) => normal(x.nome).split(/\s+/).some((w) => w.length >= 4 && t.includes(w))) || null;
}
const empresasVisiveis = () => (SQ.ap ? [empresaPorId(SQ.ap)].filter(Boolean) : empresasAtivas());   // apresentando: só a empresa apresentada
function resumoEmpresa(e) {
  const ck = checkupDa(e.id), c = contagem(gargalosDa(e.id));
  return { nome: e.nome, segmento: e.segmento || '', cidade: e.cidade || '', nota_checkup: ck.nota, horas_devolvidas_por_mes: somaHoras(itensDa(e.id)) || 0, gargalos_por_situacao: c,
    setores: setoresDa(e.id).map((s) => { const d = diagnosticoDe(s); return { nome: s.nome, responsavel: s.responsavel || '', saude: (SAUDE[d.saude] || SAUDE.sem).nome, nota: d.nota,
      gargalos_abertos: itensDo(s.id).filter((g) => !ehOport(g) && situacaoDe(g) !== 'Resolvido').length, oportunidades: itensDo(s.id).filter(ehOport).length, anotacoes: notasDo(s.id).length }; }) };
}
function contextoDoAtlas() {
  const e = empresaDoSquad(), r = rotaAtual();
  const abertos = e ? itensDa(e.id).filter((g) => situacaoDe(g) !== 'Resolvido').slice(0, 15).map((g) => ({ titulo: g.titulo, tipo: ehOport(g) ? 'oportunidade' : 'gargalo', setor: (setorPorId(g.setorId) || {}).nome || '', situacao: situacaoDe(g) })) : [];
  return { hoje: dataBR(hojeISO()), consultor: nomeConsultor() || 'Lucas', tela_aberta: r.v, apresentando_para_o_cliente: !!SQ.ap,
    empresa_no_escritorio: e ? Object.assign(resumoEmpresa(e), { itens_abertos: abertos }) : null,
    outras_empresas: SQ.ap ? [] : empresasAtivas().filter((x) => !e || x.id !== e.id).map((x) => x.nome),
    reunioes_recentes: reunioesOrdenadas().filter((x) => !SQ.ap || x.empresaId === SQ.ap).slice(0, 5).map((x) => ({ titulo: x.titulo, data: dataBR(x.data), empresa: (empresaPorId(x.empresaId) || {}).nome || '', lida_pelo_time: !!x.analise })),
    rf_sinais_novos: SQ.ap ? 0 : sinaisNovos(), itens_na_biblioteca: itensBiblioteca().length };
}
// Ferramentas que o Atlas usa. "agente" = quem acende no escritório quando ela roda. Ações que mudam de tela esperam a resposta terminar.
const NOME_TELA = { inicio: 'Início', empresa: 'Empresa', setor: 'Setor', checkup: 'Check-up', rf_voz: 'RF Voz', nova_reuniao: 'Nova reunião', planilha: 'Leitor de planilha', fabrica: 'Fábrica de ferramentas',
  mapa_mental: 'Mapa mental', biblioteca: 'Biblioteca de soluções', sinais: 'RF Sinais', rf_intelligence: 'RF Intelligence', ajustes: 'Ajustes' };
function ferramentasDoAtlas(depois) {
  const empresaDe = (nome) => (nome ? acharPorNome(empresasVisiveis(), nome) : empresaDoSquad());
  const setorDe = (nome, empresa) => { const e = empresaDe(empresa); return e ? acharPorNome(setoresDa(e.id), nome) : null; };
  const nega = (o) => { throw new Error(o); };
  const F = [
    { agente: 'sherlock', name: 'ver_setor', description: 'Detalhes de um setor: nota e saúde do check-up, pontos do check-up que não são "sim", gargalos e oportunidades (situação, horas), últimas anotações do "o que eu vi".',
      inputSchema: { type: 'object', properties: { setor: { type: 'string' }, empresa: { type: 'string', description: 'vazio = a empresa do escritório' } }, required: ['setor'] },
      execute: ({ setor, empresa }) => { const s = setorDe(setor, empresa); if (!s) nega('Setor não encontrado no painel.'); const d = diagnosticoDe(s);
        const J = diagnosticoJuntado(s.id), tx = (l) => l.map((x) => x.texto);   /* o diagnóstico agora é o do RF Voz (sem nota desde 03/12) */
        return { setor: s.nome, responsavel: s.responsavel || '', saude: (SAUDE[d.saude] || SAUDE.sem).nome,
          diagnostico: J.lido ? { primeiro_contato: dataBR(J.conversas[0].data), o_que_e: tx(J.sobre), passo_a_passo: tx(J.passo_a_passo), quem_e_quem: J.pessoas.map((p) => [p.nome, p.funcao, p.faz].filter(Boolean).join(' — ')), com_o_que_trabalham: tx(J.ferramentas_usadas), o_que_queriam_ter: tx(J.queriam_ter), aprendi: tx(J.aprendi), faltou_perguntar: GUIA_DIAGNOSTICO.filter(([id]) => !J.cobertos[id]).map(([, t]) => t) } : 'ainda não feito',
          itens: itensDo(s.id).map((g) => ({ titulo: g.titulo, tipo: ehOport(g) ? 'oportunidade' : 'gargalo', situacao: situacaoDe(g), horas_antes: g.horasAntes || '', horas_depois: g.horasDepois || '', proposta: String(g.proposta || '').slice(0, 300) })),
          anotacoes: notasDo(s.id).slice(0, 6).map((n) => ({ data: dataBR(n.data), texto: String(n.texto || '').slice(0, 500) })) }; } },
    { agente: 'data', name: 'ver_empresa', description: 'Números e setores de uma empresa do painel (nota do check-up, horas devolvidas, gargalos por situação, saúde de cada setor).',
      inputSchema: { type: 'object', properties: { empresa: { type: 'string' } }, required: ['empresa'] },
      execute: ({ empresa }) => { const e = empresaDe(empresa); if (!e) nega('Empresa não encontrada (ou não pode aparecer agora).'); return resumoEmpresa(e); } },
    { agente: 'sherlock', name: 'ver_gargalo', description: 'Tudo de um gargalo ou oportunidade pelo título: observação, proposta, situação, horas antes e depois, histórico.',
      inputSchema: { type: 'object', properties: { titulo: { type: 'string' } }, required: ['titulo'] },
      execute: ({ titulo }) => { const vis = new Set(empresasVisiveis().map((x) => x.id)); const g = acharPorNome(S.gargalos.filter((x) => vis.has(x.empresaId)).map((x) => Object.assign({}, x, { nome: x.titulo })), titulo);
        if (!g) nega('Não achei esse item.'); return { titulo: g.titulo, tipo: ehOport(g) ? 'oportunidade' : 'gargalo', empresa: (empresaPorId(g.empresaId) || {}).nome, setor: (setorPorId(g.setorId) || {}).nome, situacao: situacaoDe(g),
          observacao: g.observacao || '', proposta: g.proposta || '', horas_antes: g.horasAntes || '', horas_depois: g.horasDepois || '', historico: (g.movimentos || []).slice(0, 6) }; } },
    { agente: 'scout', name: 'buscar_biblioteca', description: 'Procura na Biblioteca de soluções (casos resolvidos e metodologias da Real Forte) algo parecido com o texto.',
      inputSchema: { type: 'object', properties: { texto: { type: 'string' } }, required: ['texto'] },
      execute: ({ texto }) => parecidos(texto, itensBiblioteca(), ['titulo', 'problema', 'solucao'], null, 5).map((b) => ({ titulo: b.titulo, problema: String(b.problema || '').slice(0, 300), solucao: String(b.solucao || '').slice(0, 300) })) },
    { agente: 'atlas', name: 'ver_reuniao', description: 'Leitura de uma reunião do RF Voz (resumo, combinados, o que trava, perguntas). Sem título = a mais recente.',
      inputSchema: { type: 'object', properties: { titulo: { type: 'string' } } },
      execute: ({ titulo }) => { const lista = reunioesOrdenadas().filter((x) => !SQ.ap || x.empresaId === SQ.ap); const r = titulo ? acharPorNome(lista.map((x) => Object.assign({}, x, { nome: x.titulo })), titulo) : lista[0];
        if (!r) nega('Nenhuma reunião com esse nome.'); const A = r.analise;
        return A ? { titulo: r.titulo, data: dataBR(r.data), resumo: A.resumo, combinados: A.combinados, gargalos: A.gargalos.map((g) => g.titulo), perguntas: A.perguntas } : { titulo: r.titulo, data: dataBR(r.data), aviso: 'o time ainda não leu; trecho do começo:', inicio: r.transcricao.slice(0, 1500) }; } },
    { agente: 'sherlock', name: 'ver_sinais', description: 'RF Sinais recebidos (o que os setores das empresas mandaram pelo link): código, empresa, setor, o que trava, frequência.',
      inputSchema: { type: 'object', properties: { empresa: { type: 'string' } } },
      execute: ({ empresa }) => { if (SQ.ap) nega('Apresentando: os sinais não aparecem agora.'); const e = empresa ? empresaDe(empresa) : null;
        return S.sinais.filter((x) => !e || normal(x.empresa) === normal(e.nome) || x.empresaId === e.id).slice(0, 12).map((x) => ({ codigo: x.codigo, empresa: x.empresa, setor: x.setor, texto: String(x.texto || '').slice(0, 300), frequencia: x.frequencia, estado: x.estado || 'novo' })); } },
    { agente: 'atlas', name: 'abrir_tela', description: 'Abre uma tela do painel depois da resposta. tela: inicio, empresa, setor, checkup, rf_voz, nova_reuniao, planilha, fabrica, mapa_mental, biblioteca, sinais, rf_intelligence, ajustes. aba (setor): diagnostico, o_que_eu_vi, gargalos, oportunidades, relatorio.',
      inputSchema: { type: 'object', properties: { tela: { type: 'string' }, empresa: { type: 'string' }, setor: { type: 'string' }, aba: { type: 'string' } }, required: ['tela'] },
      execute: ({ tela, empresa, setor, aba }) => {
        const e = empresaDe(empresa), s = setor ? setorDe(setor, empresa) : null;
        const ABA = { diagnostico: 's-', o_que_eu_vi: 'sv-', gargalos: 'sg-', oportunidades: 'so-', relatorio: 'sr-' };
        const h = { inicio: 'inicio', empresa: e && 'e-' + e.id, setor: s && (ABA[aba] || 's-') + s.id, checkup: e && 'ck-' + e.id, rf_voz: 'reunioes', nova_reuniao: 'rn-nova', planilha: 'planilha', fabrica: 'fabrica',
          mapa_mental: e && 'mapa-' + e.id, biblioteca: 'biblioteca', sinais: 'sinais', rf_intelligence: 'ia', ajustes: 'ajustes' }[tela];
        if (!h) nega('Não sei abrir essa tela (ou faltou a empresa/setor).'); if (SQ.ap && !/^(mapa-|e-|ck-)/.test(h)) nega('Apresentando para o cliente: fico nesta tela.');
        depois.push({ agente: 'atlas', titulo: NOME_TELA[tela] + (s ? ' · ' + s.nome : e && tela !== 'inicio' ? ' · ' + e.nome : ''), preparar: () => Promise.resolve({ abrir: () => { location.hash = h; } }) });
        return { pronto_na_bandeja: h }; } },
    { agente: 'report', name: 'gerar_relatorio', description: 'O Report gera o PDF (do setor ou da empresa do escritório) e mostra a prévia; só salva com aprovação do Lucas.',
      inputSchema: { type: 'object', properties: { tipo: { type: 'string', enum: ['setor', 'empresa'] }, setor: { type: 'string' } }, required: ['tipo'] },
      execute: ({ tipo, setor }) => { const e = empresaDoSquad(); if (!e) nega('Escolha uma empresa no escritório primeiro.'); const s = tipo === 'setor' ? setorDe(setor) : null; if (tipo === 'setor' && !s) nega('Setor não encontrado.');
        depois.push({ relatorio: s ? { tipo: 'setor', id: s.id, nome: s.nome } : { tipo: 'empresa', id: e.id, nome: e.nome } }); return { vai_gerar: s ? 'relatório do setor ' + s.nome : 'relatório da empresa ' + e.nome }; } },
    { agente: 'builder', name: 'sugerir_ferramentas', description: 'O Builder lê o setor (anotações, gargalos, check-up, sinais) e sugere até 5 ferramentas que o Lucas constrói. Abre a aba Oportunidades do setor.',
      inputSchema: { type: 'object', properties: { setor: { type: 'string' } }, required: ['setor'] },
      execute: ({ setor }) => { if (SQ.ap) nega('Apresentando: fica para depois.'); const s = setorDe(setor); if (!s) nega('Setor não encontrado.'); depois.push({ agente: 'builder', titulo: 'Ferramentas para ' + s.nome, preparar: () => prepararFerramentas(s.id) }); return { vai_ler: s.nome }; } },
    { agente: 'pixel', name: 'mapa_mental', description: 'A Pixel abre o mapa mental interativo da empresa (setores, gargalos, oportunidades, check-up, sinais e reuniões ligados).',
      inputSchema: { type: 'object', properties: { empresa: { type: 'string' } } },
      execute: ({ empresa }) => { const e = empresaDe(empresa); if (!e) nega('Empresa não encontrada.'); depois.push({ agente: 'pixel', titulo: 'Mapa mental da ' + e.nome, preparar: () => Promise.resolve({ abrir: () => { location.hash = 'mapa-' + e.id; } }) }); return { pronto_na_bandeja: 'mapa mental da ' + e.nome }; } },
    { agente: 'atlas', name: 'trocar_empresa', description: 'Troca a empresa que está no escritório (Squad).',
      inputSchema: { type: 'object', properties: { empresa: { type: 'string' } }, required: ['empresa'] },
      execute: ({ empresa }) => { if (SQ.ap) nega('Apresentando: não troco de empresa.'); const e = acharPorNome(empresasAtivas(), empresa); if (!e) nega('Empresa não encontrada.'); escolherEmpresaDoEscritorio(e.id); if (SQ.api) SQ.api.atualizar(); return { agora: e.nome }; } }
  ];
  return F;
}
function instrucoesDoAtlas(agenteId) {
  const a = TIME[agenteId] || TIME.atlas;
  return `Você é ${a.nome} (${a.funcao.toLowerCase()}), do time de IA da Real Forte Consultoria, consultoria de processos que diagnostica setores de empresas e constrói ferramentas simples (Excel, Google Sheets, página no navegador).
Você conversa com o ${nomeConsultor() || 'Lucas'}, o consultor, dentro do painel "Real Forte Lab". Converse sobre qualquer assunto que ele trouxer: os clientes, o trabalho, processos, Excel, IA, ideias, dúvidas do dia a dia.
Time: Atlas (coordena), Sherlock (investiga gargalos), Data (números), Builder (constrói ferramentas), Report (relatórios em PDF), Scout (pesquisa na Biblioteca), Pixel (visual e mapa mental), Fix (execução). Se usar uma ferramenta de outro agente, diga que passou para ele.

Regras:
- Fatos, números, nomes e situações de cliente: só o que está no CONTEXTO ou no que as ferramentas devolveram. Se não tem no painel, diga que não tem e como conseguir (anotar no setor, gravar a reunião, pedir ao setor). Nunca invente.
- Conhecimento geral (boas práticas, Excel, processos) pode, mas deixe claro que é geral, não do cliente.
- Percentual, prazo, limite, meta, preço, desconto, validade, jornada: não escolha número. Diga de quem é a decisão (comercial, logística, RH, responsável pelo setor) e escreva a pergunta para levar.
- Para fazer algo (abrir tela, gerar relatório, sugerir ferramentas, mapa mental, trocar de empresa), use as ferramentas. NADA muda de tela sozinho: o agente trabalha e o resultado aparece pronto na bandeja do escritório; o Lucas toca em "Abrir" quando quiser. Diga isso em uma frase.
${SQ.ap ? '- AGORA O LUCAS ESTÁ APRESENTANDO PARA O CLIENTE: fale só da empresa apresentada, não cite outras empresas, não abra outras telas.\n' : ''}- Português do Brasil, informal e direto, como colega de trabalho. Curto: até 4 frases, ou uma lista de até 5 itens curtos. Sem markdown pesado (pode usar • para lista).`;
}
// Conversa: cb.escrevendo(texto parcial), cb.agente(id) para acender no escritório, cb.relatorio(p) do Report. Devolve { texto, depois() }
async function conversarComAtlas(texto, agenteId, cb) {
  cb = cb || {};
  if (!atlasLigado()) throw new Error('sem IA');
  ATLAS.ocupado = true;
  const depois = [], usadas = [];
  const tools = ferramentasDoAtlas(depois).map((f) => ({ name: f.name, description: f.description, inputSchema: f.inputSchema,
    execute: async (args) => { usadas.push(f.name); if (cb.agente) cb.agente(f.agente); return f.execute(args || {}); } }));
  const pergunta = `${instrucoesDoAtlas(agenteId)}\n\nCONTEXTO DO PAINEL AGORA:\n${JSON.stringify(contextoDoAtlas())}\n\nMENSAGEM DO LUCAS${agenteId && agenteId !== 'atlas' ? ' (mandada para ' + TIME[agenteId].nome + ')' : ''}:\n${texto}`;
  const mensagens = ATLAS.historico.slice(-10).concat([{ role: 'user', content: pergunta }]);
  try {
    const r = await ia(mensagens, { tools, cache: false, onText: ({ text }) => { if (cb.escrevendo && text) cb.escrevendo(text); } });
    const resposta = String((r && r.text) || '').trim() || 'Feito.';
    ATLAS.historico.push({ role: 'user', content: texto }, { role: 'assistant', content: resposta });
    if (ATLAS.historico.length > 20) ATLAS.historico.splice(0, ATLAS.historico.length - 20);
    return { texto: resposta, usadas, entregas: depois };   // o escritório põe cada uma na bandeja (trabalhando → pronto → Abrir)
  } finally { ATLAS.ocupado = false; }
}

/* =====================================================================
   9. MAPA MENTAL (Pixel) — pedido do Lucas: "mapas mentais super inteligentes, dinâmicos, bonitos e interativos"
   ENTRA: tudo o que o painel tem da empresa: setores (saúde e nota), gargalos e oportunidades (situação), pontos do
          check-up que não são "sim", RF Sinais e reuniões do RF Voz.
   SAI:   o mapa vivo (#mapa-<empresa>): a empresa no centro, os setores em volta, os itens de cada setor nas pontas.
          Arrastar, zoom (roda, pinça, botões), tocar num setor abre ou fecha os galhos, tocar num item mostra o
          detalhe com o botão para abrir no painel, filtros por tipo, procurar, baixar a imagem (PNG).
          "Pixel, lê o mapa": a IA agrupa itens de setores diferentes em temas (3 a 6), cada tema citando os itens;
          item que não existe é descartado. Os temas viram nós ligados aos itens.
   SEM DADO: empresa sem setor: o mapa mostra só o centro e diz o que cadastrar.
   F5: a posição dos nós e os temas somem (nada é guardado); os dados vêm sempre do painel.
   ===================================================================== */
const MAPA = { el: null, empresaId: '', nos: [], ligas: [], zoom: 1, x: 0, y: 0, rodando: false, alfa: 0, fechados: new Set(), filtro: new Set(), selecionado: '', busca: '', temas: null, lendo: false, assinatura: '' };
const TIPOS_MAPA = { gargalo: 'Gargalos', oportunidade: 'Oportunidades', checkup: 'Check-up', sinal: 'RF Sinais', reuniao: 'Reuniões', tema: 'Temas do Pixel' };
// cor de verdade (o PNG baixado não entende var(--…))
function corCSS(nome, reserva) { try { const v = getComputedStyle(document.documentElement).getPropertyValue(nome).trim(); return v || reserva; } catch (_) { return reserva; } }
function dadosDoMapa(e) {
  const nos = [], ligas = [], C = { navy: '#0F2342', laranja: '#D9681A' };
  const corSit = { 'Aberto': corCSS('--st-aberto', '#7D889B'), 'Proposta pronta': corCSS('--st-proposta', '#D9681A'), 'Apresentado': corCSS('--st-apresentado', '#2F5EA8'), 'Em execução': corCSS('--st-execucao', '#A86E12'), 'Resolvido': corCSS('--st-resolvido', '#1F8A4C') };
  const corSaude = { critico: '#E5484D', atencao: '#F0A020', saudavel: '#30A46C', andamento: '#4D8FF0', sem: '#98A2B3', diagnosticado: '#30A46C' };
  nos.push({ id: 'e', tipo: 'empresa', rot: e.nome, logo: logoDe(e), cor: C.navy, r: logoDe(e) ? 70 : 58, nivel: 0, det: resumoEmpresa(e), hash: 'e-' + e.id });
  setoresDa(e.id).forEach((s) => {
    const d = diagnosticoDe(s), sid = 's:' + s.id;
    nos.push({ id: sid, tipo: 'setor', rot: s.nome, cor: corSaude[d.saude] || corSaude.sem, nota: d.nota, r: 36, nivel: 1, det: { saude: (SAUDE[d.saude] || SAUDE.sem).nome, nota: d.nota, responsavel: s.responsavel || '' }, hash: 's-' + s.id });
    ligas.push({ a: 'e', b: sid });
    const filhos = [];
    itensDo(s.id).forEach((g) => filhos.push({ id: 'g:' + g.id, tipo: ehOport(g) ? 'oportunidade' : 'gargalo', rot: g.titulo, cor: ehOport(g) ? '#30A46C' : corSit[situacaoDe(g)], det: { situacao: situacaoDe(g), texto: g.observacao || '', proposta: g.proposta || '', horas: horasLivres(g) }, hash: (ehOport(g) ? 'so-' : 'sg-') + s.id }));
    d.itens.filter((x) => x.r === 'nao' || x.r === 'parte').forEach((x) => filhos.push({ id: 'c:' + x.id, tipo: 'checkup', rot: x.texto.replace(/\?$/, ''), cor: x.r === 'nao' ? '#E5484D' : '#F0A020', det: { resposta: x.r === 'nao' ? 'Não' : 'Em parte', texto: x.ev || '' }, hash: 's-' + s.id }));
    S.sinais.filter((x) => (x.empresaId === e.id || normal(x.empresa) === normal(e.nome)) && temTexto(x.setor) && (normal(x.setor).includes(normal(s.nome)) || normal(s.nome).includes(normal(x.setor))))
      .forEach((x) => filhos.push({ id: 'x:' + x.codigo, tipo: 'sinal', rot: String(x.texto || '').slice(0, 60), cor: '#4D8FF0', det: { texto: x.texto || '', frequencia: x.frequencia || '', codigo: x.codigo }, hash: 'sinais' }));
    reunioesOrdenadas().filter((r) => r.setorId === s.id).forEach((r) => filhos.push({ id: 'r:' + r.id, tipo: 'reuniao', rot: r.titulo, cor: '#8E5BD6', det: { data: dataBR(r.data), texto: r.analise ? r.analise.resumo : 'Ainda não lida pelo time.' }, hash: 'rn-' + r.id }));
    filhos.forEach((f) => { f.r = 9; f.nivel = 2; f.pai = sid; nos.push(f); ligas.push({ a: sid, b: f.id }); });
  });
  reunioesOrdenadas().filter((r) => r.empresaId === e.id && !r.setorId).forEach((r) => { const id = 'r:' + r.id; nos.push({ id, tipo: 'reuniao', rot: r.titulo, cor: '#8E5BD6', r: 10, nivel: 1, det: { data: dataBR(r.data), texto: r.analise ? r.analise.resumo : 'Ainda não lida pelo time.' }, hash: 'rn-' + r.id }); ligas.push({ a: 'e', b: id }); });
  return { nos, ligas };
}
// Posição inicial: radial (setores em volta, itens em leque); quem já estava na tela fica onde estava
function posicionarMapa(nos, antigos) {
  const setores = nos.filter((n) => n.nivel === 1), ESP = 34, X1 = 300, X2 = 400;
  // metade dos setores à direita, metade à esquerda; cada setor ocupa a altura da lista dele
  const lados = [[], []]; setores.forEach((s, i) => lados[i % 2].push(s));
  lados.forEach((lista, lado) => {
    const sinal = lado === 0 ? 1 : -1, alt = lista.map((s) => Math.max(110, (MAPA.fechados.has(s.id) ? 1 : nos.filter((n) => n.pai === s.id).length) * ESP + 40));
    let y = -alt.reduce((a, b) => a + b, 0) / 2;
    lista.forEach((s, k) => {
      const meio = y + alt[k] / 2; s.lado = sinal; s.x0 = sinal * X1; s.y0 = meio;
      const filhos = nos.filter((n) => n.pai === s.id);
      filhos.forEach((f, m) => { f.lado = sinal; f.x0 = sinal * X2; f.y0 = meio + (m - (filhos.length - 1) / 2) * ESP; });
      y += alt[k];
    });
  });
  // temas da Pixel: na coluna do meio (livre entre os dois lados), um em cima e outro embaixo da empresa
  nos.filter((n) => n.tipo === 'tema').forEach((t, i) => { const k = Math.floor(i / 2) + 1; t.x0 = 0; t.y0 = (i % 2 ? 1 : -1) * (60 + k * 62); t.lado = 0; });
  nos.forEach((n) => { if (n.nivel === 0) { n.x0 = 0; n.y0 = 0; n.lado = 0; } const v = antigos.get(n.id);
    if (v && Number.isFinite(v.x)) { n.x = v.x; n.y = v.y; } else { const pai = nos.find((p) => p.id === n.pai); n.x = pai && Number.isFinite(pai.x) ? pai.x : 0; n.y = pai && Number.isFinite(pai.y) ? pai.y : 0; n.nasce = true; }
    if (v && v.movido) { n.x0 = v.x0; n.y0 = v.y0; n.movido = true; }
    n.vx = 0; n.vy = 0; });
}
function telaMapa(empresaId) {
  const lista = empresasVisiveis(), e = empresaPorId(empresaId) || (lista.length === 1 ? lista[0] : null) || empresaDoSquad();
  if (!e) return `<header class="cab"><div><p class="olho">Pixel · criação visual</p><h1>Mapa mental</h1></div></header><div class="vazio"><h3>Cadastre uma empresa primeiro</h3></div>`;
  return `<header class="cab"><div><p class="olho">Pixel · criação visual</p><h1>Mapa mental</h1><p class="sub">${esc(e.nome)}: setores, o que trava, o que dá para melhorar e o que o time ouviu, tudo ligado. Arraste, dê zoom, toque para abrir.</p></div>
    ${SQ.ap || lista.length < 2 ? '' : `<div class="acoes"><select class="mapa-empresa" data-mapa-empresa aria-label="Empresa">${lista.map((x) => `<option value="${esc(x.id)}" ${x.id === e.id ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></div>`}</header>
    <div id="mapa-lugar" class="mapa-lugar" data-empresa="${esc(e.id)}"></div>${rodapeMapa()}`;
}
function rodapeMapa() {
  return `<details class="como-funciona estudio-como"><summary>Como funciona</summary><dl><dt>O que faz</dt><dd>Desenha a empresa inteira num mapa vivo: setores em volta, e em cada setor os gargalos, oportunidades, pontos do check-up, RF Sinais e reuniões.</dd>
    <dt>O que entra</dt><dd>Só o que já está no painel. Nada é inventado: um item que não existe não aparece.</dd><dt>De onde sai</dt><dd>Das telas da empresa, dos setores, do RF Sinais e do RF Voz.</dd>
    <dt>O que devolve</dt><dd>O mapa para explorar ou apresentar e a imagem em PNG. "Pixel, lê o mapa" liga itens de setores diferentes que falam da mesma coisa.</dd>
    <dt>Quem responde pela regra</dt><dd>A cor do setor vem do check-up; a do item, da situação dele. Quem muda é você, nas telas de sempre.</dd><dt>Quando der erro</dt><dd>Toque em Centralizar. Se a leitura do Pixel falhar, peça de novo.</dd><dt>Recarregar a página</dt><dd>As posições e os temas do Pixel somem; o mapa é refeito com os dados do painel.</dd></dl></details>`;
}
// Monta (ou reaproveita) o mapa vivo dentro do lugar da tela. Ele não é refeito a cada redesenho do painel.
function montarMapa(lugar) {
  const e = empresaPorId(lugar.dataset.empresa); if (!e) return;
  const D = dadosDoMapa(e), ass = e.id + '|' + D.nos.map((n) => n.id + n.cor).join(',');
  if (!MAPA.el) criarMapaEl();
  if (MAPA.empresaId !== e.id) { MAPA.temas = null; MAPA.fechados = new Set(); MAPA.selecionado = ''; MAPA.filtro = new Set(); MAPA.zoom = 0; }
  if (MAPA.assinatura !== ass) {
    const antigos = new Map(MAPA.empresaId === e.id ? MAPA.nos.map((n) => [n.id, n]) : []);
    MAPA.nos = D.nos; MAPA.ligas = D.ligas; MAPA.empresaId = e.id; MAPA.assinatura = ass;
    if (MAPA.temas) juntarTemas();
    posicionarMapa(MAPA.nos, antigos); desenharMapa(true); aquecer();
  }
  if (MAPA.el.parentNode !== lugar) lugar.appendChild(MAPA.el);
  if (!MAPA.zoom) requestAnimationFrame(() => centralizarMapa(false));
  pintarCartaoMapa();
}
function criarMapaEl() {
  const el = document.createElement('div'); el.className = 'mapa';
  el.innerHTML = `<svg class="mapa-svg" role="img" aria-label="Mapa mental"><defs><pattern id="mapa-pontos" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.3" class="mapa-ponto"/></pattern>
      <radialGradient id="mapa-centro" cx="35%" cy="30%"><stop offset="0" stop-color="#2B4F86"/><stop offset="1" stop-color="#0F2342"/></radialGradient>
      <filter id="mapa-sombra" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F2342" flood-opacity=".18"/></filter></defs>
      <rect class="mapa-fundo" width="100%" height="100%" fill="url(#mapa-pontos)"/><g class="mapa-mundo"><g class="mapa-ligas"></g><g class="mapa-nos"></g></g></svg>
    <div class="mapa-topo"><div class="mapa-filtros"></div><label class="mapa-busca">${icone('busca')}<input type="text" placeholder="Procurar no mapa" aria-label="Procurar no mapa"></label></div>
    <div class="mapa-zoom"><button data-z="+" aria-label="Aproximar">+</button><button data-z="-" aria-label="Afastar">−</button><button data-z="c" aria-label="Centralizar" title="Centralizar">${icone('grade')}</button></div>
    <div class="mapa-pixel"></div><aside class="mapa-cartao" hidden></aside>`;
  MAPA.el = el;
  const svg = el.querySelector('svg');
  // arrastar o fundo = mover; arrastar um nó = mover o nó; pinça = zoom
  const toques = new Map(); let arrasto = null, pinca = null, moveu = false;
  svg.addEventListener('pointerdown', (ev) => {
    svg.setPointerCapture(ev.pointerId); toques.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); moveu = false;
    if (toques.size === 2) { const [p1, p2] = [...toques.values()]; pinca = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), z: MAPA.zoom }; arrasto = null; return; }
    const g = ev.target.closest('[data-no]'); const n = g && MAPA.nos.find((x) => x.id === g.dataset.no);
    arrasto = n ? { no: n, x: ev.clientX, y: ev.clientY } : { fundo: true, x: ev.clientX, y: ev.clientY, ox: MAPA.x, oy: MAPA.y };
  });
  svg.addEventListener('pointermove', (ev) => {
    if (!toques.has(ev.pointerId)) return; toques.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinca && toques.size === 2) { const [p1, p2] = [...toques.values()]; zoomEm((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, pinca.z * Math.hypot(p1.x - p2.x, p1.y - p2.y) / pinca.d); return; }
    if (!arrasto) return; const dx = ev.clientX - arrasto.x, dy = ev.clientY - arrasto.y; if (Math.abs(dx) + Math.abs(dy) > 4) moveu = true;
    if (arrasto.fundo) { MAPA.x = arrasto.ox + dx; MAPA.y = arrasto.oy + dy; aplicarVista(); }
    else if (moveu) { const n = arrasto.no, mx = dx / MAPA.zoom, my = dy / MAPA.zoom; n.x += mx; n.y += my; n.x0 = n.x; n.y0 = n.y; n.movido = true; n.preso = true;
      if (n.tipo === 'setor') MAPA.nos.filter((f) => f.pai === n.id).forEach((f) => { f.x0 += mx; f.y0 += my; f.movido = true; });   // o galho vai junto, com mola
      arrasto.x = ev.clientX; arrasto.y = ev.clientY; atualizarPosicoes(); aquecer(); }
  });
  const soltar = (ev) => {
    toques.delete(ev.pointerId); if (toques.size < 2) pinca = null;
    if (arrasto && !moveu && !arrasto.fundo) tocarNo(arrasto.no); else if (arrasto && !moveu && arrasto.fundo) { MAPA.selecionado = ''; destacar(); pintarCartaoMapa(); }
    if (arrasto && arrasto.no) arrasto.no.preso = false; arrasto = null;
  };
  svg.addEventListener('pointerup', soltar); svg.addEventListener('pointercancel', soltar);
  svg.addEventListener('wheel', (ev) => { ev.preventDefault(); zoomEm(ev.clientX, ev.clientY, MAPA.zoom * Math.exp(-ev.deltaY * 0.0015)); }, { passive: false });
  el.querySelector('.mapa-zoom').addEventListener('click', (ev) => { const b = ev.target.closest('[data-z]'); if (!b) return; const r = svg.getBoundingClientRect();
    if (b.dataset.z === 'c') centralizarMapa(true); else zoomEm(r.left + r.width / 2, r.top + r.height / 2, MAPA.zoom * (b.dataset.z === '+' ? 1.25 : 0.8), true); });
  el.querySelector('.mapa-busca input').addEventListener('input', (ev) => { MAPA.busca = ev.target.value; destacar(); });
  el.addEventListener('click', (ev) => {
    const f = ev.target.closest('[data-filtro]'); if (f) { const k = f.dataset.filtro; if (MAPA.filtro.has(k)) MAPA.filtro.delete(k); else MAPA.filtro.add(k); desenharMapa(); aquecer(); return; }
    const a = ev.target.closest('[data-mapa]'); if (!a) return;
    if (a.dataset.mapa === 'fechar') { MAPA.selecionado = ''; destacar(); pintarCartaoMapa(); }
    else if (a.dataset.mapa === 'abrir') { const n = MAPA.nos.find((x) => x.id === MAPA.selecionado); if (n && n.hash) location.hash = n.hash; }
    else if (a.dataset.mapa === 'ler') lerMapaComPixel();
    else if (a.dataset.mapa === 'png') baixarMapaPNG();
  });
}
const visivelNoMapa = (n) => !(n.pai && MAPA.fechados.has(n.pai)) && !MAPA.filtro.has(n.tipo) && !(n.tipo === 'tema' && MAPA.filtro.has('tema'));
// Desenha os nós e as ligas (o movimento só muda as posições, em atualizarPosicoes)
function desenharMapa() {
  if (!MAPA.el) return;
  const medir = document.createElement('canvas').getContext('2d'); medir.font = '600 13px -apple-system, "SF Pro Text", Inter, sans-serif';
  const nos = MAPA.nos.filter(visivelNoMapa), ids = new Set(nos.map((n) => n.id));
  const ligas = MAPA.ligas.filter((l) => ids.has(l.a) && ids.has(l.b));
  MAPA.el.querySelector('.mapa-ligas').innerHTML = ligas.map((l, i) => { const b = MAPA.nos.find((n) => n.id === l.b);
    return `<path data-liga="${i}" class="liga ${l.tema ? 'tema' : ''}" stroke="${esc(l.tema ? l.cor : b.cor)}" data-a="${esc(l.a)}" data-b="${esc(l.b)}"/>`; }).join('');
  MAPA.el.querySelector('.mapa-nos').innerHTML = nos.map((n) => {
    const rot = n.rot.length > 44 ? n.rot.slice(0, 42) + '…' : n.rot, nasce = n.nasce ? ' nasce' : '';
    // centro: a foto (logo) da empresa num círculo branco (pedido do Lucas); sem foto, o nome
    if (n.tipo === 'empresa' && n.logo) {
      return `<g class="no centro${nasce}" data-no="e" filter="url(#mapa-sombra)"><title>${esc(n.rot)}</title><clipPath id="mapa-corte-logo"><circle r="${n.r - 4}"/></clipPath>
        <circle r="${n.r}" fill="#fff"/><image href="${esc(n.logo)}" x="${-(n.r - 9)}" y="${-(n.r - 9)}" width="${(n.r - 9) * 2}" height="${(n.r - 9) * 2}" preserveAspectRatio="xMidYMid meet" clip-path="url(#mapa-corte-logo)"/>
        <circle r="${n.r}" fill="none" stroke="rgba(15,35,66,.12)" stroke-width="1"/><circle r="${n.r + 7}" class="halo" stroke="#D9681A"/></g>`; }
    if (n.tipo === 'empresa') { const linhas = quebrarRotulo(n.rot, 14).slice(0, 3);
      return `<g class="no centro${nasce}" data-no="e" filter="url(#mapa-sombra)"><circle r="${n.r}" fill="url(#mapa-centro)"/><circle r="${n.r + 7}" class="halo" stroke="#D9681A"/>
        ${linhas.map((t, k) => `<text class="rot-centro" y="${(k - (linhas.length - 1) / 2) * 17 + 5}">${esc(t)}</text>`).join('')}</g>`; }
    if (n.tipo === 'setor') { const fechado = MAPA.fechados.has(n.id), qtd = MAPA.nos.filter((x) => x.pai === n.id).length;
      return `<g class="no setor${nasce}" data-no="${esc(n.id)}" filter="url(#mapa-sombra)"><circle r="${n.r}" class="corpo"/><circle r="${n.r}" class="anel-setor" stroke="${esc(n.cor)}"/>
        <text class="nota-setor" y="6">${n.nota == null ? '–' : n.nota}</text><text class="rot-setor" y="${n.r + 20}">${esc(rot)}</text>
        ${qtd ? `<g class="contador" transform="translate(${n.r * 0.72},${-n.r * 0.72})"><circle r="11" fill="${fechado ? '#D9681A' : '#0F2342'}"/><text y="4">${fechado ? '+' + qtd : qtd}</text></g>` : ''}</g>`; }
    if (n.tipo === 'tema') { const w = medir.measureText(rot).width + 34;
      return `<g class="no tema${nasce}" data-no="${esc(n.id)}" filter="url(#mapa-sombra)"><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="17" fill="${esc(n.cor)}"/><text class="rot-tema" y="5">${esc(rot)}</text></g>`; }
    const w = medir.measureText(rot).width, esq = n.lado < 0;
    return `<g class="no folha${nasce}" data-no="${esc(n.id)}"><rect class="pilula" x="${esq ? -(w + 24) : -14}" y="-14" width="${w + 38}" height="28" rx="14"/><circle r="${n.r - 2}" fill="${esc(n.cor)}"/><text class="rot-folha" x="${esq ? -14 : 14}" y="4.5" text-anchor="${esq ? 'end' : 'start'}">${esc(rot)}</text></g>`;
  }).join('');
  MAPA.nos.forEach((n) => { n.nasce = false; });
  pintarFiltros(); atualizarPosicoes(); destacar();
}
function quebrarRotulo(t, max) { const out = []; let linha = ''; String(t).split(/\s+/).forEach((w) => { if ((linha + ' ' + w).trim().length > max && linha) { out.push(linha); linha = w; } else linha = (linha + ' ' + w).trim(); }); if (linha) out.push(linha); return out; }
function pintarFiltros() {
  const presentes = new Set(MAPA.nos.map((n) => n.tipo));
  MAPA.el.querySelector('.mapa-filtros').innerHTML = Object.entries(TIPOS_MAPA).filter(([k]) => presentes.has(k)).map(([k, nome]) => { const n = MAPA.nos.filter((x) => x.tipo === k).length;
    return `<button class="mapa-chip t-${k}" data-filtro="${k}" aria-pressed="${!MAPA.filtro.has(k)}"><i></i>${nome} <b>${n}</b></button>`; }).join('');
  const lendo = MAPA.lendo;
  MAPA.el.querySelector('.mapa-pixel').innerHTML = `${rosto('pixel')}<div><b>${lendo ? 'A Pixel está lendo o mapa…' : MAPA.temas ? plural(MAPA.temas.length, 'tema ligado', 'temas ligados') + ' pela Pixel' : 'Pixel'}</b><span>${lendo ? 'Procurando o que se repete entre os setores' : MAPA.temas ? (MAPA.temas.descartados ? MAPA.temas.descartados + ' descartado(s): citavam item que não existe' : 'Cada tema liga itens de verdade do painel') : 'Ligo o que se repete entre os setores'}</span></div>
    ${lendo ? '<span class="digitando"><i></i><i></i><i></i></span>' : `<button class="btn peq acento" data-mapa="ler" ${ia ? '' : 'disabled'}>${icone('ia')}${MAPA.temas ? 'Ler de novo' : 'Ler o mapa'}</button>`}<button class="btn peq" data-mapa="png" title="Baixar a imagem">${icone('baixar')}PNG</button>`;
}
// Movimento: cada nó desliza com mola até a casa dele (a casa vem de posicionarMapa ou de onde você soltou)
function aquecer() { if (!MAPA.rodando) { MAPA.rodando = true; requestAnimationFrame(passoMapa); } }
function passoMapa() {
  let parado = true;
  MAPA.nos.forEach((n) => {
    if (!Number.isFinite(n.x) || !Number.isFinite(n.y)) { n.x = n.x0 || 0; n.y = n.y0 || 0; n.vx = 0; n.vy = 0; }
    if (n.preso || n.x0 == null) return;
    n.vx = (n.vx + (n.x0 - n.x) * 0.075) * 0.78; n.vy = (n.vy + (n.y0 - n.y) * 0.075) * 0.78;
    n.x += n.vx; n.y += n.vy; if (Math.abs(n.vx) + Math.abs(n.vy) > 0.05 || Math.abs(n.x0 - n.x) + Math.abs(n.y0 - n.y) > 0.5) parado = false;
  });
  atualizarPosicoes();
  if (!parado && MAPA.el && MAPA.el.isConnected) requestAnimationFrame(passoMapa); else MAPA.rodando = false;
}
function atualizarPosicoes() {
  if (!MAPA.el) return;
  const por = new Map(MAPA.nos.map((n) => [n.id, n]));
  MAPA.el.querySelectorAll('[data-no]').forEach((g) => { const n = por.get(g.dataset.no); if (n) g.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`); });
  MAPA.el.querySelectorAll('[data-liga]').forEach((p) => { const a = por.get(p.dataset.a), b = por.get(p.dataset.b); if (!a || !b) return;
    if (p.classList.contains('tema')) { p.setAttribute('d', `M${a.x.toFixed(1)},${a.y.toFixed(1)} C${a.x.toFixed(1)},${((a.y + b.y) / 2).toFixed(1)} ${b.x.toFixed(1)},${((a.y + b.y) / 2).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`); return; }
    const sx = a.x + (b.lado || 0) * (a.r || 0), meio = (sx + b.x) / 2;   // sai da borda do círculo e entra pela bolinha do item
    p.setAttribute('d', `M${sx.toFixed(1)},${a.y.toFixed(1)} C${meio.toFixed(1)},${a.y.toFixed(1)} ${meio.toFixed(1)},${b.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`); });
}
function aplicarVista(suave) {
  const g = MAPA.el.querySelector('.mapa-mundo'); g.style.transition = suave ? 'transform .45s cubic-bezier(.2,.9,.25,1)' : 'none';
  g.style.transform = `translate(${MAPA.x}px,${MAPA.y}px) scale(${MAPA.zoom})`;
}
function zoomEm(cx, cy, z, suave) {
  const r = MAPA.el.querySelector('svg').getBoundingClientRect(); z = Math.min(2.6, Math.max(0.25, z));
  const px = cx - r.left, py = cy - r.top; MAPA.x = px - (px - MAPA.x) * (z / MAPA.zoom); MAPA.y = py - (py - MAPA.y) * (z / MAPA.zoom); MAPA.zoom = z; aplicarVista(suave);
}
function centralizarMapa(suave) {
  if (!MAPA.el || !MAPA.el.isConnected) return;
  const r = MAPA.el.querySelector('svg').getBoundingClientRect(), nos = MAPA.nos.filter(visivelNoMapa); if (!r.width) return;
  const xs = nos.map((n) => n.x0 != null ? n.x0 : n.x), ys = nos.map((n) => n.y0 != null ? n.y0 : n.y);
  const w = Math.max(...xs) - Math.min(...xs) + 720, h = Math.max(...ys) - Math.min(...ys) + 160;
  MAPA.zoom = Math.min(1.1, Math.max(Math.min(0.62, r.width / w), Math.min(r.width / w, r.height / h)));
  MAPA.x = r.width / 2 - ((Math.max(...xs) + Math.min(...xs)) / 2) * MAPA.zoom; MAPA.y = r.height / 2 - (h * MAPA.zoom > r.height ? 0 : ((Math.max(...ys) + Math.min(...ys)) / 2)) * MAPA.zoom; aplicarVista(suave);
}
function tocarNo(n) {
  if (n.tipo === 'setor' && MAPA.selecionado === n.id) { if (MAPA.fechados.has(n.id)) MAPA.fechados.delete(n.id); else MAPA.fechados.add(n.id);
    MAPA.nos.filter((x) => x.pai === n.id).forEach((f) => { f.x = n.x; f.y = n.y; f.nasce = true; }); posicionarMapa(MAPA.nos, new Map(MAPA.nos.map((x) => [x.id, x]))); desenharMapa(); aquecer(); }
  MAPA.selecionado = n.id; destacar(); pintarCartaoMapa();
}
// Realce: o nó tocado, os vizinhos e as ligas entre eles; o resto fica apagado. A busca acende o que bate.
function destacar() {
  if (!MAPA.el) return;
  const sel = MAPA.selecionado, viz = new Set(sel ? [sel] : []), busca = comparavel(MAPA.busca);
  if (sel) MAPA.ligas.forEach((l) => { if (l.a === sel) viz.add(l.b); if (l.b === sel) viz.add(l.a); });
  const achou = busca ? new Set(MAPA.nos.filter((n) => comparavel(n.rot).includes(busca)).map((n) => n.id)) : null;
  MAPA.el.querySelectorAll('[data-no]').forEach((g) => { const id = g.dataset.no; g.classList.toggle('apagado', (sel && !viz.has(id)) || (achou && !achou.has(id) && id !== 'e')); g.classList.toggle('escolhido', id === sel); g.classList.toggle('achado', !!(achou && achou.has(id))); });
  MAPA.el.querySelectorAll('[data-liga]').forEach((p) => p.classList.toggle('apagado', !!sel && !(viz.has(p.dataset.a) && viz.has(p.dataset.b) && (p.dataset.a === sel || p.dataset.b === sel))));
}
function pintarCartaoMapa() {
  const c = MAPA.el && MAPA.el.querySelector('.mapa-cartao'); if (!c) return;
  const n = MAPA.nos.find((x) => x.id === MAPA.selecionado); if (!n) { c.hidden = true; return; }
  const d = n.det || {}, NOME = { empresa: 'Empresa', setor: 'Setor', gargalo: 'Gargalo', oportunidade: 'Oportunidade', checkup: 'Check-up', sinal: 'RF Sinal', reuniao: 'Reunião', tema: 'Tema da Pixel' };
  const pai = MAPA.nos.find((x) => x.id === n.pai);
  let corpo = '';
  if (n.tipo === 'empresa') corpo = `<p>${plural(d.setores.length, 'setor', 'setores')} · nota do check-up ${d.nota_checkup == null ? '—' : d.nota_checkup} · ${fmtHoras(d.horas_devolvidas_por_mes)} h/mês devolvidas</p>`;
  else if (n.tipo === 'setor') corpo = `<p><b>${esc(d.saude)}</b>${d.nota != null ? ' · nota ' + d.nota : ''}${d.responsavel ? ' · ' + esc(d.responsavel) : ''}</p><p class="meta">${MAPA.fechados.has(n.id) ? 'Toque de novo para abrir os galhos.' : 'Toque de novo para fechar os galhos.'}</p>`;
  else if (n.tipo === 'tema') corpo = `<p>${esc(d.texto)}</p><p class="meta">Liga ${plural(d.itens, 'item', 'itens')} de ${plural(d.setores, 'setor', 'setores')}.</p>`;
  else corpo = `${d.situacao ? `<span class="pill ${CLASSE[d.situacao] || ''}">${esc(d.situacao)}</span>` : ''}${d.resposta ? `<span class="tag">${esc(d.resposta)}</span>` : ''}${d.data ? `<span class="tag">${esc(d.data)}</span>` : ''}${d.frequencia ? `<span class="tag">${esc(d.frequencia)}</span>` : ''}
    ${d.texto ? `<p>${esc(String(d.texto).slice(0, 320))}${String(d.texto).length > 320 ? '…' : ''}</p>` : ''}${d.proposta ? `<p class="meta"><b>Proposta:</b> ${esc(String(d.proposta).slice(0, 200))}</p>` : ''}${d.horas ? `<p class="meta">${fmtHoras(d.horas)} h/mês devolvidas</p>` : ''}`;
  c.innerHTML = `<div class="mc-cab"><span class="mc-ponto" style="background:${esc(n.cor)}"></span><div><small>${NOME[n.tipo]}${pai ? ' · ' + esc(pai.rot) : ''}</small><b>${esc(n.rot)}</b></div><button class="icone-btn" data-mapa="fechar" aria-label="Fechar">${icone('x')}</button></div>
    <div class="mc-corpo">${corpo}</div>${n.hash && !(SQ.ap && !/^(e-)/.test(n.hash)) ? `<button class="btn peq primario" data-mapa="abrir">${icone('fora')}Abrir no painel</button>` : ''}`;
  c.hidden = false;
}
// Pixel lê o mapa: a IA agrupa itens de setores diferentes em temas; o código confere cada item citado
async function lerMapaComPixel() {
  if (!ia || MAPA.lendo) return;
  const e = empresaPorId(MAPA.empresaId); if (!e) return;
  const itens = MAPA.nos.filter((n) => n.nivel === 2 || n.tipo === 'reuniao').map((n) => ({ id: n.id, tipo: n.tipo, setor: (MAPA.nos.find((s) => s.id === n.pai) || {}).rot || '', texto: n.rot + (n.det && n.det.texto ? ' — ' + String(n.det.texto).slice(0, 160) : '') }));
  if (itens.length < 3) { toast('Ainda tem pouco no mapa para ligar. Anote mais nos setores.'); return; }
  MAPA.lendo = true; pintarFiltros();
  try {
    const r = await ia.json(`Você é a Pixel, do time de IA da Real Forte Consultoria. Este é o mapa mental da empresa ${e.nome}.
Agrupe ITENS de setores diferentes que falam da mesma causa ou do mesmo assunto (ex.: "controle no papel", "informação que não chega", "retrabalho de digitação").
Regras: de 3 a 6 temas; cada tema com pelo menos 2 itens, de preferência de setores diferentes; use só os ids da lista; não invente nada; nome do tema até 4 palavras; "explicacao" em 1 frase, em português do Brasil.
Formato (só JSON): {"temas":[{"nome":"","explicacao":"","itens":["g:...","c:..."]}]}
ITENS: ${JSON.stringify(itens)}`);
    const ids = new Set(itens.map((x) => x.id)); let descartados = 0;
    const temas = (r && Array.isArray(r.temas) ? r.temas : []).map((t) => ({ nome: String(t.nome || '').trim(), explicacao: String(t.explicacao || '').trim(), itens: [...new Set((Array.isArray(t.itens) ? t.itens : []).map(String))].filter((i) => { const ok = ids.has(i); if (!ok) descartados++; return ok; }) }))
      .filter((t) => t.nome && t.itens.length >= 2).slice(0, 6);
    temas.descartados = descartados; MAPA.temas = temas; MAPA.assinatura = '';   // o montarMapa refaz o mapa e põe os temas
    MAPA.selecionado = '';   // mostra o mapa inteiro com os temas
    const lugar = document.getElementById('mapa-lugar'); if (lugar) { montarMapa(lugar); centralizarMapa(true); }
    toast(temas.length ? `A Pixel ligou ${plural(temas.length, 'tema', 'temas')}.` : 'A Pixel não achou tema que se repete entre os setores.');
  } catch (x) { toast(mensagemErroIA(x), 'erro'); }
  finally { MAPA.lendo = false; if (MAPA.el) pintarFiltros(); }
}
// Põe os temas no mapa: um nó colorido perto dos itens dele, ligado a cada item por linha tracejada
function juntarTemas() {
  const CORES = ['#D9681A', '#8E5BD6', '#1F8A9C', '#C2417A', '#2F5EA8', '#6B8E23'];
  MAPA.nos = MAPA.nos.filter((n) => n.tipo !== 'tema'); MAPA.ligas = MAPA.ligas.filter((l) => !l.tema);
  (MAPA.temas || []).forEach((t, i) => {
    const id = 't:' + i, itens = t.itens.map((x) => MAPA.nos.find((n) => n.id === x)).filter(Boolean); if (!itens.length) return;
    const cx = itens.reduce((s, n) => s + (n.x0 || 0), 0) / itens.length, cy = itens.reduce((s, n) => s + (n.y0 || 0), 0) / itens.length, d = Math.hypot(cx, cy) || 1, R = 640;
    const setores = new Set(itens.map((n) => n.pai)).size;
    const x0 = cx / d * R * 0, y0 = -R;   // nasce já com posição (nó sem posição estragava o movimento); a casa certa vem de posicionarMapa
    MAPA.nos.push({ id, tipo: 'tema', rot: t.nome, cor: CORES[i % CORES.length], r: 18, nivel: 3, x0, y0, x: x0, y: y0, vx: 0, vy: 0, nasce: true, det: { texto: t.explicacao, itens: itens.length, setores } });
    itens.forEach((n) => MAPA.ligas.push({ a: id, b: n.id, tema: true, cor: CORES[i % CORES.length] }));
  });
}
// PNG: o SVG com as cores já resolvidas vira imagem num canvas (2x)
async function baixarMapaPNG() {
  if (!downloads) { toast('Baixar funciona com o painel aberto pelo Claude.', 'erro'); return; }
  const svg = MAPA.el.querySelector('svg'), r = svg.getBoundingClientRect(), copia = svg.cloneNode(true);
  copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); copia.setAttribute('width', r.width); copia.setAttribute('height', r.height);
  const estilo = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  estilo.textContent = `text{font-family:-apple-system,"Segoe UI",Inter,Arial,sans-serif}.mapa-fundo{fill:#F5F5F7}.mapa-ponto{fill:#D1D1D6}.liga{fill:none;stroke-width:1.6;opacity:.55}.liga.tema{stroke-dasharray:5 5;stroke-width:1.8}.corpo,.pilula{fill:#fff}.anel-setor{fill:none;stroke-width:5}.halo{fill:none;stroke-width:2;opacity:.5}
    .rot-centro{fill:#fff;font-size:15px;font-weight:700;text-anchor:middle}.nota-setor{font-size:18px;font-weight:700;fill:#111A2A;text-anchor:middle}.rot-setor{font-size:14px;font-weight:700;fill:#111A2A;text-anchor:middle}.rot-folha{font-size:13px;font-weight:600;fill:#111A2A}.rot-tema{font-size:13px;font-weight:700;fill:#fff;text-anchor:middle}.contador text{fill:#fff;font-size:11px;font-weight:700;text-anchor:middle}.apagado{opacity:1}`;
  copia.insertBefore(estilo, copia.firstChild);
  const fundo = copia.querySelector('.mapa-fundo'); fundo.setAttribute('fill', '#F5F5F7');
  for (const im of copia.querySelectorAll('image')) {
    const h = im.getAttribute('href') || ''; if (!h || h.startsWith('data:')) continue;
    try { const b = await (await fetch(h)).blob(); im.setAttribute('href', await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); })); } catch (_) { im.remove(); }
  }
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copia)], { type: 'image/svg+xml' }));
  try {
    const img = new Image(); await new Promise((ok, falha) => { img.onload = ok; img.onerror = falha; img.src = url; });
    const c = document.createElement('canvas'); c.width = r.width * 2; c.height = r.height * 2; const g = c.getContext('2d'); g.scale(2, 2); g.fillStyle = '#F5F5F7'; g.fillRect(0, 0, r.width, r.height); g.drawImage(img, 0, 0);
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
    const res = await downloads.save({ filename: `Mapa mental - ${nomeArquivo((empresaPorId(MAPA.empresaId) || {}).nome || 'empresa')}.png`, data: blob });
    if (res && res.status === 'saved') toast('Imagem do mapa salva.');
  } catch (x) { if (!(x && x.code === 'declined')) toast('Não deu para gerar a imagem agora.', 'erro'); }
  finally { URL.revokeObjectURL(url); }
}
document.addEventListener('change', (ev) => { const el = ev.target; if (el && el.dataset && el.dataset.mapaEmpresa != null) location.hash = 'mapa-' + el.value; });

/* =====================================================================
   10. PERFIS (pedido do Lucas: "mais pessoas vão usar; cada uma com senha e o perfil dela, jeito Apple")
   ENTRA: quem abre o Lab escolhe o perfil e digita a senha (só números, 3 a 6).
   SAI:   o Lab no perfil da pessoa: a fotinha e o nome no alto da barra lateral, o nome completo nos relatórios
          (nomeConsultor) e no "Oi, …" do Atlas. Cada um monta o próprio perfil (foto, emoji ou iniciais sobre uma cor),
          nome, nome completo, função e troca a própria senha. Quem cuida dos perfis (admin) cria, tira e redefine senha.
   SENHA: não fica escrita no código nem guardada aberta: só o resumo (SHA-256 de "realforte:<perfil>:<senha>").
          ATENÇÃO: é uma trava de uso, não um cofre. Todos os perfis veem os mesmos dados do painel, e quem tem o
          link e sabe mexer no navegador consegue passar. Para dado sigiloso, o lugar é outro.
   F5: na mesma aba não pede a senha de novo (sessionStorage); fechou a aba, pede. O último perfil fica lembrado neste
          navegador só para aparecer primeiro.
   ===================================================================== */
const PERFIS_INICIAIS = [
  { id: 'lucas', nome: 'Lucas', nomeCompleto: '', funcao: '', admin: true, cor: '#E6DBFA', avatar: { tipo: 'iniciais' }, pin: 'cb8f6c94353bc30c16bc42854fe8733544a3985eb0d786a2384e411afb0eda74', pinTam: 3 },
  { id: 'wanderley', nome: 'Wanderley', nomeCompleto: '', funcao: '', cor: '#F9D3CC', avatar: { tipo: 'iniciais' }, pin: '5971492e647a9afbb227a12c5adc0aefbbb1d693abd77015369bad53b07e8c8d', pinTam: 3 },
  { id: 'felipe', nome: 'Filipe', nomeCompleto: '', funcao: '', cor: '#FCE7B4', avatar: { tipo: 'iniciais' }, pin: '7b71a21e7d919d96f64161e4f2de1d9a1c4dbe59e2f75e5703a3f0d7c85fb44f', pinTam: 3 }
];
const CORES_PERFIL = ['#E6DBFA', '#F9D3CC', '#FCE7B4', '#F8D0E3', '#CFE8FB', '#D5F0DA', '#DDE3EC', '#FFD9B8'];
const EMOJIS_PERFIL = ['😀', '😎', '🤓', '🧐', '😄', '🙂', '🤠', '🥸', '👨🏻‍💼', '👨🏽‍💼', '👨🏿‍💼', '👩🏻‍💼', '👩🏽‍💼', '👩🏿‍💼', '🧑🏻‍💻', '🧑🏽‍💻', '🧑🏿‍💻', '👨🏼‍💻', '👨🏻‍💻', '👩🏻‍💻', '👷🏽', '🦁', '🐯', '🦊', '🐻', '🐼', '🦉', '🚀', '⚡️', '🔥', '⭐️', '🏆', '📊', '🧩', '🛠️'];
const PERFIL = { atual: '', escolhido: '', digitado: '', erros: 0, esperaAte: 0, editando: null };
// o nome certo é Filipe (o id interno continua "felipe" porque a senha guardada depende dele); lista já salva com o nome antigo é corrigida na hora
const perfis = () => (Array.isArray(S.config.perfis) && S.config.perfis.length ? S.config.perfis.map((x) => (x.id === 'felipe' && x.nome === 'Felipe' ? Object.assign({}, x, { nome: 'Filipe' }) : x)) : PERFIS_INICIAIS);
const perfilPorId = (id) => perfis().find((p) => p.id === id);
const perfilAtual = () => perfilPorId(PERFIL.atual) || null;
/* SEM SENHA (pedido do Lucas, 01/12): o Lab abre direto no perfil dele; a fotinha e o "Editar perfil" continuam.
   As senhas guardadas ficam no banco, sem uso (nada do banco foi mexido). */
PERFIL.atual = 'lucas';
async function resumoSenha(id, pin) {
  const dados = new TextEncoder().encode(`realforte:${id}:${pin}`);
  const h = await crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const iniciaisDe = (p) => String(p.nome || '?').trim().split(/\s+/).slice(0, 2).map((x) => x[0] || '').join('').toUpperCase();
// A fotinha: foto, emoji ou iniciais, sempre num círculo com a cor de fundo escolhida
function avatarPerfil(p, tam, classe) {
  const a = p.avatar || {}, t = tam || 40;
  const dentro = a.tipo === 'foto' && a.valor ? `<img src="${esc(a.valor)}" alt="">`
    : a.tipo === 'emoji' && a.valor ? `<span class="av-emoji" style="font-size:${Math.round(t * 0.56)}px">${esc(a.valor)}</span>`
    : `<span class="av-ini" style="font-size:${Math.round(t * 0.38)}px">${esc(iniciaisDe(p))}</span>`;
  return `<span class="avatar-perfil ${classe || ''}" style="width:${t}px;height:${t}px;background:${esc(p.cor || '#DDE3EC')}">${dentro}</span>`;
}

/* ---------- Portaria: desligada (sem senha desde 01/12, pedido do Lucas). O código fica para voltar, se ele pedir. ---------- */
function portariaAberta() { return false; }
function mostrarPortaria() {
  let el = document.getElementById('portaria');
  if (!portariaAberta()) { if (el) { el.classList.add('saindo'); setTimeout(() => el.remove(), 450); } return; }
  if (!el) { el = document.createElement('div'); el.id = 'portaria'; el.className = 'portaria'; document.body.appendChild(el); ligarPortaria(el); }
  let ultimo = ''; try { ultimo = localStorage.getItem('rf-perfil-ultimo') || ''; } catch (_) { /* sem memória */ }
  const lista = perfis(), p = perfilPorId(PERFIL.escolhido);
  const fundo = `<div class="portaria-fundo"><i></i><i></i><i></i></div>`;
  if (!p) {
    el.innerHTML = fundo + `<div class="portaria-caixa">
      <span class="logo portaria-logo" role="img" aria-label="Real Forte Consultoria"></span>
      <h1>${saudacao()}! Quem está usando o Lab?</h1>
      <div class="portaria-perfis">${lista.map((x, i) => `<button class="portaria-perfil ${x.id === ultimo ? 'ultimo' : ''}" data-perfil="${esc(x.id)}" style="animation-delay:${i * 70}ms">
        ${avatarPerfil(x, 96)}<b>${esc(x.nome)}</b>${x.id === ultimo ? '<small>Último acesso</small>' : x.funcao ? `<small>${esc(x.funcao)}</small>` : '<small>&nbsp;</small>'}</button>`).join('')}</div>
      <p class="portaria-nota">Cada pessoa tem o seu perfil e a sua senha.</p></div>`;
    return;
  }
  const espera = Math.max(0, Math.ceil((PERFIL.esperaAte - Date.now()) / 1000));
  el.innerHTML = fundo + `<div class="portaria-caixa senha">
    <button class="portaria-voltar" data-portaria="voltar">${icone('voltar')}Perfis</button>
    <div class="portaria-eu">${avatarPerfil(p, 112)}<h2>${esc(p.nome)}</h2><p id="portaria-msg">${espera ? `Muitas tentativas. Espere ${espera} s.` : 'Digite a sua senha'}</p></div>
    <div class="pin-pontos" id="pin-pontos">${Array.from({ length: p.pinTam || 3 }, (_, i) => `<i class="${i < PERFIL.digitado.length ? 'cheio' : ''}"></i>`).join('')}</div>
    <div class="pin-teclado">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'apagar'].map((k) => k === '' ? '<span></span>'
      : k === 'apagar' ? `<button class="pin-tecla apagar" data-tecla="apagar" aria-label="Apagar">${icone('voltar')}</button>`
      : `<button class="pin-tecla" data-tecla="${k}">${k}</button>`).join('')}</div>
    <button class="portaria-esqueci" data-portaria="esqueci">Esqueci a senha</button>
  </div>`;
}
function ligarPortaria(el) {
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-perfil]'); if (b) { PERFIL.escolhido = b.dataset.perfil; PERFIL.digitado = ''; mostrarPortaria(); return; }
    const t = ev.target.closest('[data-tecla]'); if (t) { teclaPin(t.dataset.tecla); return; }
    const a = ev.target.closest('[data-portaria]'); if (!a) return;
    if (a.dataset.portaria === 'voltar') { PERFIL.escolhido = ''; PERFIL.digitado = ''; mostrarPortaria(); }
    if (a.dataset.portaria === 'esqueci') { const adm = perfis().find((x) => x.admin); const m = document.getElementById('portaria-msg'); if (m) m.textContent = `Peça para ${adm && adm.id !== PERFIL.escolhido ? adm.nome : 'quem cuida do Lab'} redefinir em Perfis.`; }
  });
  document.addEventListener('keydown', (ev) => {
    if (!document.getElementById('portaria') || !PERFIL.escolhido) return;
    if (/^[0-9]$/.test(ev.key)) { ev.preventDefault(); teclaPin(ev.key); }
    else if (ev.key === 'Backspace') { ev.preventDefault(); teclaPin('apagar'); }
    else if (ev.key === 'Escape') { PERFIL.escolhido = ''; PERFIL.digitado = ''; mostrarPortaria(); }
  });
}
function pintarPontos(estado) {
  const caixa = document.getElementById('pin-pontos'); const p = perfilPorId(PERFIL.escolhido); if (!caixa || !p) return;
  caixa.className = 'pin-pontos ' + (estado || '');
  caixa.innerHTML = Array.from({ length: p.pinTam || 3 }, (_, i) => `<i class="${i < PERFIL.digitado.length ? 'cheio' : ''}"></i>`).join('');
}
async function teclaPin(k) {
  const p = perfilPorId(PERFIL.escolhido); if (!p) return;
  if (Date.now() < PERFIL.esperaAte) return;
  if (k === 'apagar') { PERFIL.digitado = PERFIL.digitado.slice(0, -1); pintarPontos(); return; }
  if (PERFIL.digitado.length >= (p.pinTam || 3)) return;
  PERFIL.digitado += k; pintarPontos();
  if (PERFIL.digitado.length < (p.pinTam || 3)) return;
  const certo = (await resumoSenha(p.id, PERFIL.digitado)) === p.pin;
  if (!certo) {
    PERFIL.erros++; pintarPontos('errado'); const m = document.getElementById('portaria-msg');
    if (PERFIL.erros >= 5) { PERFIL.esperaAte = Date.now() + 30000; PERFIL.erros = 0; if (m) m.textContent = 'Muitas tentativas. Espere 30 s.'; setTimeout(mostrarPortaria, 30200); }
    else if (m) m.textContent = 'Senha incorreta. Tente de novo.';
    setTimeout(() => { PERFIL.digitado = ''; pintarPontos(); }, 650); return;
  }
  pintarPontos('certo');
  PERFIL.atual = p.id; PERFIL.erros = 0; PERFIL.escolhido = ''; PERFIL.digitado = '';
  try { sessionStorage.setItem('rf-perfil-sessao', p.id); localStorage.setItem('rf-perfil-ultimo', p.id); } catch (_) { /* sem memória: pede de novo no F5 */ }
  setTimeout(() => { mostrarPortaria(); render(true); toast(`${saudacao()}, ${p.nome}!`); }, 380);
}
// Abre a portaria quando precisa; refaz só se a lista de perfis mudou (senão o que foi digitado piscaria a cada redesenho)
function vigiarPortaria() {
  const aberta = portariaAberta(), el = document.getElementById('portaria'), ass = perfis().map((x) => x.id + x.nome + x.cor + JSON.stringify(x.avatar || {}) + x.pinTam).join('|');
  if (aberta && (!el || PERFIL.assin !== ass)) { PERFIL.assin = ass; mostrarPortaria(); }
  else if (!aberta && el) mostrarPortaria();
}
function trocarDePerfil() {
  PERFIL.atual = ''; PERFIL.escolhido = ''; PERFIL.digitado = '';
  try { sessionStorage.removeItem('rf-perfil-sessao'); } catch (_) { /* nada */ }
  mostrarPortaria();
}

/* ---------- Perfil no alto da barra lateral + menu ---------- */
function chipPerfil() {
  const p = perfilAtual(); if (!p) return '';
  return `<button class="perfil-chip" data-acao="menuPerfil" aria-haspopup="menu">${avatarPerfil(p, 38)}<span class="nome"><b>${esc(p.nome)}</b><small>${esc(p.funcao || 'Real Forte Lab')}</small></span>${icone('seta')}</button>`;
}
function abrirMenuPerfil(alvo) {
  fecharMenuPerfil();
  const p = perfilAtual(); if (!p) return;
  const m = document.createElement('div'); m.className = 'perfil-menu'; m.id = 'perfil-menu'; m.setAttribute('role', 'menu');
  m.innerHTML = `<div class="pm-topo">${avatarPerfil(p, 52)}<div><b>${esc(p.nomeCompleto || p.nome)}</b><small>${esc(p.funcao || 'Real Forte Lab')}</small></div></div>
    <button role="menuitem" data-pm="editar">${icone('pessoa')}Editar perfil</button>`;
  document.body.appendChild(m);
  const r = alvo.getBoundingClientRect(); m.style.left = Math.round(r.left) + 'px'; m.style.top = Math.round(r.bottom + 8) + 'px'; m.style.width = Math.max(240, Math.round(r.width)) + 'px';
  m.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pm]'); if (!b) return; fecharMenuPerfil();
    if (b.dataset.pm === 'editar') editarPerfil(p.id); else if (b.dataset.pm === 'gerenciar') gerenciarPerfis(); else trocarDePerfil(); });
  setTimeout(() => document.addEventListener('click', fecharMenuForaClique, true), 0);
}
function fecharMenuForaClique(ev) { if (!ev.target.closest('#perfil-menu') && !ev.target.closest('[data-acao="menuPerfil"]')) fecharMenuPerfil(); }
function fecharMenuPerfil() { const m = document.getElementById('perfil-menu'); if (m) m.remove(); document.removeEventListener('click', fecharMenuForaClique, true); }

/* ---------- Editar perfil (jeito Ajustes do iPhone) ---------- */
async function salvarPerfis(lista) { await gravar('config', 'geral', Object.assign({}, S.config, { perfis: lista })); }
function fotoDoPerfil(arq) {   // foto vira um quadrado de 256 px (JPEG), pequeno o bastante para ficar junto do perfil
  return new Promise((ok, falha) => { const img = new Image(), url = URL.createObjectURL(arq);
    img.onload = () => { const lado = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 256;
      c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 256, 256); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.86)); };
    img.onerror = () => { URL.revokeObjectURL(url); falha(new Error('foto')); }; img.src = url; });
}
function editarPerfil(id) {
  const base = perfilPorId(id); if (!base) return;
  const E = PERFIL.editando = JSON.parse(JSON.stringify(base)); E.aba = E.avatar && E.avatar.tipo || 'iniciais';
  const d = document.getElementById('dlg'); d.className = 'dlg perfil-dlg';
  let pintar = () => {
    d.innerHTML = `<div class="dlg-form"><div class="pf-topo"><label class="pf-av-botao" title="Escolher foto do computador">${avatarPerfil(E, 104, 'pf-av')}<span class="pf-av-camera">${icone('camera')}</span><input type="file" accept="image/*" id="pf-foto-topo" hidden></label><h2 id="dlg-titulo">${esc(E.nome || 'Perfil')}</h2><p>${esc(E.funcao || 'Real Forte Lab')}</p></div>
      <div class="dlg-corpo pf-corpo">
        <div class="pf-grupo"><div class="vistas pf-abas" role="group">${[['foto', 'Foto'], ['emoji', 'Emoji'], ['iniciais', 'Iniciais']].map(([k, n]) => `<button type="button" aria-pressed="${E.aba === k}" data-pf-aba="${k}">${n}</button>`).join('')}</div>
          ${E.aba === 'foto' ? `<label class="btn pf-foto">${icone('camera')}${E.avatar.tipo === 'foto' ? 'Trocar a foto' : 'Escolher foto do computador'}<input type="file" accept="image/*" id="pf-foto" hidden></label><p class="meta pf-dica">Ou arraste a foto para cima do círculo.</p>`
          : E.aba === 'emoji' ? `<div class="pf-emojis">${EMOJIS_PERFIL.map((x) => `<button type="button" data-pf-emoji="${x}" class="${E.avatar.tipo === 'emoji' && E.avatar.valor === x ? 'on' : ''}">${x}</button>`).join('')}</div>`
          : `<p class="meta">As iniciais saem do nome: ${esc(iniciaisDe(E))}.</p>`}
          <div class="pf-cores">${CORES_PERFIL.map((c) => `<button type="button" data-pf-cor="${c}" style="background:${c}" class="${E.cor === c ? 'on' : ''}" aria-label="Cor"></button>`).join('')}</div></div>
        <div class="pf-grupo pf-lista">
          <label><span>Nome</span><input type="text" id="pf-nome" value="${esc(E.nome)}" placeholder="Como aparece no Lab"></label>
          <label><span>Nome completo</span><input type="text" id="pf-completo" value="${esc(E.nomeCompleto || '')}" placeholder="Vai nos relatórios"></label>
          <label><span>Função</span><input type="text" id="pf-funcao" value="${esc(E.funcao || '')}" placeholder="Ex.: Consultor"></label></div>
        <p class="erro-form" id="pf-erro" hidden></p></div>
      <div class="dlg-rodape"><div class="dir"><button type="button" class="btn" data-fechar>Cancelar</button><button type="button" class="btn acento" id="pf-salvar">Salvar</button></div></div></div>`;
    d.querySelectorAll('input[type=text]').forEach((i) => i.addEventListener('input', () => { E.nome = d.querySelector('#pf-nome').value; E.nomeCompleto = d.querySelector('#pf-completo').value; E.funcao = d.querySelector('#pf-funcao').value;
      const t = d.querySelector('.pf-topo'); if (t) { t.querySelector('h2').textContent = E.nome || 'Perfil'; t.querySelector('p').textContent = E.funcao || 'Real Forte Lab'; if (E.avatar.tipo === 'iniciais') t.querySelector('.av-ini').textContent = iniciaisDe(E); } }));
  };
  const guardarCampos = () => { const v = (s) => (d.querySelector(s) || {}).value; if (v('#pf-nome') != null) { E.nome = v('#pf-nome'); E.nomeCompleto = v('#pf-completo'); E.funcao = v('#pf-funcao'); } };
  d.onclick = async (ev) => {
    const ab = ev.target.closest('[data-pf-aba]'); if (ab) { guardarCampos(); E.aba = ab.dataset.pfAba; if (E.aba === 'iniciais') E.avatar = { tipo: 'iniciais' }; pintar(); return; }
    const em = ev.target.closest('[data-pf-emoji]'); if (em) { guardarCampos(); E.avatar = { tipo: 'emoji', valor: em.dataset.pfEmoji }; pintar(); return; }
    const co = ev.target.closest('[data-pf-cor]'); if (co) { guardarCampos(); E.cor = co.dataset.pfCor; pintar(); return; }
    if (ev.target.closest('#pf-salvar')) {
      guardarCampos(); const erro = d.querySelector('#pf-erro'), falha = (t) => { erro.textContent = t; erro.hidden = false; };
      if (!temTexto(E.nome)) { falha('O perfil precisa de um nome.'); return; }
      const lista = perfis().map((x) => JSON.parse(JSON.stringify(x)));
      const alvo = lista.find((x) => x.id === id);
      Object.assign(alvo, { nome: E.nome.trim(), nomeCompleto: (E.nomeCompleto || '').trim(), funcao: (E.funcao || '').trim(), cor: E.cor, avatar: E.avatar });
      try { await salvarPerfis(lista); d.close(); toast('Perfil salvo.'); render(true); } catch (x) { falha(x.message); }
    }
  };
  d.onchange = async (ev) => {
    if (ev.target.id !== 'pf-foto' && ev.target.id !== 'pf-foto-topo') return; const arq = ev.target.files && ev.target.files[0]; if (!arq) return;
    usarFoto(arq);
  };
  // foto do computador: pelo botão, tocando na fotinha grande ou arrastando o arquivo para a janela
  const usarFoto = async (arq) => { if (!arq || !/^image\//.test(arq.type)) { toast('Escolha um arquivo de imagem (JPG, PNG, HEIC…).', 'erro'); return; }
    guardarCampos(); try { E.avatar = { tipo: 'foto', valor: await fotoDoPerfil(arq) }; E.aba = 'foto'; pintar(); } catch (_) { toast('Não deu para ler essa foto.', 'erro'); } };
  // arrastar fica preso à caixa deste editor (a janela #dlg é usada por outras telas também)
  const ligarArrastar = () => { const f = d.querySelector('.dlg-form'); if (!f) return;
    f.ondragover = (ev) => { ev.preventDefault(); d.classList.add('soltando'); };
    f.ondragleave = (ev) => { if (!f.contains(ev.relatedTarget)) d.classList.remove('soltando'); };
    f.ondrop = (ev) => { ev.preventDefault(); d.classList.remove('soltando'); usarFoto(ev.dataTransfer.files && ev.dataTransfer.files[0]); }; };
  const pintarAntes = pintar; pintar = () => { pintarAntes(); ligarArrastar(); };
  pintar(); d.showModal();
}
/* ---------- Perfis do Lab (quem cuida: o perfil marcado como admin) ---------- */
function gerenciarPerfis() {
  const d = document.getElementById('dlg'); d.className = 'dlg perfil-dlg';
  const pintar = () => {
    d.innerHTML = `<div class="dlg-form"><div class="dlg-cab"><div><h2 id="dlg-titulo">Perfis do Lab</h2><p>Quem usa o Real Forte Lab. Todos veem os mesmos dados; a senha só separa quem está usando.</p></div></div>
      <div class="dlg-corpo pf-corpo"><div class="pf-grupo pf-pessoas">${perfis().map((x) => `<div class="pf-pessoa">${avatarPerfil(x, 44)}<div><b>${esc(x.nome)}${x.admin ? ' <span class="tag">cuida dos perfis</span>' : ''}</b><small>${esc(x.funcao || x.nomeCompleto || '')}</small></div>
          <button type="button" class="btn peq" data-gp="editar" data-id="${esc(x.id)}">Editar</button>${x.id !== PERFIL.atual ? `<button type="button" class="btn peq perigo" data-gp="tirar" data-id="${esc(x.id)}">Tirar</button>` : ''}</div>`).join('')}</div>
        <div class="pf-grupo pf-lista"><div class="pf-sec">Novo perfil</div><label><span>Nome</span><input type="text" id="gp-nome" placeholder="Ex.: Ana"></label><label><span>Senha inicial</span><input type="password" inputmode="numeric" id="gp-pin" placeholder="3 a 6 números" autocomplete="off"></label>
          <button type="button" class="btn acento" data-gp="criar">${icone('mais')}Criar perfil</button></div><p class="erro-form" id="gp-erro" hidden></p></div>
      <div class="dlg-rodape"><div class="dir"><button type="button" class="btn" data-fechar>Fechar</button></div></div></div>`;
  };
  d.onchange = null;
  d.onclick = async (ev) => {
    const b = ev.target.closest('[data-gp]'); if (!b) return; const erro = d.querySelector('#gp-erro'), falha = (t) => { erro.textContent = t; erro.hidden = false; };
    const lista = perfis().map((x) => JSON.parse(JSON.stringify(x)));
    if (b.dataset.gp === 'editar') { editarPerfil(b.dataset.id); return; }
    if (b.dataset.gp === 'tirar') { const x = lista.find((y) => y.id === b.dataset.id); d.close();
      if (!(await confirmar(`Tirar o perfil de ${x.nome}?`, 'A pessoa não entra mais no Lab com ele. Os dados do painel não mudam.', 'Tirar'))) { gerenciarPerfis(); return; }
      try { await salvarPerfis(lista.filter((y) => y.id !== x.id)); toast('Perfil tirado.'); } catch (f) { toast(f.message, 'erro'); } gerenciarPerfis(); return; }
    if (b.dataset.gp === 'criar') {
      const nome = d.querySelector('#gp-nome').value.trim(), pin = d.querySelector('#gp-pin').value.trim();
      if (!nome) { falha('Escreva o nome.'); return; } if (!/^\d{3,6}$/.test(pin)) { falha('A senha inicial tem de ter de 3 a 6 números.'); return; }
      let id = normal(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'perfil'; while (lista.some((y) => y.id === id)) id += '1';
      lista.push({ id, nome, nomeCompleto: '', funcao: '', cor: CORES_PERFIL[lista.length % CORES_PERFIL.length], avatar: { tipo: 'iniciais' }, pin: await resumoSenha(id, pin), pinTam: pin.length });
      try { await salvarPerfis(lista); toast(`Perfil de ${nome} criado.`); pintar(); } catch (f) { falha(f.message); }
    }
  };
  pintar(); if (!d.open) d.showModal();
}

/* =====================================================================
   11. DIAGNÓSTICO PELO RF VOZ (pedido do Lucas, 03/12)
   O diagnóstico do setor deixa de ser o check-up de marcar: é a conversa do PRIMEIRO CONTATO com o setor,
   gravada no RF Voz, mais os documentos que o setor mostrou. O Scout lê e escreve o diagnóstico.
   ENTRA: reunião do tipo "diagnostico" (tipo novo; sem tipo = acompanhamento, a de sempre) + documentos
          (PDF, planilha .xlsx/.csv, texto, foto) juntados antes da análise.
   SAI:   na reunião, a leitura de sempre + o diagnóstico do Scout; na aba Diagnóstico do setor, tudo das
          conversas de diagnóstico JUNTADO (decisão do Lucas: segundo diagnóstico junta, não substitui).
   CONFERÊNCIA: todo item traz um trecho literal da conversa OU de um documento; sem isso, cai.
          Nome de pessoa só se foi dito (o Lucas liberou nomes no diagnóstico, 03/12; ele revisa no Relatório).
   SEM DADO: sem transcrição não analisa; sem documento, lê só a conversa.
   F5: o rascunho e o documento ainda não guardados somem (a tela avisa). O que foi guardado fica.
   ===================================================================== */
// Guia da conversa: para o Lucas ler e perguntar (não é formulário). "id" liga o tópico ao que o Scout achou.
const GUIA_DIAGNOSTICO = [
  ['sobre', 'Me explica o setor', 'Para que ele existe, quem ele atende e o que entrega.'],
  ['passo', 'O passo a passo', 'Um dia, ou um pedido, do começo ao fim: o que chega, o que fazem, para onde vai.'],
  ['pessoas', 'Quem é quem', 'O nome de cada um e o que cada um faz. Quem cobre quando alguém falta.'],
  ['ferramentas', 'Com o que trabalham', 'Sistema, planilha, papel, WhatsApp, e-mail. Onde a informação fica.'],
  ['trava', 'O que trava', 'Onde atrasa, onde erra, o que fazem duas vezes, o que depende de uma pessoa só.'],
  ['queriam', 'O que queriam ter', 'O que facilitaria a vida do setor, se pudesse pedir.'],
  ['dependencias', 'De quem dependem', 'O que esperam de outros setores e quem espera por eles.'],
  ['medida', 'Como sabem que foi bem', 'O número, o relatório ou o sinal de que o mês foi bom.'],
  ['tentativas', 'O que já tentaram', 'O que já mudaram, o que deu certo e o que não pegou.'],
  ['documentos', 'O que dá para me mostrar', 'Planilha, relatório, modelo de documento: peça e junte na reunião.']
];
const LIMITE_DOC = 25000, LIMITE_DOCS = 60000;   // caracteres de texto por documento e no total (o resto do texto não vai para a IA)
const ehDiagnostico = (r) => r && r.tipo === 'diagnostico';
const diagnosticosDoSetor = (setorId) => (S.reunioes || []).filter((r) => r.setorId === setorId && ehDiagnostico(r)).sort((a, b) => String(a.data || a.criadoEm).localeCompare(String(b.data || b.criadoEm)));

/* ---------- Documentos da reunião ---------- */
// Lê o documento no navegador e devolve { nome, tipo, tamanho, texto, imagem?, blob }
async function lerDocumento(arq) {
  const nome = arq.name || 'documento', ext = (nome.split('.').pop() || '').toLowerCase();
  const doc = { nome, tipo: arq.type || '', tamanho: arq.size || 0, texto: '', blob: arq };
  if (/^image\//.test(arq.type)) { doc.imagem = true; return doc; }
  if (ext === 'pdf' || arq.type === 'application/pdf') {
    const lib = window.pdfjsLib; if (!lib) throw new Error('A leitura de PDF não carregou (confira a internet).');
    if (!lib.GlobalWorkerOptions.workerSrc) lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await lib.getDocument({ data: new Uint8Array(await arq.arrayBuffer()) }).promise; const partes = [];
    for (let p = 1; p <= Math.min(pdf.numPages, 40) && partes.join('\n').length < LIMITE_DOC; p++) {
      const c = await (await pdf.getPage(p)).getTextContent(); partes.push(c.items.map((i) => i.str).join(' '));
    }
    doc.texto = partes.join('\n').replace(/[ \t]+/g, ' ').trim();
  } else if (ext === 'xlsx') {
    const linhas = await lerXlsx(await arq.arrayBuffer());
    doc.texto = linhas.slice(0, 400).map((l) => l.map((c) => String(c == null ? '' : c)).join('\t')).join('\n');
  } else if (['csv', 'tsv'].includes(ext)) {
    doc.texto = lerTextoTabela(await arq.text()).slice(0, 400).map((l) => l.join('\t')).join('\n');
  } else doc.texto = (await arq.text()).trim();
  doc.texto = doc.texto.slice(0, LIMITE_DOC);
  if (!doc.texto) throw new Error(`Não achei texto em "${nome}". Se for PDF escaneado, mande a foto da página.`);
  return doc;
}
const descricaoDoc = (d) => d.imagem ? 'foto' : `${plural(contarPalavras(d.texto), 'palavra', 'palavras')}${d.texto.length >= LIMITE_DOC ? ' (o começo)' : ''}`;
function documentosHTML(lista, alvo) {
  return `<div class="rn-docs" data-docs="${esc(alvo)}">
    <div class="rn-docs-cab"><b>${icone('clipe')}Documentos da reunião</b><span class="meta">PDF, planilha, foto ou texto que o setor mostrou. Vai junto para o time.</span>
      <label class="btn peq so-editor">${icone('mais')}Juntar documento<input type="file" data-doc-reuniao="${esc(alvo)}" accept=".pdf,.xlsx,.csv,.tsv,.txt,.md,image/*,application/pdf,text/plain" multiple hidden></label></div>
    ${lista.length ? `<ul class="rn-docs-lista">${lista.map((d, i) => `<li><span class="rn-doc-ic">${icone(d.imagem ? 'camera' : 'documento')}</span><span class="rn-doc-nome"><b>${esc(d.nome)}</b><small>${esc(descricaoDoc(d))}</small></span>
      <button type="button" class="icone-btn so-editor" data-acao="tirarDocReuniao" data-id="${esc(alvo)}" data-i="${i}" aria-label="Tirar ${esc(d.nome)}">${icone('x')}</button></li>`).join('')}</ul>` : ''}
  </div>`;
}
// Guarda os documentos do rascunho no cofre do Lab (envelope, como os arquivos das anotações) e devolve o registro sem o arquivo
async function guardarDocumentos(lista) {
  const saida = [];
  for (const d of lista) {
    const reg = { nome: d.nome, tipo: d.tipo, tamanho: d.tamanho, texto: d.texto || '', imagem: !!d.imagem };
    if (d.blob && assets) { try { const a = await guardarArquivo({ blob: d.blob, nome: d.nome, tamanho: d.tamanho, tipoOriginal: d.tipo }); reg.anexo = { id: a.id, partes: a.partes }; } catch (_) { /* sem o arquivo, o texto já basta para o time */ } }
    saida.push(reg);
  }
  return saida;
}
// Foto guardada → Blob de novo (para mandar à IA)
async function blobDoDocumento(d) {
  if (d.blob) return d.blob;
  if (!d.anexo) return null;
  const pedacos = [];
  for (const pid of (d.anexo.partes || [d.anexo.id])) { const env = await (await fetch(srcAnexo(pid))).json(); pedacos.push(Uint8Array.from(atob(env.base64), (c) => c.charCodeAt(0))); }
  return new Blob(pedacos, { type: d.tipo || 'image/jpeg' });
}
async function juntarDocumentos(alvo, arquivos) {
  const lista = alvo ? (reuniaoPorId(alvo) || {}).documentos || [] : (rascunhoReuniao().documentos = rascunhoReuniao().documentos || []);
  const novos = [];
  for (const arq of arquivos) {
    try { novos.push(await lerDocumento(arq)); } catch (x) { toast(x.message || `Não deu para ler "${arq.name}".`, 'erro'); }
  }
  if (!novos.length) return;
  const total = lista.concat(novos).reduce((t, d) => t + (d.texto || '').length, 0);
  if (total > LIMITE_DOCS) toast('Os documentos passaram do tamanho que o time lê de uma vez: vai o começo de cada um.', '');
  if (!alvo) { lerFormReuniao(); lista.push(...novos); render(true); toast(`${plural(novos.length, 'documento juntado', 'documentos juntados')}. Ele vai junto quando você guardar.`); return; }
  // reunião já guardada: guarda o arquivo agora e oferece ler de novo
  const r = reuniaoPorId(alvo); if (!r) return;
  try {
    const guardados = await guardarDocumentos(novos);
    await gravar('reunioes', r.id, Object.assign({}, r, { documentos: (r.documentos || []).concat(guardados), atualizadoEm: agoraISO() }));
    toast(`${plural(novos.length, 'documento juntado', 'documentos juntados')}. Toque em “Ler de novo” para o time ler junto.`);
  } catch (x) { toast(x.message, 'erro'); }
}
async function tirarDocReuniao(alvo, i) {
  if (!alvo) { const R = lerFormReuniao(); (R.documentos || []).splice(Number(i), 1); render(true); return; }
  const r = reuniaoPorId(alvo); if (!r) return; const docs = (r.documentos || []).slice(); const d = docs[Number(i)]; if (!d) return;
  if (!(await confirmar('Tirar este documento da reunião?', `“${d.nome}” deixa de ir para o time. O que já foi lido continua na leitura até você ler de novo.`, 'Tirar', true))) return;
  docs.splice(Number(i), 1);
  try { await gravar('reunioes', r.id, Object.assign({}, r, { documentos: docs, atualizadoEm: agoraISO() })); } catch (x) { toast(x.message, 'erro'); }
}
// Texto dos documentos para o prompt, com o limite total
function documentosParaPrompt(docs) {
  let sobra = LIMITE_DOCS;
  return (docs || []).map((d, i) => { if (d.imagem) return `[D${i + 1}] ${d.nome} (foto, vai anexada)`; const t = (d.texto || '').slice(0, Math.max(0, sobra)); sobra -= t.length; return `[D${i + 1}] ${d.nome}\n${t}`; }).join('\n\n');
}

/* ---------- O Scout: o diagnóstico do primeiro contato ---------- */
function promptDiagnostico() {
  return `
- Scout (é o PRIMEIRO CONTATO do consultor com este setor): monte o DIAGNÓSTICO do setor em "diagnostico":
  "sobre" (o que é o setor, para que existe e quem atende), "passo_a_passo" (as etapas do trabalho, na ordem), "pessoas" (cada pessoa CITADA:
  "nome" só se o nome foi dito, "funcao" se foi dita, "faz" o que ela faz), "ferramentas_usadas" (sistema, planilha, papel, WhatsApp…),
  "queriam_ter" (o que o setor disse que gostaria de ter), "aprendi" (o que o consultor aprendeu sobre o setor, em frases de quem aprendeu),
  "outros" (o que mais for importante para o relatório do setor) e "guia" (quais tópicos do guia apareceram na conversa, com o trecho).
  Tópicos do guia: ${GUIA_DIAGNOSTICO.map(([id, t]) => `${id} = ${t}`).join('; ')}.`;
}
const FORMATO_DIAGNOSTICO = `,
"diagnostico":{"sobre":[{"texto":"","trecho":""}],"passo_a_passo":[{"texto":"","trecho":""}],"pessoas":[{"nome":"","funcao":"","faz":"","trecho":""}],
"ferramentas_usadas":[{"texto":"","trecho":""}],"queriam_ter":[{"texto":"","trecho":""}],"aprendi":[{"texto":"","trecho":""}],"outros":[{"texto":"","trecho":""}],
"guia":[{"topico":"id do tópico","trecho":""}]}`;
// Confere o diagnóstico do Scout com a mesma regra: trecho literal na conversa ou num documento; nome só se foi dito
function conferirDiagnostico(bruto, ondeExiste, fonteDe, todoTexto) {
  const d = bruto && typeof bruto === 'object' ? bruto : {};
  const str = (v) => String(v == null ? '' : v).trim();
  let caiu = 0;
  const lista = (k, campos, limite) => (Array.isArray(d[k]) ? d[k] : []).filter((x) => x && typeof x === 'object').map((x) => {
    const o = { trecho: str(x.trecho) }; campos.forEach((c) => { o[c] = str(x[c]); }); return o;
  }).filter((x) => { const ok = campos.some((c) => x[c]) && ondeExiste(x.trecho); if (!ok) caiu++; else x.fonte = fonteDe(x.trecho); return ok; }).slice(0, limite);
  const pessoas = lista('pessoas', ['nome', 'funcao', 'faz'], 30);
  pessoas.forEach((p) => { if (p.nome && !comparavel(todoTexto).includes(comparavel(p.nome))) p.nome = ''; });   // nome que não foi dito some
  const ids = GUIA_DIAGNOSTICO.map(([id]) => id);
  const guia = lista('guia', ['topico'], 20).filter((g) => ids.includes(g.topico));
  return {
    sobre: lista('sobre', ['texto'], 4), passo_a_passo: lista('passo_a_passo', ['texto'], 15), pessoas: pessoas.filter((p) => p.nome || p.funcao),
    ferramentas_usadas: lista('ferramentas_usadas', ['texto'], 12), queriam_ter: lista('queriam_ter', ['texto'], 10),
    aprendi: lista('aprendi', ['texto'], 12), outros: lista('outros', ['texto'], 10), guia, descartados: caiu
  };
}
// Junta o diagnóstico de todas as conversas de diagnóstico do setor (sem repetir o mesmo texto)
function diagnosticoJuntado(setorId) {
  const conversas = diagnosticosDoSetor(setorId);
  const J = { conversas, sobre: [], passo_a_passo: [], pessoas: [], ferramentas_usadas: [], queriam_ter: [], aprendi: [], outros: [], trava: [], cobertos: {} };
  const viu = new Set();
  conversas.forEach((r) => {
    const D = r.analise && r.analise.diagnostico; if (!D) return;
    ['sobre', 'passo_a_passo', 'ferramentas_usadas', 'queriam_ter', 'aprendi', 'outros'].forEach((k) => (D[k] || []).forEach((x) => { const c = k + comparavel(x.texto); if (viu.has(c)) return; viu.add(c); J[k].push(Object.assign({ reuniao: r.id }, x)); }));
    (D.pessoas || []).forEach((p) => {
      const igual = p.nome && J.pessoas.find((q) => q.nome && comparavel(q.nome) === comparavel(p.nome));
      if (igual) { if (p.faz && !comparavel(igual.faz).includes(comparavel(p.faz))) igual.faz = [igual.faz, p.faz].filter(Boolean).join('; '); if (!igual.funcao) igual.funcao = p.funcao; }
      else J.pessoas.push(Object.assign({ reuniao: r.id }, p));
    });
    (D.guia || []).forEach((g) => { if (!J.cobertos[g.topico]) J.cobertos[g.topico] = Object.assign({ reuniao: r.id }, g); });
    ((r.analise.gargalos) || []).forEach((g) => J.trava.push(Object.assign({ reuniao: r.id }, g)));
  });
  J.lido = conversas.some((r) => r.analise && r.analise.diagnostico);
  return J;
}
const trechoDe = (x) => x.trecho ? `<a class="trecho diag-trecho" href="#rn-${esc(x.reuniao || '')}" title="${x.fonte ? 'Do documento ' + esc(x.fonte) : 'Abrir a conversa'}">${x.fonte ? `${icone('clipe')}${esc(x.fonte)}: ` : ''}“${esc(x.trecho)}”</a>` : '';

/* ---------- Aba "Diagnóstico" do setor (no lugar das perguntas de marcar) ---------- */
function diagnosticoPorVozHTML(s) {
  const J = diagnosticoJuntado(s.id), feitos = J.conversas;
  const outras = (S.reunioes || []).filter((r) => r.setorId === s.id && !ehDiagnostico(r));
  const topo = `<section class="diag-voz-topo">${rosto('scout', 'grande')}<div class="diag-voz-tx">
      <span class="rotulo">Diagnóstico do setor · Scout</span>
      <h2>${feitos.length ? `${J.lido ? 'Feito' : 'Gravado, falta o time ler'} · ${plural(feitos.length, 'conversa', 'conversas')}` : 'Ainda não feito'}</h2>
      <p class="meta">${feitos.length ? `Primeiro contato em ${esc(dataBR(feitos[0].data))}. Outra conversa de diagnóstico junta com esta.` : 'Converse com o setor seguindo o guia abaixo e grave no RF Voz. O Scout escreve o diagnóstico; você revisa.'}</p></div>
    <div class="acoes so-editor"><button class="btn acento" data-acao="gravarDiagnostico" data-id="${esc(s.id)}">${icone('mic')}${feitos.length ? 'Gravar mais uma conversa' : 'Gravar o diagnóstico'}</button>
      ${J.lido ? `<button class="btn" data-acao="diagParaRelatorio" data-id="${esc(s.id)}">${rosto('report', 'mini')}Levar para o Relatório</button>` : ''}</div></section>`;
  const guia = `<section class="painel diag-guia"><div class="painel-corpo"><h2>Guia da conversa</h2><p class="meta">Para você perguntar ao setor. Não precisa seguir a ordem nem marcar nada: o Scout vê na gravação o que foi conversado${J.lido ? ' e mostra o que ficou faltando' : ''}.</p>
    <ol class="diag-topicos">${GUIA_DIAGNOSTICO.map(([id, t, dica]) => { const c = J.cobertos[id]; return `<li class="${J.lido ? (c ? 'coberto' : 'faltou') : ''}"><b>${esc(t)}</b><span>${esc(dica)}</span>${J.lido ? (c ? `<em class="diag-ok">${icone('ok')}conversado</em>` : '<em class="diag-falta">faltou perguntar</em>') : ''}</li>`; }).join('')}</ol></div></section>`;
  const usar = outras.length ? `<section class="painel"><div class="painel-corpo"><h2>Reuniões deste setor que ainda não são diagnóstico</h2><p class="meta">Se uma delas foi o primeiro contato, use como diagnóstico: o time lê de novo com o Scout.</p>
    <ul class="diag-outras">${outras.map((r) => `<li><a href="#rn-${esc(r.id)}"><b>${esc(r.titulo)}</b><span class="meta">${esc(dataBR(r.data))}</span></a><button class="btn peq so-editor" data-acao="usarComoDiagnostico" data-id="${esc(r.id)}" ${ia ? '' : 'disabled'}>${rosto('scout', 'mini')}Usar como diagnóstico</button></li>`).join('')}</ul></div></section>` : '';
  if (!J.lido) return topo + usar + guia;
  const bloco = (titulo, itens, linha, agente) => itens.length ? `<section class="ag-card ${['sobre', 'passo_a_passo', 'pessoas'].includes(titulo[1]) ? 'largo' : ''}">${cabAgente(agente || 'scout', titulo[0], `<span class="ag-conta">${itens.length}</span>`)}${linha(itens)}</section>` : '';
  const lista = (itens) => `<ul class="rn-itens">${itens.map((x) => `<li><span>${esc(x.texto)}</span>${trechoDe(x)}</li>`).join('')}</ul>`;
  const cards = [
    bloco(['O que é o setor', 'sobre'], J.sobre, lista),
    bloco(['O passo a passo', 'passo_a_passo'], J.passo_a_passo, (it) => `<ol class="rn-pautas">${it.map((x) => `<li><span>${esc(x.texto)}</span>${trechoDe(x)}</li>`).join('')}</ol>`),
    bloco(['Quem é quem', 'pessoas'], J.pessoas, (it) => `<div class="rn-tabela diag-pessoas"><div class="rn-linha cab"><span>Pessoa</span><span>Função</span><span>O que faz</span></div>${it.map((p) => `<div class="rn-linha"><span><b>${esc(p.nome || 'nome não foi dito')}</b></span><span class="${p.funcao ? '' : 'nao-dito'}">${esc(p.funcao || 'não foi dita')}</span><span>${esc(p.faz)}${trechoDe(p)}</span></div>`).join('')}</div><p class="meta">Só nomes que foram ditos na conversa. Revise antes de levar para o Relatório.</p>`),
    bloco(['Com o que trabalham', 'ferramentas_usadas'], J.ferramentas_usadas, lista),
    bloco(['O que trava', 'trava'], J.trava, (it) => it.map((g) => `<div class="rn-achado"><b>${esc(g.titulo)}</b><p>${esc(g.observacao)}</p>${trechoDe(g)}<div class="rn-achado-pe"><a class="btn peq" href="#rn-${esc(g.reuniao)}">Guardar como gargalo na reunião</a></div></div>`).join(''), 'sherlock'),
    bloco(['O que queriam ter', 'queriam_ter'], J.queriam_ter, lista, 'builder'),
    bloco(['O que eu aprendi', 'aprendi'], J.aprendi, lista),
    bloco(['Outros pontos importantes', 'outros'], J.outros, lista)
  ].filter(Boolean);
  return topo + `<div class="ag-grade diag-grade">${cards.join('')}</div>` + guia + usar;
}
// "Gravar o diagnóstico": abre o RF Voz já como diagnóstico deste setor
function gravarDiagnostico(setorId) {
  const s = setorPorId(setorId); if (!s) return;
  const ja = diagnosticosDoSetor(s.id).length;
  ES.rn.rascunho = { titulo: `${ja ? 'Diagnóstico (continuação)' : 'Diagnóstico'} · ${s.nome}`, data: hojeISO(), empresaId: s.empresaId, setorId: s.id, participantes: '', transcricao: '', tipo: 'diagnostico', documentos: [] };
  location.hash = 'rn-nova';
}
async function usarComoDiagnostico(id) {
  const r = reuniaoPorId(id); if (!r) return;
  if (!(await confirmar('Usar esta reunião como diagnóstico do setor?', 'O time lê de novo com o Scout e monta o diagnóstico. A transcrição e o que você já guardou não mudam.', 'Usar e ler de novo'))) return;
  try { await gravar('reunioes', r.id, Object.assign({}, r, { tipo: 'diagnostico', atualizadoEm: agoraISO() })); location.hash = 'rn-' + r.id; setTimeout(() => analisarReuniao(r.id), 150); }
  catch (x) { toast(x.message, 'erro'); }
}
// Report: leva quem é quem e a data do primeiro contato para o Relatório do setor (você revisa lá)
async function diagParaRelatorio(setorId) {
  const s = setorPorId(setorId); if (!s) return;
  const J = diagnosticoJuntado(s.id), P = rascunhoPassagem(s);
  let novas = 0;
  J.pessoas.filter((p) => p.nome).forEach((p) => {
    if (P.pessoas.some((q) => comparavel(q.nome) === comparavel(p.nome))) return;
    P.pessoas.push({ nome: p.nome, funcao: p.funcao || '', atividades: p.faz || '' }); novas++;
  });
  if (!P.inicio && J.conversas[0]) P.inicio = J.conversas[0].data;
  P.diagnostico = true;   /* a leitura do relatório passa a usar o diagnóstico */
  if (await guardarPassagem(s.id, true)) { toast(`${novas ? plural(novas, 'pessoa foi', 'pessoas foram') + ' para a Equipe do setor' : 'A equipe já estava no Relatório'}. Gere os textos do relatório para entrar o diagnóstico.`); location.hash = 'sr-' + s.id; }
}

/* ---------- Editar a reunião (título, data, empresa, setor, quem estava, tipo) ---------- */
function editarReuniao(id) {
  const r = reuniaoPorId(id); if (!r) return;
  const E = { titulo: r.titulo || '', data: r.data || hojeISO(), empresaId: r.empresaId || '', setorId: r.setorId || '', participantes: r.participantes || '', tipo: r.tipo === 'diagnostico' ? 'diagnostico' : 'acompanhamento' };
  const d = document.getElementById('dlg'); d.className = 'dlg';
  const pintar = () => {
    d.innerHTML = `<div class="dlg-form"><div class="dlg-cab"><div><h2 id="dlg-titulo">Editar reunião</h2><p>A transcrição e a leitura do time não mudam.</p></div><button type="button" class="icone-btn" data-fechar aria-label="Fechar">${icone('x')}</button></div>
      <div class="dlg-corpo">
        <div class="campo largo"><label for="er-titulo">Título</label><input id="er-titulo" value="${esc(E.titulo)}"></div>
        <div class="campo"><label for="er-data">Data</label><input type="date" id="er-data" value="${esc(E.data)}"></div>
        <div class="campo"><label for="er-tipo">Tipo</label><select id="er-tipo"><option value="acompanhamento" ${E.tipo !== 'diagnostico' ? 'selected' : ''}>Acompanhamento</option><option value="diagnostico" ${E.tipo === 'diagnostico' ? 'selected' : ''}>Diagnóstico do setor (primeiro contato)</option></select></div>
        <div class="campo"><label for="er-empresa">Empresa</label><select id="er-empresa">${opcoesEmpresa(E.empresaId)}</select></div>
        <div class="campo"><label for="er-setor">Setor</label><select id="er-setor" ${E.empresaId ? '' : 'disabled'}>${opcoesSetor(E.empresaId, E.setorId)}</select></div>
        <div class="campo largo"><label for="er-quem">Quem estava</label><input id="er-quem" value="${esc(E.participantes)}"></div>
        <p class="meta" id="er-aviso">${E.tipo === 'diagnostico' && r.tipo !== 'diagnostico' ? 'Virando diagnóstico: depois de salvar, toque em “Ler de novo” para o Scout montar o diagnóstico.' : ''}</p>
      </div>
      <div class="dlg-rodape"><div class="dir"><button type="button" class="btn" data-fechar>Cancelar</button><button type="button" class="btn acento" id="er-salvar">Salvar</button></div></div></div>`;
  };
  const ler = () => { const v = (k) => (d.querySelector('#er-' + k) || {}).value; E.titulo = v('titulo'); E.data = v('data'); E.tipo = v('tipo'); E.participantes = v('quem'); E.empresaId = v('empresa'); E.setorId = v('setor') || ''; };
  d.onchange = (ev) => { if (ev.target.id === 'er-empresa') { ler(); E.setorId = ''; pintar(); } else if (ev.target.id === 'er-tipo') { ler(); pintar(); } };
  d.onclick = async (ev) => {
    if (!ev.target.closest('#er-salvar')) return;
    ler();
    try {
      await gravar('reunioes', r.id, Object.assign({}, reuniaoPorId(r.id) || r, { titulo: E.titulo.trim() || r.titulo, data: E.data || r.data, empresaId: E.empresaId || '', setorId: E.empresaId ? E.setorId : '', participantes: E.participantes.trim(), tipo: E.tipo, atualizadoEm: agoraISO() }));
      d.close(); toast('Reunião atualizada.');
    } catch (x) { toast(x.message, 'erro'); }
  };
  pintar(); d.showModal();
}

// botões e arquivos desta parte
Object.assign(ACOES_ESTUDIO, {
  gravarDiagnostico: (id) => gravarDiagnostico(id),
  usarComoDiagnostico: (id) => usarComoDiagnostico(id),
  diagParaRelatorio: (id) => diagParaRelatorio(id),
  editarReuniao: (id) => editarReuniao(id),
  tirarDocReuniao: (id, el) => tirarDocReuniao(id, el && el.dataset ? el.dataset.i : 0),
  tipoReuniao: (id) => { const R = lerFormReuniao(); R.tipo = id === 'diagnostico' ? 'diagnostico' : 'acompanhamento'; render(true); }
});
document.addEventListener('change', (ev) => {
  const el = ev.target; if (!el || !el.dataset || el.dataset.docReuniao == null) return;
  const arquivos = [...(el.files || [])]; el.value = ''; if (arquivos.length) juntarDocumentos(el.dataset.docReuniao, arquivos);
});
