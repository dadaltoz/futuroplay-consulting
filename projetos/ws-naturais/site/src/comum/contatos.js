// Contatos oficiais, copiados do site atual (rodapé e página Contato). Mude aqui e o site inteiro muda.
// O WhatsApp do site antigo apontava para wa.me/2733735705 (sem o 55 do Brasil, o que abre outro país).
// Aqui vai com o 55. Qual número é o do comercial: [confirmar com a empresa].
export const CONTATOS = {
  telefone: '(27) 3373-5705',
  telefoneLink: 'tel:+552733735705',
  whatsapp: '552733735705',
  email: 'sac@wsnaturais.com.br',
  endereco: 'Rua Artur Pinto Santana, 414, Bairro Interlagos, Linhares - ES',
  razao: 'WS NATURAIS INDÚSTRIA E COMÉRCIO LTDA',
  instagram: 'https://www.instagram.com/wsnaturais/',
  facebook: 'https://www.facebook.com/people/WSnaturais/100069487419407/',
  linkedin: 'https://www.linkedin.com/company/ws-naturais/',
  youtube: 'https://www.youtube.com/@wsnaturais',
};

// Link do WhatsApp com a mensagem já escrita
export function linkWhatsApp(mensagem) {
  return `https://wa.me/${CONTATOS.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
export const MENSAGEM_REVENDA = 'Olá, WS Naturais! Quero revender os produtos WS. Pode me passar as informações do comercial?';
