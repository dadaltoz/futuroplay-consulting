// Cardápio da Fioretto: todos os nomes e textos foram copiados do site antigo (cardapio.html).
// "cuba" é o arquivo da foto da cuba em public/img/cubas/ (ilustração gerada por IA até a loja mandar fotos).
// Sabores zero e sem lactose usam a cuba do sabor base.

export const gruposSorvete = [
  { id: "frutas", nome: "Frutas" },
  { id: "chocolates", nome: "Chocolates" },
  { id: "cremes", nome: "Cremes e especiais" },
  { id: "sem-lactose", nome: "Sem lactose" },
  { id: "zero", nome: "Zero açúcar" },
];

const s = (grupo, nome, cuba, nota = "") => ({
  id: cuba + (grupo === "zero" ? "-zero" : grupo === "sem-lactose" ? "-sem-lactose" : ""),
  grupo, nome, cuba, nota,
});

export const sabores = [
  s("frutas", "Banana Flambada", "banana-flambada"),
  s("frutas", "Cereja Silvestre", "cereja-silvestre"),
  s("frutas", "Coco", "coco"),
  s("frutas", "Coco com Abacaxi", "coco-com-abacaxi"),
  s("frutas", "Jabuticaba", "jabuticaba"),
  s("frutas", "Limão", "limao"),
  s("frutas", "Maracujá", "maracuja"),
  s("frutas", "Mirtilo", "mirtilo"),
  s("frutas", "Morango", "morango"),
  s("frutas", "Morango Cravejado", "morango-cravejado"),
  s("frutas", "Mousse de Frutas Vermelhas", "mousse-de-frutas-vermelhas"),
  s("chocolates", "Chocolate", "chocolate"),
  s("chocolates", "Chocolate com Nutella", "chocolate-com-nutella"),
  s("chocolates", "Chocolate com Ovomaltine", "chocolate-com-ovomaltine"),
  s("chocolates", "Chocolate com Paçoca", "chocolate-com-pacoca"),
  s("chocolates", "Chocolate com Pedaços de Chocolate", "chocolate-com-pedacos"),
  s("chocolates", "Chocolate Crocante", "chocolate-crocante"),
  s("chocolates", "Coco com Chocolate Branco", "coco-com-chocolate-branco"),
  s("chocolates", "Menta com Chocolate", "menta-com-chocolate"),
  s("cremes", "Amendoim com Caramelo Salgado", "amendoim-com-caramelo-salgado"),
  s("cremes", "Café", "cafe"),
  s("cremes", "Creme", "creme"),
  s("cremes", "Doce de Leite com Flocos", "doce-de-leite-com-flocos"),
  s("cremes", "Doce de Leite Trufado", "doce-de-leite-trufado"),
  s("cremes", "Flocos", "flocos"),
  s("cremes", "Ninho Trufado", "ninho-trufado"),
  s("cremes", "Nozes", "nozes"),
  s("cremes", "Passas ao Rum", "passas-ao-rum"),
  s("cremes", "Pistache", "pistache"),
  s("cremes", "Torta de Limão", "torta-de-limao"),
  s("cremes", "Trufado de Pistache", "trufado-de-pistache"),
  s("sem-lactose", "Morango sem Lactose", "morango-sorbet", "sem leite"),
  s("zero", "Açaí Zero", "acai", "sem adição de açúcar"),
  s("zero", "Açaí com Leite em Pó Zero", "acai-com-leite-em-po", "sem adição de açúcar"),
  s("zero", "Baunilha Zero", "baunilha", "sem adição de açúcar"),
  s("zero", "Chocolate com Nutella Zero", "chocolate-com-nutella", "sem adição de açúcar"),
  s("zero", "Coco Zero", "coco", "sem adição de açúcar"),
  s("zero", "Ninho Trufado Zero", "ninho-trufado", "sem adição de açúcar"),
];

