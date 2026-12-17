# Profitize Build, grupo E: os detalhes (61 componentes e 10 motions)

Feita em 17/12/2026, sem login, sem compra e sem enviar formulário. Os botões de "enviar" que aparecem dentro das demonstrações foram clicados só na demonstração, que não manda nada para lugar nenhum. Foram vistos os 71 itens.

**Como foi olhado:**
- **Motions (10):** baixei a prévia em vídeo e tirei uma folha de 12 quadros de cada uma.
- **Componentes (61):** quase nenhum tem vídeo de prévia, porque a página mostra a demonstração ao vivo. Abri cada página num navegador sem login, gravei a área da demonstração enquanto um roteiro fixo de 18 s mexia nela (parado, mouse varrendo, digitar no campo ou passar sobre o botão, clique, espera, rolagem, arrasto, mouse sai) e tirei folhas de 12 quadros: a geral e a do clique.
- Quando uma mecânica foi rápida demais para a folha (virar, explodir confete, tapar os olhos), gravei de novo só aquele gesto e tirei uma "rajada" de 12 quadros em 1,5 a 4,5 s.
- Os 7 componentes que têm vídeo de prévia (campo, hélice, relevo, mercúrio, cristal, âncora, esteira) foram vistos pela prévia e também ao vivo.
- Todos os mp4 foram apagados. As folhas estão em `/tmp/claude-0/s/445550524274/scratchpad/varredura/hoje/E/<slug>/` e as anotações item a item em `/tmp/claude-0/s/445550524274/scratchpad/E_scripts/notas.md`.

**Limites:**
- A versão em português dos vídeos ("/pt/") deu 404, então usei "/en/".
- As fotos de banco de imagens (images.unsplash.com) não carregam na rede daqui. Por isso o avatar-group, o progressive-blur-card, o interactive-selector, o works-wheel, o card-fan-carousel, as bolhas do 3d-globe, a foto do sign-in-page e o fundo do liquid-glass-dock aparecem sem foto. A mecânica aparece mesmo assim. O que depende da foto (o zoom, a refração) está como "não dá para ver no vídeo".
- Daqui levamos só a mecânica: nenhum código, texto ou imagem deles.

**Como ler as tabelas:**
- *Duração* é o tempo do efeito, medido nos quadros.
- *Enjoa?* responde: depois de 10 repetições do mesmo gesto, isso cansa?
- **[CONDUZ]** marca o item que serve para o **produto conduzir a descida**: o produto atravessa a página e muda de estado a cada seção. Os estados são: inteiro; aberto ou explodido, com legenda; montado ou embalado; em fileira para escolher.

---

## Botão

