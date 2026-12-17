# Grupo 2: Cards, Interface e Mockups (101 itens)

Fonte: https://integra.arsenalpages.com/componentes/<slug>. Só olhei a demonstração pública e li a descrição. Não entrei na conta, não comprei nada e não copiei prompt, código, texto ou imagem. Daqui sai só a mecânica.

Como testei: cada demo foi aberta no navegador automático. Em cada uma, o mouse passou por estes pontos: entrada, parado 2,5 s, centro (180 ms e 900 ms), os 4 cantos, apertar, depois do clique, saída. Também passei o mouse e cliquei em até 4 alvos reais. Quando a demo era mais alta que a tela, rolei dentro dela. Total: 101 de 101 vistos. Em três casos parte da mecânica veio da descrição, e a linha avisa:
- brilho-no-hover: a faixa passa rápido demais para a foto;
- slider-comparar: o arrasto não moveu na captura;
- janela-execucao-fluxo: a janela ficou fora do recorte.

As folhas de contato por item estão em `/tmp/claude-0/s/445550524274/scratchpad/integra/2/folha-<slug>.jpg`.

Notas: 3 = levar já, 2 = bom com adaptação, 1 = caso específico, 0 = não serve.

`[CONDUZ]` marca o item que serve ao "produto que conduz a descida": o produto real atravessa a página e muda de estado a cada seção (inteiro → aberto, ou explodido com legendas → montado ou embalado → a fileira para escolher).

## 1. Tabela por categoria

### Cards (48 itens)

