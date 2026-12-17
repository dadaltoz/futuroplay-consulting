# Integra, grupo 6: Fundos e Elementos 3D (133 itens)

Pesquisa de 17/12/2026 em https://integra.arsenalpages.com. Só a demonstração pública e a descrição: sem login, sem prompt, sem código. Daqui levamos só a mecânica.

**A pergunta do grupo.** A casa desconfia de fundo abstrato que não vem do produto. Então o trabalho foi achar o que PODE servir: fundo ou 3D que imita uma matéria real de um ofício, ou que reage ao mouse ou à rolagem a favor do produto. Resposta curta: de 133, só 14 passam de nota 1, e quase todos passam pela mecânica, não pela aparência (as cores e os objetos deles quase nunca servem).

**Como foi testado.**
- Todos os 133 itens foram abertos na página do componente (1440x1000) e fotografados na demonstração:
  - parado e 1,5s depois;
  - com o mouse à esquerda e à direita (em movimento e parado);
  - pressionado, arrastando e solto;
  - depois que o mouse saiu;
  - com a roda sobre a demonstração: se a página rolava, voltava e fotografava; se a demonstração prendia a roda, fotografava em 500 e 1700.
- Uma segunda passada, mais lenta, foi feita em 21 candidatos:
  - espera de 9s;
  - mouse em 5 pontos;
  - arrasto e clique;
  - roda em 5 passos de 250 e a página rolada em 4 passos de 120, com o recorte acompanhando a demonstração.
- Os 21 candidatos: rocha-liquida, esfera-de-fotos, fundo-vortice-neural, tubo-de-imagens, aneis-e-esfera, beija-flor, cartao-holografico, esfera-de-reticula, fundo-chuva-de-bolas, fundo-persianas, superficie-quadrados-luz, fundo-fitas-de-vidro, fundo-orbes-de-vidro, prisma-de-vidro, vidro-quebrado, lente-borrada-circulo, fundo-grade-deformada, manequim-de-pontos, camadas-isometricas, pilha-cards-3d-expandir, livro-3d-abrindo e muro-de-espelhos.
- **Limite do teste:** a máquina não tem placa de vídeo (WebGL por software) e estava dividida com outras varreduras.
  - Os WebGL pesados aparecem em câmera lenta. Em 3 itens a reação não apareceu no print e está marcada como "só descrição" naquele ponto: o estilhaço do vidro-quebrado, a abertura do livro-3d e a separação das camadas-isometricas.
  - 4 itens precisaram de 2ª captura porque carregaram pretos: bolhas-gemeas, bolhas-trio, descarga-elétrica e diamantes.
- Folhas (uma por item): `/tmp/claude-0/s/445550524274/scratchpad/integra/6/folhas/`. Faixas de 8 quadros: `/tmp/claude-0/s/445550524274/scratchpad/integra/6/linhas/`. Teste focado: `/tmp/claude-0/s/445550524274/scratchpad/integra/6/detalhe/`.

**Legenda.**
- **[CONDUZ]** marca o item que serve ao produto que conduz a descida: o produto real atravessa a página e muda de estado a cada seção (inteiro, aberto com legenda, montado ou embalado, a fileira para escolher).
- **Notas:** 3 = levar já; 2 = bom com adaptação; 1 = só em caso específico; 0 = não serve.
- **Placar:** 5 itens com nota 3, 9 com 2, 34 com 1 e 85 com 0. Cerca de 110 dos 133 são loop eterno.
- **3D que desenha o produto em código não serve** (a regra é produto real). São eles: óculos, manequim, moedas, livro, rocha, objetiva, cubo, dado, quarto e personagem. Do 3D, o que serve é a mecânica (trajetória, vista explodida, troca de estado), montada com fotos reais ou com um 3D escaneado do produto real.

## 1. Tabela por categoria
Dentro de cada categoria, os itens vão da maior nota para a menor.

### Fundos (67 itens)