| Item | Verbo (o que faz) | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [delivery-order-button](https://www.profitizebuild.com/componentes/delivery-order-button) **[CONDUZ]** | **Despachar.** No clique, o texto some e uma moto com a caixa entra pela esquerda do botão. Ela fica parada balançando, arranca com linhas de velocidade, aparece "✓ pedido a caminho" e o botão volta ao normal. | ~6 s (moto parada ~1,5–2 s, confirmação ~2,5 s) | Uma vez por clique | Sim, se clicar 10 vezes: a espera da moto parada cansa. Cortar a espera para ≤0,5 s. | Hamburgueria, distribuidora, transportadora, qualquer entrega: **o produto embalado sai pelo botão.** |
| [confetti-submit-button](https://www.profitizebuild.com/componentes/confetti-submit-button) | **Confirmar com festa.** O botão encolhe em 3 pontinhos pulando (~1 s), vira "✓ inscrito" e solta confete a partir dele, que sobe e cai sobre o título. A nota embaixo fica verde. No erro, o campo ganha borda e mensagem vermelhas. | ~3,5 s até voltar | Uma vez por envio | Não, porque só acontece uma vez por envio. O confete repetido em todo botão enjoaria. | Cerveja e festa (confete = espuma ou tampinhas). Perfumaria (borrifo fino em vez de confete). |
| [slide-confirm-button](https://www.profitizebuild.com/componentes/slide-confirm-button) | **Puxar até o fim.** Parado, os pontinhos da seta andam (uma dica sutil). No arrasto, a alça **estica como borracha** e cobre o texto. No fim, a pílula fica laranja com um carregador (~1 s), depois aparece o ✓ e um balão de confirmação em cima (~1,5 s), e tudo volta ao começo. | ~3 s após soltar | Uma vez por gesto (a dica fica em loop) | Não: o gesto é da pessoa. | Construtora (**puxar a trena**), café (puxar a alavanca do espresso), clínica (deslizar para marcar). |
| [liquid-glass](https://www.profitizebuild.com/componentes/liquid-glass) | **Refratar.** Pílula de vidro: as listras do fundo aparecem tortas dentro dela. No hover, ela cresce um pouco e a borda brilha. As manchas do fundo andam devagar. | ~0,3 s no hover; o fundo anda sem parar | Hover uma vez; fundo em loop | Não, é sutil. | Perfumaria e vidraria (o frasco que dobra o que está atrás). |
| [mercurio](https://www.profitizebuild.com/componentes/mercurio) | **Polir a borda.** Um reflexo claro corre em volta do anel metálico da pílula. No hover, a seta do orbe prateado troca: uma sai e outra entra. | Volta do reflexo ~3–4 s; troca da seta ~0,4 s | O reflexo em loop; a seta uma vez por hover | O reflexo em loop enjoa se houver vários botões assim. Usar em 1 botão por página, ou dar a volta só no hover. | Rochas ornamentais (o polimento passa pela borda), metalurgia. |
| [gota](https://www.profitizebuild.com/componentes/gota) | Botão-ícone azul com um brilho fino no topo e sombra. O "aperto" do clique não dá para ver no vídeo: é curto demais para a folha. | não dá para ver no vídeo | Uma vez por clique | Não | Genérico (botão de app). |
| [cristal](https://www.profitizebuild.com/componentes/cristal) | **Acender o vidro.** Par de pílulas, uma clara e uma de vidro escuro. No hover, a de vidro clareia a borda e o texto bem de leve. Na clara, quase nada muda. | ~0,3 s | Uma vez por hover | Não (quase invisível) | Genérico (par "principal + secundário"). |

## Controle, interruptor e preço

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [day-night-toggle](https://www.profitizebuild.com/componentes/day-night-toggle) **[CONDUZ]** | **Anoitecer a página.** Um interruptor-paisagem: no clique, a página inteira escurece passando por um **meio-termo**. As nuvens somem, o sol desce, o céu vira pôr do sol laranja, o sol vira lua com crateras, as estrelas aparecem e o fundo fica azul-noite. Na volta, faz o mesmo caminho ao contrário. | ~0,6 s | Uma vez por clique | Não: é curto e conta uma história. | Cerveja e bar (dia → happy hour), hotel e pousada, **"a lata troca a cor da página"**. |
| [ruler-picker](https://www.profitizebuild.com/componentes/ruler-picker) | **Medir.** A régua desliza sob uma agulha fixa, com uma bolha de valor. As marcas somem nas pontas em degradê. Ao soltar, ela encaixa no valor e o total embaixo muda. A rolagem dos dígitos não dá para ver no vídeo. | Assentar ~0,5 s | Uma vez por gesto | Não | Construtora (metragem → preço), transportadora (km → frete), agro (hectares → sacas). |
| [ancora](https://www.profitizebuild.com/componentes/ancora) | **Escolher o pacote.** Uma pílula clara desliza até a opção escolhida. O preço troca com **dígitos rolando na vertical (odômetro)**. A lista troca com transição suave. Marcar um adicional soma o total, também rolando. No hover do botão, o círculo da seta cresce. | ~0,5 s por troca | Uma vez por gesto | Não | Qualquer orçamento fechado (estúdio, buffet, frete, obra). |

## Hero (primeira tela)

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [beaded-reveal-hero](https://www.profitizebuild.com/componentes/beaded-reveal-hero) **[CONDUZ]** | **Revelar o real.** O produto aparece feito de miçangas coloridas. Onde o mouse passa, abre um buraco redondo que mostra a **foto real**, e esse buraco se fecha sozinho em 1–2 s. O botão "ver de verdade" desbota as miçangas (~0,5 s) e deixa a foto inteira. Parado, a flor volta a miçanga por manchas. | Rastro de 1–2 s; virada ~0,5 s | O hover segue o mouse; o botão é uma vez | Não: quem decide é o mouse. | **Matéria-prima → produto:** grão → xícara (café), farinha → pão, bloco → chapa polida, planta → foto da obra. |
| [clothing-rail-hero](https://www.profitizebuild.com/componentes/clothing-rail-hero) **[CONDUZ]** | **Escolher na arara.** Dez peças penduradas de perfil, com etiqueta de preço no cabide. No hover, a peça **gira de frente** e as vizinhas balançam (~1 s, amortecido). O nome e a descrição embaixo trocam. No clique, a peça abre em tela cheia, de frente, sobre fundo desfocado. Tirar do cabide não dá para ver no vídeo. | Giro ~0,3 s; balanço ~1 s; abrir ~0,5 s | Uma vez por gesto | Não | Moda, perfumaria (frascos de perfil), cerveja (latas na prateleira), vinho. |
| [perspective-tunnel](https://www.profitizebuild.com/componentes/perspective-tunnel) **[CONDUZ]** | **Atravessar.** Um túnel azul-escuro com anéis e o título no meio. A rolagem traz cartões do fundo do túnel, em vários ângulos, que passam em volta do título crescendo e saem pela tela. O título acende enquanto eles passam. No fim, o túnel fica vazio. | Ligado à rolagem | Uma vez (segue a rolagem) | Não, se for curto. Ao fim fica um túnel vazio: precisa de uma saída. | Portfólio de obras, catálogo de peças (cada produto vem do fundo). |
| [helice](https://www.profitizebuild.com/componentes/helice) | **Envolver.** Duas fitas de luz granulada giram em volta do logo, passando na frente e atrás dele. O hover não muda nada visível. | Volta ~6 s | Loop contínuo | Não, como fundo. É só enfeite, sem ofício. | Nenhum ofício claro (tecnologia). |

## Cartão

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [mascot-card-stack](https://www.profitizebuild.com/componentes/mascot-card-stack) **[CONDUZ]** | **Puxar o próximo.** Uma pilha de 3 cartões. O da frente inclina com o mouse. No arrasto, ele vai para o lado girando e o de trás avança crescendo. **O fundo da seção muda de tom com o cartão** (lilás → pêssego). Tem uma nota manuscrita com seta desenhada. | ~0,6 s | Uma vez por gesto | Não | Cerveja e refrigerante (**cada lata pinta o fundo da sua cor**), sabores, linhas de produto. |
| [holo-card](https://www.profitizebuild.com/componentes/holo-card) | **Inclinar e reluzir.** Um passe de vidro que inclina em 3D com o mouse (mola). Um feixe holográfico corre pela superfície conforme a posição, e a sombra se desloca. Ao sair, volta reto com um leve balanço. | Enquanto o mouse está em cima | Segue o mouse | Não | Rochas ornamentais (a chapa que reflete), joalheria, cartão de fidelidade. |
| [holo-trading-card](https://www.profitizebuild.com/componentes/holo-trading-card) **[CONDUZ]** | **Virar.** A carta inclina em 3D seguindo o mouse, com o arco-íris da borda mudando de lugar conforme o ângulo. No clique, ela **vira para o verso** e fica virada. | Virar ~0,5 s | Uma vez por clique; o hover segue o mouse | Não | **Frente = o produto inteiro, verso = a ficha técnica** (rochas, vinho, cerveja, peça industrial). |
| [progressive-blur-card](https://www.profitizebuild.com/componentes/progressive-blur-card) | **Aproximar.** Moldura branca grossa, com o pé em degradê escuro e desfocado sob o título e uma seta redonda. No hover, o cartão cresce um pouco e a seta realça. O zoom da foto não dá para ver no vídeo (a foto não carregou). | ~0,3 s | Uma vez por hover | Não | Turismo, imóveis, gastronomia (cartão com foto). |
| [relevo](https://www.profitizebuild.com/componentes/relevo) **[CONDUZ]** | **Montar e iluminar.** Na entrada, o painel em perspectiva se monta e o texto da ficha se digita. Depois, uma luz suave segue o cursor sobre o painel. | Entrada ~1 s; luz contínua | Entrada uma vez; luz segue o mouse | Não | **O produto que se monta na entrada** (móvel, máquina, painel). |
| [glass-folder](https://www.profitizebuild.com/componentes/glass-folder) **[CONDUZ]** | **Abrir a pasta.** Pastas de vidro fosco com o conteúdo borrado atrás. No hover, a pasta inclina e os arquivos espiam pela aba. No clique, **os arquivos saem em leque para cima, cada um com o seu nome**, e ficam. Clicar de novo guarda. | ~0,5 s | Uma vez por gesto | Não | Advocacia (contrato, procuração), contabilidade. **O produto explodido com legenda** (hambúrguer em camadas, kit de peças). |

## Portfólio

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [stacked-work-cards](https://www.profitizebuild.com/componentes/stacked-work-cards) **[CONDUZ]** | **Empilhar.** Na rolagem, cada cartão sobe e **cobre o anterior**. O anterior encolhe e vira uma aba fina no topo (até 4 abas). Um selo "agendar conversa" fica preso embaixo o tempo todo. | Ligado à rolagem | Uma vez (segue a rolagem) | Não | **Etapas do produto:** bloco → chapa → polida → instalada; massa → forno → caixa; projeto → obra → chave. |
| [works-wheel](https://www.profitizebuild.com/componentes/works-wheel) **[CONDUZ]** | **Girar o tambor.** Um anel de 10 cartões em volta do título. Na rolagem, ele abre num tambor 3D: um trabalho grande de frente, com o anterior e o próximo inclinados em cima e embaixo. O nome à esquerda e a lista à direita acendem o atual. As fotos não carregaram aqui. | Ligado à rolagem | Uma vez por passo | Não | Portfólio de obras, linha de produtos (um por giro). |

## Carrossel, galeria e faixa corrida

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [glassy-coverflow-carousel](https://www.profitizebuild.com/componentes/glassy-coverflow-carousel) **[CONDUZ]** | **Trazer para a frente.** O pôster do centro fica de frente e maior. Os vizinhos ficam girados em perspectiva, com sombra no chão. No arrasto, o novo centro gira de frente, e o contador "03/06" e o título trocam. O trailer não dá para ver no vídeo. | ~0,6 s | Uma vez por gesto | Não | Fileira de produtos, cardápio de rótulos. |
| [polaroid-line-carousel](https://www.profitizebuild.com/componentes/polaroid-line-carousel) **[CONDUZ]** | **Pendurar no varal.** Fotos instantâneas com pregadores, num fio que cede no meio. A do centro fica maior e mais baixa. O carrossel avança sozinho e, no arrasto, as fotos deslizam pelo fio, **balançam** e assentam. | Balanço ~1 s | Passa sozinho + gesto | A passagem automática enjoa se não parar com o mouse. | Moda (varal), padaria e confeitaria, festa. |
| [card-fan-carousel](https://www.profitizebuild.com/componentes/card-fan-carousel) **[CONDUZ]** | **Abrir o leque.** Na carga, os cartões entram com mola e se abrem num arco. O do centro fica maior e reto. No hover, abre espaço em volta do cartão apontado. Setas e bolinhas giram o leque. As fotos não carregaram aqui. | Entrada ~1 s; giro ~0,5 s | Entrada uma vez; giro por gesto | Não | Sabores e cores (leque de amostras), cartas de vinho. |
| [interactive-selector](https://www.profitizebuild.com/componentes/interactive-selector) **[CONDUZ]** | **Abrir a tira.** Uma faixa de 5 painéis: o escolhido abre largo e os outros viram tiras estreitas com ícone. No clique numa tira, ela abre e a anterior fecha, e o título entra no pé. No hover, a borda da tira acende. As fotos não carregaram aqui. | ~0,5 s | Uma vez por clique | Não | Clínica (especialidades), serviços, ambientes de um imóvel. |
| [esteira](https://www.profitizebuild.com/componentes/esteira) **[CONDUZ]** | **Correr em duas mãos.** Duas fileiras de cartões andam devagar em sentidos opostos (mesmo sem rolar) e aceleram com a rolagem. No hover, a borda e o botão "Copiar" acendem. | Contínuo | Loop | Não, como fundo. Parar no hover é obrigatório. | Distribuidora (a esteira de produtos), fábrica. |
| [3d-testimonials](https://www.profitizebuild.com/componentes/3d-testimonials) | **Desfilar depoimentos.** Uma parede inclinada em 3D com colunas rolando sem parar em sentidos alternados. O cartão sob o mouse clareia e a coluna para. | Contínuo | Loop | Não, como fundo. | Qualquer ofício com muitos depoimentos. |

## Menu, navegação e dock

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [sushi-conveyor-menu](https://www.profitizebuild.com/componentes/sushi-conveyor-menu) **[CONDUZ]** | **Pegar da esteira.** Uma esteira oval vista de cima em perspectiva, com os pratos girando sem parar e o **aro colorido = faixa de preço**. No hover, **a esteira para**, o prato sobe e o nome e o preço aparecem no centro. No clique, o fundo desfoca e um painel entra da direita com a foto grande, a descrição e o preço. | Painel ~0,6 s; esteira contínua | Esteira em loop; o resto uma vez por gesto | Não: o hover para a esteira. | Restaurante, hamburgueria, padaria, **distribuidora** (a linha de produtos passando). |
| [circular-navigation](https://www.profitizebuild.com/componentes/circular-navigation) | **Abrir o círculo.** No clique, o fundo escurece e desfoca, e um círculo de vidro cresce do centro com os itens em volta e um X no meio. O item atual fica destacado. | ~0,3 s | Uma vez por clique | Não | Menu de celular de qualquer ofício. Sem verbo próprio. |
| [dashboard-sidebar](https://www.profitizebuild.com/componentes/dashboard-sidebar) | **Abrir a gaveta.** "Projetos" abre e fecha os subitens com a seta girando. Cmd+K escurece e desfoca a tela e abre uma paleta de comando no topo. | ~0,3 s | Uma vez por gesto | Não | Painel do cliente (área logada). Fora do site público. |
| [floating-dock](https://www.profitizebuild.com/componentes/floating-dock) | **Lupa no dock.** O ícone sob o mouse cresce bastante, com mola. Os vizinhos crescem menos, e uma etiqueta com o nome aparece em cima. | ~0,2 s | Segue o mouse | Não | Barra de atalhos (WhatsApp, rota, catálogo). |
| [liquid-glass-dock](https://www.profitizebuild.com/componentes/liquid-glass-dock) | **Crescer de leve.** O dock de vidro e o ícone sob o mouse crescem pouco, com mola. A refração não dá para ver no vídeo, porque o fundo não carregou. | ~0,2 s | Segue o mouse | Não | Igual ao floating-dock. |

## Rodapé

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [sticker-slap-footer](https://www.profitizebuild.com/componentes/sticker-slap-footer) | **Colar adesivo.** Na carga, o bloco verde sobe, a marca cursiva **se escreve traço a traço** e os adesivos **batem um a um, com um anel de impacto**. Os adesivos se arrastam (com sombra) e Esc devolve. "Escrever de novo" repete. Os links ganham sublinhado (um deles ondulado). | ~3–4 s | Uma vez na entrada; adesivos por gesto | Não: acontece uma vez. | Cerveja, hamburgueria, festa (**carimbar, selar**). |
| [doodle-crew-footer](https://www.profitizebuild.com/componentes/doodle-crew-footer) | **Povoar a marca.** Letras rabiscadas em hachura, com personagens desenhados sentados nelas e objetos pequenos (parafusos, martelos, folhas) caindo o tempo todo. No hover, um personagem mostra um balão de fala. Os olhos seguindo o mouse não dá para ver no vídeo. | Contínuo | Loop | Os objetos caindo sem parar cansam se a pessoa demorar no rodapé. | Oficina, ferragem, marcenaria (os objetos são as ferramentas do ofício). |
| [halftone-wordmark-footer](https://www.profitizebuild.com/componentes/halftone-wordmark-footer) | **Acender a retícula.** A marca gigante é feita de pontinhos de retícula. Onde o mouse está, abre uma estrela de pontos maiores laranja que acompanha o cursor. A onda do clique não dá para ver no vídeo. | Contínuo | Segue o mouse | Não | Gráfica e impressão, serigrafia. |
| [campo](https://www.profitizebuild.com/componentes/campo) **[CONDUZ]** | **Encher de metal.** A marca no horizonte da foto, **atrás da pessoa sentada** (recortada na frente das letras). Na carga, as letras surgem translúcidas e se enchem de metal líquido, que depois escorre sem parar. | Entrada ~1 s; volta do metal ~8 s | Loop | Não, como fundo de rodapé. | **O produto na frente do nome gigante** (qualquer ofício). Metal só para metalurgia. |

## Login, formulário e chat

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [mascot-login-page](https://www.profitizebuild.com/componentes/mascot-login-page) | **O mascote reage.** Parado, o esquilo está sonolento. Quando o mouse entra, os olhos abrem e seguem. No e-mail, ele olha para o campo, que valida com ✓. **Na senha, tapa os olhos com as patas.** Ao mostrar a senha, espia com um olho entre os dedos. No envio, aparece um carregador, "✓ link enviado" e o esquilo comemora (~1,5 s). | 0,3–1,5 s por reação | Uma vez por gesto | Não | Área do cliente de clínica e escola. A mecânica é boa; o mascote só se a marca tiver um. |
| [sign-in-page](https://www.profitizebuild.com/componentes/sign-in-page) | **Acender o campo.** O campo focado ganha borda acesa e o botão do Google clareia com uma dica. A foto da direita não carregou. | ~0,2 s | Uma vez por gesto | Não | Área logada. Sem ofício. |
| [ai-prompt-box](https://www.profitizebuild.com/componentes/ai-prompt-box) | **Trocar o ícone.** Ao digitar, o botão troca de microfone para seta. Ao enviar, a mensagem vira um balão em cima e a caixa esvazia. | ~0,3 s | Uma vez por gesto | Não | Atendimento por chat. Sem verbo de ofício. |

## Painel, gráfico e bento

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [product-feature-bento](https://www.profitizebuild.com/componentes/product-feature-bento) | **Mostrar funcionando.** As abas trocam o bento inteiro, inclusive o tom do fundo. Cada cartão roda em loop a interface agindo: arrastar, reescrever, gráfico virando outro gráfico. | Loops de ~3–5 s | Loop, vários ao mesmo tempo | **Sim**: muitos loops juntos competem. | Software. Para ofício físico, só a troca de aba que muda o tom. |
| [progress-metric-card](https://www.profitizebuild.com/componentes/progress-metric-card) | **Apontar o valor.** No hover, um ponto na linha e uma etiqueta seguem o mouse. Na troca para barras, as barras sobem, e a barra sob o mouse acende. | ~0,5 s | Uma vez por gesto | Não | Agro (produtividade), transportadora (entregas). |
| [web3-bento](https://www.profitizebuild.com/componentes/web3-bento) | **Números vivos.** Um medidor com ponteiro muda a cada ~1,5 s, a recompensa soma por segundo e o número do bloco sobe. No hover numa barra, as outras escurecem. | Tique a cada 1–1,5 s | Loop | Sim, se houver muitos números mexendo. Um contador vivo só, sim. | Agro (sacas colhidas hoje), transportadora (km rodados). |
| [indicator-chart](https://www.profitizebuild.com/componentes/indicator-chart) | **Cortar no dia.** No hover, uma linha vertical atravessa 3 painéis e o cabeçalho troca para o dia apontado. Na troca de período, o gráfico se redesenha e **a cor inteira muda de vermelho para verde**. | ~0,5 s | Uma vez por gesto | Não | Agro (cotação), financeiro. |
| [finance-bento](https://www.profitizebuild.com/componentes/finance-bento) | **Recompor.** No hover, uma caixa mostra a composição do mês. Na troca de período, fluxos e números se redesenham. | ~0,6 s | Uma vez por gesto | Não | Financeiro, contabilidade. |
| [draggable-widget-grid](https://www.profitizebuild.com/componentes/draggable-widget-grid) | **Reorganizar.** O widget arrastado sobe por cima, e os vizinhos deslizam com mola e fecham o buraco. Os contadores mudam sozinhos. | ~0,4 s | Uma vez por gesto | Não | Área logada. Sem ofício. |

## Avatar e globo

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [avatar-group](https://www.profitizebuild.com/componentes/avatar-group) | **Dar um passo à frente.** O avatar sob o mouse sobe à frente com mola e mostra uma etiqueta com o nome. As fotos não carregaram. | ~0,3 s | Uma vez por hover | Não | Equipe da clínica ou do escritório. |
| [3d-globe](https://www.profitizebuild.com/componentes/3d-globe) | **Girar o mundo.** A Terra com textura de satélite gira sozinha, com alfinetes de foto nas cidades que somem quando passam para trás. O arrasto gira. O hover na foto não dá para ver no vídeo. | Contínuo | Loop + gesto | Não | Exportadora (rochas, café, agro): **para onde o produto vai.** |
| [cobe-globe](https://www.profitizebuild.com/componentes/cobe-globe) | **Ligar cidades.** Um globo de pontos girando, com **arcos entre pares de cidades** e o rótulo da rota. O arrasto gira mais rápido, com inércia. | Contínuo | Loop + gesto | Não | Transportadora, exportadora. |

## Shader (fundo que reage)

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [lente](https://www.profitizebuild.com/componentes/lente) | **Ampliar sob vidro.** Quando o mouse chega, aparece um bloco de vidro (quadrado arredondado) que **amplia o que está embaixo**, com franja de cor nas bordas. Ao sair, some. | Contínuo | Segue o mouse | Não | **Rochas (o grão da chapa), madeira, tecido, joia: a lupa do detalhe.** |
| [fluxo](https://www.profitizebuild.com/componentes/fluxo) | **Mexer o líquido.** A tela inteira de líquido gira em redemoinhos, e o mouse puxa filetes na direção do gesto. | Contínuo | Loop | Cansa como fundo de página inteira. Melhor numa faixa. | Café e cerveja (mexer a bebida), tinta. |
| [moldura](https://www.profitizebuild.com/componentes/moldura) | **Acender a fumaça.** Luz laranja granulada que segue o mouse como fumaça e **apaga quando o mouse para**. | ~1–2 s para apagar | Segue o mouse | Não | Hamburgueria e churrasco (brasa), café (fumaça da xícara). |
| [nebulosa](https://www.profitizebuild.com/componentes/nebulosa) | **Respirar.** Duas manchas de degradê granulado nos cantos crescem e encolhem devagar. O efeito do mouse não dá para ver no vídeo. | ~4–6 s | Loop | Não, como fundo. | Nenhum (fundo). |
| [aurora](https://www.profitizebuild.com/componentes/aurora) | **Nascer a luz.** Uma faixa em U sobe da borda de baixo e respira. O efeito do hover mal dá para ver no vídeo. | ~4 s | Loop | Não, como fundo. | Nenhum (fundo de chamada). |
| [topografia](https://www.profitizebuild.com/componentes/topografia) | **Levantar o morro.** Curvas de nível luminosas; o pico laranja anda para onde o mouse vai e as curvas em volta se deformam. | Contínuo | Segue o mouse + deriva | Não | **Agro (talhão), construtora e loteamento (terreno), mineração.** |
| [pontilhado](https://www.profitizebuild.com/componentes/pontilhado) | **Alisar o pixel.** Um orbe em pixels de retícula balança sobre uma sombra pixelada. Onde o mouse passa, a esfera fica lisa e brilhante. | Contínuo | Loop + mouse | Não | Mesma ideia do beaded-reveal: **bruto → acabado sob o mouse.** |
| [limalha](https://www.profitizebuild.com/componentes/limalha) | **Imantar.** Milhares de tracinhos de limalha alinhados em linhas de campo. **O mouse é um ímã**: onde ele vai nasce um polo e a limalha se reorganiza em leque. | Contínuo | Segue o mouse | Não | Metalurgia e ferragem. Agro (palha e trigo se curvando ao cursor, como vento). |
| [tipos](https://www.profitizebuild.com/componentes/tipos) | **Embaralhar letras.** Uma tela de caracteres laranja ondulando, e um círculo de letras sorteadas segue o cursor. | Contínuo | Loop + mouse | Sim, se for fundo grande: é ruído. | Gráfica e tecnologia. Fraco para ofício físico. |
| [cromo](https://www.profitizebuild.com/componentes/cromo) | **Espelhar.** Uma palavra grossa em cromo, com reflexos coloridos escorrendo dentro das letras. O lado sob o mouse recebe o reflexo forte. | Contínuo | Loop + mouse | Não, num título só. | Metalurgia, autopeças, rochas polidas (o nome que reflete). |

## ASCII e mosaico

| Item | Verbo | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [apoteose](https://www.profitizebuild.com/componentes/apoteose) | **Lupa de caracteres.** Uma pintura escurecida feita de caracteres miúdos; uma **lupa redonda** segue o mouse e mostra os caracteres grandes e coloridos. | Contínuo | Segue o mouse | Não | A mecânica da lupa serve para mostrar o grão ou a trama. O ASCII em si não tem ofício. |
| [animated-mosaic-portrait](https://www.profitizebuild.com/componentes/animated-mosaic-portrait) | **Piscar a chama.** Um retrato escuro em ladrilhos quadrados, e o brilho da chama pisca. O hover e o clique não mostram mudança no vídeo. Vi por capturas de tela, porque o recorte da gravação falhou. | Contínuo | Loop | Não | Churrasco, forno a lenha (a brasa em mosaico). |

## Motion (vídeos de lançamento)

Todos são filmes únicos, editados no ritmo da trilha, sobre produtos digitais. Nenhum é toque: são **receitas de vídeo de abertura**.

| Item | O que acontece (mecânica) | Duração | Loop ou uma vez | Enjoa? | Ofício |
|---|---|---|---|---|---|
| [pronto](https://www.profitizebuild.com/motion/pronto) | Busca digitada → caixa de pedido em perspectiva → chips de escolha → um cartão que se monta de pele branca para roteiro com fotos → palavras gigantes sobre telas. | 65 s | Uma vez | Longo demais para repetir | Agência de viagem, buffet (o pedido vira pacote). |
| [tato](https://www.profitizebuild.com/motion/tato) **[CONDUZ]** | **Fotos de produto flutuam e orbitam o texto que se escreve.** Uma lista de verbos troca o destaque, um interruptor "no automático" liga e chovem selos de "pago". | 47,6 s | Uma vez | Idem | Loja com catálogo (o produto orbita a frase). |
| [patina](https://www.profitizebuild.com/motion/patina) **[CONDUZ]** | Uma **pilha de fotos em leque 3D**, e uma ficha de estilo **puxa fios que a ligam às fotos e ao produto**. Palavra em retícula. | 40,5 s | Uma vez | Idem | **A legenda ligada por fio à peça** (rochas, moda). |
| [plink](https://www.profitizebuild.com/motion/plink) **[CONDUZ]** | A palavra gigante com um **objeto-adesivo no lugar de uma letra**; **o fundo troca de cor a cada batida**; contador de saldo; moedas caindo no ícone. | 27,2 s | Uma vez | Idem | **Cerveja e lanche: o produto no lugar da letra, e a cor da página muda com ele.** |
| [dicta](https://www.profitizebuild.com/motion/dicta) | Um texto que vira vermelho, um ícone cromado, a fala transcrita com onda sonora e um texto sujo que vira limpo com partículas. | 31 s | Uma vez | Idem | Lavanderia e limpeza (sujo → limpo) é só uma leitura possível. |
| [curva](https://www.profitizebuild.com/motion/curva) **[CONDUZ]** | Um cartaz **se separa em camadas 3D** ("in layers"). Editor de curva, linha do tempo e o cartaz trocando de proporção. | 55 s | Uma vez | Idem | **O hambúrguer que abre em camadas, o painel explodido da obra.** |
| [sobrevoo](https://www.profitizebuild.com/motion/sobrevoo) **[CONDUZ]** | A página inteira deitada em perspectiva, com a câmera sobrevoando de cima a baixo. **Os cartões descolam da página em 3D.** Recua até a página fina e ela volta de frente como cartão. | 14,5 s | Uma vez | Curto e bom | Vídeo de capa de qualquer ofício: **as fotos do produto descolam da página.** |
| [do-prompt-ao-site](https://www.profitizebuild.com/motion/do-prompt-ao-site) | Caixa de pedido digitada → a página pronta aparece → um novo pedido troca uma seção → recua mostrando a página longa. | 16 s | Uma vez | Idem | Bastidor de IA: **não serve** (regra 4, equipe que não existe). |
| [conhecaoclaude](https://www.profitizebuild.com/motion/conhecaoclaude) | Ponto de luz → frase num monitor em retícula → caixa de pedido → jogo 3D → código com um círculo desenhado à mão. | 28 s | Uma vez | Idem | Sem ofício. Só o **círculo à mão marcando o detalhe**. |
| [estreia](https://www.profitizebuild.com/motion/estreia) | Ícone → o cursor clica na aba → o campo acende → zoom no texto digitado → o botão vira pílula carregando → um funil se desenha com contagens. | 41,6 s | Uma vez | Idem | Software. A mecânica "zoom no campo + botão carregando" serve para vídeo de pedido. |

---

## Serve ao produto que conduz a descida

Como montar cada um **com a foto real do cliente**. Tudo leva uma foto recortada (fundo transparente) ou duas fotos do mesmo ângulo.

1. **stacked-work-cards: o produto em etapas que se empilham.** Uma seção presa e 4 cartões. Cada cartão é **um estado** com a sua foto real (bloco bruto → chapa serrada → chapa polida → bancada instalada; massa → forno → caixa). Na rolagem, o cartão novo sobe e cobre o anterior, que encolhe (~95%) e vira uma aba no topo. O botão de orçamento fica preso embaixo o tempo todo. **No máximo 4 abas.**
2. **beaded-reveal-hero e pontilhado: a matéria-prima vira produto sob o mouse.** A camada de cima é gerada **da própria foto** (pontos, miçangas, pixels ou grão de café). A de baixo é a foto real. O cursor abre um buraco redondo que se fecha em 1–2 s, e um botão mostra a foto inteira. Pão: farinha → pão. Café: grãos → xícara. Rochas: bloco bruto → chapa polida.
3. **mascot-card-stack, day-night-toggle e plink: a página troca de cor com o produto.** Cada produto (lata, sabor, linha) carrega a sua cor, e ao trocar, o fundo da seção vai para essa cor em ~0,6 s. Como no day-night, **passa por um meio-termo** (nunca corta direto). Com a foto recortada da lata na frente: "a lata gira no arco e troca a cor da página".
4. **glass-folder e curva: aberto ou explodido, com legenda.** Fechado, a foto inteira. No clique ou na rolagem, as partes saem em leque para cima, **cada uma com a etiqueta do nome** (pão, queijo, carne, molho; ou chapa, resina, polimento). Clicar de novo guarda. Precisa de uma foto por parte, recortada, no mesmo ângulo. O curva mostra a mesma ideia em camadas 3D com profundidade.
5. **delivery-order-button: montado e embalado, o produto sai.** O último estado da descida é o botão: a foto recortada da **embalagem real** (a caixa do hambúrguer, o saco de café, o pallet) entra no botão, e o veículo leva a caixa embora. Depois aparece "✓ pedido a caminho". Espera ≤0,5 s.
6. **clothing-rail-hero, sushi-conveyor-menu, glassy-coverflow, card-fan, polaroid-line, interactive-selector e esteira: a fileira para escolher.** Os produtos em fileira, pequenos ou de perfil. No hover, a fileira **para** e o apontado gira de frente ou sobe. No clique, abre o painel com a foto grande e o preço. Com foto real, são duas fotos por produto (perfil e frente) ou uma foto com giro falso (escala horizontal). No sushi, o aro colorido do prato é a faixa de preço.
7. **holo-trading-card: frente e verso.** Frente: o produto inteiro, que inclina com o mouse e reflete. Verso: a ficha técnica (dimensões, origem, acabamento). Um clique vira. Serve para a "chapa do mês", o rótulo do vinho, a peça industrial.
8. **works-wheel e perspective-tunnel: o produto vem de longe e passa.** A cada passo de rolagem, um produto vem do fundo e fica de frente (tambor) ou passa em volta do título (túnel). Com foto real, usar recortes. **Precisa de uma saída**: o túnel termina vazio e isso parece erro.
9. **relevo: monta na entrada.** O produto entra se montando (painel em perspectiva que assenta), e depois uma luz segue o cursor sobre ele. Com foto real, a montagem é feita em 2–3 camadas recortadas que assentam.
10. **campo: o produto na frente do nome.** No rodapé, o nome gigante fica **atrás** do produto recortado (a pessoa sentada, a garrafa, a chapa em pé). É o fecho da descida: o produto que conduziu a página termina diante do nome.
11. **sobrevoo, tato e patina (vídeo de capa).** As fotos reais do produto **descolam da página** em 3D enquanto a câmera sobrevoa (sobrevoo), **orbitam** a frase (tato) ou ficam **ligadas por fio à legenda** (patina).

---

## Cardápio de verbos de toque por segmento

São 3 toques por segmento: o botão, a seta ou link e o cartão do produto. Entre parênteses está o componente de onde vem a mecânica.

| Segmento | Botão | Seta ou link | Cartão do produto |
|---|---|---|---|
| Rochas ornamentais | **Polir:** o reflexo corre a borda uma vez no hover (mercurio, sem loop) | **Ampliar o grão:** vidro que amplia sob o cursor (lente) | **Virar a chapa:** inclina e reflete; o clique mostra a ficha no verso (holo-trading-card) |
| Café | **Puxar a alavanca:** arrastar até o fim enche a pílula (slide-confirm-button) | **Fumegar:** fumaça de luz que segue e apaga (moldura) | **Grão vira xícara:** o mouse abre a foto real sob os grãos (beaded-reveal-hero) |
| Distribuidora de alimentos | **Despachar:** a caixa entra no botão e sai (delivery-order-button) | **Correr a esteira:** a fileira para no hover (esteira) | **Pegar da esteira:** o item sobe e o painel entra com o preço (sushi-conveyor-menu) |
| Transportadora | **Partir:** o veículo arranca com linhas de velocidade (delivery-order-button) | **Traçar a rota:** o arco liga duas cidades (cobe-globe) | **Medir o frete:** a régua de km assenta no preço (ruler-picker) |
| Perfumaria | **Borrifar:** névoa fina saindo do botão uma vez (o estouro do confetti-submit-button, com partículas finas) | **Refratar:** vidro que dobra o fundo (liquid-glass) | **Girar o frasco:** de perfil para frente na fileira (clothing-rail-hero) |
| Hamburgueria | **Embalar e sair:** a caixa no botão (delivery-order-button) | **Carimbar:** o adesivo bate com anel de impacto (sticker-slap-footer) | **Abrir em camadas:** as partes sobem em leque com nome (glass-folder, curva) |
| Clínica | **Deslizar para marcar:** carregador, ✓ e balão (slide-confirm-button) | **Rolar o horário:** dígitos em odômetro (ancora) | **Abrir a especialidade:** a tira abre e a anterior fecha (interactive-selector) |
| Advocacia | **Selar:** o adesivo-selo bate com anel de impacto (sticker-slap-footer) | **Sublinhar:** o sublinhado aparece no hover (links do sticker-slap-footer) | **Abrir a pasta:** os documentos saem em leque com nome (glass-folder) |
| Construtora | **Puxar a trena:** a alça estica como borracha (slide-confirm-button) | **Levantar o terreno:** curvas de nível seguem o cursor (topografia) | **Etapas empilham:** projeto → obra → chave (stacked-work-cards) |
| Moda | **Tirar do cabide:** a peça abre em tela cheia (clothing-rail-hero, clique) | **Balançar no varal:** as fotos balançam e assentam (polaroid-line-carousel) | **Girar de frente:** a peça de perfil gira no hover (clothing-rail-hero) |
| Cerveja | **Abrir a noite:** a página vai do dia ao happy hour passando pelo pôr do sol (day-night-toggle) | **Mexer o líquido:** filetes seguem o gesto (fluxo, numa faixa) | **Puxar a próxima lata:** o fundo troca para a cor dela (mascot-card-stack) |
| Agro | **Fechar a cotação:** o total rola em odômetro ao escolher o volume (ancora) | **Curvar a palha:** os tracinhos se alinham ao cursor como vento (limalha) | **Talhão vivo:** o morro e as curvas seguem o mouse (topografia) |
| Padaria (extra) | **Assar:** pontinhos ≤1 s, depois ✓ (confetti-submit-button, sem confete) | **Pendurar:** varal com balanço (polaroid-line-carousel) | **Farinha vira pão:** miçanga → foto real (beaded-reveal-hero) |
| Joalheria e ótica (extra) | **Reluzir:** reflexo forte no lado do mouse (cromo, num título) | **Lupa:** vidro amplia o detalhe (lente) | **Inclinar e brilhar:** o feixe holográfico corre na peça (holo-card) |

---

## O que levar para a skill

1. **O produto conduz a descida em 4 estados, cada um uma mecânica já vista** (stacked-work-cards, glass-folder/curva, delivery-order-button, clothing-rail-hero/sushi-conveyor-menu): inteiro → aberto com legenda → embalado → em fileira para escolher. Cada estado usa uma foto real recortada. A regra: o produto aparece em todas as seções, e a seção muda o estado dele, não o assunto.
2. **Botão em 3 atos com teto de tempo** (delivery-order-button, confetti-submit-button, slide-confirm-button): (1) espera ≤1 s com pontinhos ou carregador; (2) o objeto do ofício age (a caixa sai, a trena estica, o borrifo); (3) ✓ e mensagem em verde ~2,5 s, e volta sozinho. Até o ✓, ≤3 s. Nunca em loop. O delivery tem 1,5–2 s de moto parada: é isso que enjoa na décima vez.
3. **Regra anti-enjoo para toques:** o que **segue o mouse** não enjoa (lente, topografia, limalha, holo-card, moldura). O que **roda sozinho em loop** só entra como fundo de uma faixa e **para no hover** (esteira, 3d-testimonials, sushi). Vários loops juntos enjoam (product-feature-bento, web3-bento). Reflexo em loop, só em 1 botão por página (mercurio).
4. **A página troca de cor com o produto, passando por um meio-termo** (day-night-toggle, mascot-card-stack, plink): a cor de fundo é variável do produto e a transição leva ~0,6 s com uma cor intermediária (o pôr do sol entre o dia e a noite). É a forma mais barata de "a lata troca a cor da página".
5. **Bruto → acabado sob o mouse** (beaded-reveal-hero, pontilhado): a camada estilizada é feita da própria foto do cliente (pontos, pixels, grãos), o cursor revela a foto real e ela se fecha em 1–2 s. Um botão "ver de verdade" deixa a foto inteira. Vira o verbo de ofício do cartão de produto.
6. **Lupa de detalhe como "brilhar" mais rico** (lente, apoteose): um vidro que amplia o grão ou a trama sob o cursor, com franja de cor fina. Serve para rochas, madeira, tecido e joia, e complementa o "polir/cortar/brilhar" da Marbrasa.
7. **Fecho da descida: o produto na frente do nome gigante** (campo): no rodapé, o recorte do produto que conduziu a página fica **na frente** das letras. O metal líquido só cabe em marca de metal.
8. **Vídeo de capa "a página descola"** (sobrevoo, 14,5 s): a câmera sobrevoa a própria página do cliente e as fotos reais do produto descolam em 3D. É o único motion curto o bastante para a primeira tela. Os outros 9 têm 27–65 s e são filmes de lançamento.