| item | visto / só descrição | o que faz (verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [bento-grid](https://integra.arsenalpages.com/componentes/bento-grid) | visto | grade de blocos com mini-ilustrações; nenhum hover visível | parado | - | - | seção de diferenciais | 1 |
| [brilho-no-hover](https://integra.arsenalpages.com/componentes/brilho-no-hover) | visto (quadros parados não pegaram a faixa; mecânica pela descrição) | faixa diagonal de reflexo atravessa o card uma vez | mouse | ~600-800ms, uma vez por entrada | não | é o POLIR da Marbrasa, já na casa | 2 (já temos) |
| [card-borda-conica](https://integra.arsenalpages.com/componentes/card-borda-conica) | visto | luz colorida corre a borda sem parar (conic girando); hover no botão clareia | tempo | loop | sim | plano em destaque - genérico | 0 |
| [card-borda-eletrica](https://integra.arsenalpages.com/componentes/card-borda-eletrica) | visto | contorno tremendo como raio (canvas), brilho verde | tempo | loop | sim | nenhum | 0 |
| [card-camadas-parallax](https://integra.arsenalpages.com/componentes/card-camadas-parallax) | visto | 3 camadas (sol, onda, texto) deslocam em velocidades diferentes com o cursor, poucos px | mouse | contínuo enquanto move, sem loop | não se for sutil | [CONDUZ] produto recortado à frente da cena: pacote de café na frente do cafezal, chapa na frente do ambiente | 2 |
| [card-chat-ia](https://integra.arsenalpages.com/componentes/card-chat-ia) | visto | pergunta aparece, pontinhos pulsam, resposta digitada letra a letra e reinicia | tempo | ciclo ~8s, loop | sim | (só se o cliente tiver atendimento real; senão inventa) | 0 |
| [card-clima](https://integra.arsenalpages.com/componentes/card-clima) | visto | ao passar o mouse a cena troca de estado: céu de sol vira chuva fina (cor, nuvem, gotas) | mouse | ~400ms, volta ao sair | não | [CONDUZ] o produto em 2 estados: café grão→xícara; chapa bruta→polida; fachada de dia→noite | 3 |
| [card-contato-pessoa](https://integra.arsenalpages.com/componentes/card-contato-pessoa) | visto | os 3 botões de contato (mensagem, ligar, e-mail) sobem ao passar o mouse no cartão; o apontado fica laranja | mouse | ~250ms | não | distribuidora/indústria: cartão do representante por região com WhatsApp | 2 |
| [card-cracha-credencial](https://integra.arsenalpages.com/componentes/card-cracha-credencial) | visto | crachá balança no cordão (pêndulo contínuo); clique vira e mostra o QR no verso | tempo+clique | balanço em loop; virar ~600ms | sim (o balanço) | etiqueta/tag pendurada do produto (tag de roupa, etiqueta da chapa no cavalete) que vira e mostra a ficha | 1 |
| [card-curso-aula](https://integra.arsenalpages.com/componentes/card-curso-aula) | visto | barra de progresso enche ao aparecer; "Continuar" clareia no hover | entrar na tela + mouse | ~800ms, uma vez | não | nenhum (curso) | 1 |
| [card-deploy-status](https://integra.arsenalpages.com/componentes/card-deploy-status) | visto | 5 etapas ganham check em sequência, barra anda, termina "No ar"; reinicia | tempo | ciclo ~4s, loop | sim (em loop) | rodando UMA vez ao entrar: "como chega o seu pedido" da distribuidora (recebido→separado→carregado→entregue), só etapas reais | 2 |
| [card-elastico](https://integra.arsenalpages.com/componentes/card-elastico) | visto | card gira/desloca para o cursor, ilustração interna vai ao contrário; ao sair volta com quique | mouse | contínuo + quique ~500ms | sim, o quique cansa | (gelatina não combina com pedra; talvez embalagem flexível) | 1 |
| [card-empilhado](https://integra.arsenalpages.com/componentes/card-empilhado) | visto | ao passar o mouse, os cards de trás saem em leque inclinado atrás do da frente; ao sair, se recolhem | mouse | ~400ms, uma vez por entrada | não | [CONDUZ] pedra: as chapas do mesmo bloco abrem em leque (bookmatch); café: a linha de pacotes; distribuidora: as variações de um item | 3 |
| [card-estatistica](https://integra.arsenalpages.com/componentes/card-estatistica) | visto | valor grande + minigráfico com degradê; parado | parado | - | - | faixa de números reais | 1 |
| [card-holografico](https://integra.arsenalpages.com/componentes/card-holografico) | visto | inclina com o mouse e o arco-íris + pontos de luz mudam de lugar conforme o ângulo | mouse | contínuo | sim (arco-íris inventado) | adaptado: granito/quartzito com mica — pontos de luz só nos pixels claros da FOTO real, "o cristal faísca" quando o mouse passa | 1 |
| [card-inclinado](https://integra.arsenalpages.com/componentes/card-inclinado) | visto | card inclina ~5-8° em perspectiva para o lado do mouse, reflexo especular acompanha; volta ao sair | mouse | contínuo | um pouco (o "cartão que balança" é muito visto) | só com foto recortada do produto (pacote, garrafa); inclinação máx. 3° | 2 |
| [card-ingresso-evento](https://integra.arsenalpages.com/componentes/card-ingresso-evento) | visto | ingresso com recortes e QR, parado | parado | - | - | (só a forma "picote" para vale-degustação/convite de showroom) | 1 |
| [card-lente-zoom](https://integra.arsenalpages.com/componentes/card-lente-zoom) | visto | lente redonda segue o mouse e amplia ~2x a área embaixo; some ao sair | mouse | contínuo, sem loop | não (é ferramenta, a pessoa usa porque quer ver) | pedra: ver o veio e o cristal da chapa em 2x; distribuidora: ler o rótulo/tabela nutricional; café: textura do grão | 3 |
| [card-livro-capa](https://integra.arsenalpages.com/componentes/card-livro-capa) | visto | livro 3D levemente girado; ao passar o mouse a capa abre ~40° e mostra a sinopse na 1ª página | mouse | ~600ms, fecha ao sair | não | [CONDUZ] embalagem que abre: caixa de presente, lata, kit; a "tampa" abre e mostra o que tem dentro | 2 |
| [card-malha-hover](https://integra.arsenalpages.com/componentes/card-malha-hover) | visto | ao passar o mouse nasce uma malha de cores desfocada (laranja/roxo/azul) que gira | mouse | contínuo enquanto em cima | sim (cor que não vem do produto) | nenhum | 0 |
| [card-meta-progresso](https://integra.arsenalpages.com/componentes/card-meta-progresso) | visto | anel se desenha até 74% e o valor conta de zero | entrar na tela | ~1,2s, uma vez | não | contagem do dado real (regra 8): "% da produção exportada", só número declarado | 1 |
| [card-metrica-grafico](https://integra.arsenalpages.com/componentes/card-metrica-grafico) | visto | linha do gráfico se desenha de ponta a ponta e refaz em ciclo | tempo | loop | sim | nenhum (painel) | 0 |
| [card-neon](https://integra.arsenalpages.com/componentes/card-neon) | visto | moldura em degradê ciano/rosa que desliza sem parar + brilho difuso | tempo | loop | sim | nenhum (cor inventada) | 0 |
| [card-notificacoes-entrando](https://integra.arsenalpages.com/componentes/card-notificacoes-entrando) | visto | avisos sobem sem parar com esmaecer nas pontas, "ao vivo" | tempo | loop | sim, e inventa movimento que a empresa não tem | nenhum | 0 |
| [card-player-musica](https://integra.arsenalpages.com/componentes/card-player-musica) | visto | disco gira, barra anda; pausar para tudo | tempo+clique | loop | sim | nenhum | 0 |
| [card-polaroide-legenda](https://integra.arsenalpages.com/componentes/card-polaroide-legenda) | visto | foto instantânea inclinada; a imagem começa escura e desfocada e se revela; no hover endireita e cresce | carregar + mouse | ~1,5s a revelação | não se for 1 vez | [CONDUZ] a foto real "revela": cafezal, obra entregue; legenda manuscrita com data real | 2 |
| [card-produto-ecommerce](https://integra.arsenalpages.com/componentes/card-produto-ecommerce) | visto | troca a cor do produto (bolinhas), botão vira "No carrinho (1)" | clique | instantâneo, uma vez | não | [CONDUZ] distribuidora/marca: escolher variação real (cor da chapa, torra do café) | 2 |
| [card-profundidade-3d](https://integra.arsenalpages.com/componentes/card-profundidade-3d) | visto | igual ao inclinado, com camadas em profundidade e brilho roxo | mouse | contínuo | sim (brilho/cor inventada) | idem inclinado | 1 |
| [card-receita-ingredientes](https://integra.arsenalpages.com/componentes/card-receita-ingredientes) | visto | cada ingrediente risca ao clicar e a barra de "separado" anda | clique | instantâneo | não | café: o método de preparo do cliente (V60, prensa) com passos que se marcam; distribuidora: lista de compra | 2 |
| [card-repositorio](https://integra.arsenalpages.com/componentes/card-repositorio) | visto | ficha de repositório; números sobem no hover (só descrição para o número, quadro parado) | mouse | ~600ms | - | nenhum | 0 |
| [card-revelar-imagem](https://integra.arsenalpages.com/componentes/card-revelar-imagem) | visto | texto de apoio sobe de baixo e a imagem ganha zoom leve | mouse | ~400ms | não | cartão do catálogo: nome → ao passar, a ficha curta (acabamento, espessura, origem) | 2 |
| [card-spotlight-borda](https://integra.arsenalpages.com/componentes/card-spotlight-borda) | visto | só o trecho da borda mais perto do mouse acende (fio laranja) | mouse | contínuo, some ao sair | não (é discreto) | qualquer card de catálogo; o fio na cor da marca, parente do CORTAR | 2 |
| [card-spotlight-grade](https://integra.arsenalpages.com/componentes/card-spotlight-grade) | visto | holofote único atravessa os 3 cards como se fossem uma superfície (fundo azulado sob o mouse) | mouse | contínuo | não | idem; parente da BRILHAR da Marbrasa (que já faz isso na chapa) | 1 |
| [card-vidro-perfil](https://integra.arsenalpages.com/componentes/card-vidro-perfil) | visto | vidro fosco sobre manchas coloridas, perfil e "Seguir" | parado | - | - | nenhum (vidro genérico, recusado pela casa) | 0 |
| [card-virar](https://integra.arsenalpages.com/componentes/card-virar) | visto | ao passar o mouse o card gira 180° e mostra o verso ("o que está incluído") | mouse (melhor por clique) | ~600ms | sim se for no hover; não se for no clique | [CONDUZ] frente = foto do produto, verso = ficha técnica real (pedra: espessura, acabamentos; café: notas, torra, origem) | 2 |
| [cards-expansiveis](https://integra.arsenalpages.com/componentes/cards-expansiveis) | visto | linha da lista com "Abrir" vira um cartão grande (imagem no topo, texto, botão e Fechar) no mesmo lugar | clique | ~400ms | não | [CONDUZ] lista do catálogo → ficha do produto sem trocar de página | 2 |
| [cards-foco](https://integra.arsenalpages.com/componentes/cards-foco) | visto | ao apontar um card, os outros desfocam e escurecem; o apontado cresce um pouco | mouse | ~300ms | não, se o desfoque for leve | catálogo em grade: pedra (as outras chapas apagam), café (os outros pacotes) | 3 |
| [cards-holofote](https://integra.arsenalpages.com/componentes/cards-holofote) | visto | uma mancha de luz segue o mouse e acende o fundo e a borda dos cards vizinhos | mouse | contínuo | não (sutil) | grade de diferenciais; luz na cor da marca | 1 |
| [cartao-janela-de-contexto](https://integra.arsenalpages.com/componentes/cartao-janela-de-contexto) | visto | barras em U animadas + 4 métricas de IA | tempo | loop | sim | nenhum | 0 |
| [cartao-lupa-raio-x](https://integra.arsenalpages.com/componentes/cartao-lupa-raio-x) | visto | lente redonda segue o mouse e mostra, por baixo, outra camada (desenho técnico + medidas); clique alterna lente estreita/ampla; parado, a lente passeia sozinha | mouse+clique (+tempo) | contínuo; passeio em loop | o passeio sozinho enjoa; a lente não | [CONDUZ] "o que tem dentro": pedra = lente sobre a cozinha mostra a chapa crua com a ficha; café = lente no pacote mostra o grão e a torra; distribuidora = lente na caixa mostra as unidades e o código | 3 |
| [cartao-projeto-escuro](https://integra.arsenalpages.com/componentes/cartao-projeto-escuro) | visto | imagem dá zoom leve e o título acende de cinza para branco no hover | mouse | ~400ms | não | cartão de obra entregue (pedra), de linha de produto | 2 |
| [cartao-proximo-evento](https://integra.arsenalpages.com/componentes/cartao-proximo-evento) | visto | cartão estático: traçado de pista em linha fina, nome do local, selo com louros | parado | - | - | o "desenho em linha fina" serve para mapa de entrega/região da distribuidora (só regiões reais) | 1 |
| [cartao-vidro-contorno](https://integra.arsenalpages.com/componentes/cartao-vidro-contorno) | visto | vidro com contorno de 2px sobre fundo degradê; entra subindo 40px | carregar | ~600ms, 1x | - | vidro genérico, recusado | 0 |
| [cartoes-pixels-hover](https://integra.arsenalpages.com/componentes/cartoes-pixels-hover) | visto | o cartão se enche de pixels cintilantes do centro para a borda; somem ao sair | mouse | ~500ms + cintila enquanto em cima | sim | nenhum (pixel não é matéria de cliente) | 0 |
| [features-bento-vivo](https://integra.arsenalpages.com/componentes/features-bento-vivo) | visto | bento com miniaturas vivas: barras crescem, chaves alternam, mensagens aparecem, ponto pulsa | tempo | loop | sim | nenhum (inventa painel) | 0 |
| [galeria-produto-interativa](https://integra.arsenalpages.com/componentes/galeria-produto-interativa) | visto | arara: peças penduradas de lado; a que está sob o mouse gira de frente e mostra nome; clique abre a peça sozinha no centro com frente/costas e ficha; Fechar volta à arara | mouse+clique (+ giro automático opcional) | ~400ms por peça; abrir ~500ms | não (o gesto é escolher) | [CONDUZ] pedra: chapas de lado no cavalete, a apontada gira de frente (é o cavalete da Marbrasa com o gesto certo); café: pacotes de lado na prateleira; distribuidora: caixas na gôndola | 3 |
| [secao-estatisticas](https://integra.arsenalpages.com/componentes/secao-estatisticas) | visto | faixa de 4 números, parada | parado | - | - | faixa de números reais (anos, obras) | 1 |
| [secao-passos](https://integra.arsenalpages.com/componentes/secao-passos) | visto | 3 passos numerados ligados por linha, parado | parado | - | - | "como funciona" do pedido | 1 |

### Interface (44 itens)

| item | visto / só descrição | o que faz (verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [abas-codigo-linguagens](https://integra.arsenalpages.com/componentes/abas-codigo-linguagens) | visto | fileira de ícones acende o escolhido e troca o bloco de código | clique | instantâneo | não | nenhum | 0 |
| [abas-deslizantes](https://integra.arsenalpages.com/componentes/abas-deslizantes) | visto | pílula desliza até a aba clicada, texto troca | clique | ~300ms, uma vez | não | catálogo por linha de produto | 2 |
| [arvore-de-arquivos](https://integra.arsenalpages.com/componentes/arvore-de-arquivos) | visto | pastas abrem/fecham com seta girando; item clicado ganha fundo | clique | ~200ms | não | catálogo em árvore (família > linha > produto) para distribuidora com muito SKU | 1 |
| [avaliacao-emoji](https://integra.arsenalpages.com/componentes/avaliacao-emoji) | visto | hover apaga as outras carinhas e ergue a da vez; clique põe anel na cor da nota e a legenda colorida | mouse+clique | curto | não | pesquisa pós-venda; nada a ver com produto | 1 |
| [avaliacao-estrelas](https://integra.arsenalpages.com/componentes/avaliacao-estrelas) | visto | estrelas acendem até onde o mouse está, a da ponta cresce, legenda muda (Ruim→Excelente) | mouse+clique | instantâneo | não | depoimentos/avaliação; não é produto | 1 |
| [avatar-anel-gradiente](https://integra.arsenalpages.com/componentes/avatar-anel-gradiente) | visto | anel degradê girando em loop; clique marca "visto" (anel cinza) | tempo+clique | loop | sim | nenhum (stories) | 0 |
| [banner-cookies](https://integra.arsenalpages.com/componentes/banner-cookies) | visto | aviso de cookies com Recusar/Aceitar; ao aceitar, desce e some | clique | ~400ms, uma vez | não | todo cliente (LGPD, a skill já pede o aviso) | 1 |
| [barra-busca-expansivel](https://integra.arsenalpages.com/componentes/barra-busca-expansivel) | visto | círculo da lupa abre num campo com borda acesa | mouse/clique | ~300ms | não | busca do catálogo (chapas, SKUs) | 2 |
| [barra-de-alocacao](https://integra.arsenalpages.com/componentes/barra-de-alocacao) | visto | barra segmentada por %; mouse num segmento apaga os outros e destaca o dele | mouse | instantâneo | não | [CONDUZ] café: composição do blend; distribuidora: mix por categoria (só % declarado) | 2 |
| [calendario-heatmap](https://integra.arsenalpages.com/componentes/calendario-heatmap) | visto | grade de dias por intensidade; mouse num dia escreve a contagem no topo | mouse | instantâneo | não | nenhum direto (talvez safra/colheita do café por mês, se a empresa der dado) | 1 |
| [calendario-mensal](https://integra.arsenalpages.com/componentes/calendario-mensal) | visto | dia clicado vira quadrado laranja; hoje sublinhado | clique | instantâneo | não | agendar visita ao showroom / degustação | 1 |
| [campo-tags](https://integra.arsenalpages.com/componentes/campo-tags) | visto | etiquetas com × somem ao clicar; campo ganha borda acesa no foco | clique+teclado | instantâneo | não | filtros ativos do catálogo (cor, acabamento) | 1 |
| [cartao-de-patrimonio](https://integra.arsenalpages.com/componentes/cartao-de-patrimonio) | visto | valor conta ao aparecer; mouse numa barra apaga as outras e mostra data e % | carregar+mouse | contagem 1x | não | só com dado diário real (quase nunca temos) | 1 |
| [cartao-de-staking](https://integra.arsenalpages.com/componentes/cartao-de-staking) | visto | contagem regressiva e recompensas que sobem em tempo real; botão vira "Resgate enviado" | tempo+clique | loop (contador) | sim | nenhum | 0 |
| [chat-bolhas](https://integra.arsenalpages.com/componentes/chat-bolhas) | visto | bolhas de chat, "digitando", resposta automática | clique/teclado | - | - | só se a empresa tiver atendimento real (inventar = proibido) | 0 |
| [cursor-circulo-cheio](https://integra.arsenalpages.com/componentes/cursor-circulo-cheio) | visto | bolinha laranja segue o mouse com atraso; cresce sobre links | mouse | contínuo | sim (cursor próprio cansa e atrapalha) | nenhum; no máximo numa sala de amostras | 0 |
| [cursor-de-dois-circulos](https://integra.arsenalpages.com/componentes/cursor-de-dois-circulos) | visto | ponto + anel seguem o mouse; anel cresce sobre links | mouse | contínuo | sim | nenhum | 0 |
| [dropdown-animado](https://integra.arsenalpages.com/componentes/dropdown-animado) | visto | menu abre com escala a partir do botão; seta gira | clique | ~200ms | não | menu de conta/idioma; utilitário | 1 |
| [esqueleto-carregando](https://integra.arsenalpages.com/componentes/esqueleto-carregando) | visto | blocos cinza com brilho sincronizado; botão troca pelo conteúdo sem pular | carregar/clique | brilho em loop enquanto carrega | ok (só dura o carregamento) | catálogo que carrega fotos grandes (chapas em 4K) | 1 |
| [faixa-de-liquidez](https://integra.arsenalpages.com/componentes/faixa-de-liquidez) | visto | marcador oscila sozinho dentro de uma faixa; selo muda ao sair | tempo | loop | sim | nenhum | 0 |
| [fluxo-de-blocos](https://integra.arsenalpages.com/componentes/fluxo-de-blocos) | visto | a cada intervalo entra um bloco novo, números mudam | tempo | loop | sim | nenhum | 0 |
| [grafico-carteira-vs-eth](https://integra.arsenalpages.com/componentes/grafico-carteira-vs-eth) | visto | linha com área; marcador segue o mouse com valor e data; abas 1S/1M/1A redesenham | mouse+clique | ~500ms | não | só com série real (ex.: preço histórico, quase nunca) | 0 |
| [interruptor-animado](https://integra.arsenalpages.com/componentes/interruptor-animado) | visto | chave desliza com mola e a trilha fica laranja | clique | ~250ms | não | filtros do catálogo (só em estoque, só polido) | 1 |
| [interruptor-luz](https://integra.arsenalpages.com/componentes/interruptor-luz) | visto | clicar no interruptor acende a lâmpada e o card inteiro ganha luz quente; texto vira "Luz acesa" | clique | ~400ms | não (o gesto é da pessoa) | [CONDUZ] troca de estado do ambiente: pedra = a bancada real de dia → à noite com a luz da cozinha acesa (o polido reflete); café = a xícara antes/depois da luz da manhã; 2 fotos no mesmo enquadramento | 3 |
| [janela-execucao-fluxo](https://integra.arsenalpages.com/componentes/janela-execucao-fluxo) | visto o botão; a janela com as etapas é só descrição (o recorte pegou só o botão) | etapas passam de aguardando→rodando→concluída numa janela | clique | ~5s, 1x por clique | não | "como seu pedido anda" (distribuidora), só etapas reais | 1 |
| [lista-de-atividade-onchain](https://integra.arsenalpages.com/componentes/lista-de-atividade-onchain) | visto | linhas entram escalonadas; linha sob o mouse clareia | carregar+mouse | ~600ms 1x | não | histórico de pedidos? (não temos dados) | 0 |
| [lista-tarefas-checklist](https://integra.arsenalpages.com/componentes/lista-tarefas-checklist) | visto | marcar risca o item e anda a barra (2/4 → 1/4 ao desmarcar) | clique | instantâneo | não | idem receita | 1 |
| [medidor-de-gas](https://integra.arsenalpages.com/componentes/medidor-de-gas) | visto | ponteiro e arco oscilam sozinhos; 3 botões de velocidade | tempo+clique | loop | sim | nenhum | 0 |
| [modal-animado](https://integra.arsenalpages.com/componentes/modal-animado) | visto | janela entra com mola sobre fundo desfocado; Cancelar fecha | clique | ~300ms | não | utilitário (confirmar pedido de orçamento) | 1 |
| [moldura-visor-hud](https://integra.arsenalpages.com/componentes/moldura-visor-hud) | visto | moldura de câmera: cantos, fps, ponto de gravação piscando | tempo | loop (pisca) | sim | nenhum (cara de "tech") | 0 |
| [notificacoes-toast](https://integra.arsenalpages.com/componentes/notificacoes-toast) | visto | avisos entram com mola, empilham e saem em 4s | clique | ~4s | não | "Pedido enviado" depois do formulário | 1 |
| [painel-bento-web3](https://integra.arsenalpages.com/componentes/painel-bento-web3) | visto | mosaico com vários dos cartões cripto acima, todos vivos | tempo+mouse | loops | sim | nenhum | 0 |
| [painel-dashboard-mini](https://integra.arsenalpages.com/componentes/painel-dashboard-mini) | visto | 3 métricas + barras + lista, estático | parado | - | - | nenhum | 0 |
| [paleta-comandos](https://integra.arsenalpages.com/componentes/paleta-comandos) | visto | busca com lista; linha sob o mouse/seta ganha fundo; atalhos à direita | teclado+mouse | instantâneo | não | busca do catálogo grande (distribuidora com centenas de SKU) | 1 |
| [pilha-de-cartoes-bancarios](https://integra.arsenalpages.com/componentes/pilha-de-cartoes-bancarios) | visto | cartões empilhados em degraus; clique traz o escolhido para a frente, os outros reorganizam, rodapé troca saldo/número | clique | ~400ms | não | [CONDUZ] fileira para escolher: plaquinhas de amostra da pedra empilhadas (a clicada vem à frente e a ficha embaixo troca); pacotes de café por torra | 2 |
| [progresso-circular](https://integra.arsenalpages.com/componentes/progresso-circular) | visto | 3 anéis enchem até o valor e o número conta | entrar na tela | ~1s 1x | não | contagem do dado real | 1 |
| [seletor-de-cores](https://integra.arsenalpages.com/componentes/seletor-de-cores) | visto | clique na bolinha troca a cor da prévia e o HEX | clique | instantâneo | não | [CONDUZ] amostra de acabamento troca a foto/fundo para a cor real da variante (polido/levigado, torra) | 2 |
| [skeleton-carregando](https://integra.arsenalpages.com/componentes/skeleton-carregando) | visto | brilho correndo nos blocos cinza | tempo | loop | sim | utilitário | 1 |
| [slider-comparar](https://integra.arsenalpages.com/componentes/slider-comparar) | visto (arrasto não moveu na captura; mecânica pela descrição) | linha arrastável divide Antes/Depois | arrastar | segue a mão | não | [CONDUZ] pedra bruta x polida, terreno x obra, grão cru x torrado | 3 |
| [slider-faixa-preco](https://integra.arsenalpages.com/componentes/slider-faixa-preco) | visto | faixa com 2 alças | arrastar | segue a mão | não | filtro de catálogo | 1 |
| [stepper-horizontal](https://integra.arsenalpages.com/componentes/stepper-horizontal) | visto | passos com linha que cresce, Voltar/Continuar | clique | ~300ms | não | formulário de orçamento em etapas | 1 |
| [tabela-ordenavel](https://integra.arsenalpages.com/componentes/tabela-ordenavel) | visto | clique no cabeçalho reordena linhas e vira a seta | clique | instantâneo | não | tabela de medidas/preços da distribuidora | 1 |
| [toast-empilhado](https://integra.arsenalpages.com/componentes/toast-empilhado) | visto | avisos se empilham em leque atrás do mais novo | clique | ~300ms | não | "Adicionado ao orçamento" | 1 |
| [tooltip-flutuante](https://integra.arsenalpages.com/componentes/tooltip-flutuante) | visto | balão sobe com seta sobre o botão no hover | hover | ~150ms | não | legenda curta sobre ícone (ex.: "Espessura 2cm") | 1 |

### Mockups (9 itens)

| item | visto / só descrição | o que faz (verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [celular-android](https://integra.arsenalpages.com/componentes/celular-android) | visto | moldura de celular estática para pôr tela dentro | parado | - | - | mostrar o pedido por WhatsApp / o site no celular | 1 |
| [mockup-cartao](https://integra.arsenalpages.com/componentes/mockup-cartao) | visto | cartão de crédito inclina com o mouse e o reflexo acompanha | mouse | contínuo | um pouco | como inclinado: só para embalagem plana real (rótulo, cartão-fidelidade) | 1 |
| [mockup-celular](https://integra.arsenalpages.com/componentes/mockup-celular) | visto | moldura de iPhone estática com app de exemplo | parado | - | - | mostrar o pedido pelo WhatsApp/catálogo no celular com print REAL | 1 |
| [mockup-editor-codigo](https://integra.arsenalpages.com/componentes/mockup-editor-codigo) | visto | janela de código estática | parado | - | - | nenhum | 0 |
| [mockup-navegador](https://integra.arsenalpages.com/componentes/mockup-navegador) | visto | moldura de navegador estática | parado | - | - | antes/depois do site antigo na apresentação ao cliente | 1 |
| [mockup-notebook](https://integra.arsenalpages.com/componentes/mockup-notebook) | visto | moldura de notebook estática | parado | - | - | idem | 1 |
| [mockup-relogio](https://integra.arsenalpages.com/componentes/mockup-relogio) | visto | smartwatch estático | parado | - | - | nenhum | 0 |
| [mockup-tablet](https://integra.arsenalpages.com/componentes/mockup-tablet) | visto | tablet com painel de exemplo | parado | - | - | catálogo no tablet do vendedor (distribuidora) com print real | 1 |
| [terminal-animado](https://integra.arsenalpages.com/componentes/terminal-animado) | visto | comandos digitados linha a linha | entrar na tela | ~3s 1x | não | nenhum (cara de software) | 0 |

## 2. Os melhores do grupo (nota 3)

Pergunta que guiou a escolha: qual reação ao mouse faz o PRODUTO REAL parecer mais desejável? Valem as reações em que a pessoa *faz* algo com o produto: escolhe, olha de perto, vê por dentro, troca o estado. Não vale enfeite que se mexe sozinho.

1. **[galeria-produto-interativa](https://integra.arsenalpages.com/componentes/galeria-produto-interativa)**
   - Folha: peças de lado numa arara; a que fica sob o mouse gira de frente; o clique abre a peça sozinha com a ficha.
   - Pedra: as chapas ficam de lado no cavalete, a apontada vira de frente em ~400 ms e o clique abre a chapa inteira com nome, acabamento e espessura.
   - Café: pacotes de lado na prateleira, o apontado vira o rótulo para a pessoa.
   - Desligar o giro automático.
2. **[cartao-lupa-raio-x](https://integra.arsenalpages.com/componentes/cartao-lupa-raio-x)**
   - Folha: uma lente redonda segue o mouse e mostra outra camada embaixo, um desenho técnico com medidas.
   - Pedra: a lente sobre a cozinha pronta mostra a chapa crua com a ficha.
   - Distribuidora: a lente na caixa fechada mostra as unidades e o código.
   - Sem o passeio sozinho da lente.
3. **[card-lente-zoom](https://integra.arsenalpages.com/componentes/card-lente-zoom)**
   - Folha: a lente amplia ~2x o que está sob o cursor e some ao sair.
   - Pedra: ver o veio e o cristal da chapa de perto (foto em alta).
   - Café: ler o rótulo, a altitude e a torra no pacote real.
4. **[card-clima](https://integra.arsenalpages.com/componentes/card-clima)**
   - Folha: o hover troca o estado da cena (sol → chuva fina) e volta ao sair.
   - Pedra: a bancada de dia → à noite com luz de pendente.
   - Café: o grão → a xícara servida.
   - São 2 fotos com o mesmo enquadramento; se forem geradas, levam o selo "imagem ilustrativa".
5. **[interruptor-luz](https://integra.arsenalpages.com/componentes/interruptor-luz)**
   - Folha: o clique no interruptor acende o card inteiro com luz quente.
   - Pedra: "acender" a cozinha e ver o polido refletir.
   - Distribuidora: a vitrine da loja apagada → acesa com os produtos.
   - É o gesto da pessoa, uma vez por clique.
6. **[slider-comparar](https://integra.arsenalpages.com/componentes/slider-comparar)**
   - Folha: uma linha arrastável divide Antes e Depois.
   - Pedra: o bloco bruto x a chapa polida, ou o banheiro antigo x a obra entregue (foto real do cliente).
   - Café: o grão cru x o torrado.
7. **[cards-foco](https://integra.arsenalpages.com/componentes/cards-foco)**
   - Folha: ao apontar um card, os outros escurecem e desfocam, e o apontado cresce um pouco.
   - Pedra: grade de chapas em que só a apontada fica em cor real.
   - Café: as linhas de pacotes.
   - Desfoque leve, no máximo 2 px, e sem crescer mais que 2%.
8. **[card-empilhado](https://integra.arsenalpages.com/componentes/card-empilhado)**
   - Folha: no hover, os cards de trás abrem em leque atrás do da frente e fecham ao sair.
   - Pedra: as chapas do mesmo bloco abrem em leque (o bookmatch aparece).
   - Café: a linha de torras abre atrás do pacote da frente.

## 3. Serve ao produto que conduz a descida
Cada um é feito com FOTO REAL recortada (PNG com fundo transparente) ou com fotos do mesmo enquadramento. Nada de desenho, mascote ou 3D inventado. A forma geral é esta: o mesmo produto fica preso (sticky) enquanto as seções passam, e cada seção troca o estado dele.

- **Estado da cena: card-clima, interruptor-luz, slider-comparar.**
  - Duas fotos com a mesma câmera e o mesmo enquadramento (bruta/polida, dia/noite, cru/torrado), uma sobre a outra.
  - Na descida, a de cima se revela por `clip-path` ligado ao scroll. No card, a troca vem pelo hover, pelo clique ou pelo arrasto.
  - É a etapa "inteiro → transformado".
- **Aberto ou explodido: card-camadas-parallax, card-livro-capa, cartao-lupa-raio-x.**
  - O produto é recortado em 2 a 4 camadas reais (tampa, pacote, grão; ou chapa, borda, cuba).
  - Com o scroll, as camadas se afastam alguns px em Y e Z, e uma legenda com seta desenhada (traço SVG que se desenha uma vez) aponta cada camada.
  - card-livro-capa dá a "tampa que abre" para embalagem, lata ou kit.
  - A lente raio-x dá o "por dentro": ficha técnica e medidas sob a foto.
- **Virar e ver o verso: card-virar.**
  - A frente é a foto; o verso é a ficha real (espessura, origem, acabamento; ou torra, altitude, notas).
  - Vira por clique, ou uma vez ao entrar na seção "detalhes".
- **Revelar: card-polaroide-legenda.**
  - A foto real (cafezal, obra entregue) sai do escuro e do desfoque uma vez ao entrar na tela.
  - Legenda manuscrita com o local real.
- **Variante e fundo: card-produto-ecommerce, seletor-de-cores.**
  - A bolinha é a amostra do acabamento ou da torra. O clique troca a foto do produto e o fundo da seção passa para a cor tirada da própria foto (conta-gotas da imagem, não paleta inventada).
- **Composição: barra-de-alocacao.**
  - A barra da composição real (blend 60/40, mix por categoria). Ao apontar um segmento, os outros apagam.
  - Fecha a etapa "do que é feito".
- **Fileira para escolher: galeria-produto-interativa, card-empilhado, pilha-de-cartoes-bancarios, cards-expansiveis.**
  - É o fim da descida: o produto que conduziu "pousa" na fileira (no cavalete, na prateleira ou na gôndola).
  - A peça apontada vira de frente, ou o leque abre, ou a amostra clicada vem para a frente.
  - O clique expande a ficha no lugar (cards-expansiveis), sem trocar de página.

## 4. O que levar para a skill

1. **Verbo novo de toque, ESCOLHER (virar de frente).**
   - Peças de lado (chapa no cavalete, pacote na prateleira); a apontada gira de frente em ~400 ms e mostra o nome.
   - Uma vez por entrada; sem giro automático.
   - Fontes: galeria-produto-interativa, card-empilhado, pilha-de-cartoes-bancarios.
2. **Verbo novo de toque, VER POR DENTRO (lente).**
   - Uma lente redonda segue o mouse e amplia 2x o veio ou o rótulo. Na variante raio-x, mostra a camada técnica (chapa crua, ficha) sob a foto pronta.
   - Some ao sair e nunca passeia sozinha.
   - Fontes: card-lente-zoom, cartao-lupa-raio-x.
3. **Regra de desejo: o produto em dois estados.**
   - O gesto da pessoa (hover, clique ou arrasto) troca o estado da cena real: bruta → polida, dia → noite, cru → torrado.
   - Duas fotos no mesmo enquadramento; selo "imagem ilustrativa" se uma for gerada.
   - Fontes: card-clima, interruptor-luz, slider-comparar.
4. **Forma de rolagem nova: o produto conduz a descida.**
   - O produto recortado fica preso; nas seções seguintes ele passa por inteiro → aberto ou explodido com legenda de seta → embalado → pousa na fileira para escolher.
   - Conta como 1 dos 3 trechos presos da aba.
   - Fontes: card-camadas-parallax, card-livro-capa, card-virar, cartao-lupa-raio-x, galeria-produto-interativa.
5. **Regra de dose: FOCO em grade.**
   - Ao apontar um card, os outros perdem brilho (opacidade 0,5, desfoque no máximo 2 px) e o apontado fica em cor real.
   - É a única reação da grade; nada de sombra ou pulo.
   - Fontes: cards-foco, barra-de-alocacao.
6. **Regra de dose: virar e inclinar.**
   - Virar só por clique, nunca por hover, porque o hover vira sem querer e enjoa.
   - Inclinar no máximo 3°, só em foto recortada do produto, sem arco-íris nem brilho de cor.
   - Fontes: card-virar, card-inclinado, card-holografico, mockup-cartao.
7. **Receita técnica: a variante troca a foto e o fundo.**
   - A amostra clicada troca a foto e a cor do fundo para a cor extraída da foto da variante (`--fundo` lido de um pixel médio da imagem no build).
   - Fontes: card-produto-ecommerce, seletor-de-cores.

## 5. Não serve, e por quê

- **Loop que roda sozinho** (falha no teste das 10 repetições):
  - card-borda-conica, card-borda-eletrica, card-neon, card-chat-ia, card-notificacoes-entrando, card-player-musica, card-metrica-grafico;
  - avatar-anel-gradiente, moldura-visor-hud, features-bento-vivo, fluxo-de-blocos, medidor-de-gas, faixa-de-liquidez;
  - card-deploy-status, mas só enquanto roda em loop: 1 vez ao entrar ele serve;
  - o passeio automático da lupa e o giro automático da galeria.
- **Cor ou brilho que não vem do produto:** card-malha-hover, card-profundidade-3d (brilho roxo), card-holografico (arco-íris), cartoes-pixels-hover.
- **Vidro genérico:** card-vidro-perfil, cartao-vidro-contorno.
- **Cara de painel, cripto ou software** (inventaria dado e cara de "template de IA"):
  - cartao-de-staking, cartao-janela-de-contexto, painel-bento-web3, painel-dashboard-mini, lista-de-atividade-onchain, grafico-carteira-vs-eth;
  - card-repositorio, abas-codigo-linguagens, mockup-editor-codigo, terminal-animado, mockup-relogio.
- **Chat de mentira:** chat-bolhas. Só serve se o atendimento existir de verdade.
- **Cursor próprio:** cursor-circulo-cheio, cursor-de-dois-circulos. Atrapalham o clique, não mostram o produto e cansam.
- **Quique elástico** (card-elastico): gelatina não combina com pedra nem com café; o retorno com quique enjoa.