| item | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [fundo-chuva-de-bolas](https://integra.arsenalpages.com/componentes/fundo-chuva-de-bolas) | visto (teste focado) | centenas de esferas metálicas caem ao carregar, quicam e assentam num monte no pé da seção; as que ficam perto do cursor são empurradas | carregar+mouse | uma vez (assenta e para) | não, porque assenta | [CONDUZ] grão de café, feijão, brita, ração, parafuso: recortes reais do produto caem e fazem o monte, o cursor mexe no monte; pode ser a passagem de uma seção (o saco despeja) para a outra | 3 |
| [fundo-persianas-coloridas](https://integra.arsenalpages.com/componentes/fundo-persianas-coloridas) | visto | dezenas de lâminas verticais em degradê; o cursor inclina as lâminas em volta dele (faixa de ripas finas onde o mouse passa) | mouse | contínuo, volta ao parar | não, é gesto físico | persianas/cortinas e marcenaria (painel ripado): a foto real fatiada em ripas que viram sob o mouse | 3 |
| [esfera-azul-em-shader](https://integra.arsenalpages.com/componentes/esfera-azul-em-shader) | visto | meia-esfera azul de tinta viva sobre geometria; cursor deixa rastro de calor que mancha/borra a borda; roda dentro da prévia: a esfera se abre e cresce até tomar a tela | mouse + rolagem presa | contínuo + rolagem | não pela rolagem; o rastro sim | [CONDUZ] mecânica: rolagem faz a matéria crescer até encher a tela (tingir) | 2 |
| [fundo-feixes-luminosos](https://integra.arsenalpages.com/componentes/fundo-feixes-luminosos) | visto | leque de luz quente vindo do topo com poeira no ar | tempo | lento, contínuo | pouco (é luz ambiente) | luz de cima sobre o produto real no pedestal; a poeira vira serragem, farinha ou pó de pedra | 2 |
| [fundo-fitas-de-vidro](https://integra.arsenalpages.com/componentes/fundo-fitas-de-vidro) | visto (lote + teste focado) | vidro canelado: faixas verticais onduladas que dobram a luz que passa atrás; o cursor desloca a refração | tempo+mouse | luz em loop lento | pouco | vidraçaria/arquitetura: a foto real do ambiente vista através do vidro canelado; o canelado some (vira vidro liso) quando a pessoa passa o mouse, mostrando a cena nítida | 2 |
| [fundo-orbes-de-vidro](https://integra.arsenalpages.com/componentes/fundo-orbes-de-vidro) | visto | colmeia de bolas de gude; cada uma é lente da luz atrás; o cursor acende o grupo sob ele | tempo+mouse | contínuo | médio | as lentes por cima da foto real viram gotas de condensação na lata/garrafa gelada, ou contas de bijuteria | 2 |
| [lente-borrada-circulo](https://integra.arsenalpages.com/componentes/lente-borrada-circulo) | visto | círculo cheio; o lado mais perto do cursor se desfoca e escorre na direção dele, como lente fora de foco | mouse | contínuo | não, se sem o passeio sozinho | ótica/fotografia: inverter (o produto ou a letra de exame nasce borrado e o cursor é a lente que FOCA) | 2 |
| [fundo-brilho-iridescente](https://integra.arsenalpages.com/componentes/fundo-brilho-iridescente) | visto | película de sabão com franjas de arco-íris; cursor afunda a película | tempo+mouse | loop | sim (forte demais) | só se o produto for iridescente (bolha, vidro tratado, inox colorido) | 1 |
| [fundo-circuitos](https://integra.arsenalpages.com/componentes/fundo-circuitos) | visto | trilhas de circuito com pulsos ciano | tempo | loop | sim | só eletrônica/TI | 1 |
| [fundo-fios-eteros](https://integra.arsenalpages.com/componentes/fundo-fios-eteros) | visto | fios finíssimos de luz que serpenteiam e deixam rastro; o arraste junta os fios | tempo+mouse | loop | médio | fiação/tecelagem: o fio real seguindo o dedo, em pequena dose | 1 |
| [fundo-grade-deformada-3d](https://integra.arsenalpages.com/componentes/fundo-grade-deformada-3d) | visto (efeito fraco no print) | grade escura com bordas levantadas; o ponto sob o mouse vira uma elevação | mouse | contínuo | não | terraplenagem/colchão/tecido elástico: a superfície cede sob o dedo | 1 |
| [fundo-granulado-vivo](https://integra.arsenalpages.com/componentes/fundo-granulado-vivo) | visto | degradê roxo com grão de película que muda em passos curtos e vinheta | tempo | loop (passos) | sim no degradê | só a receita do grão por cima da foto real, parado | 1 |
| [fundo-linhas-fluidas](https://integra.arsenalpages.com/componentes/fundo-linhas-fluidas) | visto | 40 linhas paralelas ondulando como seda, azul a rosa | tempo | loop | sim | têxtil só se a cor vier do tecido real; ainda é abstrato | 1 |
| [fundo-linhas-topograficas](https://integra.arsenalpages.com/componentes/fundo-linhas-topograficas) | visto | curvas de nível verde-água que giram e respiram | tempo | loop | sim em loop | loteadora/agro/mineração: curvas do terreno real do cliente se desenhando uma vez na rolagem | 1 |
| [fundo-metaballs](https://integra.arsenalpages.com/componentes/fundo-metaballs) | visto (teste inicial e lote) | esferas de líquido violeta que derivam; a gota que segue o cursor se funde às outras | tempo+mouse | contínuo | médio | líquido viscoso do próprio produto (mel, azeite, resina, cosmético) na cor medida da foto; nunca violeta | 1 |
| [fundo-neblina](https://integra.arsenalpages.com/componentes/fundo-neblina) | visto | camadas de névoa desfocada deslizando | tempo | loop lento | médio | vapor/fumaça sobre a foto real (café, defumado, churrasco), só no hero e parado em movimento reduzido | 1 |
| [fundo-ondas-concentricas](https://integra.arsenalpages.com/componentes/fundo-ondas-concentricas) | visto | anéis finos nascem no centro e se expandem como onda na água | tempo | loop | sim em loop | uma onda só, no clique do botão de um produto líquido (água mineral, café) | 1 |
| [fundo-placa-circuito](https://integra.arsenalpages.com/componentes/fundo-placa-circuito) | visto | trilhas em ângulo reto com nós e pulsos para o centro | tempo | loop | sim | só eletrônica | 1 |
| [fundo-spotlight-cursor](https://integra.arsenalpages.com/componentes/fundo-spotlight-cursor) | visto (luz não saiu do centro no print) | grade discreta que acende ao redor do cursor por máscara radial | mouse | contínuo | não | a casa já tem ("a chapa brilha onde o mouse passa"); nada novo | 1 |
| [fundo-vortice-neural](https://integra.arsenalpages.com/componentes/fundo-vortice-neural) | visto (teste focado) | veias de luz azul num vórtice que se retorce e acompanha o ponteiro; o tom muda com a rolagem (fraco no print) | tempo+mouse+rolagem | loop | sim | [CONDUZ] nenhum como está; só a ideia "a cor do fundo é da rolagem" | 1 |
| [lente-borrada-anel](https://integra.arsenalpages.com/componentes/lente-borrada-anel) | visto | anel fino cuja borda borra e se afia sob o cursor; sem mouse a lente passeia | mouse (+tempo sem mouse) | contínuo | médio (passeio sozinho é loop) | mesma família da lente-borrada-circulo | 1 |
| [lente-borrada-retangulo](https://integra.arsenalpages.com/componentes/lente-borrada-retangulo) | visto | contorno de retângulo arredondado com a mesma lente | mouse | contínuo | médio | mesma família; serve à moldura de foto de óculos | 1 |
| [lente-borrada-triangulo](https://integra.arsenalpages.com/componentes/lente-borrada-triangulo) | visto | triângulo preto sobre laranja; uma lente circular passeia e desfoca o que cobre | mouse+tempo | contínuo | médio | mesma família | 1 |
| [superficie-quadrados-luz](https://integra.arsenalpages.com/componentes/superficie-quadrados-luz) | visto (teste focado) | piso de placas quadradas em perspectiva que ondula; duas luzes rosa e azul passeiam; o cursor afunda uma cova na superfície que volta | tempo+mouse | ondulação em loop; a cova volta | sim a ondulação; a cova não | colchão/estofado matelassê: a cova sob o cursor é a densidade da espuma (com foto real do tecido em grade); para piso não serve, porque piso não afunda | 1 |
| [textura-granulada](https://integra.arsenalpages.com/componentes/textura-granulada) | visto | grão fixo de feTurbulence sobre cartões de cor e degradê | nenhum | estático | não | receita: um grão único por cima de foto real e cena de IA para as duas parecerem da mesma câmera | 1 |
| [bolhas-holograficas](https://integra.arsenalpages.com/componentes/bolhas-holograficas) | visto | contornos de pílula em degradê holográfico nas laterais | tempo | loop | sim | nenhum | 0 |
| [bolhas-organicas-trio](https://integra.arsenalpages.com/componentes/bolhas-organicas-trio) | visto (2ª captura) | 3 esferas da mesma família, tamanhos diferentes | tempo+mouse leve | loop | sim | nenhum | 0 |
| [estilhacos-de-vidro](https://integra.arsenalpages.com/componentes/estilhacos-de-vidro) | visto | centenas de cacos violeta fluindo em fitas | tempo+mouse | loop | sim | nenhum (vidro quebrado é o contrário do que a vidraçaria vende) | 0 |
| [fundo-aneis-pontilhados-vermelhos](https://integra.arsenalpages.com/componentes/fundo-aneis-pontilhados-vermelhos) | visto parcial (pesado) | escultura de anéis pontilhados vermelhos emissivos ondulando; câmera segue o cursor; rolagem percorre | tempo+mouse+rolagem | loop | sim | nenhum (cor e forma não vêm de produto) | 0 |
| [fundo-aurora-boreal](https://integra.arsenalpages.com/componentes/fundo-aurora-boreal) | visto | manchas verde/ciano/violeta desfocadas ondulando | tempo | loop | sim | nenhum (degradê sem produto) | 0 |
| [fundo-aurora-suave](https://integra.arsenalpages.com/componentes/fundo-aurora-suave) | visto | faixa de luz ciano/rosa ondulando no horizonte | tempo | loop | sim | nenhum | 0 |
| [fundo-buraco-de-cubos](https://integra.arsenalpages.com/componentes/fundo-buraco-de-cubos) | visto | grade de cubos em contorno escorrendo num buraco | tempo | loop | sim | nenhum | 0 |
| [fundo-chuva-matrix](https://integra.arsenalpages.com/componentes/fundo-chuva-matrix) | visto | colunas de caracteres caindo | tempo | loop | sim | nenhum (clichê) | 0 |
| [fundo-coluna-de-luz](https://integra.arsenalpages.com/componentes/fundo-coluna-de-luz) | visto | pilar de luz azul com partículas subindo | tempo | loop | sim | nenhum | 0 |
| [fundo-descarga-eletrica](https://integra.arsenalpages.com/componentes/fundo-descarga-eletrica) | visto (2ª captura mostrou o raio) | céu azul escuro; relâmpago ramificado com clarão em intervalos | tempo | loop intermitente | sim | só elétrica, e mesmo assim clichê | 0 |
| [fundo-espiral-psicodelica](https://integra.arsenalpages.com/componentes/fundo-espiral-psicodelica) | visto | espiral arco-íris hipnótica; cursor muda torção | tempo+mouse | loop | sim | nenhum | 0 |
| [fundo-estrelas](https://integra.arsenalpages.com/componentes/fundo-estrelas) | visto | 3 camadas de estrelas CSS piscando | tempo | loop | sim | nenhum | 0 |
| [fundo-estrelas-cintilantes](https://integra.arsenalpages.com/componentes/fundo-estrelas-cintilantes) | visto | céu estrelado com paralaxe e estrela cadente | tempo+mouse | loop | sim | nenhum | 0 |
| [fundo-feixes](https://integra.arsenalpages.com/componentes/fundo-feixes) | visto | curvas com pulsos de luz deslizando | tempo | loop | sim | nenhum | 0 |
| [fundo-feixes-diagonais](https://integra.arsenalpages.com/componentes/fundo-feixes-diagonais) | visto | 12 linhas diagonais com pulsos | tempo | loop | sim | nenhum | 0 |
| [fundo-fluxo-de-laser](https://integra.arsenalpages.com/componentes/fundo-fluxo-de-laser) | visto | lasers neon se cruzando | tempo | loop | sim | nenhum | 0 |
| [fundo-grade-piscante](https://integra.arsenalpages.com/componentes/fundo-grade-piscante) | visto | grade densa de quadradinhos cintilando; pausa fora da tela | tempo | loop | sim | nenhum (a receita de pausar fora da tela serve) | 0 |
| [fundo-grade-pulsante](https://integra.arsenalpages.com/componentes/fundo-grade-pulsante) | visto | quadradinhos azuis acendem em ritmo irregular | tempo | loop | sim | nenhum | 0 |
| [fundo-grade-retro](https://integra.arsenalpages.com/componentes/fundo-grade-retro) | visto | chão quadriculado synthwave avançando | tempo | loop | sim | nenhum | 0 |
| [fundo-grade-viva](https://integra.arsenalpages.com/componentes/fundo-grade-viva) | visto | células laranja acendem ao acaso | tempo | loop | sim | nenhum | 0 |
| [fundo-gradiente-animado](https://integra.arsenalpages.com/componentes/fundo-gradiente-animado) | visto | 3 manchas de cor desfocadas se movendo | tempo | loop | sim | nenhum (degradê sem produto) | 0 |
| [fundo-hexagonos-brilho](https://integra.arsenalpages.com/componentes/fundo-hexagonos-brilho) | visto | colmeia de hexágonos com células roxas/ciano acendendo | tempo | loop | sim | nenhum | 0 |
| [fundo-linhas-ondulantes](https://integra.arsenalpages.com/componentes/fundo-linhas-ondulantes) | visto | 28 linhas finas verdes em curva com atraso | tempo | loop | sim | nenhum | 0 |
| [fundo-malha-pontos](https://integra.arsenalpages.com/componentes/fundo-malha-pontos) | visto | malha de pontos ondula e abre um vazio em volta do cursor; pausa fora da tela | tempo+mouse | loop leve | médio | nenhum como fundo; a receita "pausa fora da tela" sim | 0 |
| [fundo-meteoros](https://integra.arsenalpages.com/componentes/fundo-meteoros) | visto | riscos diagonais de meteoro | tempo | loop | sim | nenhum | 0 |
| [fundo-mosaico-hexagonos](https://integra.arsenalpages.com/componentes/fundo-mosaico-hexagonos) | visto | hexágonos laranja acendendo | tempo | loop | sim | nenhum | 0 |
| [fundo-neve-pixelada](https://integra.arsenalpages.com/componentes/fundo-neve-pixelada) | visto | flocos quadrados em 3 camadas, vento empurrado pelo cursor | tempo+mouse | loop | sim | nenhum (sazonal) | 0 |
| [fundo-nevoa-neon](https://integra.arsenalpages.com/componentes/fundo-nevoa-neon) | visto | névoa magenta e ciano com linhas de varredura | tempo | loop | sim | nenhum | 0 |
| [fundo-nuvem-de-plasma](https://integra.arsenalpages.com/componentes/fundo-nuvem-de-plasma) | visto | plasma de senos rosa/vermelho/roxo | tempo | loop | sim | nenhum | 0 |
| [fundo-nuvem-gradiente](https://integra.arsenalpages.com/componentes/fundo-nuvem-gradiente) | visto | 4 manchas de cor desfocadas, gradiente de malha | tempo | loop | sim | nenhum (o "fundo de app moderno" que a casa recusa) | 0 |
| [fundo-ondas](https://integra.arsenalpages.com/componentes/fundo-ondas) | visto | círculos concêntricos laranja pulsando atrás do título | tempo | loop | sim | nenhum | 0 |
| [fundo-ondas-de-pontos](https://integra.arsenalpages.com/componentes/fundo-ondas-de-pontos) | visto | grade de pontos com onda circular a partir do centro e outra no cursor | tempo+mouse | loop | sim | nenhum | 0 |
| [fundo-particulas](https://integra.arsenalpages.com/componentes/fundo-particulas) | visto | poeira de partículas que se afasta do cursor | tempo+mouse | loop | sim | nenhum | 0 |
| [fundo-pontos-ondulantes](https://integra.arsenalpages.com/componentes/fundo-pontos-ondulantes) | visto | pontos vermelhos que crescem em ondas diagonais | tempo | loop | sim | nenhum | 0 |
| [fundo-raios-luz](https://integra.arsenalpages.com/componentes/fundo-raios-luz) | visto | raios de sol girando lentamente em 2 camadas | tempo | loop | sim | nenhum | 0 |
| [fundo-topografico](https://integra.arsenalpages.com/componentes/fundo-topografico) | visto | elipses de curvas de nível verdes se movendo | tempo | loop | sim | igual ao fundo-linhas-topograficas, mais fraco | 0 |
| [fundo-varredura-circular](https://integra.arsenalpages.com/componentes/fundo-varredura-circular) | visto | radar verde com feixe girando e ecos | tempo | loop | sim | só segurança/monitoramento, e clichê | 0 |
| [fundo-veu-pontilhado](https://integra.arsenalpages.com/componentes/fundo-veu-pontilhado) | visto | véu de luz em pontilhado Bayer de 2 cores | tempo | loop | sim | nenhum | 0 |
| [fundo-vortice](https://integra.arsenalpages.com/componentes/fundo-vortice) | visto | gradientes cônicos coloridos girando num redemoinho | tempo | loop | sim | nenhum | 0 |
| [galaxia-em-espiral](https://integra.arsenalpages.com/componentes/galaxia-em-espiral) | visto | partículas em braços de galáxia que giram; o mouse inclina o disco | tempo+mouse | loop | sim | nenhum | 0 |
| [gradientes-malha](https://integra.arsenalpages.com/componentes/gradientes-malha) | visto | pacote de 6 gradientes em malha CSS | nenhum | estático | não | nenhum (cor sem produto) | 0 |
| [padroes-de-fundo](https://integra.arsenalpages.com/componentes/padroes-de-fundo) | visto | 3 padrões SVG: grade com quadrados, pontos pulsando, listras | tempo | loop leve | médio | nenhum | 0 |

### Elementos 3D (66 itens)

| item | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [aneis-e-esfera-de-metal-3d](https://integra.arsenalpages.com/componentes/aneis-e-esfera-de-metal-3d) | visto (teste focado) | anel de metal escovado e anel de vidro em volta de esfera escura sobre neve; seguem o cursor; a roda dentro da prévia move a câmera por keyframes: os anéis tombam, giram e saem, sobra só o núcleo | mouse+rolagem presa | uma vez por rolagem, reversível | não (é a rolagem que manda) | [CONDUZ] a rolagem tira as partes do produto uma a uma até o núcleo (capa, camada, miolo); com fotos recortadas de cada parte | 3 |
| [esfera-de-fotos-3d](https://integra.arsenalpages.com/componentes/esfera-de-fotos-3d) | visto (lote + teste focado na rolagem da página) | esfera de cartões com fotos; frente acende; painel lateral troca de título conforme gira | rolagem da página (+gira sozinha) | contínuo | não se ligada à rolagem | [CONDUZ] arco de produtos reais que gira com a rolagem; o da frente acende e a legenda e a cor da página trocam para as dele (a lata no arco da gravação do Lucas) | 3 |
| [pilha-cards-3d-expandir](https://integra.arsenalpages.com/componentes/pilha-cards-3d-expandir) | visto (lote + teste focado: abre no hover no centro, fecha ao sair, abre também no clique) | 5 placas empilhadas em perspectiva que se abrem em leque vertical no hover, conteúdo em cascata | hover | uma vez por gesto, volta ao sair | não | [CONDUZ] produto em camadas (piso laminado, colchão, embalagem, sanduíche): cada placa é a foto recortada de uma camada com legenda; a rolagem abre o leque | 3 |
| [beija-flor-3d-iridescente](https://integra.arsenalpages.com/componentes/beija-flor-3d-iridescente) | visto (lote + teste focado com a roda) | beija-flor 3D iridescente num hibisco; a roda dentro da prévia leva o pássaro por uma trajetória: sai da flor, vira de frente, abre as asas, sobe; inclina para o cursor | rolagem presa + mouse | uma pose por trecho, reversível | não (a rolagem manda) | [CONDUZ] a mecânica certa (o objeto atravessa e muda de pose a cada trecho); o pássaro e as cores não servem; o produto teria de ser 3D escaneado do real ou uma sequência de fotos reais em vários ângulos | 2 |
| [esfera-de-reticula](https://integra.arsenalpages.com/componentes/esfera-de-reticula) | visto (teste focado) | forma orgânica desenhada em retícula de meio-tom; a luz e o relevo viram o tamanho do ponto e o cursor afunda a superfície | mouse | contínuo | não | gráfica/impressão: a foto real do impresso em retícula e o cursor como conta-fios (lupa do gráfico) que mostra o ponto; jornal, embalagem | 2 |
| [globo-de-pontos](https://integra.arsenalpages.com/componentes/globo-de-pontos) | visto | globo de 8.200 pontos centrado no Brasil, gira devagar, acompanha o cursor, um arco liga duas cidades | tempo+mouse | lento | pouco | exportadora (rochas, café, frutas): arco da cidade da empresa até os portos/países que ela declara | 2 |
| [rocha-liquida-3d-com-granulado](https://integra.arsenalpages.com/componentes/rocha-liquida-3d-com-granulado) | visto (lote + teste focado) | rocha escura sob luz de cima com granulado; a roda dentro da prévia derrete a rocha e no fim ela vira uma peça dentro de um cubo de vidro sobre superfície de pontos | rolagem presa + mouse | uma vez por rolagem, reversível | não (a rolagem manda) | [CONDUZ] rochas ornamentais: bloco bruto → chapa → peça exposta; mineração, fundição. Com fotos reais de cada estado em sequência, não com rocha desenhada | 2 |
| [camadas-isometricas](https://integra.arsenalpages.com/componentes/camadas-isometricas) | visto parado (teste focado); a separação no hover não saiu no print, o objeto é pequeno e fica à esquerda: separação só pela descrição | 3 placas empilhadas em isométrico (vermelho, roxo, azul) que se separam ao passar o cursor | hover | uma vez por gesto | não | [CONDUZ] mesmo uso da pilha-cards-3d-expandir, mais simples (vista explodida de produto em camadas) | 1 |
| [carrossel-3d-cilindro](https://integra.arsenalpages.com/componentes/carrossel-3d-cilindro) | visto | anel de cards coloridos girando em 3D, pausa no hover | tempo+hover | loop | sim | [CONDUZ] catálogo com foto real, só se parado até a pessoa girar | 1 |
| [cartao-holografico](https://integra.arsenalpages.com/componentes/cartao-holografico) | visto (lote + teste focado; a reação ao mouse quase não aparece no GL por software) | cartão com folha holográfica que inclina e troca o arco-íris pelo ângulo do mouse | mouse | contínuo enquanto move | não (só reage) | gráfica/rótulo com hot stamping: inclinar a amostra real e o brilho correr | 1 |
| [chip-processador-3d](https://integra.arsenalpages.com/componentes/chip-processador-3d) | visto | microchip isométrico com pulsos nas trilhas | tempo | loop | sim | só TI/eletrônica | 1 |
| [espelhos-pelicula-fina](https://integra.arsenalpages.com/componentes/espelhos-pelicula-fina) | visto | lâminas de espelho giram em volta de palavra 3D e refletem | tempo+mouse | loop | sim | vidraçaria/espelhos só como abertura curta | 1 |
| [fabrica-agentica-3d](https://integra.arsenalpages.com/componentes/fabrica-agentica-3d) | visto parcial (pesado) | máquina 3D em placa de metal com estações; modos montada/em corte/estações; câmeras | clique+arraste | sob comando | não | mecânica "montada / em corte / por estação" serve ao produto real em fotos, nunca a fábrica desenhada (regra 4) | 1 |
| [fatias-em-explosao-3d](https://integra.arsenalpages.com/componentes/fatias-em-explosao-3d) | visto | 4 fatias de disco se afastam, giram e voltam (vista explodida em loop) | tempo | loop | sim em loop | [CONDUZ] a mecânica da vista explodida, ligada à rolagem e com fotos recortadas | 1 |
| [galeria-escada-3d](https://integra.arsenalpages.com/componentes/galeria-escada-3d) | visto | 7 cards em escada de profundidade flutuando, destaque no hover | tempo+hover | flutuação em loop | sim (a flutuação) | [CONDUZ] a fileira para escolher, com foto real e sem flutuar | 1 |
| [globo-interativo](https://integra.arsenalpages.com/componentes/globo-interativo) | visto | globo WebGL (cobe) com marcadores e arcos; arrastável | tempo+arraste | gira sempre | médio | igual ao de pontos, mais genérico ("do Brasil para o mundo") | 1 |
| [livro-3d-abrindo](https://integra.arsenalpages.com/componentes/livro-3d-abrindo) | visto fechado (lote + teste focado); a capa abrindo no hover não apareceu: abertura só pela descrição | livro com lombada e páginas; pela descrição a capa abre em 3D no hover e mostra a 1ª página | hover | uma vez por gesto | não | editora/gráfica com a capa real fotografada; [CONDUZ] "abrir o produto" (catálogo, cardápio, caixa) | 1 |
| [muro-de-espelhos-que-cai](https://integra.arsenalpages.com/componentes/muro-de-espelhos-que-cai) | visto (teste focado) | muro de cubos espelhados vermelhos diante de uma palavra; o clique derruba os cubos com física e eles caem e se espalham, a palavra aparece | clique | uma vez por clique | médio | logística/depósito: caixas empilhadas que caem e mostram o produto atrás; demolição. Fora disso, espetáculo sem ofício | 1 |
| [objeto-wireframe-3d](https://integra.arsenalpages.com/componentes/objeto-wireframe-3d) | visto | objetiva desenhada só em linhas brancas, como projeto técnico; as peças se afastam em vista explodida e voltam | tempo+arraste | loop | sim em loop | [CONDUZ] a mecânica da vista explodida em traço; mas desenha o produto em código, então só como legenda por cima da foto real | 1 |
| [oculos-esportivos-3d](https://integra.arsenalpages.com/componentes/oculos-esportivos-3d) | visto | óculos inteiro modelado em código; arraste gira; bolinhas de cor embaixo trocam o acabamento | arraste+clique | sob comando | não | [CONDUZ] só a ideia das bolinhas de variante; o óculos é desenhado em código (regra: produto real) | 1 |
| [prisma-de-vidro-interativo](https://integra.arsenalpages.com/componentes/prisma-de-vidro-interativo) | visto | prisma de vidro: um raio entra e sai em arco-íris; o cursor muda o ângulo da luz e o espectro se desloca | mouse | contínuo | não | joalheria (a lapidação que abre a luz) ou ótica; mas o prisma é desenhado; com foto real da gema só o feixe por cima | 1 |
| [tubo-de-imagens-3d](https://integra.arsenalpages.com/componentes/tubo-de-imagens-3d) | visto (teste focado) | tubo de fotos em fileiras que giram em velocidades diferentes com nó de vidro no centro; arraste gira, roda percorre | arraste+roda | contínuo | médio | [CONDUZ] fraco: túnel do catálogo real; o nó de vidro sobra | 1 |
| [vidro-quebrado-webgl](https://integra.arsenalpages.com/componentes/vidro-quebrado-webgl) | visto parcial (o estilhaço não apareceu nem no teste focado, GL por software lento; o estilhaço é só descrição) | palavra/logo de vidro em estúdio escuro com cacos soltos em volta; pela descrição, no hover se estilhaça em cacos 3D chanfrados que se remontam quando o mouse sai | hover | uma vez por gesto, remonta | médio | estilhaçar é o contrário do que a vidraçaria vende; só demolição | 1 |
| [agua-viva-3d](https://integra.arsenalpages.com/componentes/agua-viva-3d) | visto | água-viva rosa ondulando | tempo (loop) | loop | sim | nenhum | 0 |
| [aneis-em-cascata-3d](https://integra.arsenalpages.com/componentes/aneis-em-cascata-3d) | visto | 4 anéis giram em sequência (matcap) | tempo | loop | sim | carregador | 0 |
| [anel-de-placas-3d](https://integra.arsenalpages.com/componentes/anel-de-placas-3d) | visto | anel de 20 placas girando | tempo | loop | sim | carregador | 0 |
| [anel-orbital-3d](https://integra.arsenalpages.com/componentes/anel-orbital-3d) | visto | átomo CSS com 3 órbitas | tempo | loop | sim | nenhum | 0 |
| [bola-de-fogo-toon](https://integra.arsenalpages.com/componentes/bola-de-fogo-toon) | visto | bola de fogo de desenho animado, arraste gira a câmera | tempo+arraste | loop | sim | nenhum (cara de desenho) | 0 |
| [bola-na-calha-3d](https://integra.arsenalpages.com/componentes/bola-na-calha-3d) | visto | bola corre numa calha que gira com tranco | tempo | loop | sim | carregador | 0 |
| [bolha-organica-solitaria](https://integra.arsenalpages.com/componentes/bolha-organica-solitaria) | visto | esfera deformada por ruído em listras marrom/azul, respira | tempo+mouse leve | loop | sim | nenhum | 0 |
| [bolhas-organicas-gemeas](https://integra.arsenalpages.com/componentes/bolhas-organicas-gemeas) | visto (2ª captura) | 2 esferas deformadas por ruído em listras marrom e azul que respiram | tempo+mouse leve | loop | sim | nenhum | 0 |
| [cartao-3d-girando](https://integra.arsenalpages.com/componentes/cartao-3d-girando) | visto | cartão de crédito gira sem parar com brilho | tempo | loop | sim | nenhum | 0 |
| [cena-cemiterio-3d](https://integra.arsenalpages.com/componentes/cena-cemiterio-3d) | visto | cemitério 3D low-poly, arraste gira, roda aproxima | arraste+roda | loop | sim | nenhum | 0 |
| [cubo-3d-giratorio](https://integra.arsenalpages.com/componentes/cubo-3d-giratorio) | visto | cubo de blocos cromados gira, pausa no hover | tempo+hover | loop | sim | nenhum | 0 |
| [cubo-magico-3d](https://integra.arsenalpages.com/componentes/cubo-magico-3d) | visto | cubo de 27 blocos gira camadas | tempo | loop | sim | nenhum | 0 |
| [dado-3d-rolando](https://integra.arsenalpages.com/componentes/dado-3d-rolando) | visto | dado CSS gira; clique rola mais rápido | tempo+clique | loop | sim | sorteio apenas | 0 |
| [diamantes-em-texto-metalico](https://integra.arsenalpages.com/componentes/diamantes-em-texto-metalico) | visto (2ª captura) | palavra de metal espelhado listrado com gemas verdes girando em volta, fundo rosa | tempo+mouse | loop | sim | joalheria só se a gema fosse a foto real; aqui é desenhada | 0 |
| [escultura-de-tinta-3d](https://integra.arsenalpages.com/componentes/escultura-de-tinta-3d) | visto | escultura de fitas de partículas cinza que gira; arraste gira | tempo+arraste | loop | sim | nenhum | 0 |
| [esfera-de-texto-em-redemoinho](https://integra.arsenalpages.com/componentes/esfera-de-texto-em-redemoinho) | visto | esfera azul coberta por palavra repetida girando | tempo | loop | sim | nenhum | 0 |
| [esfera-pontos](https://integra.arsenalpages.com/componentes/esfera-pontos) | visto | esfera de pontos em espiral com título "alcance global" | tempo+arraste | loop | sim | nenhum (o globo-de-pontos faz melhor) | 0 |
| [esfera-pontos-3d](https://integra.arsenalpages.com/componentes/esfera-pontos-3d) | visto | esfera de 700 pontos girando, arrastável com inércia | tempo+arraste | loop | sim | nenhum | 0 |
| [galeria-movimento-3d](https://integra.arsenalpages.com/componentes/galeria-movimento-3d) | visto | página com as 12 animações matcap numa grade e botões de material | clique | loops | sim | nenhum (vitrine de carregadores) | 0 |
| [gangorra-elastica-3d](https://integra.arsenalpages.com/componentes/gangorra-elastica-3d) | visto | dois pesos trocam de lado numa barra com efeito elástico (matcap) | tempo | loop | sim | carregador | 0 |
| [ghost-buddy](https://integra.arsenalpages.com/componentes/ghost-buddy) | visto | fantasminha de vidro com olhos que segue o cursor | mouse+tempo | loop | sim | nenhum (mascote) | 0 |
| [hipercubo-de-pontos](https://integra.arsenalpages.com/componentes/hipercubo-de-pontos) | visto | cubo de 33 mil pontos e linhas néon que gira e se contrai | tempo | loop | sim | nenhum | 0 |
| [manequim-de-pontos-3d](https://integra.arsenalpages.com/componentes/manequim-de-pontos-3d) | visto | manequim 3D escuro em pontilhado sobre fundo claro, poeira se soltando dos ombros, reage à luz/cursor | tempo+mouse | loop | sim | desenha o corpo em código; confecção precisa da roupa real, não do manequim | 0 |
| [moeda-girando](https://integra.arsenalpages.com/componentes/moeda-girando) | visto | moeda dourada CSS com 2 faces girando | tempo | loop | sim | nenhum | 0 |
| [moeda-giratoria](https://integra.arsenalpages.com/componentes/moeda-giratoria) | visto | moeda com espessura feita de 24 discos empilhados, girando | tempo | loop | sim | só a receita da espessura; o produto real gira melhor com sequência de fotos 360 | 0 |
| [moedas-em-orbita-3d](https://integra.arsenalpages.com/componentes/moedas-em-orbita-3d) | visto | 8 moedas orbitando (matcap) | tempo | loop | sim | carregador | 0 |
| [no-de-texto-sem-fim](https://integra.arsenalpages.com/componentes/no-de-texto-sem-fim) | visto | palavra repetida correndo numa fita em forma de nó | tempo | loop | sim | nenhum | 0 |
| [no-de-vidro-3d](https://integra.arsenalpages.com/componentes/no-de-vidro-3d) | visto | nó de vidro com refração girando sobre título gigante | tempo+mouse | loop | sim | nenhum (objeto que não é do cliente) | 0 |
| [nucleo-orbital-3d](https://integra.arsenalpages.com/componentes/nucleo-orbital-3d) | visto | 2 anéis em volta de diamante (matcap) | tempo | loop | sim | carregador | 0 |
| [nucleo-orbital-verde](https://integra.arsenalpages.com/componentes/nucleo-orbital-verde) | visto | núcleo de gás verde em espiral com borda luminosa | tempo+mouse | loop | sim | nenhum | 0 |
| [orbe-de-teclas](https://integra.arsenalpages.com/componentes/orbe-de-teclas) | visto | esfera de teclas de teclado com materiais, girando sobre fundo vermelho | tempo+arraste | loop | sim | nenhum | 0 |
| [pendulo-de-newton-3d](https://integra.arsenalpages.com/componentes/pendulo-de-newton-3d) | visto | pêndulo de Newton de 5 esferas (matcap) | tempo | loop | sim | carregador | 0 |
| [personagem-cabeca-de-tv-3d](https://integra.arsenalpages.com/componentes/personagem-cabeca-de-tv-3d) | visto | personagem glTF com monitor antigo na cabeça, olhos na tela; vira para o cursor | mouse+tempo | loop | sim | nenhum (mascote) | 0 |
| [pilha-escalonada-3d](https://integra.arsenalpages.com/componentes/pilha-escalonada-3d) | visto | 5 placas que giram um quarto de volta uma após a outra (matcap) | tempo | loop | sim | carregador | 0 |
| [piramide-3d](https://integra.arsenalpages.com/componentes/piramide-3d) | visto | pirâmide CSS colorida girando | tempo | loop | sim | nenhum | 0 |
| [prisma-3d](https://integra.arsenalpages.com/componentes/prisma-3d) | visto | prisma hexagonal translúcido girando ao lado do título | tempo | loop | sim | nenhum | 0 |
| [pulso-de-discos-3d](https://integra.arsenalpages.com/componentes/pulso-de-discos-3d) | visto | 10 discos encolhendo em onda (matcap) | tempo | loop | sim | carregador | 0 |
| [quarto-3d-em-css](https://integra.arsenalpages.com/componentes/quarto-3d-em-css) | visto | quarto isométrico inteiro em caixas CSS com luzes azuis | tempo | estático/leve | não | desenha o ambiente em código; arquitetura de interiores precisa da foto real | 0 |
| [retrato-de-particulas-3d](https://integra.arsenalpages.com/componentes/retrato-de-particulas-3d) | visto | retrato em nuvem de partículas que gira com arraste e se afasta do cursor, símbolos em volta | arraste+mouse | contínuo | médio | nenhum | 0 |
| [setas-giratorias-3d](https://integra.arsenalpages.com/componentes/setas-giratorias-3d) | visto | cubo com 4 setas girando (matcap) | tempo | loop | sim | carregador | 0 |
| [sistema-planetas](https://integra.arsenalpages.com/componentes/sistema-planetas) | visto | sistema solar CSS com 4 planetas | tempo | loop | sim | nenhum | 0 |
| [tunel-3d-infinito](https://integra.arsenalpages.com/componentes/tunel-3d-infinito) | visto | molduras quadradas coloridas formando túnel infinito | tempo | loop | sim | nenhum | 0 |
| [vortice-em-esfera-de-vidro](https://integra.arsenalpages.com/componentes/vortice-em-esfera-de-vidro) | visto | galáxia de partículas girando dentro de esfera de vidro | tempo+mouse | loop | sim | nenhum | 0 |

## 2. Os melhores do grupo (nota 3)

**1. [fundo-persianas-coloridas](https://integra.arsenalpages.com/componentes/fundo-persianas-coloridas)**
- **Na folha (teste focado):** dezenas de lâminas verticais em degradê. Onde o cursor passa, uma faixa de umas dez lâminas vira de lado e abre frestas de luz. Quando o mouse sai, todas voltam a deitar.
- **Loja de persianas e cortinas:** a foto real da sala fica fatiada nas lâminas da própria persiana. O mouse ABRE A LÂMINA só onde passa e entra a luz da janela.
- **Marcenaria (painel ripado):** a foto real do painel fica fatiada nas ripas. As ripas viram e mostram o topo e o veio da madeira.
- O degradê colorido deles não entra.

**2. [fundo-chuva-de-bolas](https://integra.arsenalpages.com/componentes/fundo-chuva-de-bolas)**
- **Na folha:** centenas de esferas de metal caem quando a seção carrega, quicam e assentam num monte no pé da seção. As que ficam perto do cursor são empurradas. Depois tudo para.
- **Torrefação de café:** grãos recortados das fotos reais caem do saco da seção de cima (verbo DESPEJAR) e fazem o monte ao lado do pacote. O mouse mexe no monte.
- **Pedreira ou agregados:** a brita real cai em montes separados, um por granulometria, com a medida que a empresa declara.

**3. [aneis-e-esfera-de-metal-3d](https://integra.arsenalpages.com/componentes/aneis-e-esfera-de-metal-3d) [CONDUZ]**
- **Na folha (teste focado):** anéis de metal escovado e de vidro giram em volta de uma esfera escura, sobre neve. Cada passo da roda dentro da prévia é um quadro-chave da câmera: os anéis tombam, giram, saem, e no fim sobra só o núcleo.
- **Hamburgueria ou padaria:** o sanduíche real é fotografado camada por camada. Preso na tela, cada trecho da rolagem tira uma camada com o nome dela, até o recheio, e a última volta a fechar o lanche (o hambúrguer da gravação).
- **Fabricante de bombas ou motores:** a peça real é fotografada desmontada (carcaça, rotor, eixo). A rolagem tira a carcaça e mostra o que faz a máquina durar. Só com as peças que a empresa fotografar, nunca peça inventada.

**4. [pilha-cards-3d-expandir](https://integra.arsenalpages.com/componentes/pilha-cards-3d-expandir) [CONDUZ]**
- **Na folha (teste focado):** cinco placas empilhadas em perspectiva se abrem em leque vertical no hover (e no clique) e fecham quando o mouse sai.
- **Pisos laminados e vinílicos:** as camadas reais do piso (capa de uso, filme decorativo, núcleo, manta) abrem em leque com a legenda técnica do fabricante. No celular, o leque abre pela rolagem e não pelo dedo.
- **Distribuidora de alimentos:** o fardo se abre em caixa, display e unidade, que é como o lojista compra no atacado. É o "embalado" da gravação.

**5. [esfera-de-fotos-3d](https://integra.arsenalpages.com/componentes/esfera-de-fotos-3d) [CONDUZ]**
- **Na folha (teste focado na rolagem da página):** uma esfera de cartões com fotos gira com a rolagem da página. Os cartões da frente acendem e o título do painel ao lado troca a cada trecho.
- A adaptação é um arco (meia roda) com 6 a 8 produtos, não uma esfera de 40 fotos.
- **Cervejaria ou bebidas:** as latas reais giram no arco. A lata da frente acende, a ficha ao lado troca e o fundo da página toma a cor medida da lata (a lata da gravação).
- **Rochas ornamentais:** as chapas giram num cavalete. A da frente mostra nome, acabamento e medida.

## 3. Serve ao produto que conduz a descida

Nenhum item do grupo já faz "o produto atravessa a página". Estes têm a peça mecânica certa. A montagem é sempre com foto real (recorte de fundo liso, em HD) ou com um 3D escaneado do produto real, nunca com o objeto desenhado em código.

| item | o estado do produto que ele resolve | como montar com foto real |
|---|---|---|
| aneis-e-esfera-de-metal-3d (3) | inteiro → aberto, parte por parte → núcleo | palco preso de 3 a 4 telas; cada parte é um PNG recortado da foto da peça desmontada. O progresso da rolagem move cada parte para a sua direção e acende a legenda dela. Subindo, a peça se fecha. |
| pilha-cards-3d-expandir (3), camadas-isometricas (1), fatias-em-explosao-3d (1) | vista explodida de produto em camadas | as camadas fotografadas de lado, empilhadas com `translateY` e uma leve rotação em perspectiva. O leque abre conforme a rolagem; a legenda de cada camada liga na foto com o fio que se desenha (a "seta cortada" da casa). |
| objeto-wireframe-3d (1) | vista explodida com cara de desenho técnico | não usar o objeto. Levar só o traço branco fino como camada de cotas e legendas sobre a foto real (indústria, máquina). |
| esfera-de-fotos-3d (3), carrossel-3d-cilindro (1), tubo-de-imagens-3d (1), galeria-escada-3d (1) | a fileira para escolher | arco de produtos recortados em CSS 3D (`rotateY` por item, raio fixo) girado pela rolagem. O da frente fica nítido e os outros um pouco apagados; a ficha ao lado troca no meio do passo, sem autoplay. |
| fundo-vortice-neural (1), oculos-esportivos-3d (1) | o fundo muda com a variante | a cor da página é a variável `--fundo`, que recebe a cor medida do produto da frente (paleta.py) com transição de 400ms. Sem as bolinhas, a variante é trocada pela rolagem ou pelo clique na foto. |
| beija-flor-3d-iridescente (2) | o objeto viaja entre as seções mudando de pose | fotografar o produto em 8 a 12 ângulos no mesmo fundo. Um elemento fixo troca de foto e de posição a cada trecho (sai da direita, vira de frente, desce para a fileira). Com um 3D escaneado do produto real, a trajetória pode ser contínua. |
| rocha-liquida-3d-com-granulado (2) | troca de estado da matéria | fotos reais de cada estado em sequência (bloco na pedreira → chapa serrada → bancada pronta), trocadas por dissolve preso. O estado final aparece em vitrine de luz de cima e granulado, como a peça no cubo de vidro. |
| esfera-azul-em-shader (2) | a câmera entra no produto | a foto do produto cresce com a rolagem até a textura dele cobrir a tela (o veio da pedra, a espuma do café), e a seção seguinte nasce dessa cor. |
| fundo-chuva-de-bolas (3) | passagem entre seções pelo próprio produto | o saco da seção de cima despeja e os grãos assentam na de baixo, uma vez por visita. |
| livro-3d-abrindo (1) | abrir o produto | a capa real do catálogo, cardápio ou caixa abre em 3D (`rotateY` na dobra) e mostra o miolo real. |

## 4. O que levar para a skill

1. **Verbo de toque novo: VIRAR A LÂMINA.**
   - **De onde veio:** fundo-persianas-coloridas e fundo-fitas-de-vidro.
   - A foto real fatiada em lâminas verticais. Só as lâminas perto do cursor giram (ou viram vidro canelado e voltam a ficar lisas), e tudo volta quando o mouse para.
   - **Serve para:** persiana, painel ripado, vidro canelado, brise, lâmina de madeira.
   - **Dose:** só no hover e sem loop; no celular a imagem fica parada e inteira.
2. **Forma de descer nova [CONDUZ]: DESCASCAR ATÉ O NÚCLEO.**
   - **De onde veio:** aneis-e-esfera-de-metal-3d, pilha-cards-3d-expandir, camadas-isometricas, fatias-em-explosao-3d e objeto-wireframe-3d.
   - Palco preso, e a rolagem é a lista de quadros-chave: inteiro, cada parte sai com a legenda, núcleo, fecha de novo.
   - Conta como trecho "preso" da regra 8.
   - Só com partes que o cliente fotografou.
3. **Forma de descer nova [CONDUZ]: O ARCO QUE GIRA COM A ROLAGEM.**
   - **De onde veio:** esfera-de-fotos-3d, carrossel-3d-cilindro, tubo-de-imagens-3d, fundo-vortice-neural e oculos-esportivos-3d.
   - De 6 a 8 produtos reais num arco. O da frente acende, e a ficha e a cor da página viram as dele.
   - Substitui o "desliza de lado" quando a linha tem variantes (sabor, cor, acabamento).
4. **Forma de descer nova [CONDUZ]: O PRODUTO CAI E ASSENTA.**
   - **De onde veio:** fundo-chuva-de-bolas.
   - Física 2D com recortes reais de grão, brita, parafuso ou ração: caem uma vez, quicam e param num monte, e o cursor mexe no monte.
   - **Dose:** uma vez por visita, de 60 a 120 peças, pausa fora da tela. No celular e com movimento reduzido, o monte já aparece assentado.
5. **Regra de vontade de comprar: O CURSOR VIRA O INSTRUMENTO DE INSPEÇÃO DO OFÍCIO.**
   - **De onde veio:** lente-borrada-circulo (e a família lente-borrada), esfera-de-reticula e cartao-holografico.
   - O mouse vira a ferramenta com que o profissional confere a qualidade, e mostra na foto real o que só ele vê:
     - na ótica, a lente que foca (a foto nasce borrada e fica nítida sob o cursor);
     - na gráfica, o conta-fios que mostra a retícula do impresso real;
     - no rótulo com hot stamping, o brilho que corre quando a amostra inclina.
   - Faz desejar porque prova a qualidade.
6. **Regra de dose contra o enjoo: FUNDO VIVO SÓ SE ASSENTA.**
   - **De onde veio:** os 133 vistos.
   - O que separa os 14 úteis dos 110 em loop: os úteis reagem a um gesto e param. A chuva assenta, as lâminas deitam, os cacos remontam, a cova do piso volta.
   - **Recusar sempre:**
     - o "passeio sozinho" quando não há mouse (lente-borrada, galáxia, vórtice);
     - a flutuação perpétua (galeria-escada-3d);
     - o autogiro (globo, esfera, moeda).
   - **Copiar sempre:** a pausa quando sai da tela (fundo-grade-piscante, fundo-malha-pontos).
7. **Regra: 3D SÓ SE FOR O PRODUTO REAL ESCANEADO.**
   - **De onde veio:** oculos-esportivos-3d, manequim-de-pontos-3d, moeda-giratoria, livro-3d-abrindo, rocha-liquida-3d-com-granulado e beija-flor-3d-iridescente.
   - Todo objeto 3D do grupo é modelado em código e por isso não serve.
   - A trajetória e a troca de pose do beija-flor valem com sequência de fotos reais em ângulos, ou com fotogrametria do produto do cliente. Nunca com modelo parecido.
8. **Receita técnica: PALCO DE ESTÚDIO PARA O PRODUTO REAL.**
   - **De onde veio:** rocha-liquida-3d-com-granulado, fundo-feixes-luminosos e textura-granulada.
   - Fundo quase preto, um cone de luz de cima com poeira lenta do ofício (serragem, farinha, pó de pedra) e um grão fixo único por cima.
   - O mesmo grão em cima da foto real e da cena de IA faz as duas parecerem da mesma câmera.
   - A poeira para com movimento reduzido.

## 5. Não serve, e por quê

- **Carregadores em loop da galeria matcap (13):** aneis-em-cascata, anel-de-placas, bola-na-calha, cubo-magico, gangorra, moedas-em-orbita, nucleo-orbital-3d, pendulo-de-newton, pilha-escalonada, pulso-de-discos, setas-giratorias, fatias-em-explosao (fora a mecânica) e galeria-movimento. Formas genéricas girando sem fim.
- **Cor e luz sem produto (14):** fundo-aurora-boreal, fundo-aurora-suave, fundo-gradiente-animado, fundo-nuvem-gradiente, gradientes-malha, fundo-nevoa-neon, fundo-nuvem-de-plasma, fundo-vortice, fundo-espiral-psicodelica, fundo-raios-luz, fundo-coluna-de-luz, bolhas-holograficas, fundo-brilho-iridescente e fundo-granulado-vivo (o degradê). É o "fundo de app moderno" que a casa recusa.
- **Céu e espaço (7):** fundo-estrelas, fundo-estrelas-cintilantes, fundo-meteoros, galaxia-em-espiral, vortice-em-esfera-de-vidro, sistema-planetas e fundo-neve-pixelada. Decoração sem ofício.
- **"Tech" de template (cerca de 25):**
  - chuva-matrix, circuitos, placa-circuito, chip-processador;
  - grade-piscante, grade-pulsante, grade-viva, grade-retro;
  - hexagonos-brilho, mosaico-hexagonos;
  - varredura-circular, fluxo-de-laser, feixes, feixes-diagonais, linhas-ondulantes;
  - descarga-eletrica, veu-pontilhado, pontos-ondulantes, ondas, ondas-de-pontos;
  - malha-pontos, particulas, buraco-de-cubos, hipercubo-de-pontos, tunel-3d-infinito.

  São a cara de "site feito por IA". Só eletrônica e TI chegam a nota 1.
- **Objeto ou mascote desenhado em código (mais de 20):**
  - agua-viva, bola-de-fogo, ghost-buddy, personagem-cabeca-de-tv, cena-cemiterio, quarto-3d-em-css;
  - orbe-de-teclas, cartao-3d-girando, moeda-girando, dado-3d-rolando, cubo-3d-giratorio;
  - piramide-3d, prisma-3d, anel-orbital, retrato-de-particulas;
  - diamantes-em-texto-metalico, no-de-vidro, no-de-texto-sem-fim, esfera-de-texto-em-redemoinho, escultura-de-tinta;
  - as bolhas orgânicas, fundo-aneis-pontilhados-vermelhos e nucleo-orbital-verde.

  Põem um objeto que não é do cliente no lugar do produto.
- **Vidro do contra (2):** estilhacos-de-vidro e vidro-quebrado-webgl. Quebrar é o oposto do que a vidraçaria vende.
