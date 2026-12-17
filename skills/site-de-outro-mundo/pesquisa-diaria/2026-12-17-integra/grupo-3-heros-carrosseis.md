# Integra, grupo 3: Hero Sections, Depoimentos e Carrosséis (114 itens)

Pesquisa de 17/12/2026 em https://integra.arsenalpages.com. Só a demonstração pública e a descrição: sem login, sem prompt, sem código. Daqui levamos só a mecânica.

**Como foi testado.** Cada demonstração foi aberta sozinha (1280x800), com quadros em 0,4s, 1,6s e 3,8s. Depois:
- mouse à esquerda e à direita, clique, arrasto;
- rolagem passo a passo: de 4 a 12 quadros quando a página rola, ou 6 toques de roda e mais 1,5s parado quando a demo só escuta a roda;
- celular (390x844, toque), carregado e depois de rolar.

Uma segunda passada recortada no componente testou setas, indicadores, clique nas fotos, segurar o botão e roda lateral. Foi feita em carrossel-paginas-numeradas, carrossel-coverflow, carrossel-pilha-de-cartas, galeria-arco-paranoia, hero-visor-wireframe e linhas-para-conteudo.

As faixas laranja que aparecem em algumas folhas são texto selecionado pelo teste de arrasto, não o componente.

**Legenda.**
- **[CONDUZ]** marca o item que serve ao produto que conduz a descida: o produto real atravessa a página e muda de estado a cada seção (inteiro, aberto com legenda, montado ou embalado, a fileira para escolher).
- **Notas:** 3 = levar já; 2 = bom com adaptação; 1 = só em caso específico; 0 = não serve.
- **Placar:** 11 itens com nota 3, 24 com 2, 40 com 1 e 39 com 0. Dois terços do grupo são fundo decorativo em loop.

## 1. Tabela por categoria

### Depoimentos (16 itens)

