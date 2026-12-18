// Aba Produtos: filtro por linha, selos (ACENDER), busca e o comparador de dois produtos.
// O endereço guarda a escolha (?linha=granolas&selo=vegano), então dá para mandar o link para alguém.
import '../comum/comum.js';
import '../estilo/paginas.css';
import produtos from '../dados/produtos.json';
import { ligarLuzDaVitrine } from '../secoes/vitrine/luz.js';
import { ligarVoo } from '../comum/voo.js';

const vitrine = document.querySelector('.vitrine');
const itens = [...document.querySelectorAll('.vitrine__item')];
const botoesLinha = [...document.querySelectorAll('[data-linha]')];
const botoesSelo = [...document.querySelectorAll('[data-selo]')];
const busca = document.querySelector('[data-busca]');
const conta = document.querySelector('[data-conta]');
const vazio = document.querySelector('[data-vazio]');
const params = new URLSearchParams(location.search);

let linha = params.get('linha') || '';
const selos = new Set((params.get('selo') || '').split(',').filter(Boolean));
const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// A busca procura cada palavra digitada; as expressões dos selos contam inteiras
// ("granola sem acucar" = "granola" + "sem acucar", e não "sem" e "acucar" soltos, que achariam o açúcar mascavo sem glúten)
const EXPRESSOES = ['sem adicao de acucar', 'sem acucar', 'zero acucar', 'sem gluten', 'sem gordura trans', 'livre de gordura trans', 'fonte de fibras', 'low carb'];
function pedacosDaBusca(termo) {
  let resto = ` ${termo} `;
  const pedacos = [];
  for (const ex of EXPRESSOES) if (resto.includes(ex)) { pedacos.push(ex); resto = resto.replace(ex, ' '); }
  return pedacos.concat(resto.split(/\s+/).filter(Boolean));
}

function aplicar() {
  const termo = semAcento(busca.value.trim());
  let n = 0;
  for (const it of itens) {
    const okLinha = !linha || it.dataset.linhas.split(' ').includes(linha);
    const meus = it.dataset.selos.split(' ');
    const okSelo = [...selos].every((s) => meus.includes(s));
    const okBusca = !termo || pedacosDaBusca(termo).every((x) => it.dataset.busca.includes(x));
    it.hidden = !(okLinha && okSelo && okBusca);
    if (!it.hidden) n++;
  }
  botoesLinha.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.linha === linha)));
  botoesSelo.forEach((b) => b.setAttribute('aria-pressed', String(selos.has(b.dataset.selo))));
  document.querySelectorAll('[data-texto-linha]').forEach((p) => { p.hidden = p.dataset.textoLinha !== linha; });
  vitrine.classList.toggle('com-selo', selos.size > 0);
  conta.textContent = n === 1 ? '1 produto' : `${n} produtos`;
  vazio.hidden = n > 0;
  // guarda a escolha no endereço, sem recarregar
  const q = new URLSearchParams(location.search);
  linha ? q.set('linha', linha) : q.delete('linha');
  selos.size ? q.set('selo', [...selos].join(',')) : q.delete('selo');
  history.replaceState(null, '', `${location.pathname}${q.toString() ? '?' + q : ''}${location.hash}`);
}
botoesLinha.forEach((b) => b.addEventListener('click', () => { linha = b.dataset.linha; aplicar(); }));
botoesSelo.forEach((b) => b.addEventListener('click', () => { selos.has(b.dataset.selo) ? selos.delete(b.dataset.selo) : selos.add(b.dataset.selo); aplicar(); }));
busca.addEventListener('input', aplicar);
document.querySelector('[data-limpar]').addEventListener('click', () => { linha = ''; selos.clear(); busca.value = ''; aplicar(); });
aplicar();

// ------------------------------------------------ a vitrine pega a luz, e o pacote clicado voa até a ficha
ligarLuzDaVitrine([...document.querySelectorAll('.vitrine__pacote')]);
ligarVoo((slug) => document.querySelector(`.vitrine__item:not([hidden]) .vitrine__pacote[data-slug="${slug}"] img`));

// ------------------------------------------------ comparador
const porSlug = Object.fromEntries(produtos.map((p) => [p.slug, p]));
const selA = document.querySelector('[data-comparar="a"]');
const selB = document.querySelector('[data-comparar="b"]');
const saida = document.querySelector('[data-comparar-resultado]');
selA.value = params.get('comparar') && porSlug[params.get('comparar')] ? params.get('comparar') : 'granola-tradicional';
selB.value = selA.value === 'granola-zero-acucar' ? 'granola-tradicional' : 'granola-zero-acucar';

const numero = (v) => { const x = parseFloat(String(v).replace(',', '.')); return Number.isFinite(x) ? x : null; };
const chave = (rotulo) => rotulo.toLowerCase().replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function comparar() {
  const a = porSlug[selA.value], b = porSlug[selB.value];
  const linhasA = new Map(a.tabela.linhas.map((l) => [chave(l[0]), l]));
  const linhasB = new Map(b.tabela.linhas.map((l) => [chave(l[0]), l]));
  const ordem = [...new Set([...linhasA.keys(), ...linhasB.keys()])];
  const unidadeA = a.tabela.cab[0], unidadeB = b.tabela.cab[0];
  const corpo = ordem.map((k) => {
    const la = linhasA.get(k), lb = linhasB.get(k);
    const va = la ? la[1] : '—', vb = lb ? lb[1] : '—';
    const na = numero(va), nb = numero(vb);
    // destaca o maior número só onde mais é o que a pessoa procura (proteína e fibra)
    const destaca = /prote|fibra/.test(k) && na !== null && nb !== null && na !== nb;
    return `<tr><th scope="row">${esc((la || lb)[0])}</th><td class="${destaca && na > nb ? 'mais' : ''}">${esc(va)}</td><td class="${destaca && nb > na ? 'mais' : ''}">${esc(vb)}</td></tr>`;
  }).join('');
  const pacote = (p) => `<a class="comparar__pacote" href="/produtos/${p.slug}.html"><img src="${p.imagem}" alt="" loading="lazy"><span>${esc(p.nomeCompleto)}</span></a>`;
  saida.innerHTML = `<div class="comparar__pacotes">${pacote(a)}${pacote(b)}</div>
  <table class="comparar__tabela"><thead><tr><th scope="col">A cada ${esc(unidadeA)}${unidadeA !== unidadeB ? ' / ' + esc(unidadeB) : ''}</th><th scope="col">${esc(a.nomeCompleto)}</th><th scope="col">${esc(b.nomeCompleto)}</th></tr></thead><tbody>${corpo}</tbody></table>
  <p class="comparar__nota">Em verde, quem tem mais proteína ou mais fibra. Porção de cada um: ${esc(a.porcao)} e ${esc(b.porcao)}. Os números são os da tabela de cada embalagem; a ficha de cada produto tem a tabela completa.</p>`;
}
selA.addEventListener('change', comparar);
selB.addEventListener('change', comparar);
comparar();
