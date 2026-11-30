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
  dit: { obj: undefined, estado: 'idle', parcial: '', inicio: 0, relogio: null },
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
  if (ES.dit.obj === undefined) { ES.dit.obj = null; usar('dictation').then((d) => { ES.dit.obj = d; if (d) ligarDitado(d); agendarRender(); }); }
  const lista = reunioesOrdenadas();
  const r = id && id !== 'nova' ? reuniaoPorId(id) : null;
  const itens = lista.map((x) => { const e = empresaPorId(x.empresaId), s = setorPorId(x.setorId);
    return `<a class="rn-item ${r && r.id === x.id ? 'ativo' : ''}" href="#rn-${esc(x.id)}"><div class="rn-item-t"><b>${esc(x.titulo || 'Reunião sem título')}</b><span>${esc(dataBR(x.data))}${e ? ' · ' + esc(e.nome) : ''}${s ? ' · ' + esc(s.nome) : ''}</span></div>
      ${x.analise ? `<span class="rn-time" title="Lida pelo time">${['atlas', 'sherlock', 'data', 'builder'].map((k) => rosto(k)).join('')}</span>` : '<span class="rn-nao-lida">não lida</span>'}</a>`; }).join('');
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
  if (!ES.rn.rascunho) { const ctx = UI.iaCtx || {}; ES.rn.rascunho = { titulo: '', data: hojeISO(), empresaId: ctx.empresaId || '', setorId: ctx.setorId || '', participantes: '', transcricao: '' }; }
  return ES.rn.rascunho;
}
function opcoesEmpresa(sel) { return `<option value="">Nenhuma</option>${empresasAtivas().map((e) => `<option value="${esc(e.id)}" ${e.id === sel ? 'selected' : ''}>${esc(e.nome)}</option>`).join('')}`; }
function opcoesSetor(empresaId, sel) { return `<option value="">${empresaId ? 'Empresa toda' : 'Escolha a empresa'}</option>${empresaId ? setoresDa(empresaId).map((s) => `<option value="${esc(s.id)}" ${s.id === sel ? 'selected' : ''}>${esc(s.nome)}</option>`).join('') : ''}`; }
function formNovaReuniao() {
  const R = rascunhoReuniao(), D = ES.dit, gravando = D.estado !== 'idle';
  const podeGravar = !!D.obj;
  const n = contarPalavras(R.transcricao);
  return `<div class="painel rn-form" data-form-reuniao>
    <div class="rn-form-topo"><input type="text" id="rn-titulo" class="rn-titulo-campo" placeholder="Título da reunião" value="${esc(R.titulo)}" aria-label="Título da reunião"></div>
    <div class="rn-campos">
      <label>Data<input type="date" id="rn-data" value="${esc(R.data)}"></label>
      <label>Empresa<select id="rn-empresa">${opcoesEmpresa(R.empresaId)}</select></label>
      <label>Setor<select id="rn-setor" ${R.empresaId ? '' : 'disabled'}>${opcoesSetor(R.empresaId, R.setorId)}</select></label>
      <label class="largo"><span>Quem estava <small>(opcional)</small></span><input type="text" id="rn-participantes" value="${esc(R.participantes)}" placeholder="Ex.: Lucas, gerente de logística, conferente"></label>
    </div>
    <div class="rn-gravador ${gravando ? 'gravando' : ''}" id="rn-gravador">
      ${podeGravar ? `<button class="rn-rec" data-acao="gravarReuniao" aria-label="${gravando ? 'Parar a gravação' : 'Gravar aqui'}"><span></span></button>
        <div class="rn-rec-info"><b id="rn-rec-rotulo">${gravando ? 'Gravando…' : 'Gravar aqui'}</b><span id="rn-rec-tempo">${gravando ? '' : 'O Claude escreve o que é falado perto do microfone. Até 60 minutos por vez.'}</span></div>
        <div class="rn-onda" aria-hidden="true">${'<i></i>'.repeat(28)}</div>`
      : `${rosto('atlas')}<div class="rn-rec-info"><b>Grave no iPhone e cole aqui</b><span>No app Notas ou no Gravador (iOS 18 ou mais novo) a gravação já sai com a transcrição: copie e cole abaixo. Do Teams, Meet ou Zoom: suba o arquivo da transcrição.</span></div>`}
    </div>
    <div class="rn-texto">
      <div class="rn-texto-barra"><b>Transcrição</b><span class="meta" id="rn-contagem">${n ? plural(n, 'palavra', 'palavras') : 'vazia'}</span>
        <label class="btn peq">${icone('subir')}Subir arquivo<input type="file" id="rn-arquivo" accept=".txt,.vtt,.srt,.md,text/plain,text/vtt" hidden></label></div>
      <textarea id="rn-transcricao" data-crescer placeholder="Cole aqui o texto da conversa. Se tiver o nome de quem fala no começo da linha (Ana: …), o time separa as falas.">${esc(R.transcricao)}</textarea>
      <p class="rn-parcial" id="rn-parcial" ${D.parcial ? '' : 'hidden'}>${esc(D.parcial)}</p>
    </div>
    <div class="rn-form-rodape"><span class="meta">Nada é guardado até você tocar em Guardar. Recarregar a página apaga o rascunho.</span>
      <span class="acoes"><a class="btn fantasma" href="#reunioes" data-acao="descartarRascunhoReuniao">Descartar</a><button class="btn so-editor" data-acao="guardarReuniao">Guardar</button><button class="btn acento so-editor" data-acao="guardarEAnalisar">${icone('ia')}Guardar e analisar com o time</button></span></div>
  </div>`;
}
// Ditado do Claude: liga uma vez; o que chega vai para o rascunho e para a caixa, sem redesenhar a tela
function ligarDitado(d) {
  d.onFinal(({ text }) => {
    const R = rascunhoReuniao(); R.transcricao = (R.transcricao ? R.transcricao + text : text.replace(/^\s+/, ''));
    const caixa = document.getElementById('rn-transcricao'); if (caixa) { caixa.value = R.transcricao; crescer(caixa); }
    const c = document.getElementById('rn-contagem'); if (c) c.textContent = plural(contarPalavras(R.transcricao), 'palavra', 'palavras');
  });
  d.onPartial(({ text }) => { ES.dit.parcial = text; const p = document.getElementById('rn-parcial'); if (p) { p.textContent = text; p.hidden = !text; } });
  d.onState(({ state, reason }) => {
    ES.dit.estado = state;
    const g = document.getElementById('rn-gravador'); if (g) g.classList.toggle('gravando', state !== 'idle');
    const rot = document.getElementById('rn-rec-rotulo'); if (rot) rot.textContent = state === 'starting' ? 'Abrindo o microfone…' : state === 'listening' ? 'Gravando…' : state === 'finishing' ? 'Terminando…' : 'Gravar aqui';
    if (state === 'listening' && !ES.dit.relogio) { ES.dit.inicio = Date.now(); ES.dit.relogio = setInterval(mostrarTempoGravacao, 1000); mostrarTempoGravacao(); }
    if (state === 'idle') {
      clearInterval(ES.dit.relogio); ES.dit.relogio = null; ES.dit.parcial = ''; const p = document.getElementById('rn-parcial'); if (p) p.hidden = true;
      const t = document.getElementById('rn-rec-tempo'); if (t) t.textContent = 'O Claude escreve o que é falado perto do microfone. Até 60 minutos por vez.';
      const MOTIVO = { hidden: 'A gravação parou porque a página saiu da tela. Toque em Gravar para continuar.', time_limit: 'Chegou aos 60 minutos. Toque em Gravar para continuar na mesma transcrição.',
        not_granted: 'O microfone não foi liberado para o painel. Dá para colar a transcrição do iPhone.', unavailable: 'Gravar aqui não está disponível para a sua conta. Cole a transcrição do iPhone.',
        rate_limited: 'Muitos ditados ao mesmo tempo. Espere um pouco e grave de novo.', upstream_error: 'O microfone ou o serviço de voz falhou. O que já foi escrito ficou na caixa.' };
      if (MOTIVO[reason]) toast(MOTIVO[reason], reason === 'hidden' || reason === 'time_limit' ? '' : 'erro');
    }
  });
}
function mostrarTempoGravacao() {
  const t = document.getElementById('rn-rec-tempo'); if (!t) return;
  const s = Math.floor((Date.now() - ES.dit.inicio) / 1000); t.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} · a caixa abaixo enche sozinha`;
}
function gravarReuniao() {
  const d = ES.dit.obj; if (!d) return;
  if (ES.dit.estado !== 'idle') { d.stop().catch(() => {}); return; }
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
    await gravar('reunioes', id, { titulo, data: R.data || hojeISO(), empresaId: R.empresaId || '', setorId: R.setorId || '', participantes: R.participantes.trim(), transcricao: texto, criadoEm: agora, atualizadoEm: agora });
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
- Atlas: resumo (3 a 5 frases), pontos principais e combinados (decisões e tarefas que foram acertadas).
- Sherlock: o que trava o trabalho (gargalos: retrabalho, espera, erro, controle no papel, informação que não chega).
- Data: números que foram DITOS na conversa (quantidades, valores, prazos, percentuais), com o que eles medem.
- Builder: ferramentas simples que o Lucas mesmo constrói (Excel, Google Sheets ou página no navegador) para o que apareceu.
- Perguntas em aberto: o que ficou sem resposta e para qual área perguntar.

REGRAS (obrigatórias):
- Todo item tem "trecho": um pedaço COPIADO LITERALMENTE da transcrição (de 6 a 30 palavras), de onde ele saiu. Sem trecho literal, não inclua o item.
- Não invente nada: nem número, nem nome, nem prazo, nem responsável. "responsavel" e "prazo" só se foram ditos; senão "".
- Em "numeros", "valor" tem de aparecer igual dentro do "trecho". Nenhuma conta sua.
- Regra de negócio (preço, desconto, prazo de entrega, validade, jornada, meta) é de outra área: não decida, vire pergunta com "para_quem".
- Português do Brasil, frases curtas, com as palavras que as pessoas usaram. Listas vazias quando não houver.

Formato (só o JSON):
{"resumo":"","pontos":[{"texto":"","trecho":""}],"combinados":[{"texto":"","responsavel":"","prazo":"","trecho":""}],
"gargalos":[{"titulo":"até 10 palavras","observacao":"1 a 2 frases","trecho":""}],
"numeros":[{"valor":"","sobre":"","trecho":""}],
"ferramentas":[{"nome":"até 6 palavras","problema":"","feita_em":"Excel | Google Sheets | Página no navegador","trecho":""}],
"perguntas":[{"pergunta":"","para_quem":"área ou função","trecho":""}]}

CONTEXTO: ${JSON.stringify({ titulo: r.titulo, data: dataBR(r.data), empresa: e ? e.nome : '', segmento: e ? e.segmento || '' : '', setor: s ? s.nome : '', quem_estava: r.participantes || '' })}

TRANSCRIÇÃO:
${r.transcricao}`;
}
// Confere cada item: trecho tem de estar na transcrição; número tem de estar no trecho. Devolve a análise limpa e quantos caíram.
function conferirAnalise(bruto, transcricao) {
  const lista = (k) => (bruto && Array.isArray(bruto[k]) ? bruto[k] : []).filter((x) => x && typeof x === 'object');
  const str = (v) => String(v == null ? '' : v).trim();
  let descartados = 0;
  const filtra = (k, campos, extra) => lista(k).map((x) => { const o = { trecho: str(x.trecho) }; campos.forEach((c) => { o[c] = str(x[c]); }); return o; })
    .filter((x) => { const ok = campos.some((c) => x[c]) && citacaoExiste(x.trecho, transcricao) && (!extra || extra(x)); if (!ok) descartados++; return ok; });
  const numeroNoTrecho = (x) => { const v = comparavel(x.valor).replace(/\s+/g, ''); return v && /\d/.test(v) && comparavel(x.trecho).replace(/\s+/g, '').includes(v); };
  const a = {
    resumo: str(bruto && bruto.resumo),
    pontos: filtra('pontos', ['texto']).slice(0, 8),
    combinados: filtra('combinados', ['texto', 'responsavel', 'prazo']).slice(0, 12),
    gargalos: filtra('gargalos', ['titulo', 'observacao']).slice(0, 8),
    numeros: filtra('numeros', ['valor', 'sobre'], numeroNoTrecho).slice(0, 12),
    ferramentas: filtra('ferramentas', ['nome', 'problema', 'feita_em']).map((x) => Object.assign(x, { feita_em: FEITA_EM.find((f) => normal(f) === normal(x.feita_em)) || 'Página no navegador' })).slice(0, 5),
    perguntas: filtra('perguntas', ['pergunta', 'para_quem']).slice(0, 8)
  };
  // responsável e prazo só valem se aparecem na própria transcrição (senão ficam em branco)
  a.combinados.forEach((c) => { if (c.responsavel && !comparavel(transcricao).includes(comparavel(c.responsavel))) c.responsavel = ''; if (c.prazo && !comparavel(transcricao).includes(comparavel(c.prazo))) c.prazo = ''; });
  a.descartados = descartados;
  return a;
}
const ETAPAS_REUNIAO = [['atlas', 'Lendo a conversa inteira e separando para o time…'], ['sherlock', 'Procurando o que trava o trabalho…'], ['data', 'Anotando os números que foram ditos…'],
  ['builder', 'Pensando no que dá para construir…'], ['atlas', 'Juntando os combinados e as perguntas…'], ['report', 'Conferindo cada trecho na transcrição…']];