| item | visto ou só descrição | o que faz | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [avatares-grupo](https://integra.arsenalpages.com/componentes/avatares-grupo) | visto | hover: avatares afastam e balão com nome sobe | mouse | 200ms, uma vez | não | prova social em distribuidora (clientes reais com logo), não rosto inventado | 1 |
| [depoimento-aspas-gigantes](https://integra.arsenalpages.com/componentes/depoimento-aspas-gigantes) | visto | cartão com aspas grandes apagadas, estrelas, texto e iniciais | carregar | parado | não | citação real | 1 |
| [depoimento-conversa-mensagens](https://integra.arsenalpages.com/componentes/depoimento-conversa-mensagens) | visto | bolhas de conversa entram uma a uma (cliente, resposta verde, cliente) como no WhatsApp; marca de lido | carregar/entrar | ~3s, uma vez | não (uma vez) | distribuidora/clínica: print real de conversa do WhatsApp (autorizado) contado em bolhas; casa com o verbo "Digitar" | 3 |
| [depoimento-destaque](https://integra.arsenalpages.com/componentes/depoimento-destaque) | visto | depoimento único grande com aspas decorativas e avatar; parado | carregar | — | não | citação real de cliente com nome e empresa | 1 |
| [depoimento-video-capa](https://integra.arsenalpages.com/componentes/depoimento-video-capa) | visto | capa de vídeo com play que pulsa; clique vira pausa; duração no canto | clique (pulso em loop) | pulso contínuo | o pulso enjoa | depoimento em vídeo real de cliente (obra entregue) sem pulso | 2 |
| [depoimentos-carrossel-fade](https://integra.arsenalpages.com/componentes/depoimentos-carrossel-fade) | visto | citação troca por fade a cada ~5s; indicador ativo vira traço alongado | tempo + clique | loop 5s | médio | só com depoimento real; sem autoplay | 1 |
| [depoimentos-colunas-infinitas](https://integra.arsenalpages.com/componentes/depoimentos-colunas-infinitas) | visto | mural de 3 colunas que sobem/descem em velocidades diferentes, esmaecido em cima/embaixo, pausa no hover; celular vira 1 coluna | tempo | loop | sim | — | 1 |
| [depoimentos-esteira](https://integra.arsenalpages.com/componentes/depoimentos-esteira) | visto | duas faixas de depoimentos em sentidos opostos, bordas esfumadas, pausa no hover | tempo | loop contínuo | sim | — | 1 |
| [depoimentos-linha-do-tempo-logos](https://integra.arsenalpages.com/componentes/depoimentos-linha-do-tempo-logos) | visto | abas com nome/logo da empresa; a ativa ganha a cor da marca e o depoimento troca com fade; passa sozinho | tempo + clique | loop ~2,5s | médio | distribuidora: abas = redes de mercado clientes (com autorização); indústria: construtoras | 2 |
| [depoimentos-mosaico](https://integra.arsenalpages.com/componentes/depoimentos-mosaico) | visto | mosaico de alturas variadas, um destaque escuro; cada cartão abre com o resultado em etiqueta ("+1 dia/semana", "40 sites") | carregar | parado | não | cada depoimento encabeçado pelo resultado medido (prazo cumprido, m² instalados) | 2 |
| [depoimentos-nota-geral](https://integra.arsenalpages.com/componentes/depoimentos-nota-geral) | visto | nota média grande, estrelas e barras por estrela | carregar | parado | não | só com nota pública real (Google) | 1 |
| [depoimentos-numeros-e-citacao](https://integra.arsenalpages.com/componentes/depoimentos-numeros-e-citacao) | visto | citação à esquerda; 3 números grandes à direita contam até o valor ao aparecer (28%→42%, 2x→3x, 12h→18h) | entrar na tela | ~1,5s uma vez | não | só número declarado (anos, obras, cidades atendidas) ao lado da citação do cliente | 2 |
| [depoimentos-pilha-arrastavel](https://integra.arsenalpages.com/componentes/depoimentos-pilha-arrastavel) | visto | pilha de cartões; o de cima sai deslizando e girando, o próximo sobe; passa sozinho e aceita arraste | tempo + arraste | loop ~3s | sim no autoplay | — | 1 |
| [depoimentos-posts-sociais](https://integra.arsenalpages.com/componentes/depoimentos-posts-sociais) | visto | grade imitando posts (avatar, @usuário, menção destacada, curtidas) | carregar | parado | não | só se o cliente tiver posts reais marcando a empresa | 0 |
| [depoimentos-selo-avaliacao](https://integra.arsenalpages.com/componentes/depoimentos-selo-avaliacao) | visto | nota grande e barras por estrela que enchem ao aparecer + 2 comentários | carregar/entrar | uma vez ~1s | não | nota real do Google da clínica/loja | 1 |
| [fileira-de-rostos](https://integra.arsenalpages.com/componentes/fileira-de-rostos) | visto | fileira de 4 rostos desenhados em SVG em cinza + "aprovado por 12.400+ equipes" | carregar | parado | — | rosto desenhado no lugar de cliente real: recusado | 0 |

### Carrosséis (28 itens)

| item | visto ou só descrição | o que faz | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [carrossel-arrastavel](https://integra.arsenalpages.com/componentes/carrossel-arrastavel) | visto | trilho de cartões com arraste, inércia, snap, barra de progresso fina embaixo que anda com o trilho, setas | arraste/roda/seta | atrelado | não | catálogo de chapas / linhas de produto; barra = medidor | 2 |
| [carrossel-autoplay-barra](https://integra.arsenalpages.com/componentes/carrossel-autoplay-barra) | visto | slide troca sozinho, barra por slide enche (stories) | tempo | loop de 3-4s | sim, loop | só se for stories de obra; casa recusa loop | 1 |
| [carrossel-centro-ampliado](https://integra.arsenalpages.com/componentes/carrossel-centro-ampliado) | visto | faixa snap: o cartão perto do centro maior e aceso, vizinhos menores e apagados (escala pela distância) | rolagem horizontal | atrelado | não | cavalete de chapas: a chapa no centro "vem para a frente"; garrafas na prateleira | 3 |
| [carrossel-coverflow](https://integra.arsenalpages.com/componentes/carrossel-coverflow) | visto (setas e indicadores na 2ª passada) | arco de cartões: o do centro reto e grande, os vizinhos dobram de perfil em 3D; a seta traz o próximo ao centro e o arco se reorganiza | clique/seta/indicador | ~500ms, 1x por gesto | não | [CONDUZ] a fileira para escolher: os recortes reais das variantes no arco, a do centro de frente | 2 |
| [carrossel-fade-legendas](https://integra.arsenalpages.com/componentes/carrossel-fade-legendas) | visto | troca por transparência com zoom lento (Ken Burns) e legenda que sobe com atraso; avança sozinho | tempo + setas | loop ~3s | sim | foto de obra com legenda de prova; sem autoplay | 2 |
| [carrossel-logos-sentidos-opostos](https://integra.arsenalpages.com/componentes/carrossel-logos-sentidos-opostos) | visto | duas faixas de marcas em sentidos opostos, bordas esfumadas, pausa no hover | tempo | loop contínuo | enjoa pouco (fundo) mas é loop | faixa de clientes/marcas distribuídas | 1 |
| [carrossel-miniaturas](https://integra.arsenalpages.com/componentes/carrossel-miniaturas) | visto parado (miniaturas clicadas na 2a passada) | imagem principal em fade e miniaturas com borda na ativa | clique | 300ms | não | galeria de produto (chapa e detalhes) | 2 |
| [carrossel-paginas-numeradas](https://integra.arsenalpages.com/componentes/carrossel-paginas-numeradas) | visto (setas na 2a passada) | número enorme ao fundo rola como odômetro (1→4 passando) na troca; título/texto em fade; 01/04 | clique na seta | ~500ms | não | etapas do processo (corte, polimento); passo do pedido | 3 |
| [carrossel-pilha-de-cartas](https://integra.arsenalpages.com/componentes/carrossel-pilha-de-cartas) | visto | leque de cartas; ativa sobe e fica reta; avança sozinha; clique traz para frente; leque se abre/fecha | tempo + clique | loop ~2s | sim (autoplay) | amostras de pedra em leque (mostruário); embalagens | 2 |
| [carrossel-polaroides](https://integra.arsenalpages.com/componentes/carrossel-polaroides) | visto | fotos em moldura girada; hover endireita e sobe a foto, vizinhas se afastam | mouse | 300ms | não | fotos de obra entregue (manusear) | 2 |
| [carrossel-snap-cards](https://integra.arsenalpages.com/componentes/carrossel-snap-cards) | visto | fileira com scroll-snap nativo, encaixa em cada cartão | arraste/roda lateral | nativo | não | base técnica de qualquer trilho de catálogo no celular | 2 |
| [carrossel-vertical-rolagem](https://integra.arsenalpages.com/componentes/carrossel-vertical-rolagem) | visto | coluna vertical que avança sozinha: item do meio grande com borda acesa, vizinhos menores e apagados; roda também passa | tempo + roda | loop ~2s | sim no autoplay | lista de serviços/linhas; sem autoplay vira "seletor de linha" | 2 |
| [cartoes-animados-3d](https://integra.arsenalpages.com/componentes/cartoes-animados-3d) | visto | cilindro vertical de cartões com espessura, gira sozinho e a roda acelera/gira o cilindro | tempo + roda | loop contínuo | sim (loop) | mostruário de amostras de pedra/embalagens girando com a roda, sem loop | 1 |
| [cilindro-de-fotos-na-rolagem](https://integra.arsenalpages.com/componentes/cilindro-de-fotos-na-rolagem) | visto (8 passos de rolagem, página de 4000px) | panorama de fotos num cilindro; rolagem gira o cilindro e a câmera vai de fora (anel visto de cima, legenda 1) para dentro (fotos em volta, legenda 2 e 3) e termina na frase final; legenda troca por fase | rolagem | atrelado, ~5 telas | não (cena única) | pedra: cilindro de chapas reais, câmera entra no pátio de chapas; distribuidora: prateleiras do galpão em volta | 3 |
| [colunas-inclinadas-na-rolagem](https://integra.arsenalpages.com/componentes/colunas-inclinadas-na-rolagem) | visto (4 passos) | 7 colunas de fotos giradas -22,5° sobem e descem em sentidos/velocidades diferentes com a rolagem; título grande por cima | rolagem | atrelado | pouco | parede de obras entregues; pratos do cardápio | 2 |
| [constelacao-de-cartoes](https://integra.arsenalpages.com/componentes/constelacao-de-cartoes) | visto | cartões com foto flutuam devagar e se deslocam com o mouse em volta de bloco central de vidro com botão | tempo + mouse | loop lento | sim (flutuar sem fim) | fechamento com fotos reais de obras em volta do botão; sem vidro e sem flutuar sempre | 1 |
| [esteira-conteudo](https://integra.arsenalpages.com/componentes/esteira-conteudo) | visto | 3 colunas verticais rolando sem fim (parede de avaliações); no celular as colunas ficam cortadas | tempo | loop | sim | — | 1 |
| [faixa-de-fotos-inclinadas](https://integra.arsenalpages.com/componentes/faixa-de-fotos-inclinadas) | visto | faixa infinita de fotos em retrato, cada uma com inclinação diferente, passa em laço contínuo | tempo | loop | sim | — | 1 |
| [galeria-3d-fotografia](https://integra.arsenalpages.com/componentes/galeria-3d-fotografia) | visto (roda, clique, arrasto) | fotos espalhadas em profundidade, onduladas como pano; a roda/setas/toque avançam a câmera entre elas; volta a andar sozinha 3s depois de parar; aviso "use a roda, as setas ou o toque" | roda + teclado + toque | atrelado; autoplay após 3s | o autoplay sim | corredor de obras: a câmera avança entre fotos reais de obra; sem retomar sozinho | 2 |
| [galeria-arco-paranoia](https://integra.arsenalpages.com/componentes/galeria-arco-paranoia) | visto (setas na 2ª passada) | foto dentro de um arco gigante sobre cor chapada; na seta a foto nova entra varrendo dentro do arco e o fundo escurece por um instante; a legenda troca | clique na seta | ~1s, 1x por gesto | não | loja de uma peça por vez (arco = vitrine); a cor de fundo poderia vir da peça | 1 |
| [galeria-dispersa-etiquetas](https://integra.arsenalpages.com/componentes/galeria-dispersa-etiquetas) | visto | colagem de fotos espalhadas com etiqueta neon; hover pinta a foto com cor de destaque e apaga as demais (cinza) | mouse + flutuação lenta | 300ms; flutuação contínua | flutuação sim | fotos de obra com etiqueta do tipo de trabalho; sem neon e sem flutuar | 1 |
| [galeria-sanfona](https://integra.arsenalpages.com/componentes/galeria-sanfona) | visto | painéis estreitos lado a lado; o do mouse se abre e os outros estreitam, legenda com fio colorido surge no aberto; no celular vira pilha vertical | mouse/clique | ~500ms | não | pedra: chapas em pé na estante, a tocada "sai" e mostra o nome; café: lotes/origens | 3 |
| [galeria-zoom-hover](https://integra.arsenalpages.com/componentes/galeria-zoom-hover) | visto | grade: o item do mouse cresce e os demais escurecem (só CSS); no celular vira faixa | mouse | 200ms | não | grade de cores/acabamentos: o tocado acende, os outros recuam | 2 |
| [ladrilhos-diagonais-na-rolagem](https://integra.arsenalpages.com/componentes/ladrilhos-diagonais-na-rolagem) | visto (a demo não tinha altura para rolar: só a entrada e o celular) | grade de fotos girada 22,5° atrás de palavra gigante; linhas alternadas deslizam ao entrar (a descrição diz: e ao rolar) | carregamento (+rolagem, só descrição) | 1x na entrada | não | estúdio/loja: parede das peças reais deslizando em sentidos opostos | 2 |
| [logos-esteira](https://integra.arsenalpages.com/componentes/logos-esteira) | visto | logos em texto correm numa faixa com bordas apagadas; no celular cortados | tempo | loop | médio | prova social (logos reais de clientes) | 1 |
| [logos-marquee-esfumado](https://integra.arsenalpages.com/componentes/logos-marquee-esfumado) | visto | duas fileiras de logos em texto correm em sentidos opostos, bordas esfumadas, pausa no hover | tempo | loop | médio | prova social | 1 |
| [tear-de-imagens-claro](https://integra.arsenalpages.com/componentes/tear-de-imagens-claro) | visto | mesma faixa de fitas do hero-tear, em fundo branco; no celular um cartão grande por vez | tempo+roda+arrasto | deriva contínua | médio | coleção/portfólio | 2 |
| [tear-de-imagens-escuro](https://integra.arsenalpages.com/componentes/tear-de-imagens-escuro) | visto | mesma faixa de fitas, em fundo preto; a roda empurra a faixa e os cartões se desfazem nas bordas; no celular um cartão grande por vez | tempo+roda+arrasto | deriva contínua | médio | coleção/portfólio (a coleção passa pela roda) | 2 |

### Hero Sections (70 itens)

| item | visto ou só descrição | o que faz | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício e com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [cemiterio-dos-fantasmas](https://integra.arsenalpages.com/componentes/cemiterio-dos-fantasmas) | visto | cena 3D noturna; digitar frase e "traduzir" faz os fantasmas reagirem; "arraste para girar · role para aproximar" | digitar + arraste + roda | contínuo | — | mascote/desenho, recusado; só a ideia de que o campo digitado mexe na cena | 0 |
| [cta-final-aurora](https://integra.arsenalpages.com/componentes/cta-final-aurora) | visto | aurora colorida que respira atrás do título; linha de confiança (nota, garantia, suporte) sob os botões | carregar/tempo | loop lento | sim | só a linha de confiança, com dados declarados | 1 |
| [hero-adesivos-holograficos](https://integra.arsenalpages.com/componentes/hero-adesivos-holograficos) | visto | nome em letras largas com 4 adesivos 3D brilhantes por cima e fitas neon nas laterais | carregar/tempo | loop | sim | portfólio pessoal, fora do nosso cliente | 0 |
| [hero-agua-viva](https://integra.arsenalpages.com/componentes/hero-agua-viva) | visto (roda e tempo) | anel gigante de palavras gira em 3D em volta da água-viva; as palavras passam na frente e atrás, uma ganha tarja de cor | tempo (roda não muda) | loop contínuo | sim | ideia aproveitável: anel com as palavras do ofício girando em volta do produto real, só uma volta ao entrar | 1 |
| [hero-aurora](https://integra.arsenalpages.com/componentes/hero-aurora) | visto | aurora em camadas move devagar atrás de título com palavra em degradê; selo 'Novo', 2 botões, faixa de marcas | carregar/tempo | loop lento | sim | cara de template de IA | 0 |
| [hero-bola-de-fogo](https://integra.arsenalpages.com/componentes/hero-bola-de-fogo) | visto (arrasto) | bola de fogo toon 3D; o arrasto gira a cena ("arraste para girar e veja a chama de todos os lados"), a cauda acompanha o giro | arraste | segue o gesto, volta a flutuar | não | só o gesto "arraste para ver de todos os lados" num produto real escaneado | 1 |
| [hero-bolas-interativas](https://integra.arsenalpages.com/componentes/hero-bolas-interativas) | visto | chuva de esferas brilhantes que caem, quicam, se amontoam no rodapé e fogem do ponteiro (física) | carregar + mouse | ~3s e assenta | não depois de assentar | ideia: o produto real caindo e assentando (grãos, caixas) — só com recorte real; esferas genéricas não | 1 |
| [hero-bolhas-organicas](https://integra.arsenalpages.com/componentes/hero-bolhas-organicas) | visto | três bolhas 3D listradas que se deformam e giram atrás do título, em fundo branco | tempo | loop | sim | decorativo, cor não vem do produto | 0 |
| [hero-buraco-de-cubos](https://integra.arsenalpages.com/componentes/hero-buraco-de-cubos) | visto | túnel de grade com cubos escorrendo para o fundo, título por cima | tempo | loop | sim | decorativo genérico | 0 |
| [hero-campo-estelar](https://integra.arsenalpages.com/componentes/hero-campo-estelar) | visto | estrelas vêm do centro em direção a quem olha; botão "Segure para acelerar": manter pressionado dispara a velocidade | tempo + segurar | loop | sim (fundo) | só o gesto "segurar": segure para polir/moer, solta e para | 1 |
| [hero-cards-flutuantes](https://integra.arsenalpages.com/componentes/hero-cards-flutuantes) | visto | título central com 4 cartões de vidro ("Receita +24%", "Pedido #4821") flutuando em ritmos diferentes | tempo | loop | sim | vidro genérico, recusado | 0 |
| [hero-carrossel-de-imagens](https://integra.arsenalpages.com/componentes/hero-carrossel-de-imagens) | visto | título entra palavra por palavra; embaixo faixa infinita de fotos levemente inclinadas | carregar + tempo | loop | sim (faixa) | — | 1 |
| [hero-centralizado-badge](https://integra.arsenalpages.com/componentes/hero-centralizado-badge) | visto | selo "Novo", título de 88px, formulário de e-mail em cápsula, brilho roxo no topo | carregar | parado | — | cara de template SaaS; no celular o campo de e-mail fica cortado | 0 |
| [hero-cinematografico](https://integra.arsenalpages.com/componentes/hero-cinematografico) | visto | faixas pretas de cinema em cima e embaixo, fundo de luz em zoom lento, título leve | carregar/tempo | zoom lento contínuo | pouco | abertura com filme real da produção entre faixas de cinema; as faixas se recolhem ao rolar (ideia nossa, não vista) | 1 |
| [hero-clube-social](https://integra.arsenalpages.com/componentes/hero-clube-social) | visto (4 passos) | azul elétrico e limão, título gigante, cartões de vidro; ao rolar um painel branco de cantos redondos sobe cobrindo o hero (cortina) e mostra 3 etapas | rolagem | atrelado | não | só a cortina de painel subindo; estética cripto recusada | 1 |
| [hero-codigo-matriz](https://integra.arsenalpages.com/componentes/hero-codigo-matriz) | visto | chuva de caracteres verdes atrás de painel escuro com título | tempo | loop | sim | visual "hacker", fora do nosso cliente | 0 |
| [hero-cortina-dividida](https://integra.arsenalpages.com/componentes/hero-cortina-dividida) | visto (mouse esq/dir, arrasto) | duas versões da mesma tela (caótica escura e organizada clara) separadas por uma linha que segue o cursor; etiqueta troca ANTES/DEPOIS e o botão muda de cara (tracejado → cheio) conforme o lado | mouse (sem precisar arrastar) / arrasto no celular | segue o gesto | não | pedra: chapa bruta x polida; reforma: obra antes x entregue; clínica: só com foto real autorizada | 3 |
| [hero-cubo-gigante](https://integra.arsenalpages.com/componentes/hero-cubo-gigante) | visto | cubo de vidro em CSS 3D com grade interna gira devagar ao lado do título | tempo | loop | sim | vidro genérico | 0 |
| [hero-cubo-giratorio](https://integra.arsenalpages.com/componentes/hero-cubo-giratorio) | visto | cubo 3D gira sozinho atrás do título | tempo | loop | sim | nenhum | 0 |
| [hero-dock-apps](https://integra.arsenalpages.com/componentes/hero-dock-apps) | visto | dock de ícones que crescem em cascata perto do cursor | mouse | contínuo | não | ícones de app: fora do nosso cliente | 0 |
| [hero-eclipse](https://integra.arsenalpages.com/componentes/hero-eclipse) | visto | disco negro com coroa de luz em degradê girando atrás do título | tempo | loop | sim | cor que não vem do produto | 0 |
| [hero-editorial](https://integra.arsenalpages.com/componentes/hero-editorial) | visto | grade de 12 colunas, "(manifesto)", título serifado com palavra em itálico colorido, figura numerada "FIG. 01", serviços numerados 01-03 no rodapé | carregar | parado | não | composição de revista para indústria/arquitetura com foto real no lugar da figura | 1 |
| [hero-escultura-de-tinta](https://integra.arsenalpages.com/componentes/hero-escultura-de-tinta) | visto | fitas 3D giram; frase troca com desfoque em loop; arrastar gira, clique refaz | tempo+arrasto+clique | loop ~3s | sim | nenhum direto | 0 |
| [hero-escultura-liquida](https://integra.arsenalpages.com/componentes/hero-escultura-liquida) | visto | a foto do objeto é feita de partículas; onde o cursor passa ela abre um buraco líquido e depois se refaz nítida; palavra gigante clara ao fundo | mouse | volta sozinha em ~1s | não (só reage) | doceria/chocolate/escultor: a foto real "derrete" sob o dedo e se refaz | 2 |
| [hero-estatua-luz](https://integra.arsenalpages.com/componentes/hero-estatua-luz) | visto | luz segue o cursor e revela o relevo da pedra 3D; aviso "mova o cursor ou toque" | mouse/toque | contínuo, sem loop próprio | não (só reage) | marmoraria/escultor: luz rasante na peça real | 2 |
| [hero-feixes-convergentes](https://integra.arsenalpages.com/componentes/hero-feixes-convergentes) | visto | feixes coloridos correm para o centro atrás do título | tempo | loop contínuo | sim | nenhum (cor não vem do produto) | 0 |
| [hero-fintech-cartoes](https://integra.arsenalpages.com/componentes/hero-fintech-cartoes) | visto | 3 cartões de crédito em leque, inclinados em 3D, flutuando devagar | tempo | loop | sim | fintech, degradê sem produto | 0 |
| [hero-globo-pontos](https://integra.arsenalpages.com/componentes/hero-globo-pontos) | visto | globo de pontos gira, alguns pontos acesos; no celular desce para baixo do texto | tempo | loop | sim | logística (só se os pontos forem as cidades reais) | 1 |
| [hero-grade-radial](https://integra.arsenalpages.com/componentes/hero-grade-radial) | visto | grade apagada por máscara redonda, brilho laranja, palavra em degradê; parado | carregamento | estático | não | nenhum | 0 |
| [hero-holofote](https://integra.arsenalpages.com/componentes/hero-holofote) | visto | facho de luz quente de cima sobre o título; estático | carregamento | 1x | não | lançamento de produto (foto real sob o facho) | 1 |
| [hero-holofote-grade](https://integra.arsenalpages.com/componentes/hero-holofote-grade) | visto | grade fina acende num círculo onde o mouse passa; "passe o mouse pela página" | mouse | contínuo, só reage | não | nenhum direto (fundo decorativo) | 1 |
| [hero-lampada](https://integra.arsenalpages.com/componentes/hero-lampada) | visto | faixa de luz acende de cima sobre o título e fica | carregamento | 1x ~1s | não | iluminação/vitrine: o produto sob o foco | 1 |
| [hero-lente-borrada](https://integra.arsenalpages.com/componentes/hero-lente-borrada) | visto | quadrado arredondado vermelho; um rastro de luz corre a borda seguindo o lado do mouse | mouse+tempo | loop quando parado | sim | nenhum (cor não vem do produto) | 0 |
| [hero-linhas-neon](https://integra.arsenalpages.com/componentes/hero-linhas-neon) | visto | curvas neon ciano/magenta se desenham sem parar | tempo | loop | sim | nenhum | 0 |
| [hero-metaballs](https://integra.arsenalpages.com/componentes/hero-metaballs) | visto | esferas líquidas roxas se fundem e uma segue o cursor; telemetria em texto | tempo+mouse | loop | sim | nenhum | 0 |
| [hero-meteoros](https://integra.arsenalpages.com/componentes/hero-meteoros) | visto | riscos de meteoro caem na diagonal atrás do título | tempo | loop | sim | nenhum | 0 |
| [hero-no-de-vidro](https://integra.arsenalpages.com/componentes/hero-no-de-vidro) | visto | nó toroidal de vidro gira sobre título gigante e segue o mouse | tempo+mouse | loop | sim | nenhum (vidro genérico) | 0 |
| [hero-notebook-3d](https://integra.arsenalpages.com/componentes/hero-notebook-3d) | visto | notebook com painel inclinado fica parado sob o título; barras já cheias | carregamento | estático | não | software (só se a tela for o painel real) | 1 |
| [hero-numeros-gigantes](https://integra.arsenalpages.com/componentes/hero-numeros-gigantes) | visto | número de 720px em contorno atrás do título; parado | carregamento | estático | não | aniversário de empresa/anos de ofício (número real) | 1 |
| [hero-ondas-vivas](https://integra.arsenalpages.com/componentes/hero-ondas-vivas) | visto | ondas em degradê fluem no rodapé | tempo | loop | sim | nenhum | 0 |
| [hero-orbes-vidro](https://integra.arsenalpages.com/componentes/hero-orbes-vidro) | visto | esferas de vidro coloridas flutuam atrás do título | tempo | loop | sim | nenhum ("vidro" genérico) | 0 |
| [hero-orbita](https://integra.arsenalpages.com/componentes/hero-orbita) | visto | planeta laranja com satélites em anéis 3D atrás do título | tempo | loop | sim | nenhum | 0 |
| [hero-paralaxe-cards](https://integra.arsenalpages.com/componentes/hero-paralaxe-cards) | visto | fileiras de cartões coloridos inclinados deslizam em sentidos opostos atrás do título | tempo | loop | sim | nenhum (cartões genéricos) | 0 |
| [hero-parede-3d](https://integra.arsenalpages.com/componentes/hero-parede-3d) | visto | parede de cartões coloridos inclinada, colunas sobem e descem | tempo | loop | sim | nenhum | 0 |
| [hero-portfolio-mascote](https://integra.arsenalpages.com/componentes/hero-portfolio-mascote) | visto | boneco 3D segue o ponteiro com a cabeça; título gigante de revista | mouse | contínuo | sim | nenhum (mascote no lugar do produto) | 0 |
| [hero-prisma](https://integra.arsenalpages.com/componentes/hero-prisma) | visto | feixe branco atravessa o prisma e abre o espectro, saídas pulsam | tempo | loop | sim | nenhum | 0 |
| [hero-prisma-3d](https://integra.arsenalpages.com/componentes/hero-prisma-3d) | visto | cristal 3D facetado refrata o título; gira a cada passo da rolagem e segue o mouse | rolagem+mouse | atrelado à rolagem, sem loop | não | [CONDUZ] joalheria/vidraçaria: a peça gira um tanto por seção | 2 |
| [hero-prisma-de-vidro](https://integra.arsenalpages.com/componentes/hero-prisma-de-vidro) | visto (4 passos de rolagem) | feixe cruza o prisma e vira espectro; ao rolar o feixe some, o prisma gira e sobe com o título; "role para girar" | rolagem | atrelado à rolagem | não | óptica (só se o prisma for a lente real) | 1 |
| [hero-prisma-luz](https://integra.arsenalpages.com/componentes/hero-prisma-luz) | visto | palavra gigante sobe ao abrir; fundo de brilho roxo; botão pílula com seta | carregamento | 1x | não | estúdio (só a palavra que sobe) | 1 |
| [hero-produto-orbita](https://integra.arsenalpages.com/componentes/hero-produto-orbita) | visto | tela do produto ao centro com 5 selos de métricas orbitando em elipses | tempo | loop | sim | software (selos parados em volta do produto real servem; órbita não) | 1 |
| [hero-rede-particulas](https://integra.arsenalpages.com/componentes/hero-rede-particulas) | visto | pontos ligados por linhas à deriva; cursor atrai | tempo+mouse | loop | sim | nenhum | 0 |
| [hero-revelacao-por-rastro](https://integra.arsenalpages.com/componentes/hero-revelacao-por-rastro) | visto | foto em preto e branco; o rastro do ponteiro revela a versão colorida, que se apaga devagar; parado, a revelação se mexe sozinha | mouse | rastro some em ~1s | não | restauração/limpeza/estética: a versão "depois" aparece onde o dedo passa | 2 |
| [hero-sol-retro](https://integra.arsenalpages.com/componentes/hero-sol-retro) | visto | sol listrado e chão de grade synthwave correndo | tempo | loop | sim | nenhum | 0 |
| [hero-split-imagem](https://integra.arsenalpages.com/componentes/hero-split-imagem) | visto | título + janela de produto inclinada com brilho laranja; no celular o título estoura a largura | nenhum | estático | não | nenhum | 0 |
| [hero-sylva-musgo](https://integra.arsenalpages.com/componentes/hero-sylva-musgo) | só descrição (WebGL não abriu no teste) | mundo 3D de musgo e borboleta atrás do título | tempo | loop | sim | nenhum | 0 |
| [hero-tear-de-imagens](https://integra.arsenalpages.com/componentes/hero-tear-de-imagens) | visto | faixa de cartões em fitas: no centro lê como foto, nas bordas as fitas escorregam e se desfazem; a roda empurra a faixa | tempo+roda+arrasto | deriva contínua | médio | coleção/portfólio (passar a coleção pela roda) | 2 |
| [hero-terminal-vivo](https://integra.arsenalpages.com/componentes/hero-terminal-vivo) | visto | terminal digita comandos linha a linha à direita | tempo | 1x e reinicia | médio | software de linha de comando | 1 |
| [hero-texto-mascara](https://integra.arsenalpages.com/componentes/hero-texto-mascara) | visto | palavra gigante com degradê arco-íris correndo por dentro | tempo | loop | sim | nenhum (cor não vem do produto) | 0 |
| [hero-tipografia-italica](https://integra.arsenalpages.com/componentes/hero-tipografia-italica) | visto | foto em pontilhado ocupando a tela, serifa itálica no canto, palavra romana no canto oposto, faixa de aviso embaixo; parado | nenhum | estático | não | estúdio/fotógrafo (só a composição) | 1 |
| [hero-titulo-de-vidro](https://integra.arsenalpages.com/componentes/hero-titulo-de-vidro) | visto | título em vidro grosso refrata um campo de cor fluida; a luz segue o ponteiro nos chanfros | tempo+mouse | loop | sim | nenhum (vidro e cor genéricos) | 0 |
| [hero-tubo-de-imagens](https://integra.arsenalpages.com/componentes/hero-tubo-de-imagens) | visto | tubo 3D de fita com fotos gira atrás do título; paredes de fotos ao fundo; arrastar gira | tempo+arrasto | giro contínuo | sim | portfólio (só com arrasto, sem giro sozinho) | 1 |
| [hero-visor-wireframe](https://integra.arsenalpages.com/componentes/hero-visor-wireframe) | visto (2 passadas) | objetiva desenhada só em linhas gira devagar e se desmonta em anéis separados ao longo do eixo (vista explodida), depois volta a montar; vimos montada e desmontada em quadros diferentes, sem gatilho claro (parece ciclo no tempo) | tempo+mouse | ciclo de alguns segundos | sim se ficar em ciclo | [CONDUZ] produto com peças (lente, filtro, motor, hambúrguer): vista explodida presa à rolagem, com legenda por peça | 3 |
| [hero-vortice-de-vidro](https://integra.arsenalpages.com/componentes/hero-vortice-de-vidro) | visto (só a abertura: WebGL travou no teste) | esfera de vidro com vórtice de partículas atrás do título | tempo | loop | sim | nenhum | 0 |
| [hero-vortice-neural](https://integra.arsenalpages.com/componentes/hero-vortice-neural) | visto (a demo não tinha altura para rolar; a troca de cor pela rolagem é só descrição) | vórtice roxo/ciano em shader se retorce atrás de um cartão de vidro com o título | tempo+mouse | loop | sim | nenhum (vidro e cor genéricos) | 0 |
| [hero-zoom-janela](https://integra.arsenalpages.com/componentes/hero-zoom-janela) | visto (roda e arrasto) | a moldura clara com janela central; a roda/arrasto faz a câmera atravessar a janela, título esmaece, foto toma tela; volta se parar? (oscilou) | roda/rolagem | atrelado à rolagem | não | pedra: janela = recorte da cuba; café: janela da xícara | 3 |
| [linhas-para-conteudo](https://integra.arsenalpages.com/componentes/linhas-para-conteudo) | visto (clique nas fotos na 2ª passada) | frase gigante em linhas finas com duas fotos encaixadas no texto; ao clicar numa foto as palavras saem deslizando para os lados, a foto voa e vira a metade de cima da tela, e o conteúdo daquele item aparece embaixo (título e número) | clique | ~1s, 1x | não | [CONDUZ] objeto que viaja: a foto do produto sai da frase e vira a abertura da seção dele | 3 |
| [pagina-esfera-de-fotos](https://integra.arsenalpages.com/componentes/pagina-esfera-de-fotos) | visto (7 passos de rolagem + celular) | esfera de fotos sobe do pé do hero, cresce até encher a tela e gira com a rolagem; a legenda do capítulo troca à esquerda (4 capítulos); no fim a esfera se desfaz em cartões soltos em volta da chamada final | rolagem | atrelado à rolagem, 1x | não | coleção/portfólio/obra: as fotos reais formam a esfera e se soltam no fecho | 2 |
| [secao-colecao-em-onda](https://integra.arsenalpages.com/componentes/secao-colecao-em-onda) | visto (4 passos de rolagem + celular) | lista de 16 nomes em duas colunas que ondula com a rolagem; o nome que passa pelo centro acende e mostra ao lado o recorte PNG do objeto | rolagem | atrelado à rolagem | não | [CONDUZ] cardápio/catálogo: a fileira para escolher, cada nome acende com o recorte real do prato ou peça | 3 |
| [secao-cta-final](https://integra.arsenalpages.com/componentes/secao-cta-final) | visto | bloco de fechamento com brilho e dois botões; parado | nenhum | estático | não | nenhum (cartão com brilho genérico) | 0 |
| [secoes-recorte-horizontal](https://integra.arsenalpages.com/componentes/secoes-recorte-horizontal) | visto (12 passos de rolagem; celular ficou preto no teste) | cada capítulo entra por um recorte que abre da direita; o objeto grande do capítulo fica ao fundo, desfocado e escurecido; o nome em duas palavras (alto/baixo); 4 fotos sobem e assentam inclinadas; ao rolar, o próximo capítulo corta por cima | rolagem | atrelado à rolagem, 1x por capítulo | não (cada capítulo é outro) | [CONDUZ] linha de produtos/coleção: cada variante é um capítulo, com a foto recortada ao fundo e 4 fotos de uso por cima | 3 |

## 2. Os melhores do grupo (nota 3)

1. **[secoes-recorte-horizontal](https://integra.arsenalpages.com/componentes/secoes-recorte-horizontal)** [CONDUZ]
   - **A folha:** nos 12 passos de rolagem, cada capítulo entra por um recorte que abre da direita. Ao fundo fica o objeto do capítulo, grande, desfocado e escurecido; por cima, o nome em duas palavras (uma no alto, outra embaixo) e 4 fotos que sobem e assentam tortas. O capítulo seguinte corta por cima do anterior.
   - **Marmoraria:** um capítulo por pedra. Ao fundo, a chapa inteira desfocada; por cima, 4 fotos da pedra instalada (cozinha, banheiro, escada, fachada) e o nome dividido ("Branco / Itaúnas").
   - **Hamburgueria:** um capítulo por lanche. Ao fundo, o lanche em close; por cima, as fotos do preparo; o recorte entra no ritmo de quem desce o cardápio.

2. **[cilindro-de-fotos-na-rolagem](https://integra.arsenalpages.com/componentes/cilindro-de-fotos-na-rolagem)** [CONDUZ]
   - **A folha:** em 8 passos, a câmera sai de fora do anel de fotos (visto de cima), entra nele e termina cercada pelas fotos. A legenda troca em cada fase.
   - **Loja de vinhos:** os rótulos reais formam o anel. A câmera entra na adega e cada fase nomeia uma região.
   - **Construtora:** as fotos das obras entregues formam o anel. A câmera entra e a legenda conta ano, obra e metragem.

3. **[secao-colecao-em-onda](https://integra.arsenalpages.com/componentes/secao-colecao-em-onda)** [CONDUZ]
   - **A folha:** 16 nomes em duas colunas ondulam com a rolagem. O nome que passa pelo centro acende e mostra ao lado o recorte do objeto, sem fundo. No celular vira uma coluna.
   - **Restaurante:** o cardápio inteiro em letras grandes. Ao descer, o prato do centro acende com o recorte real dele.
   - **Ótica:** os nomes dos modelos de armação; o do centro mostra o recorte da armação de frente.

4. **[hero-visor-wireframe](https://integra.arsenalpages.com/componentes/hero-visor-wireframe)** [CONDUZ]
   - **A folha:** uma objetiva desenhada só com linhas gira devagar e se desmonta em anéis ao longo do eixo (vista explodida), depois volta a montar.
   - **O que mudar:** na demo isso roda em ciclo. Aqui tem que ficar preso à rolagem.
   - **Purificador de água:** a foto real do filtro se abre em camadas (carcaça, refil, carvão, vela), cada uma com uma legenda de uma linha.
   - **Hamburgueria:** o lanche se abre em pão, queijo, carne e molho, com o nome do fornecedor de cada camada.

5. **[linhas-para-conteudo](https://integra.arsenalpages.com/componentes/linhas-para-conteudo)** [CONDUZ]
   - **A folha:** uma frase gigante tem duas fotos encaixadas entre as palavras. Ao clicar numa foto, as palavras saem para os lados, a foto voa e vira a metade de cima da tela, e o conteúdo daquele item aparece embaixo, numerado.
   - **Estúdio de arquitetura:** "Projetamos [foto da casa] para morar [foto da loja] e vender". O toque na casa abre o caso da casa.
   - **Cafeteria:** "Do grão [foto do grão] à xícara [foto da xícara]". O toque no grão abre a origem; na xícara, o cardápio.

6. **[hero-zoom-janela](https://integra.arsenalpages.com/componentes/hero-zoom-janela)** [CONDUZ]
   - **A folha:** uma moldura clara tem uma janela no centro. A roda faz a câmera atravessar a janela, o título esmaece e a foto de trás toma a tela.
   - **Marmoraria:** a janela é o furo da cuba esculpida; atravessando, aparece o banheiro pronto.
   - **Ótica:** a janela é a lente da armação; atravessando, aparece a paisagem nítida.

7. **[carrossel-centro-ampliado](https://integra.arsenalpages.com/componentes/carrossel-centro-ampliado)** [CONDUZ]
   - **A folha:** no trilho com encaixe, o cartão mais perto do centro cresce e acende, e os vizinhos encolhem e apagam conforme a distância.
   - **Marmoraria:** as chapas em pé no cavalete; a do centro "vem para a frente".
   - **Loja de bebidas:** as garrafas na prateleira; a do centro acende e mostra o preço.

8. **[hero-cortina-dividida](https://integra.arsenalpages.com/componentes/hero-cortina-dividida)** [CONDUZ]
   - **A folha:** a mesma tela aparece em duas versões (bagunçada e escura, arrumada e clara), separadas por uma linha que segue o cursor sem precisar arrastar. A etiqueta troca entre ANTES e DEPOIS, e o botão também muda de cara: tracejado de um lado, cheio do outro.
   - **Marmoraria:** chapa bruta e chapa polida.
   - **Lavanderia:** sofá sujo e sofá limpo, foto real; o botão "Agendar" só fica cheio do lado limpo.

9. **[carrossel-paginas-numeradas](https://integra.arsenalpages.com/componentes/carrossel-paginas-numeradas)**
   - **A folha:** na seta, o número enorme do fundo rola como odômetro (1, 2, 3, 4 passando) e o texto troca por transparência.
   - **Marmoraria:** as etapas do serviço (medir, cortar, polir, instalar), com o número da etapa no fundo.
   - **Clínica:** os passos do tratamento, sem foto de paciente: o número carrega a página.

10. **[galeria-sanfona](https://integra.arsenalpages.com/componentes/galeria-sanfona)**
    - **A folha:** painéis estreitos ficam lado a lado. O tocado se abre, os outros estreitam e aparece a legenda com um fio. No celular vira pilha vertical.
    - **Marmoraria:** chapas em pé na estante; a tocada "sai" e mostra nome e acabamento.
    - **Cafeteria:** os lotes de café em pé; o tocado abre com a origem e a nota de prova.

O 11º item com nota 3 é [depoimento-conversa-mensagens](https://integra.arsenalpages.com/componentes/depoimento-conversa-mensagens): as bolhas de uma conversa real entram uma vez. Ele já casa com o verbo "Digitar" da biblioteca.

## 3. Serve ao produto que conduz a descida

Montagem com foto real:
- recortar o produto sem fundo, em PNG ou WebP com transparência;
- fotografar os estados com a mesma câmera e a mesma luz: inteiro, aberto ou em camadas, montado ou embalado, e a fileira de variantes;
- prender cada troca à rolagem, nunca ao tempo.

| Item | Papel na descida | Como montar com foto real |
|---|---|---|
| hero-visor-wireframe | **aberto ou explodido** | Uma foto recortada por camada do produto, empilhadas no mesmo eixo. A rolagem afasta as camadas com espaço igual entre elas, e uma legenda com fio aparece ao lado de cada uma quando ela para. Subindo, monta de novo. |
| secoes-recorte-horizontal | **o produto como capítulo** | Uma variante por capítulo: o recorte grande desfocado ao fundo, 4 fotos de uso por cima, o nome em duas palavras. Entra por um recorte da direita. A cor do fundo vem da própria foto da variante. |
| secao-colecao-em-onda | **a fileira para escolher** | A lista dos nomes reais em letra grande. O nome que cruza o centro acende e mostra o recorte do produto. O toque no nome leva à seção dele. |
| carrossel-coverflow | **a fileira para escolher (arco 3D)** | Os recortes das variantes no arco: a do centro de frente, as outras de perfil. Adaptação nossa, não vista na demo: o fundo da página assume a cor da variante do centro. |
| carrossel-centro-ampliado | **a fileira para escolher (trilho)** | Recortes num trilho com encaixe; a escala segue a distância do centro. No fim da descida, depois do "explodido". |
| linhas-para-conteudo | **o objeto que viaja** | A foto do produto mora dentro da frase de abertura. No toque, ou no passo de rolagem, ela sai da frase e vira a abertura da seção do produto. É a ponte entre o "inteiro" e o "aberto". |
| cilindro-de-fotos-na-rolagem | **o produto em volta** | As fotos reais da linha formam o anel. A câmera entra e cada fase nomeia um grupo. Serve para quem tem muitas peças, como vinhos, chapas ou armações. |
| pagina-esfera-de-fotos | **o produto em volta, que se solta no fecho** | A esfera de fotos sobe do pé da abertura, gira por capítulo e, no fim, se desfaz em cartões soltos em volta do botão final. |
| hero-zoom-janela | **atravessar o produto** | A janela tem a forma de uma abertura do próprio produto: a cuba, a lente, a porta do forno. A rolagem atravessa e a cena de uso toma a tela. |
| hero-cortina-dividida, hero-revelacao-por-rastro | **troca de estado (antes e depois)** | Duas fotos reais no mesmo enquadramento. A linha segue o dedo, ou o rastro revela o "depois". O botão só fica cheio do lado "depois". |
| hero-prisma-3d | **o produto gira por seção** | Uma volta parcial por passo de rolagem. Com foto real, isso pede uma sequência de 12 a 24 fotos girando o produto, ou um modelo 3D fiel. Sem isso, não fazer. |
| hero-bolas-interativas | **o produto cai e assenta** | Grãos, cápsulas ou caixas reais recortados caem uma vez e assentam no pé da seção, como os ovos da galinha. Nunca esferas genéricas. |

## 4. O que levar para a skill

1. **Forma de descer nova: capítulos por recorte.** Cada variante é uma tela cheia que entra cortando a anterior pela lateral. O próprio produto, desfocado, fica de fundo, e as fotos de uso assentam por cima. *Origem:* secoes-recorte-horizontal.
2. **Forma de descer nova: vista explodida presa à rolagem.** O produto se abre em camadas ao longo de um eixo, com uma legenda por peça, e monta de novo quando a pessoa sobe. Nunca em ciclo sozinho, como está na demo. *Origem:* hero-visor-wireframe.
3. **Forma de descer nova: entrar no anel.** A câmera começa fora de um anel (ou esfera) feito das fotos reais e termina dentro dele, com a legenda trocando por fase. No fecho, o anel pode se soltar em cartões em volta do botão. Difere de "câmera avança": aqui a câmera muda de lado. *Origem:* cilindro-de-fotos-na-rolagem, pagina-esfera-de-fotos.
4. **Forma de passar de lado nova: a fileira que acende no centro.** Em lista de nomes ou em trilho, o item que cruza o centro cresce ou acende e mostra o recorte, enquanto os outros recuam pela distância. Difere do "trilho com linha de passagem". *Origem:* secao-colecao-em-onda, carrossel-centro-ampliado, carrossel-coverflow.
5. **Verbo de toque novo: Puxar da frase.** A foto do produto mora dentro da frase. Tocada, ela sai e vira a seção, e as palavras abrem caminho. *Origem:* linhas-para-conteudo.
6. **Regra de vontade de comprar: o botão também muda de estado.** No antes e depois, o botão fica tracejado do lado "antes" e cheio do lado "depois". Quem arrasta para o "depois" já encontra o botão pronto. *Origem:* hero-cortina-dividida.
7. **Regra de dose contra o enjoo: nada se mexe sozinho.**
   - 39 dos 114 itens têm nota 0, a maioria por loop sem fim: feixes, órbitas, vidro, ondas, meteoros.
   - Também foi visto um mau exemplo: o carrossel que volta a andar sozinho 3s depois de parado (galeria-3d-fotografia).
   - Regra: o componente só se mexe na entrada, uma vez, ou quando a pessoa toca ou rola. Parado, ele mostra o aviso de gesto ("role", "toque") e espera.
   - *Origem:* galeria-3d-fotografia, carrossel-autoplay-barra, carrossel-pilha-de-cartas, depoimentos-pilha-arrastavel, hero-visor-wireframe.
8. **Receita técnica: número de fundo como odômetro.** Na troca de etapa, o número enorme do fundo rola passando pelos intermediários (1, 2, 3, 4). O texto troca só por transparência. É barato e não enjoa, porque acontece uma vez por clique. *Origem:* carrossel-paginas-numeradas.

## 5. Não serve, e por quê

- **Loop decorativo sem produto.** Fundo que anda sozinho para sempre, com cor ou degradê que não vem do produto:
  - hero-aurora, hero-feixes-convergentes, hero-meteoros, hero-linhas-neon, hero-ondas-vivas;
  - hero-sol-retro, hero-eclipse, hero-prisma, hero-texto-mascara, hero-lente-borrada;
  - hero-rede-particulas, hero-metaballs, hero-buraco-de-cubos, hero-codigo-matriz;
  - hero-paralaxe-cards, hero-parede-3d, hero-orbita, hero-cubo-giratorio, hero-cubo-gigante;
  - hero-escultura-de-tinta, hero-sylva-musgo.
- **"Vidro" e cartão genéricos:** hero-orbes-vidro, hero-no-de-vidro, hero-titulo-de-vidro, hero-vortice-de-vidro, hero-vortice-neural, hero-cards-flutuantes, hero-fintech-cartoes, secao-cta-final.
- **Mascote ou desenho no lugar do produto ou do cliente real:** hero-portfolio-mascote, hero-adesivos-holograficos, cemiterio-dos-fantasmas, fileira-de-rostos.
- **Cara de "template de IA" ou de SaaS:**
  - hero-centralizado-badge: no celular, o campo de e-mail fica cortado;
  - hero-split-imagem: no celular, o título estoura a largura;
  - hero-grade-radial, hero-dock-apps.
- **Prova social falsa ou sem dado real:** depoimentos-posts-sociais. Só serviria com posts reais que marcam a empresa.
- **Só com adaptação forte (nota 1).** Esteiras e faixas infinitas de logos e depoimentos, como logos-esteira, logos-marquee-esfumado, depoimentos-esteira, depoimentos-colunas-infinitas e esteira-conteudo. São loop, mas de fundo calmo: servem só com logos e falas reais e, de preferência, paradas até a pessoa rolar.
