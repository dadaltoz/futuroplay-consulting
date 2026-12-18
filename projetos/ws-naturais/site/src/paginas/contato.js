// Fale com a gente: três caminhos e o formulário-frase. A pessoa completa a frase e a mensagem sai pronta
// no WhatsApp ou no e-mail. Nada é guardado nem enviado pelo site: quem manda é a própria pessoa.
// Estados de cada frase: vazia → faltando campo (avisa qual) → pronta (mostra o que vai sair) → aberta (avisa e dá o link de novo).
import '../comum/comum.js';
import '../estilo/paginas.css';
import '../estilo/contato.css';
import produtos from '../dados/produtos.json';
import { CONTATOS, linkWhatsApp } from '../comum/contatos.js';

const abas = [...document.querySelectorAll('[data-caminho]')];
const params = new URLSearchParams(location.search);

// Lista de produtos nos seletores, com o do link (?produto=...) já escolhido
document.querySelectorAll('[data-produtos]').forEach((sel) => {
  for (const p of produtos) sel.add(new Option(p.nomeCompleto, p.nomeCompleto));
  const pedido = produtos.find((p) => p.slug === params.get('produto'));
  if (pedido) sel.value = pedido.nomeCompleto;
});

function abrirCaminho(id, focar) {
  abas.forEach((b) => {
    const sim = b.dataset.caminho === id;
    b.setAttribute('aria-selected', String(sim));
    b.setAttribute('aria-pressed', String(sim));
    document.getElementById(b.dataset.caminho).hidden = !sim;
  });
  if (focar) document.getElementById(id).querySelector('input, textarea')?.focus();
}
abas.forEach((b) => b.addEventListener('click', () => { abrirCaminho(b.dataset.caminho, true); history.replaceState(null, '', '#' + b.dataset.caminho); }));
const doEndereco = location.hash.replace('#', '');
if (abas.some((b) => b.dataset.caminho === doEndereco)) abrirCaminho(doEndereco, false);

// Monta o texto da mensagem a partir da própria frase da tela (o que a pessoa lê é o que vai)
function textoDa(form) {
  const partes = [];
  form.querySelector('.frase__texto').childNodes.forEach((n) => {
    if (n.nodeType === 3) partes.push(n.textContent);
    else if (n.matches('label')) { const c = n.querySelector('input, select'); partes.push(c.value.trim() || '___'); }
  });
  let texto = partes.join('').replace(/\s+/g, ' ').trim();
  texto = texto.replace(/ Meu negócio é ___\./, '');   // o tipo de negócio é opcional
  const msg = form.querySelector('textarea');
  if (msg) texto += '\n\n' + msg.value.trim();
  return texto;
}

document.querySelectorAll('form.frase').forEach((form) => {
  const estado = form.querySelector('[data-estado]');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const faltando = [...form.querySelectorAll('[required]')].find((c) => !c.value.trim());
    if (faltando) {
      estado.textContent = `Falta preencher: ${faltando.placeholder}.`;
      estado.dataset.tipo = 'falta';
      faltando.focus();
      return;
    }
    const canal = ev.submitter?.dataset.canal || (form.dataset.frase === 'email' ? 'email' : 'whatsapp');
    const texto = textoDa(form);
    const link = canal === 'email'
      ? `mailto:${CONTATOS.email}?subject=${encodeURIComponent(form.dataset.assunto || 'Contato pelo site')}&body=${encodeURIComponent(texto)}`
      : linkWhatsApp(texto);
    window.open(link, canal === 'email' ? '_self' : '_blank', 'noopener');
    estado.dataset.tipo = 'ok';
    estado.innerHTML = `${canal === 'email' ? 'Abrimos o seu e-mail' : 'Abrimos o WhatsApp'} com a mensagem pronta. Não abriu? <a href="${link}" target="_blank" rel="noopener">Toque aqui</a>.`;
  });
  form.addEventListener('input', () => { if (estado.dataset.tipo === 'falta') { estado.textContent = ''; delete estado.dataset.tipo; } });
});