async function analisarReuniao(id) {
  const r = reuniaoPorId(id); if (!r || ES.rn.analisando) return;
  if (!ia) { toast('A IA não está ligada nesta visualização. Abra o painel pelo Claude.', 'erro'); return; }
  ES.rn.analisando = id; ES.rn.etapa = 0; ES.rn.aba = 'resumo'; render(true);
  const t = andarEtapas(ES.rn, 'analisando', ETAPAS_REUNIAO.length, 2600);
  try {
    const bruto = await ia.json(promptReuniao(r));
    const analise = conferirAnalise(bruto, r.transcricao);
    ES.rn.etapa = ETAPAS_REUNIAO.length; render(true); await esperar(500);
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
  if (lendo) corpo = salaDoTime(ETAPAS_REUNIAO, ES.rn.etapa, 'O time está lendo a reunião');
  else if (ES.rn.aba === 'transcricao') corpo = transcricaoHTML(r);
  else if (ES.rn.aba === 'pergunte') corpo = pergunteHTML(r);
  else corpo = A ? leituraHTML(r) : `<div class="rn-chamar">${['atlas', 'sherlock', 'data', 'builder', 'report'].map((k) => rosto(k)).join('')}<h3>O time ainda não leu esta reunião</h3>
      <p class="sub">Resumo, combinados, o que trava, números ditos, ferramentas e a ata em PDF. Cada item vem com o trecho da conversa.</p>
      <button class="btn acento" data-acao="analisarReuniao" data-id="${esc(r.id)}" ${ia ? '' : 'disabled'}>${icone('ia')}Analisar com o time</button>${ia ? '' : '<p class="meta">A IA liga com o painel aberto pelo Claude.</p>'}</div>`;
  return `<article class="rn-detalhe">
    <div class="rn-det-cab"><div><p class="olho">${esc(dataBR(r.data))}${e ? ' · ' + esc(e.nome) : ''}${s ? ' · ' + esc(s.nome) : ''}</p><h2 class="rn-det-titulo">${esc(r.titulo)}</h2>
      <p class="meta">${plural(n, 'palavra', 'palavras')}${r.participantes ? ' · ' + esc(r.participantes) : ''}${A ? ' · lida ' + esc(relativo(r.analisadaEm)) : ''}</p></div>
      <div class="acoes">${A && !lendo ? `<button class="btn" data-acao="ataReuniao" data-id="${esc(r.id)}">${rosto('report', 'mini')}Ata em PDF</button><button class="btn fantasma so-editor" data-acao="analisarReuniao" data-id="${esc(r.id)}" ${ia ? '' : 'disabled'}>Ler de novo</button>` : ''}
        <button class="icone-btn so-editor" data-acao="apagarReuniao" data-id="${esc(r.id)}" aria-label="Apagar reunião" title="Apagar reunião">${icone('lixo')}</button></div></div>
    ${mapaConversa(r.transcricao)}
    ${lendo ? '' : `<div class="abas" role="tablist">${abas.map(([k, nome]) => `<button class="aba ${ES.rn.aba === k ? 'ativa' : ''}" data-acao="abaReuniao" data-id="${k}" role="tab" aria-selected="${ES.rn.aba === k}">${nome}</button>`).join('')}</div>`}
    ${corpo}
  </article>`;
}
// Trecho que abre a transcrição no ponto certo
const botaoTrecho = (trecho) => trecho ? `<button class="trecho" data-acao="verTrecho" data-trecho="${esc(trecho)}" title="Ver na transcrição">“${esc(trecho)}”</button>` : '';
function leituraHTML(r) {
  const A = r.analise, s = setorPorId(r.setorId), e = empresaPorId(r.empresaId);
  const setorAlvo = ES.rn.setorDe[r.id] || r.setorId || '';
  const escolherSetor = e && !r.setorId ? `<label class="rn-setor-alvo">Guardar no setor <select data-setor-reuniao="${esc(r.id)}">${opcoesSetor(e.id, setorAlvo).replace('Empresa toda', 'Escolha')}</select></label>` : '';
  const guardar = (tipo, i, feito) => feito ? `<span class="pill s-resolvido">Guardado</span>` : !e ? '<span class="meta">Ligue a reunião a uma empresa para guardar</span>'
    : `<button class="btn peq so-editor" data-acao="guardarDaReuniao" data-id="${esc(r.id)}" data-tipo="${tipo}" data-i="${i}">${icone('mais')}${tipo === 'gargalo' ? 'Guardar como gargalo' : 'Guardar como oportunidade'}</button>`;
  const vazio = (t) => `<p class="vazio-mini">${t}</p>`;
  const cards = [];
  cards.push(`<section class="ag-card largo">${cabAgente('atlas', 'Resumo e pontos principais')}<p class="rn-resumo">${esc(A.resumo || 'Sem resumo.')}</p>
    ${A.pontos.length ? `<ul class="rn-itens">${A.pontos.map((p) => `<li><span>${esc(p.texto)}</span>${botaoTrecho(p.trecho)}</li>`).join('')}</ul>` : ''}</section>`);
  cards.push(`<section class="ag-card largo">${cabAgente('atlas', 'Combinados', A.combinados.length ? `<button class="btn peq" data-acao="copiarCombinados" data-id="${esc(r.id)}">${icone('copiar')}Copiar</button>` : '')}
    ${A.combinados.length ? `<div class="rn-tabela"><div class="rn-linha cab"><span>O que ficou combinado</span><span>Quem</span><span>Quando</span></div>${A.combinados.map((c) =>
      `<div class="rn-linha"><span>${esc(c.texto)}${botaoTrecho(c.trecho)}</span><span class="${c.responsavel ? '' : 'nao-dito'}">${esc(c.responsavel || 'não foi dito')}</span><span class="${c.prazo ? '' : 'nao-dito'}">${esc(c.prazo || 'não foi dito')}</span></div>`).join('')}</div>`
      : vazio('Nenhum combinado claro nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('sherlock', 'O que trava', `<span class="ag-conta">${A.gargalos.length}</span>`)}${escolherSetor}
    ${A.gargalos.length ? A.gargalos.map((g, i) => `<div class="rn-achado"><b>${esc(g.titulo)}</b><p>${esc(g.observacao)}</p>${botaoTrecho(g.trecho)}<div class="rn-achado-pe">${guardar('gargalo', i, (r.guardados || []).includes('g' + i))}</div></div>`).join('') : vazio('O Sherlock não achou trava dita com clareza.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('data', 'Números ditos', `<span class="ag-conta">${A.numeros.length}</span>`)}
    ${A.numeros.length ? `<ul class="rn-numeros">${A.numeros.map((x) => `<li><b>${esc(x.valor)}</b><span>${esc(x.sobre)}</span>${botaoTrecho(x.trecho)}</li>`).join('')}</ul><p class="meta">Só o que foi falado. Nenhuma conta foi feita.</p>` : vazio('Ninguém citou número nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('builder', 'Ferramentas que dá para construir', `<span class="ag-conta">${A.ferramentas.length}</span>`)}
    ${A.ferramentas.length ? A.ferramentas.map((f, i) => `<div class="rn-achado"><span class="tag oport">${esc(f.feita_em)}</span><b>${esc(f.nome)}</b><p>${esc(f.problema)}</p>${botaoTrecho(f.trecho)}
      <div class="rn-achado-pe">${guardar('oportunidade', i, (r.guardados || []).includes('f' + i))}<button class="btn peq acento" data-acao="construirDaReuniao" data-id="${esc(r.id)}" data-i="${i}">${icone('ia')}Construir</button></div></div>`).join('') : vazio('Nada que peça ferramenta nesta conversa.')}</section>`);
  cards.push(`<section class="ag-card">${cabAgente('atlas', 'Perguntas em aberto', `<span class="ag-conta">${A.perguntas.length}</span>`)}
    ${A.perguntas.length ? `<ul class="rn-itens">${A.perguntas.map((p) => `<li><span>${esc(p.pergunta)} <em class="para-quem">para ${esc(p.para_quem)}</em></span>${botaoTrecho(p.trecho)}</li>`).join('')}</ul>` : vazio('Nada ficou em aberto.')}</section>`);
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
// Ata em PDF (Report): mesma marca dos outros PDFs; prévia jeito Quick Look; só salva com aprovação
async function ataReuniao(id) {
  const r = reuniaoPorId(id); if (!r || !r.analise) return;
  if (!window.jspdf) { toast('O gerador de PDF não carregou. Confira a internet e recarregue.', 'erro'); return; }
  try {
    const blob = montarAtaPDF(window.jspdf.jsPDF, r);
    abrirPreviaPDF({ blob, nome: `Ata - ${nomeArquivo(r.titulo)} - ${r.data || hojeISO()}.pdf`, titulo: 'Ata: ' + r.titulo }, (typeof AVATARES !== 'undefined' && AVATARES.report) || '', { salvo: () => toast('Ata salva.') });
  } catch (x) { toast('Não deu para montar a ata (' + (x && x.message || x) + ').', 'erro'); }
}
function montarAtaPDF(JsPDF, r) {
  const A = r.analise, e = empresaPorId(r.empresaId), s = setorPorId(r.setorId), T = limparTextoPDF;
  const doc = new JsPDF({ unit: 'mm', format: 'a4' }), L = 210, ALT = 297, M = 18, BAIXO = ALT - M - 6;
  const COR = { navy: [15, 35, 66], laranja: [217, 104, 26], tinta: [17, 26, 42], cinza: [110, 110, 115], claro: [169, 183, 206], linha: [229, 229, 234], branco: [255, 255, 255] };
  const cor = (k) => doc.setTextColor(...COR[k]); const fonte = (f, t) => { doc.setFont('helvetica', f); doc.setFontSize(t); };
  let y = 0;
  const garantir = (h) => { if (y + h > BAIXO) { doc.addPage(); y = M + 4; } };
  const paragrafo = (texto, tam, estilo, corNome, recuo) => { fonte(estilo || 'normal', tam || 10); cor(corNome || 'tinta'); doc.splitTextToSize(T(texto), L - 2 * M - (recuo || 0)).forEach((l) => { garantir(5.2); doc.text(l, M + (recuo || 0), y); y += tam ? tam * 0.48 : 4.9; }); };
  const secao = (nome) => { garantir(20); y += 5; fonte('bold', 13); cor('navy'); doc.text(T(nome), M, y); y += 2.5; doc.setDrawColor(...COR.laranja); doc.setLineWidth(0.6); doc.line(M, y, M + 14, y); y += 6.5; };
  // Capa
  doc.setFillColor(...COR.navy); doc.rect(0, 0, L, 52, 'F'); doc.setFillColor(...COR.laranja); doc.rect(0, 52, L, 1.2, 'F');
  fonte('bold', 9); cor('branco'); doc.text('REAL FORTE · ATA DE REUNIÃO', M, 15, { charSpace: 0.8 });
  fonte('normal', 9); cor('claro'); doc.text(T(dataBR(r.data)), L - M, 15, { align: 'right' });
  fonte('bold', 20); cor('branco'); doc.splitTextToSize(T(r.titulo), L - 2 * M).slice(0, 2).forEach((l, i) => doc.text(l, M, 30 + i * 8));
  fonte('normal', 10); cor('claro'); doc.text(T([e && e.nome, s && s.nome].filter(Boolean).join(' · ') || 'Real Forte Consultoria'), M, 46);
  y = 66;
  if (r.participantes) { paragrafo('Quem estava: ' + r.participantes, 9.5, 'normal', 'cinza'); y += 2; }
  secao('Resumo'); paragrafo(A.resumo || '—', 10.5);
  if (A.pontos.length) { secao('Pontos principais'); A.pontos.forEach((p) => { paragrafo('•  ' + p.texto, 10, 'normal', 'tinta', 0); y += 1; }); }
  secao('Combinados');
  if (A.combinados.length) {
    doc.autoTable({ startY: y, margin: { left: M, right: M }, theme: 'plain', head: [['O que ficou combinado', 'Quem', 'Quando']],
      body: A.combinados.map((c) => [T(c.texto), T(c.responsavel || 'não foi dito'), T(c.prazo || 'não foi dito')]),
      styles: { font: 'helvetica', fontSize: 9.5, cellPadding: 2.6, textColor: COR.tinta, lineColor: COR.linha, lineWidth: { bottom: 0.2 } },
      headStyles: { textColor: COR.cinza, fontStyle: 'bold', fontSize: 8.5 }, columnStyles: { 0: { cellWidth: 104 } } });
    y = doc.lastAutoTable.finalY + 4;
  } else paragrafo('Nenhum combinado claro nesta conversa.', 10, 'italic', 'cinza');
  if (A.gargalos.length) { secao('O que trava'); A.gargalos.forEach((g) => { paragrafo(g.titulo, 10.5, 'bold'); paragrafo(g.observacao, 10); paragrafo('“' + g.trecho + '”', 9, 'italic', 'cinza', 4); y += 2; }); }
  if (A.numeros.length) { secao('Números ditos'); A.numeros.forEach((x) => paragrafo(`${x.valor} — ${x.sobre}`, 10)); }
  if (A.perguntas.length) { secao('Perguntas em aberto'); A.perguntas.forEach((p) => paragrafo(`•  ${p.pergunta} (para ${p.para_quem})`, 10)); }
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) { doc.setPage(p); fonte('normal', 8); cor('cinza'); doc.text(T(`Real Forte Consultoria · ${r.titulo}`), M, ALT - 10); doc.text(`${p}/${total}`, L - M, ALT - 10, { align: 'right' }); }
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
  ES.fb.estado = 'construindo'; ES.fb.codigo = ''; ES.fb.erro = ''; ES.fb.etapa = 1; render(true);
  const conversa = [{ role: 'user', content: prompt }]; let texto = '';
  try {
    for (let volta = 0; volta < 3; volta++) {
      const antes = texto;
      const r = await ia(volta ? conversa : prompt, { modelTier: 'complex', onText: ({ text }) => { ES.fb.codigo = antes + text; mostrarCodigoAoVivo(); } });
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
    ES.fb.estado = ES.fb.versoes.length ? 'pronto' : 'erro';
    ES.fb.erro = x && x.code === 'formato' ? 'A resposta não veio como página. Tente de novo.' : mensagemErroIA(x);
    if (ES.fb.versoes.length) toast(ES.fb.erro, 'erro');
  } finally { render(true); }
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
      <div class="fb-codigo escuro"><div class="fb-codigo-cab"><span class="semaforo"><i></i><i></i><i></i></span><span id="fb-linhas">${plural((F.codigo || '').split('\n').length, 'linha escrita', 'linhas escritas')}</span></div><pre id="fb-codigo-vivo">${esc((F.codigo || '').slice(-6000))}</pre></div></div>`;
  else if (!V) palco = `<div class="fb-vazio">${rosto('builder', 'grande')}<h3>A ferramenta aparece aqui</h3><p class="sub">Escreva o pedido ao lado. O Builder constrói a página, você testa aqui mesmo e baixa o .html.</p>${F.erro ? `<p class="erro-form">${esc(F.erro)}</p>` : ''}</div>`;
  else {
    const nomeArq = nomeArquivo(P.nome || 'ferramenta') + '.html';
    palco = `<div class="fb-barra">
        <div class="vistas" role="group" aria-label="Ver">${[['previa', 'Prévia'], ['codigo', 'Código']].map(([k, n]) => `<button aria-pressed="${F.ver === k}" data-acao="fabricaVer" data-id="${k}">${n}</button>`).join('')}</div>
        ${F.ver === 'previa' ? `<div class="vistas" role="group" aria-label="Tela">${[['computador', 'Computador'], ['celular', 'Celular']].map(([k, n]) => `<button aria-pressed="${F.tela === k}" data-acao="fabricaTela" data-id="${k}">${n}</button>`).join('')}</div>` : ''}
        ${F.versoes.length > 1 ? `<div class="fb-versoes">${F.versoes.map((v, i) => `<button class="chip" aria-pressed="${i === F.atual}" data-acao="fabricaVersao" data-id="${i}" title="${esc(v.ajuste || 'primeira versão')}">v${i + 1}</button>`).join('')}</div>` : ''}
        <span class="acoes"><button class="btn peq" data-acao="copiarFerramenta">${icone('copiar')}Copiar código</button><button class="btn peq primario" data-acao="baixarFerramenta">${icone('baixar')}Baixar .html</button></span></div>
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
  try { const r = await downloads.save({ filename: nomeArquivo(pedidoFabrica().nome || 'ferramenta') + '.html', data: new Blob([V.html], { type: 'text/html' }) }); if (r && r.status === 'saved') toast('Página salva. Abra no navegador para usar.'); }
  catch (x) { if (!(x && x.code === 'declined')) toast('Não deu para baixar agora.', 'erro'); }
}
// Leva um pedido pronto para a Fábrica (vindo do Builder no setor ou da reunião)
function levarParaFabrica(p) {
  ES.fb.pedido = Object.assign({ nome: '', empresaId: '', setorId: '', quem: '', descricao: '', exemplo: '' }, p);
  ES.fb.versoes = []; ES.fb.atual = -1; ES.fb.estado = 'parado'; ES.fb.erro = '';
  irPara('fabrica');
}

/* ---------- 4. Coisas comuns ---------- */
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
  const frame = document.getElementById('fb-frame'), V = ES.fb.versoes[ES.fb.atual];
  if (frame && V) frame.srcdoc = V.html;
  const alvo = document.getElementById('rn-alvo');
  if (alvo && ES.rn.rolar) { ES.rn.rolar = false; alvo.scrollIntoView({ block: 'center', behavior: movimentoReduzido() ? 'auto' : 'smooth' }); }
  if (document.getElementById('fb-codigo-vivo')) mostrarCodigoAoVivo();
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
    if (ultima) add(`Resumir “${ultima.titulo}”`, `${dataBR(ultima.data)}${ultima.analise ? ' · já lida pelo time' : ' · ainda não lida'}`, { abrir: 'rn-' + ultima.id, fala: 'Abrindo a reunião no RF Voz.' });
    add('Gravar uma reunião', 'O time lê e devolve resumo e combinados', { abrir: 'rn-nova', fala: 'Abrindo o RF Voz. Pode gravar ou colar a conversa.' });
    if (e && s) add(`Qual setor está mais crítico?`, `${e.nome}`, { pedido: 'Sherlock, qual setor está mais crítico?', agente: 'sherlock' });
  } else if (id === 'sherlock') {
    if (s) add(`O que mais trava ${s.nome}?`, 'Lê os gargalos e o check-up do setor', { pedido: `o que mais trava ${s.nome}` });
    if (e) add('Qual setor está mais crítico?', e.nome, { pedido: 'qual setor está mais crítico' });
    if (ultima && ultima.analise) add(`Travas da reunião “${ultima.titulo}”`, plural(ultima.analise.gargalos.length, 'trava achada', 'travas achadas'), { abrir: 'rn-' + ultima.id, fala: 'Abrindo o que eu achei na reunião.' });
  } else if (id === 'data') {
    add('Ler uma planilha', '.xlsx ou .csv que a área exporta', { abrir: 'planilha', fala: 'Manda a planilha. Eu faço as contas e mostro.' });
    if (e) add(`Números da ${e.nome}`, 'Horas devolvidas, gargalos e check-up', { pedido: `números da ${e.nome}` });
    if (ultima && ultima.analise && ultima.analise.numeros.length) add(`Números ditos em “${ultima.titulo}”`, plural(ultima.analise.numeros.length, 'número', 'números'), { abrir: 'rn-' + ultima.id, fala: 'Abrindo os números que foram ditos.' });
  } else if (id === 'builder') {
    if (comNotas && comNotas.n) add(`Ferramentas para ${comNotas.x.nome}`, plural(comNotas.n, 'anotação ou gargalo para ler', 'anotações e gargalos para ler'), { pedido: `ferramentas para ${comNotas.x.nome}` });
    add('Construir uma ferramenta', 'Da ideia à página pronta para baixar', { abrir: 'fabrica', fala: 'Bora construir. Me diz o que a ferramenta precisa fazer.' });
    const op = e ? S.gargalos.filter((g) => g.empresaId === e.id && ehOport(g) && situacaoDe(g) === 'Aberto' && /ferramenta/i.test(g.proposta || ''))[0] : null;
    if (op) add(`Construir: ${op.titulo}`, 'Oportunidade guardada, ainda aberta', { fabrica: { nome: op.titulo, empresaId: op.empresaId, setorId: op.setorId, descricao: [op.observacao, op.proposta].filter(Boolean).join('\n') }, fala: 'Peguei a oportunidade. Abrindo a Fábrica com o pedido pronto.' });
  } else if (id === 'report') {
    if (s) add(`Relatório do setor ${s.nome}`, 'PDF com prévia; só salva se você aprovar', { pedido: `relatório do setor ${s.nome}` });
    if (e) add(`Relatório da ${e.nome}`, 'A empresa inteira', { pedido: `relatório da empresa ${e.nome}` });
    if (ultima && ultima.analise) add(`Ata de “${ultima.titulo}”`, dataBR(ultima.data), { ata: ultima.id, fala: 'Montando a ata.' });
  } else if (id === 'scout') {
    const g = e ? S.gargalos.filter((x) => x.empresaId === e.id && situacaoDe(x) !== 'Resolvido')[0] : null;
    if (g) add(`Já resolvemos algo parecido com “${g.titulo}”?`, 'Procura na Biblioteca de soluções', { abrir: 'biblioteca', busca: g.titulo, fala: 'Procurando na Biblioteca.' });
    add('Abrir a Biblioteca de soluções', 'Tudo o que a Real Forte já resolveu', { abrir: 'biblioteca', fala: 'Abrindo a Biblioteca.' });
  } else if (id === 'pixel') {
    if (e) add(`Apresentar a ${e.nome}`, 'Modo apresentação, sem outras empresas', { abrir: 'ap-' + e.id, fala: 'Modo apresentação ligado.' });
    if (e) add(`Página da ${e.nome}`, 'Setores, check-up e gargalos', { abrir: 'e-' + e.id, fala: 'Abrindo a empresa.' });
  } else if (id === 'fix') {
    const emExec = e ? S.gargalos.filter((x) => x.empresaId === e.id && situacaoDe(x) === 'Em execução') : [];
    if (emExec.length) add(`${plural(emExec.length, 'melhoria em execução', 'melhorias em execução')}`, e.nome, { abrir: 'sg-' + emExec[0].setorId, fala: 'Abrindo o que está em execução.' });
    if (s) add(`Gargalos de ${s.nome}`, 'O quadro do setor', { abrir: 'sg-' + s.id, fala: 'Abrindo os gargalos do setor.' });
  }
  return L.slice(0, 4);
}
// Faz a sugestão (chamada pelo Squad pela PONTE)
function fazerSugestao(s) {
  if (!s) return;
  if (s.ata) { ataReuniao(s.ata); return; }
  if (s.fabrica) { levarParaFabrica(s.fabrica); return; }
  if (s.busca) UI.bibBusca = s.busca;
  if (s.abrir) location.hash = s.abrir;
}
// Pedido escrito no Squad que é de um dos espaços novos (reunião, planilha, construir)
function atalhoDoEstudio(texto) {
  const t = normal(texto);
  if (/\b(reuniao|reunioes|ata|transcri|gravar|gravacao|rf voz)/.test(t)) return { agente: 'atlas', abrir: /nova|gravar|gravacao/.test(t) || !reunioesOrdenadas().length ? 'rn-nova' : 'reunioes', fala: 'Abrindo o RF Voz.' };
  if (/\b(planilha|csv|xlsx|excel|tabela)/.test(t) && !/\bferramenta/.test(t)) return { agente: 'data', abrir: 'planilha', fala: 'Manda a planilha que eu leio.' };
  if (/\b(constro|construir|construa|fabrica|cria a ferramenta|criar a ferramenta|faz a ferramenta|fazer a ferramenta)/.test(t)) return { agente: 'builder', abrir: 'fabrica', fala: 'Abrindo a Fábrica.' };
  return null;
}

/* ---------- 6. Botões (entram no ACOES de parte-app.js) ---------- */
const ACOES_ESTUDIO = {
  gravarReuniao: () => gravarReuniao(),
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
  apagarReuniao: async (id) => { const r = reuniaoPorId(id); if (!r || !confirm(`Apagar a reunião “${r.titulo}”? A transcrição e a leitura do time somem.`)) return;
    try { await apagarRegistro('reunioes', id); location.hash = 'reunioes'; toast('Reunião apagada.'); } catch (x) { toast(x.message, 'erro'); } },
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
  baixarFerramenta: () => baixarFerramenta()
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
