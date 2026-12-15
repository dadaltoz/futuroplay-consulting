# Roteiro · Maré Alta Burger (marca fictícia) · conceito "A chapa"

Escolhido pelo Lucas em 15/12/2026: conceito 1, "A chapa".
Frase: hamburgueria: os ingredientes caem e se empilham quando a pessoa toca em cada um.

## Mapa das abas
| Aba | Arquivo | O que aparece | O que a pessoa faz | Microexperiência |
|---|---|---|---|---|
| Início | index.html | Faixa azul-maré com "MARÉ ALTA" gigante atrás. O lanche se monta sozinho em 1,6 s (pão, carne, cheddar, bacon, cebola, tomate, alface, pão). Depois: os 6 lanches, a chapa, chamada para montar e para pedir. | Toca em "Monte o seu" ou num lanche. Um clique pula a abertura. | O lanche montado balança de leve; ao passar o mouse num lanche do cardápio, ele "sobe" um degrau. |
| Cardápio | cardapio.html | 6 lanches com foto e camadas, porções, bebidas e sobremesas. Preço de exemplo. | Busca por nome ou ingrediente, filtra por tipo, põe na comanda ou abre o lanche em "Monte o seu" para mexer. | A comanda no canto conta os itens e balança quando entra um. |
| Monte o seu | monte.html | Pão de baixo parado em cima de uma chapa. Ao lado, os 10 recheios em botões com foto. Régua "nível da maré". Comanda de papel com o total. | Toca num ingrediente: ele cai do alto, quica, assenta e escorrega um pouco. "Tirar o último", "Começar de novo", "Fechar o lanche" (cai o pão de cima) e "Pôr na comanda". | A pilha cresce e a câmera se afasta, como a maré subindo; a régua sobe junto. |
| A casa | casa.html | História curta (fictícia), a chapa, o balcão e o jeito de fazer em 4 passos. | Lê e rola. | Os 4 passos aparecem um por vez, cada um com a camada correspondente. |
| Onde estamos | onde.html | Mapa desenhado em código de uma ilha (sem endereço real), horários de exemplo. | Lê; botão para pedir. | A maré do mapa sobe e desce devagar. |
| Pedir | pedir.html | A comanda completa, nome, retirar ou entregar, observação. | Revisa, tira item e toca em "Mandar a comanda pelo WhatsApp". | A mensagem pronta aparece e avisa: numa hamburgueria de verdade, aqui abriria o WhatsApp dela. Botão "Copiar mensagem". |

## Regras desta vitrine
- Cardápio, nomes, preços e história são inventados e estão num só arquivo (`site/conteudo/cardapio.mjs`), com "preço de exemplo" ao lado de cada preço.
- Nenhum depoimento, avaliação, número de clientes, prêmio, telefone ou endereço real.
- Toda foto leva o selo "imagem gerada por IA".
- Rodapé de todas as abas: "Marca fictícia · vitrine do Real Forte Lab".
- A comanda fica na aba do navegador (sessionStorage): passa de uma aba do site para outra e some ao fechar o navegador. Nada vai para servidor.

## Direção de arte
- Cores do `marca.md`: azul-maré em faixas inteiras, areia no fundo, cheddar nos botões, tomate no preço, carvão no texto.
- Letras: Anton (nome e títulos, pesada e condensada), Instrument Serif itálico (detalhes), DM Sans (texto). Todas servidas pelo próprio site.
- Textura: papel de comanda (picote, linhas) e azulejo azul da chapa.
- Som: nenhum.

## Celular
- Monte o seu: a pilha fica em cima, os ingredientes viram uma fileira que rola para o lado, embaixo, e a comanda vira uma barra fixa no rodapé com o total e o botão.
- Início: abertura igual, o nome gigante quebra em duas linhas.
- Movimento reduzido: sem queda nem balanço; o lanche aparece montado e cada toque põe a camada direto no lugar.

## Limites de tamanho das fotos
- Cada camada aparece com no máximo 440 px de largura na tela, abaixo da largura original das fotos (572 a 861 px).
- Fotos dos lanches no cardápio: no máximo 520 px; os ambientes, no máximo 1600 px.

## Prévia privada
- 15/12/2026: https://claude.ai/artifact/YDJMfwRmPFSBCRwK7T7ELC (55 arquivos, só o Lucas vê). Esperando aprovação.
