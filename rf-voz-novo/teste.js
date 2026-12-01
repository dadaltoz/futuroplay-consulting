const { chromium } = require('playwright');
const SAI = __dirname + '/';
const ARQ = 'file://' + SAI + 'rf-voz-novo.html';
const falso = (comMic) => `(() => {
  const h = { f: [], p: [], s: [] };
  const D = { start: () => { h.s.forEach(f => f({ state: 'starting' })); setTimeout(() => { h.s.forEach(f => f({ state: 'listening' })); h.p.forEach(f => f({ text: 'bom dia' })); }, 100);
      setTimeout(() => h.f.forEach(f => f({ text: 'Bom dia pessoal. Hoje a conferência da carga é toda no papel e leva duas horas por dia.' })), 300);
      setTimeout(() => h.f.forEach(f => f({ text: 'Combinado: a Ana manda a lista de pedidos até sexta.' })), 500); return Promise.resolve(); },
    stop: () => { h.s.forEach(f => f({ state: 'idle', reason: 'stopped' })); return Promise.resolve(); },
    onFinal: (f) => h.f.push(f), onPartial: (f) => h.p.push(f), onState: (f) => h.s.push(f) };
  const sample = async () => ({ text: '' });
  sample.json = async () => { await new Promise(r => setTimeout(r, 3500)); return { resumo: 'A conferência da carga é feita no papel.', pautas: ['Conferência da carga'],
    combinados: [{ texto: 'Ana manda a lista de pedidos', responsavel: 'Ana', prazo: 'sexta', trecho: 'a Ana manda a lista de pedidos até sexta' }],
    trava: [{ texto: 'Conferência no papel', trecho: 'a conferência da carga é toda no papel' }, { texto: 'Inventado', trecho: 'o caminhão quebrou na estrada ontem' }],
    numeros: [{ valor: 'duas horas', sobre: 'por dia na conferência', trecho: 'leva duas horas por dia' }, { valor: '500', sobre: 'inventado', trecho: 'leva duas horas por dia' }],
    ferramentas: [{ ideia: 'Planilha de conferência da carga', trecho: 'a conferência da carga é toda no papel' }] }; };
  const mapa = { dictation: ${comMic} ? D : null, sample };
  window.claude = { use: (n) => Promise.resolve(mapa[n] || null) };
})();`;
(async () => {
  const b = await chromium.launch(); let falhas = 0;
  const confere = (ok, t) => { console.log((ok ? 'ok   ' : 'FALHA') + ' ' + t); if (!ok) falhas++; };
  for (const [w, nome] of [[1100, 'larga'], [400, 'celular']]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } }); const erros = [];
    pg.on('pageerror', e => erros.push(e.message)); await pg.route('**/fonts.googleapis.com/**', r => r.abort());
    await pg.addInitScript(falso(true)); await pg.goto(ARQ); await pg.waitForTimeout(2000);
    confere(!(await pg.$eval('#btGravar', e => e.disabled)), nome + ': botão de gravar aparece');
    await pg.click('#btGravar'); await pg.waitForTimeout(1500);
    const t = await pg.$eval('#transcricao', e => e.value);
    confere(t.includes('duas horas') && t.includes('até sexta'), nome + ': a transcrição enche a caixa');
    confere(await pg.$eval('#gravador', e => e.classList.contains('gravando')), nome + ': mostra gravando');
    await pg.click('#btGravar'); await pg.waitForTimeout(300);
    confere(!(await pg.$eval('#gravador', e => e.classList.contains('gravando'))), nome + ': parar funciona');
    confere(!(await pg.$$('img.rosto')).length, nome + ': nenhum agente aparece antes de analisar');
    await pg.click('#btAnalisar'); await pg.waitForTimeout(1200);
    confere((await pg.$$('.sala li img.rosto')).length === 6, nome + ': ao analisar, a sala do time abre com a foto de cada um');
    confere((await pg.$$('.sala li.agora')).length === 1, nome + ': um agente na vez');
    await pg.locator('.sala').screenshot({ path: SAI + 'rfvoz-sala-' + nome + '.png' });
    await pg.waitForTimeout(4000);
    confere((await pg.$$('.cartao .cab img.rosto')).length === 6, nome + ': cada cartão traz a foto de quem fez');
    const l = await pg.$eval('#leitura', e => e.innerText);
    confere(l.includes('Ana manda a lista') && l.includes('sexta'), nome + ': combinado com responsável e prazo');
    confere(l.includes('Planilha de conferência'), nome + ': ferramenta do Builder');
    confere(!l.includes('caminhão quebrou') && !l.includes('500'), nome + ': trecho inventado e número fora do trecho caem');
    confere(l.includes('2 itens foram descartados'), nome + ': avisa quantos caíram');
    confere(await pg.evaluate(() => document.documentElement.scrollWidth) <= w, nome + ': sem rolar para o lado');
    await pg.screenshot({ path: SAI + 'rfvoz-' + nome + '.png', fullPage: true });
    confere(!erros.length, nome + ': sem erro ' + JSON.stringify(erros));
  }
  const pg = await b.newPage({ viewport: { width: 1100, height: 700 } });
  await pg.route('**/fonts.googleapis.com/**', r => r.abort()); await pg.addInitScript(falso(false)); await pg.goto(ARQ);
  await pg.waitForTimeout(12500);
  confere((await pg.$eval('#rotulo', e => e.textContent)).includes('não liberou'), 'sem microfone: diz que o Claude não liberou, depois de 4 tentativas');
  await pg.screenshot({ path: SAI + 'rfvoz-sem-mic.png' });
  await b.close(); console.log(falhas ? falhas + ' FALHAS' : 'TUDO CERTO');
})();