export const picoles = [
  { grupo: "Cremes e clássicos", itens: ["Chocolate", "Coco", "Coco Crocante", "Doce de Leite", "Ninho Trufado", "Nutella", "Ovomaltine", "Pistache"] },
  { grupo: "Frutas", itens: ["Açaí com Leite em Pó", "Jabuticaba", "Mirtilo", "Morango com Leite Condensado", "Mousse de Maracujá"] },
  { grupo: "Sem lactose", nota: "sem leite", itens: ["Limão Siciliano", "Morango", "Uva"] },
  { grupo: "Zero açúcar", nota: "sem adição de açúcar", itens: ["Coco Zero", "Pistache Zero"] },
];

export const acai = [
  ["Puro", "para quem gosta do sabor intenso da fruta"],
  ["Com complementos", "granola, leite em pó, banana, morango, leite condensado e paçoca, entre outros"],
  ["Tamanhos", "opções para todas as fomes, no copo ou na tigela"],
];

export const sobremesas = [
  { nome: "Banana Split", foto: "foto-03", texto: "3 bolas de sorvete, banana, cereja, chantilly, calda à escolha (chocolate, caramelo ou morango), castanha de caju e biscoitinho." },
  { nome: "Volcano", foto: "foto-04", texto: "3 bolas de sorvete, morangos picados, Kit Kat, biscoito Oreo, Nutella, chantilly, castanha de caju e biscoitinhos." },
  { nome: "Petit Gateau", foto: "foto-05", texto: "Bolo crocante com calda de chocolate quente por dentro e 1 bola de sorvete. Sugestão da casa: sorvete de creme." },
  { nome: "Suave Bahia", foto: "foto-06", texto: "1 bola de sorvete de creme, cocada quente, chantilly, cereja, biscoitinho e coco ralado queimado." },
  { nome: "Excalibur", texto: "1 bola de sorvete de creme, petit gateau, calda de chocolate especial, chantilly, castanha de caju e um picolé de morango espetado nestas delícias." },
  { nome: "Sundae", texto: "2 bolas de sorvete, cereja, chantilly, calda à escolha (chocolate, caramelo ou morango), castanha de caju e biscoitinho." },
  { nome: "Capuccino Gelado", texto: "Sorvete de café batido com capuccino e finalizado com chantilly." },
  { nome: "Milk Shake", texto: "Sorvete do sabor que você escolher, batido com leite. Nas versões 300 ml ou garrafa de 400 ml." },
];

export const bolos = [
  { nome: "Tentação", foto: "foto-07", texto: "O equilíbrio perfeito entre doçura e frescor." },
  { nome: "Super Black", foto: "foto-08", texto: "Intenso, para os apaixonados por chocolate." },
  { nome: "Sonho Gelado", foto: "foto-09", texto: "Camadas cremosas que fazem jus ao nome." },
  { nome: "Paçoca", foto: "foto-10", texto: "Para quem ama o encontro do sorvete com o amendoim." },
];

export const paraLevar = [
  { nome: "Sorvete no pote", foto: "foto-11", texto: "Seu sabor preferido em potes de 300 ml, 500 ml e 800 ml, além da caixa de 1,5 litro." },
  { nome: "Açaí no pote", foto: "foto-12", texto: "O açaí Fioretto em potes de 300 ml e 500 ml, pronto para montar em casa." },
  { nome: "Caixa de picolés", foto: "foto-13", texto: "10 unidades dos seus sabores preferidos para ter sempre à mão." },
];

// Depoimentos exatos do site antigo (Início)
export const depoimentos = [
  { texto: "Uma das melhores sorveterias da região, sem sombra de dúvidas. Grande variedade de sabores, todos com excelente qualidade. Sistema self service além de preparações clássicas pedidas à parte.", autor: "Leandro Passos", lugar: "Linhares, ES" },
  { texto: "Essa rede de sorveterias é maravilhosa. Estive em Vitória, Vila Velha e Guarapari. Experimentei nos três lugares, uma delícia. Variedade de sabores e incrementos como caldas e confeitos.", autor: "Flavia", lugar: "ES" },
  { texto: "Eu amo os sorvetes da Fioretto desde sempre! Não sou de comer muitos doces, mas a Fioretto eu não resisto!", autor: "Thaliane Teodoro", lugar: "" },
];
