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
- **Layout:** o conceito numa frase e um esboço em texto (ASCII) de cada aba; alinhamento (esquerda, centro, justificado).
- **Princípios:** três frases sobre o que torna este site único.

**Revisão do plano antes de construir:** pense em como seria um site para um pedido parecido de outro cliente. Se alguma parte do plano chegaria no mesmo lugar, ela é padrão e não escolha: revise, e escreva no roteiro o que mudou e por quê.

**Passada 2: construir seguindo o plano revisado.** Cuidado com a especificidade do CSS: classes de tipo (`.secao`) e de elemento (`.botao`) que se anulam, principalmente no espaçamento entre seções.

## Contenção e autocrítica
- **Gaste a ousadia num lugar só.** Um elemento memorável (a peça-assinatura); o resto, quieto e disciplinado. Corte enfeite que não serve ao negócio.
- **Piso de qualidade sem anunciar:** celular, foco visível no teclado, movimento reduzido respeitado, contraste, paleta harmônica.
- **Critique com prints enquanto constrói,** não só no fim.
- **Conselho da Chanel:** antes de sair de casa, olhe no espelho e tire um acessório. Antes de mostrar ao Lucas, tire um efeito.

## Tipografia
- **A palavra gigante é tipografia de exibição, não título de seção.** Na abertura e nas telas de produto, ela vai de 15 a 20 vw, em linha só, e a peça real passa por cima dela. Título "grande" de 5 rem ao lado de uma foto ainda é layout de modelo pronto.
- **Par de contraste:** grotesca firme + serifada itálica para a palavra que canta + mono pequena nas etiquetas. Uma família só, em pesos diferentes, deixa a página com cara de painel.
- Escala clara, com pesos, larguras e espaçamentos escolhidos (referência: *The Elements of Typographic Style*).
- Linhas com menos de 80 caracteres. Serifada pode ser um pouco mais longa; dê a ela um pouco mais de entrelinha que à sem serifa.
- No título, o próprio tratamento da letra é parte do desenho, não só o veículo do texto.

## Texto dentro do design
- Palavra no site existe para facilitar entender e usar. Pergunte o que a tela precisa dizer antes de escrever.
- Escreva do lado de quem usa: "Ver lojas abertas", não "Consultar unidades".
- Voz ativa. O botão diz exatamente o que acontece ("Pedir orçamento", não "Enviar"), e a ação mantém o mesmo nome no fluxo inteiro: o botão "Montar pedido" gera o aviso "Pedido montado".
- Erro e tela vazia dão direção: dizem o que houve e como resolver, sem pedir desculpa e sem ser vago. Tela vazia é convite para agir.
- Tom de conversa: verbo simples, só a primeira letra maiúscula, sem enchimento.
