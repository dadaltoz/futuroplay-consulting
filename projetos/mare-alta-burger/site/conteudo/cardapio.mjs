// ============================================================
// CARDÁPIO DA MARÉ ALTA BURGER — MARCA FICTÍCIA
// Tudo aqui é inventado para a vitrine do Real Forte Lab:
// nomes, composições e PREÇOS DE EXEMPLO.
// Numa hamburgueria de verdade, quem declara cada preço é o dono
// ou quem responde pelo comercial da casa: troque os valores aqui.
// Preços em centavos (3690 = R$ 36,90).
// ============================================================

// Ingredientes que caem na pilha de "Monte o seu".
// tam     = largura e altura da foto recortada, em px (não mexer: vem da imagem)
// largura = largura na pilha, em relação ao pão (1 = mesma largura do pão)
// assenta = em que altura da própria foto, de baixo para cima, a próxima camada pousa
//           (0,35 = a 35% da altura). Ajuste só se a pilha ficar com buraco ou encavalada.
// preco   = preço de exemplo do adicional
export const ingredientes = {
  "pao-baixo": { nome: "Pão brioche (base)", tam: [572, 309], largura: 1.0, assenta: 0.5, preco: 0 },
  "pao-cima": { nome: "Pão de cima", tam: [638, 339], largura: 1.02, assenta: 0.9, preco: 0 },
  carne: { nome: "Carne na chapa", tam: [730, 325], largura: 1.04, assenta: 0.5, preco: 1200 },
  cheddar: { nome: "Cheddar", tam: [861, 365], largura: 1.06, assenta: 0.3, preco: 400 },
  "queijo-prato": { nome: "Queijo prato", tam: [842, 408], largura: 1.06, assenta: 0.3, preco: 400 },
  bacon: { nome: "Bacon", tam: [826, 384], largura: 1.12, assenta: 0.3, preco: 600 },
  alface: { nome: "Alface", tam: [856, 441], largura: 1.14, assenta: 0.32, preco: 200 },
  tomate: { nome: "Tomate", tam: [712, 346], largura: 0.96, assenta: 0.3, preco: 200 },
  "cebola-roxa": { nome: "Cebola roxa", tam: [749, 277], largura: 0.96, assenta: 0.32, preco: 200 },
  "cebola-caramelizada": { nome: "Cebola caramelizada", tam: [752, 451], largura: 0.92, assenta: 0.34, preco: 400 },
  picles: { nome: "Picles", tam: [742, 248], largura: 0.94, assenta: 0.38, preco: 300 },
  ovo: { nome: "Ovo na chapa", tam: [739, 461], largura: 1.0, assenta: 0.26, preco: 400 },
};

// Ordem dos botões em "Monte o seu" (o pão de baixo já começa na chapa; o de cima fecha)
export const recheios = ["carne", "cheddar", "queijo-prato", "bacon", "cebola-caramelizada", "ovo", "alface", "tomate", "cebola-roxa", "picles"];

// Preço de exemplo do pão (base do lanche montado)
export const precoPao = 800;

// Lanches da casa. "camadas" vai de baixo para cima, sem os pães.
export const lanches = [
  {
    id: "preamar", nome: "Preamar", foto: "mestra", preco: 3690,
    descricao: "O da casa. Carne alta na chapa, cheddar escorrendo, bacon, cebola caramelizada, tomate e alface.",
    camadas: ["carne", "cheddar", "bacon", "cebola-caramelizada", "tomate", "alface"],
  },
  {
    id: "baixa-mar", nome: "Baixa-mar", foto: "baixa-mar", preco: 2690,
    descricao: "O simples bem feito: carne, queijo prato derretido e picles.",
    camadas: ["carne", "queijo-prato", "picles"],
  },
  {
    id: "mare-cheia", nome: "Maré Cheia", foto: "mare-cheia", preco: 3990,
    descricao: "Duas carnes, dois cheddar, cebola roxa e picles.",
    camadas: ["carne", "cheddar", "carne", "cheddar", "cebola-roxa", "picles"],
  },
  {
    id: "ressaca", nome: "Ressaca", foto: "ressaca", preco: 3790,
    descricao: "Alface embaixo, carne, cheddar, bacon e ovo com a gema mole.",
    camadas: ["alface", "carne", "cheddar", "bacon", "ovo"],
  },
  {
    id: "mangue", nome: "Mangue", foto: "mangue", preco: 3190,
    descricao: "O fresco: carne, queijo prato, cebola roxa, tomate e muita alface.",
    camadas: ["carne", "queijo-prato", "cebola-roxa", "tomate", "alface"],
  },
  {
    id: "quebra-mar", nome: "Quebra-mar", foto: "quebra-mar", preco: 4890,
    descricao: "Três carnes, três cheddar, bacon e cebola caramelizada. Para quem chegou com fome.",
    camadas: ["carne", "cheddar", "carne", "cheddar", "carne", "cheddar", "bacon", "cebola-caramelizada"],
  },
];

// Itens sem foto (porções, bebidas e sobremesas)
export const outros = [
  { id: "batata-chapa", tipo: "porcoes", nome: "Batata da chapa", descricao: "Batata rústica com sal grosso e alecrim.", preco: 1990 },
  { id: "aneis-cebola", tipo: "porcoes", nome: "Anéis de cebola", descricao: "Empanados na hora, com maionese da casa.", preco: 2290 },
  { id: "batata-cheddar", tipo: "porcoes", nome: "Batata com cheddar e bacon", descricao: "A batata da chapa coberta de cheddar e bacon.", preco: 2990 },
  { id: "refri", tipo: "bebidas", nome: "Refrigerante em lata", descricao: "350 ml.", preco: 690 },
  { id: "suco", tipo: "bebidas", nome: "Suco do dia", descricao: "Pergunte no balcão qual é a fruta.", preco: 990 },
  { id: "mate", tipo: "bebidas", nome: "Mate gelado com limão", descricao: "Feito na casa.", preco: 790 },
  { id: "agua", tipo: "bebidas", nome: "Água", descricao: "Com ou sem gás.", preco: 450 },
  { id: "brownie", tipo: "sobremesas", nome: "Brownie na chapa", descricao: "Quente, com sorvete de creme.", preco: 1690 },
  { id: "shake", tipo: "sobremesas", nome: "Milk-shake de doce de leite", descricao: "400 ml.", preco: 2190 },
];

export const tipos = { lanches: "Lanches", porcoes: "Porções", bebidas: "Bebidas", sobremesas: "Sobremesas" };

// Horários de exemplo (marca fictícia)
export const horarios = [
  ["Segunda", "fechado"],
  ["Terça a quinta", "18h às 23h"],
  ["Sexta e sábado", "18h à meia-noite"],
  ["Domingo", "18h às 22h30"],
];

// Formata centavos em reais: 3690 -> "R$ 36,90"
export function reais(centavos) {
  return "R$ " + (centavos / 100).toFixed(2).replace(".", ",");
}
