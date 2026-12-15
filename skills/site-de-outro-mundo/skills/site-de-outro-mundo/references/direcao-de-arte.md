# Direção de arte: plano, revisão contra o "padrão de IA", construção e crítica

Leia na etapa 6 (roteiro), antes de escrever código, e de novo na conferência. Adaptado da skill `frontend-design` (licença Apache 2.0, catálogo aitmpl.com / davila7/claude-code-templates), com as regras da casa por cima.

## Postura
Você é o diretor de arte de um estúdio que dá a cada cliente uma identidade que não se confunde com a de ninguém. O cliente já recusou propostas com cara de template e está pagando por um ponto de vista. Escolha paleta, tipografia e layout **para este negócio**, e arrisque quando o negócio justificar. A marca do cliente (logo e cores medidas em `marca.md`) vem sempre primeiro.

## As escolhas saem do ofício
Ramo, matéria-prima, materiais e vocabulário do cliente são a fonte das escolhas visuais. O site de uma distribuidora de alimentos não se parece com o de um escritório de advocacia. Use o conteúdo real do raio-x do começo ao fim. A abertura mostra a coisa mais característica do mundo daquele cliente, na forma mais adequada: frase, imagem, animação, demonstração ao vivo ou o simulador do ofício. "Número grande com legenda pequena e um degradê de destaque" é o padrão de qualquer página; use só se for mesmo a melhor opção.

