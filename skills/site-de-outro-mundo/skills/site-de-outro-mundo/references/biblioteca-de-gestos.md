# Biblioteca de gestos

O gesto é o que a pessoa FAZ no site, e ele imita o que o cliente faz quando compra daquela empresa.
Esta lista é ponto de partida. Se o negócio não está aqui, use o método do fim.

## Princípios
1. **Uma mecânica-assinatura, muito bem feita.** Ela fica no Início. As outras abas ganham microexperiências menores, todas da mesma família.
2. **A ideia sai da própria marca.** Slogan, história, nome de produto, ritual de uso. A Lança tem "em cada momento do seu dia", então o gesto foi arrastar o sol pelo dia.
3. **Tátil.** Tudo responde ao toque: hover, arrasto com inércia, quique, sombra que segue a luz e som opcional.
4. **Termina em ação.** Todo gesto desemboca num botão real: WhatsApp, pedido, orçamento, visita ou ligação.
5. **Funciona no celular.** Se o gesto não vira toque com o polegar, ele está errado. O botão de ação fica embaixo, ao alcance do polegar. Todo alvo tem pelo menos 44 px e 8 px de folga. Todo arrastar (montar o prato, encher o caminhão) tem também um botão "+ adicionar", para quem não consegue arrastar.

## Catálogo por segmento

| Segmento | Gesto | Momento "caramba" | Técnica |
|---|---|---|---|
| Incorporadora / prédio | Apontar o prédio e escolher o andar e o apartamento | Zoom até dentro do apartamento, com a vista real da janela | Three.js, câmera voando + sequência de imagens |
| Estádio / eventos | Clicar na poltrona | Ver o campo do ângulo daquela poltrona | Three.js procedural (estádio feito em código) |
| Restaurante / hamburgueria | Montar o prato camada por camada | Os ingredientes caem e se empilham com física | Sequência de imagens ou matter.js |
| Padaria / café | Abrir o forno no horário certo | O pão cresce e doura conforme a hora | Sequência de imagens presa ao relógio ou arrasto |
| Marca de alimentos | Levar o produto ao momento de consumo | A mesa muda com a hora do dia | Céu + mesa em camadas, produtos com mola |
| Distribuidora | Soltar o produto no mapa | Pontos de venda acendem pelo estado | Mapa 3D com pontos em instância |
| Transportadora / logística | Carregar o caminhão | Paletes encaixando e a rota desenhando | Tetris 3D + linha animada no mapa |
| Concessionária | Configurar o carro | Cor e roda trocam com reflexo real | Modelo 3D ou fotos 360° em sequência |
| Hotel / pousada | Abrir a janela do quarto | Vista no pôr do sol, com som do lugar | Vídeo preso ao arrasto + áudio opcional |
| Clínica odontológica / estética | Deslizar antes e depois | O sorriso muda sob o dedo | Comparador com máscara |
| Academia | Tocar no músculo do corpo 3D | Abre o treino daquele músculo | Modelo 3D com áreas clicáveis |
| Escola / curso | Subir de nível | Uma trilha que se ilumina etapa por etapa | SVG animado na rolagem |
| Escritório de advocacia / contabilidade | Abrir a pasta do caso | Documentos se organizam em ordem | Camadas de papel com física leve |
| Consultoria | Destravar o gargalo | Engrenagens voltam a girar | SVG e canvas com engrenagens ligadas |
| Imobiliária (aluguel) | Andar pela rua do bairro | Fachadas disponíveis acendem | Panorama em faixa com cartões |
| Moda / loja de roupa | Vestir o look | A peça cai no corpo e gira | Sequência de imagens 360° |
| Joalheria | Girar a joia na luz | Brilho que acompanha o mouse | Shader de reflexo ou sequência |
| Pet shop / veterinária | Escolher o seu bicho | O site inteiro se adapta àquele animal | Troca de tema e de conteúdo |
| Construtora / reforma | Arrastar o tempo da obra | Do terreno vazio à casa pronta | Sequência de imagens no arrasto |
| Agro / fazenda | Plantar e colher | A safra cresce na rolagem | Camadas e partículas |
| Cervejaria / bebidas | Encher o copo | O líquido sobe com espuma de verdade | Shader de fluido ou sequência |
| Time de futebol | Entrar em campo pelo túnel | O estádio explode em som e luz | Vídeo preso à rolagem + áudio |
| Farmácia | Montar a rotina do dia | Lembretes viram uma linha do tempo | Cartões arrastáveis |
| Oficina mecânica | Abrir o capô | As peças se separam com o nome de cada uma | Vista explodida, sequência ou 3D |
| Indústria / fabricante | Abrir a peça em camadas | Cada camada acende com o material e a norma reais | Fotos por camada recortadas na mesma luz + rolagem presa |
| Indústria de bebida ou alimento | Trocar a variante | O mundo em volta troca de cor e de matéria-prima; a embalagem fica parada | Fotos da embalagem + fundos por variante + capítulo filmado |
| Distribuidora regional | Digitar o CEP | A rota acende até a cidade e mostra o dia de entrega declarado | Mapa em SVG + campo na primeira tela |
| Ótica | Pôr os óculos | O site embaçado fica nítido atrás das lentes | Duas camadas e máscara (receita 30) |
| Arquitetura / engenharia | Riscar o projeto | O traço técnico se desenha sobre a foto do terreno real | SVG sobre quadros da mesma câmera |

## O verbo da transição
Escolha a transição pelo que o ofício faz com a matéria, e use o mesmo verbo na troca de produto e no pulo longo do menu (receita 26): a pizzaria **corta**, o café **sobe** como folha, a ótica **foca**, a padaria **levanta farinha**, a gráfica **imprime**, a transportadora **carrega**, a sorveteria **derrete** ou **pinga**. Esmaecer genérico é a transição de quem não pensou no ofício.

## Método para um segmento novo (5 perguntas)
1. O que o cliente **pega na mão, escolhe ou imagina** na hora de comprar?
2. Qual frase, slogan ou ritual **a própria marca** já usa?
3. Qual **transformação** o produto promete (antes → depois, vazio → cheio, frio → quente)?
4. Dá para a pessoa **causar** essa transformação com o dedo?
5. Onde ela termina: **qual botão** leva à venda?

A resposta da 4 é o gesto. A da 3 é o momento "caramba".
