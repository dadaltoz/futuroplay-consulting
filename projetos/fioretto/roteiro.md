# Fioretto · Roteiro do site (conceito escolhido: O balcão)

**Status:** construído e conferido em 15/12/2026 (`conferencia/conferencia.md`). Aguardando aprovação do Lucas. Prévia privada publicada em 15/12/2026 como demonstração não oficial: https://claude.ai/artifact/BvX5QsGAu6xYbiDR5mtNvC (só o Lucas vê).

Escolhido pelo Lucas em 15/12/2026. Proposta · Real Forte Lab. Não vai ao ar no domínio da Fioretto.

## Mapa das abas
| Aba | Arquivo | O que a pessoa faz | Microexperiência |
|---|---|---|---|
| Início | index.html | se serve no balcão: toca nos sabores da vitrine, enche o copinho, baixa o cartão "Meu copinho Fioretto" e vê a loja aberta mais perto | a bola cai da colher e assenta no copinho |
| Cardápio | cardapio.html | busca e filtra os 38 sabores, 18 picolés, açaí, 8 sobremesas, 4 bolos e 3 itens para levar | sabor de sorvete tem "Pôr no copinho", que leva de volta ao balcão |
| Lojas | lojas.html | acha a loja: mapa do litoral aceso, só abertas agora, busca por bairro, mais perto de mim | o mapa acende as lojas abertas pelo horário de agora |
| Nossa história | historia.html | lê 1982, as 4 etapas da fábrica e os 5 valores | a bola vermelha passa pelas quatro etapas na rolagem |
| Contato | contato.html | escreve à empresa ou vai para a loja | formulário com os assuntos do site antigo |

## Início, de cima para baixo
1. **Abertura (até 1,8 s, pula com clique):** o logo; o pingo vermelho do "i" desce e vira a primeira bola do copinho.
2. **O balcão:** vitrine com as cubas (abas: Frutas, Chocolates, Cremes e especiais, Sem lactose, Zero açúcar). Ao lado, o copinho. Tocar numa cuba põe uma bola daquele sabor. "Tirar a última" e "Esvaziar". O texto do site: "Aqui, quem monta o sorvete é você". Abaixo do copinho, a frase exata: "Complete com caldas, confeitos e coberturas à parte." Não há lista de caldas no site, então não inventamos.
3. **Pronto:** "Meu copinho Fioretto" (imagem para baixar) + "Monte de verdade na loja" com a loja aberta mais perto (só com permissão de localização) ou o total de lojas abertas agora.
4. **Escolha seu preferido:** os 5 cartões de categoria com as fotos reais.
5. **Nº 01, 02, 03:** os três valores do site.
6. **Desde 1982:** foto da família na praia + texto + botão para Nossa história.
7. **Quem prova, volta:** os 3 depoimentos, exatos.
8. **Um feed com gosto de férias:** @fiorettosorveteria.

## Direção de arte
- Fundo creme `#FAF6EB`; faixas inteiras em verde da marca `#93C14A`; vermelho `#E14843` só na bola, nos botões e nos destaques; verde-escuro `#12391E` para texto e rodapé.
- Títulos: Madurai Slab (fonte do manual da marca, tirada do site da Fioretto; licença para uso no site novo **[confirmar com a empresa]**), reserva Georgia. Texto: Inter (npm).
- Bola vermelha do logo como símbolo-guia: abre o site, marca a aba ativa, passa pelas etapas da história.
- Sem som.

## Imagens
- As 20 fotos do site antigo, em webp de até 1600 px (as três de 550 px ficam no tamanho delas).
- **Cubas dos sabores:** geradas no Nim (3 vitrines vistas de cima, 12 cubas cada), cortadas uma a uma. Cada cuba leva o selo "ilustração · aguardando foto da loja". Sabores zero e sem lactose usam a cuba do sabor base.
- As bolas no copinho são recortes redondos da cuba do sabor, com sombra feita em CSS.
- O copinho é desenhado em SVG, liso, sem logo (não redesenhamos embalagem da marca).

## Celular
- Balcão: o copinho fica fixo embaixo, pequeno, com o contador; a vitrine rola de lado em cada aba de categoria; tocar no copinho abre ele grande.
- Lojas: lista primeiro, mapa recolhível.
- Abertura mais curta (1,2 s).

## Regras
- Nenhum preço (o site antigo não tem).
- Botões reais: WhatsApp das lojas (wa.me), telefone (tel:), Como chegar (links do site antigo), Instagram.
- Formulário de contato não envia nada: o destino é **[confirmar com a empresa]**.
- Rodapé: "Proposta · Real Forte Lab".