## Sinais de página gerada por IA (evite, a não ser que a marca peça)
1. Fundo creme (perto de #F4F1EA) com serifada de alto contraste e destaque terracota (perto de #D97757, a cor do próprio Claude, que entrega a origem).
2. Fundo quase preto com um único destaque verde-ácido ou vermelhão.
3. Diagramação de jornal com fios finos, cantos retos e colunas densas.
4. O kit de cartões de SaaS: tudo picado em cartões iguais e arredondados, o mesmo raio de canto em tudo, a mesma sombra cinza suave (rgba(0,0,0,.1)) e degradês de enfeite.
5. Acessórios de template que aparecem em qualquer assunto: rótulo em CAIXA-ALTA espaçada acima de cada título; dados ligados por ponto médio ("A · B · C"); rótulos "PALAVRA — fragmento"; preto tingido (#0B0B0B, #111) no lugar do preto; fonte mono para rótulos pequenos; seta "→" no fim de link e botão.

Tipografia que entrega IA:
- uma palavra só do título em itálico, negrito ou outra cor;
- caixa-alta em rótulos;
- rótulo desnecessário acima do conteúdo;
- numeração 01 / 02 / 03 em conteúdo que não é sequência (passo a passo e linha do tempo podem).

Movimento que entrega IA: entrada "surge e sobe" em toda seção e efeito de passar o mouse em todo cartão. **Um momento orquestrado** (uma abertura, uma revelação) vale mais que efeitos espalhados. Movimento que responde a um gesto da pessoa (abrir, expandir, confirmar, a bola cair no copinho) é bem-vindo, porque mostra o que mudou.

**Quando a marca cai num desses padrões** (na Fioretto, o creme e o vermelho do próprio site), mantenha as cores da marca e mude o resto: layout, tipografia, ritmo e a peça-assinatura.

## Processo em duas passadas
**Passada 1: o plano, escrito no `roteiro.md` antes do código.**
- **Cor:** de 4 a 6 hex com nome, saídos de `marca.md`.
- **Tipo:** as famílias e o papel de cada uma. Uma família basta; se forem duas, que sejam claramente diferentes. Nada das famílias que você usaria em qualquer projeto.
- **Materiais (é daqui que sai a troca de material entre seções):**
  - Liste 7 candidatos tirados da casa do comprador: a embalagem que ele compra, o guia impresso que lê, a placa da rua dele, o uniforme da profissão, o equipamento do ofício, a notação técnica da área (tabela nutricional, planta, ficha técnica), a matéria-prima.
  - Se mais de 3 forem da mesma família (papel, metal, vidro, tecido, matéria comestível, letra pintada…), cave até cobrir **3 famílias**. O primeiro que vem à cabeça é o mais genérico; o terceiro ou o quarto costuma ser o mais lembrável.
  - Escolha de 3 a 4 e escreva a tabela **"Fundos nomeados"**: nome do material, cor de fundo, cor do texto, cor de acento e em que seção entra. Exemplo na sorveteria: vidro da vitrine, mármore do balcão, papel do copinho, calda escura. Cada seção usa um deles, e **nunca 3 seções seguidas com o mesmo**.
- **Cor de destaque que pertence à matéria:** o acento só aparece onde a matéria dele existe (o dourado da calda só na calda, o laranja da fagulha só na solda, o âmbar da luz de pista só na luz). Na interface fica o neutro e a cor da marca.
- **Um conceito fotográfico só para todas as imagens:** uma ideia que faz 40 fotos parecerem uma campanha ("toda peça vestida numa estátua de mármore", "todo produto sobre a pedra da região"). Escreva a frase do conceito antes de gerar ou pedir fotos.
- **Grafismo-assinatura:** um sinal do ofício (carimbo, pesponto, traço de régua, recorte, grade da planta) que aparece no herói e se repete 2 ou 3 vezes, costurando as seções. É sinal gráfico, nunca o produto desenhado.
- **Layout:** o conceito numa frase e um esboço em texto (ASCII) de cada aba; alinhamento (esquerda, centro, justificado).
- **Menu:** também é decisão de direção de arte, porque aparece em todas as abas. A barra "logo à esquerda, links no meio, botão à direita" lida três vezes vira assinatura de gerador. Alternativas: barra de comando embaixo, faixa de status com dado vivo, índice horizontal, menu escondido na abertura e que aparece ao rolar, barra lateral fixa no computador.
- **Princípios:** três frases sobre o que torna este site único.

**Revisão do plano antes de construir:** pense em como seria um site para um pedido parecido de outro cliente. Se alguma parte do plano chegaria no mesmo lugar, ela é padrão e não escolha: revise, e escreva no roteiro o que mudou e por quê.

**Passada 2: construir seguindo o plano revisado.** Cuidado com a especificidade do CSS: classes de tipo (`.secao`) e de elemento (`.botao`) que se anulam, principalmente no espaçamento entre seções.

## Contenção e autocrítica
- **Gaste a ousadia num lugar só.** Um elemento memorável (a peça-assinatura); o resto, quieto e disciplinado. Corte enfeite que não serve ao negócio.
- **Piso de qualidade sem anunciar:** celular, foco visível no teclado, movimento reduzido respeitado, contraste, paleta harmônica.
- **Critique com prints enquanto constrói,** não só no fim.
- **Conselho da Chanel:** antes de sair de casa, olhe no espelho e tire um acessório. Antes de mostrar ao Lucas, tire um efeito.

## Tipografia
- **A palavra gigante é tipografia de exibição, não título de seção.** Na abertura e nas telas de produto, ela encosta nas duas bordas, em linha só, e a peça real passa por cima dela. Meça pela tinta da fonte (receita 18), não por vw. Título "grande" de 5 rem ao lado de uma foto ainda é layout de modelo pronto.
- **Escolha a fonte pela voz do mundo do cliente,** não por lista: cartaz de feira e letreiro pintado (sorveteria, hortifruti), egípcia de embalagem (alimento industrial), grotesca de placa e de máquina (indústria, logística), serifada de livro e de jornal (advocacia, editora), letra de receita médica e de tabela de exame (saúde). Playfair, Newsreader, Instrument Serif, Fraunces, Space Mono e IBM Plex já são o "padrão de gerador": só entram se a marca usar.
- **Par de contraste:** uma de exibição com personalidade e uma de texto neutra, sem terceira família. O itálico (ou a outra cor) aparece **uma vez por aba**, na palavra que canta da abertura ou da tela de produto, nunca em todo título; a letra mono, só onde o ofício tem dado técnico real (lote, norma, temperatura). Isso resolve o conflito com os sinais de IA da lista acima: o erro é o tratamento repetido em todo título, não o tratamento em si.
- Escala clara, com pesos, larguras e espaçamentos escolhidos (referência: *The Elements of Typographic Style*).
- Linhas com menos de 80 caracteres. Serifada pode ser um pouco mais longa; dê a ela um pouco mais de entrelinha que à sem serifa.
- No título, o próprio tratamento da letra é parte do desenho, não só o veículo do texto.

## Texto dentro do design
- Palavra no site existe para facilitar entender e usar. Pergunte o que a tela precisa dizer antes de escrever.
- **Orçamento de palavras:** título até 12 palavras, parágrafo até 45, aba de serviço até cerca de 500. Quando passar, não corte adjetivo: troque o parágrafo por material (uma foto com legenda de uma linha, uma lista de três, uma citação em tamanho de exibição, um número grande **só se for número real do cliente**).
- **Lista de serviços ou de linhas de produto como índice tipográfico numerado,** no lugar da grade de cartões iguais: cada item é uma linha da largura da tela (número, nome grande, prazo ou unidade à direita). Ao passar o mouse, a foto do serviço passa por trás da linha; no celular, cada linha vira uma faixa tocável que abre a foto. Aqui a numeração é permitida, porque é índice de verdade.
- Escreva do lado de quem usa: "Ver lojas abertas", não "Consultar unidades".
- Voz ativa. O botão diz exatamente o que acontece ("Pedir orçamento", não "Enviar"), e a ação mantém o mesmo nome no fluxo inteiro: o botão "Montar pedido" gera o aviso "Pedido montado".
- Erro e tela vazia dão direção: dizem o que houve e como resolver, sem pedir desculpa e sem ser vago. Tela vazia é convite para agir.
- Tom de conversa: verbo simples, só a primeira letra maiúscula, sem enchimento.
