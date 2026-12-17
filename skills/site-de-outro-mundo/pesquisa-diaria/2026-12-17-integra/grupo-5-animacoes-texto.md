# Integra Sites, grupo 5: Animações (preloaders e cursores incluídos) e Efeitos de texto

Varredura de 17/12/2026. São 87 itens: 49 de Animações e 38 de Efeitos de texto. A fonte é https://integra.arsenalpages.com/componentes/<slug>. Olhei só a demonstração pública e a descrição. Nada de prompt, código, texto ou imagem deles vem para cá, só a mecânica.

## Como foi olhado
- Para cada item, montei uma folha com 19 a 22 quadros:
  - 8 quadros no tempo, a cada 330 ms, logo depois de "Recarregar demonstração", e mais 1 quadro aos 4,1 s;
  - 6 quadros com o mouse num caminho em zigue-zague, cada um a 90 ms do anterior (é o que mostra rastros e cursores);
  - 1 quadro com o mouse parado no centro, 1 apertando o botão e 1 depois de soltar;
  - 1 quadro depois de rolar.
- Os 3 preloaders ganharam uma linha do tempo longa: 20 quadros, um a cada 400 ms.
- As entradas rápidas ganharam uma passada fina, com 16 quadros a cada 100 ms. A rolagem foi refeita em 10 passos para os 7 itens presos à rolagem.
- Testei no tamanho "Celular" dois itens: `contador-numeros` e `texto-marca-texto`.
- As folhas estão em `/tmp/claude-0/s/445550524274/scratchpad/integra/5/folhas/`, que é pasta temporária. As anotações quadro a quadro estão em `/tmp/claude-0/s/445550524274/scratchpad/integra/5/notas.txt`.
- **Falha técnica (receita para os outros grupos):** às vezes o palco da demonstração fica só no "esqueleto" cinza e o iframe não nasce. Resolve assim: clicar em "Tablet", depois em "Desktop", e esperar uns 2,5 s. Seis folhas tinham saído em branco por isso e foram refeitas.
- Sobre o que ficou parcial:
  - Todos os itens foram vistos. Nenhum ficou "só descrição".
  - Quatro foram vistos em parte: `preloader-palco-poeira-estelar` e `tipografia-cinetica-3d`, porque o canvas pesado travou a captura; as faíscas do clique em `estrela-estoura-clique`; e o scratch do `preloader-disco-de-vinil`, que não foi testado.
  - `texto-escrito-a-mao`, `texto-palavras-subindo` e `texto-revelar-letras` aparecem já prontos mesmo com quadros de 100 ms. Deles, só o estado final foi visto.
- "[CONDUZ]" marca o item que serve ao pedido novo do Lucas: o produto real atravessa a página e muda de estado a cada seção.

Legenda da nota: 3 = levar já · 2 = bom com adaptação · 1 = só em caso específico · 0 = não serve.

---

## 1. Tabela

### Animações (49)

| item | visto? | o que faz (verbo) | gatilho | duração / repete | enjoa em 10x? | ofício e verbo do ofício | nota |
|---|---|---|---|---|---|---|---|
| [animacao-bolhas-subindo](https://integra.arsenalpages.com/componentes/animacao-bolhas-subindo) | visto | bolhas cinza sobem num retângulo azul | tempo | contínuo, loop | sim | água com gás, só como textura | 0 |
| [animacao-carregando-pontos](https://integra.arsenalpages.com/componentes/animacao-carregando-pontos) | visto | 4 indicadores de espera (pontos, barras, anel, órbita) | tempo | loop | sim | estado de "buscando" do simulador | 1 |
| [animacao-contador-rolante](https://integra.arsenalpages.com/componentes/animacao-contador-rolante) | visto | dígitos rolam na vertical de 00000 até 12847 e param | entrar na tela | ~0,7 s, uma vez | não | qualquer número declarado: "contar" | 3 |
| [animacao-contagem-regressiva](https://integra.arsenalpages.com/componentes/animacao-contagem-regressiva) | visto | blocos dd/hh/mm/ss; o segundo troca com fade | tempo | relógio contínuo | médio | prazo REAL de promoção ou feira | 1 |
| [animacao-cursor-rastro](https://integra.arsenalpages.com/componentes/animacao-cursor-rastro) | visto (mouse) | rastro de bolinhas laranja desfocadas segue o mouse e some em ~0,5 s | mouse | por gesto | sim | nenhum claro | 1 |
| [animacao-engrenagens](https://integra.arsenalpages.com/componentes/animacao-engrenagens) | visto | 3 engrenagens coloridas giram | tempo | loop | sim | desenho no lugar de máquina real | 0 |
| [animacao-flutuar](https://integra.arsenalpages.com/componentes/animacao-flutuar) | visto | 5 cartões escuros flutuam e giram poucos graus | tempo | loop | sim | — (cartão de vidro genérico) | 0 |
| [animacao-indicador-rolagem](https://integra.arsenalpages.com/componentes/animacao-indicador-rolagem) | visto | ícone de mouse com roda e chevrons que acendem em cascata | tempo | loop | sim | só na 1ª tela, e some ao rolar | 1 |
| [animacao-linha-desenhada](https://integra.arsenalpages.com/componentes/animacao-linha-desenhada) | visto | 2 traços SVG se desenham com atraso, seguram e recomeçam | tempo (na demo) | ~1,6 s + loop | se em loop, sim | fio da pedra, costura, rota de entrega: "traçar". **[CONDUZ]** como seta de legenda da peça | 2 |
| [animacao-ondas-sonoras](https://integra.arsenalpages.com/componentes/animacao-ondas-sonoras) | visto | ~30 barras sobem e descem | tempo | loop | sim | só player de áudio real | 0 |
| [animacao-pulso-radar](https://integra.arsenalpages.com/componentes/animacao-pulso-radar) | visto | radar verde com varredura cônica | tempo | ~2 s por volta, loop | sim | — | 0 |
| [animacao-relogio-analogico](https://integra.arsenalpages.com/componentes/animacao-relogio-analogico) | visto | relógio CSS; o ponteiro de segundos anda | tempo | loop | médio | relojoaria | 0 |
| [animacao-revelar-cortina](https://integra.arsenalpages.com/componentes/animacao-revelar-cortina) | visto | 2 placas fecham sobre o título e abrem para os lados | tempo | ~0,6 s, ciclo de 2,5 s | em loop, sim | "abrir a chapa", "abrir a caixa" (uma vez). **[CONDUZ]** como cortina entre seções | 2 |
| [borda-eletrica](https://integra.arsenalpages.com/componentes/borda-eletrica) | visto | borda laranja "elétrica" treme em volta do cartão | tempo | loop | sim | — | 0 |
| [borda-feixe](https://integra.arsenalpages.com/componentes/borda-feixe) | visto | feixe de luz corre pelo contorno de um cartão de login | tempo | ~3 s, loop | sim | — (cara de SaaS) | 0 |
| [camada-pixels-hover](https://integra.arsenalpages.com/componentes/camada-pixels-hover) | visto (hover) | pontinhos nascem do centro e enchem o bloco; ao sair, recolhem | mouse ou foco | ~0,6 s, uma vez por gesto | não | "granular": granilha do granito, pó de café, açúcar, com as cores do produto | 2 |
| [cartoes-no-feixe-de-codigo](https://integra.arsenalpages.com/componentes/cartoes-no-feixe-de-codigo) | visto | fila de cartões cruza um feixe e vira bloco de código; dá para arrastar e pausar | tempo + arrastar | contínuo | sim | **[CONDUZ]** "cruzou a linha, mudou de estado": bloco bruto vira chapa polida, grão verde vira torrado | 1 |
| [contador-numeros](https://integra.arsenalpages.com/componentes/contador-numeros) | visto + celular | 4 métricas; cada dígito gira como painel mecânico até o valor | entrar na tela | ~0,7 s escalonado, uma vez | não | número declarado (anos, toneladas, cidades) | 3 |
| [contagem-cinetica](https://integra.arsenalpages.com/componentes/contagem-cinetica) | visto | 9→0 gigante recortado em mosaico 5×5 que se mexe em onda | tempo | ciclo contínuo | sim | abertura de evento | 0 |
| [contagem-regressiva-vapor](https://integra.arsenalpages.com/componentes/contagem-regressiva-vapor) | visto | dígitos de partículas; o que muda vira vapor | tempo | a cada 1 s | médio | café, com prazo real de lançamento: "evaporar" | 1 |
| [cursor-campo-de-caracteres](https://integra.arsenalpages.com/componentes/cursor-campo-de-caracteres) | visto (mouse) | caracteres . : = # @ nascem em volta do ponteiro, **só nos espaços vazios**, nunca sobre texto ou cartão | mouse | ~1 s e somem | pouco | pó de pedra, ponto de bordado, grão; vale a regra "só no vazio" | 2 |
| [especime-tipografico-lycoris](https://integra.arsenalpages.com/componentes/especime-tipografico-lycoris) | visto (rolagem dentro da demo) | uma flor cromada em WebGL; a cada passo de rolagem ela encolhe e o texto muda de layout ("Lycoris" vira "L ✿ s") | rolagem | por quadro de rolagem | não | **[CONDUZ]** um objeto só que orbita, encolhe e voa entre seções | 2 |
| [estatisticas-contadores](https://integra.arsenalpages.com/componentes/estatisticas-contadores) | visto | 4 números sobem de 0 com desaceleração, com linha de destaque | entrar na tela | ~1 s, uma vez | não | número declarado; escolher este OU o odômetro | 3 |
| [estrela-estoura-clique](https://integra.arsenalpages.com/componentes/estrela-estoura-clique) | visto parcial | estrela de contorno gira (loop) e cresce no hover; as faíscas do clique não foram capturadas | tempo + clique | loop | sim | — | 0 |
| [feixe-conector](https://integra.arsenalpages.com/componentes/feixe-conector) | visto | pulso de luz corre por curvas entre 6 bolinhas e um núcleo | tempo | loop | sim | **[CONDUZ]** rota real origem→cliente, uma vez | 1 |
| [ilha-dinamica](https://integra.arsenalpages.com/componentes/ilha-dinamica) | visto | pílula de celular se expande (música, chamada, cronômetro) | tempo + clique | ~1,5 s, loop | sim | — (imita iPhone) | 0 |
| [imagem-torcao-cursor](https://integra.arsenalpages.com/componentes/imagem-torcao-cursor) | visto (mouse) | a foto em WebGL se retorce em redemoinho sob o ponteiro e volta | mouse | ~1 s | médio | bebida e café: "mexer" (deforma o produto) | 1 |
| [linha-do-tempo](https://integra.arsenalpages.com/componentes/linha-do-tempo) | visto + rolagem | "Nossa história"; um feixe na linha acende cada marco | rolagem | uma passada | não | história REAL da empresa, sem ano inventado | 2 |
| [lista-animada](https://integra.arsenalpages.com/componentes/lista-animada) | visto | notificações falsas ("novo pedido") entram pelo topo | tempo | ~0,4 s, loop | sim | — (atividade inventada) | 0 |
| [medidor-velocimetro](https://integra.arsenalpages.com/componentes/medidor-velocimetro) | visto | ponteiro com mola vai a valor aleatório | tempo | ~2 s, loop | sim | — (dado falso) | 0 |
| [mira-seguidora](https://integra.arsenalpages.com/componentes/mira-seguidora) | visto (mouse) | mira de 4 cantos segue o ponteiro e **gruda no contorno do botão**; encolhe no clique | mouse | por gesto | não | "esquadrejar, marcar o corte" (pedra), "enquadrar" (foto). **[CONDUZ]** como marcador da parte na vista explodida | 2 |
| [modo-festa](https://integra.arsenalpages.com/componentes/modo-festa) | visto (clique) | emojis de fogo saltam do cursor com gravidade | clique | ~1 s | sim | — | 0 |
| [notificacao-sino](https://integra.arsenalpages.com/componentes/notificacao-sino) | visto | sino balança, bolinha pulsa; o clique zera | tempo + clique | loop | sim | — | 0 |
| [orbitas](https://integra.arsenalpages.com/componentes/orbitas) | visto | 6 bolinhas giram em 2 órbitas | tempo | loop | sim | — | 0 |
| [preloader-disco-de-vinil](https://integra.arsenalpages.com/componentes/preloader-disco-de-vinil) | visto (400 ms) | disco gigante e etapas "MASTERIZANDO / PRENSANDO / GIRANDO / TOCAR" acendendo uma a uma; depois a marca | carregar | ~0,8 s, ciclo na demo | se repetir, sim | **etapas = verbos do ofício**: serrando, polindo, conferindo; torrando, moendo, passando | 2 |
| [preloader-mestres-antigos](https://integra.arsenalpages.com/componentes/preloader-mestres-antigos) | visto (400 ms) | a palavra em contorno se enche (60→95→100) dentro de uma greca que gira; botão PULAR; a tela inunda e estátuas sobem | carregar | ~1,6 s, uma vez | não | o nome do cliente se enche com a textura do PRÓPRIO produto | 3 |
| [preloader-palco-poeira-estelar](https://integra.arsenalpages.com/componentes/preloader-palco-poeira-estelar) | visto parcial | estrela e contador, depois palco pontilhado com cortinas e 4 atos | carregar + clique | longo | sim | — (passa de 1,8 s) | 1 |
| [rastro-de-imagem-girando](https://integra.arsenalpages.com/componentes/rastro-de-imagem-girando) | visto (mouse) | cópias da foto seguem o mouse com atraso e giram; sem mouse, passeiam sozinhas | mouse / tempo | contínuo | médio | pilha do mesmo produto = "lote" | 1 |
| [rastro-de-imagem-opaco](https://integra.arsenalpages.com/componentes/rastro-de-imagem-opaco) | visto | mesma família, cópias sólidas, quase imperceptível | mouse | contínuo | médio | idem | 1 |
| [rastro-de-imagem-perspectiva](https://integra.arsenalpages.com/componentes/rastro-de-imagem-perspectiva) | visto | mesma família, cópias inclinadas em 3D | mouse | contínuo | médio | idem | 1 |
| [rastro-de-imagem-translucido](https://integra.arsenalpages.com/componentes/rastro-de-imagem-translucido) | visto | mesma família, cópias cada vez mais transparentes | mouse | contínuo | médio | idem | 1 |
| [repeticao-no-hover-girada](https://integra.arsenalpages.com/componentes/repeticao-no-hover-girada) | visto (hover) | cópias encolhem e giram em túnel espiral | hover | ~0,5 s por gesto | médio | — (esconde o produto no hover) | 1 |
| [repeticao-no-hover-quadrada](https://integra.arsenalpages.com/componentes/repeticao-no-hover-quadrada) | visto (hover) | cópias quadradas se fecham em cascata | hover | ~0,5 s | médio | idem | 1 |
| [repeticao-no-hover-redonda](https://integra.arsenalpages.com/componentes/repeticao-no-hover-redonda) | visto (hover) | a foto redonda encolhe em camadas | hover | ~0,5 s | médio | idem | 1 |
| [revelar-rolagem](https://integra.arsenalpages.com/componentes/revelar-rolagem) | visto + rolagem | título, texto e cartões entram com desfoque e subida, escalonados | entrar na tela | ~0,6 s, uma vez | não | a "descida de respiro" que a casa já tem | 2 |
| [texto-gigante-imagem-zoom](https://integra.arsenalpages.com/componentes/texto-gigante-imagem-zoom) | visto (auto + rolagem) | 2 linhas gigantes correm em sentidos opostos; uma foto cresce até tela cheia perdendo os cantos | rolagem (ou auto) | preso | não, se preso à rolagem | **[CONDUZ]** a foto real do produto cresce até ocupar a tela | 2 |
| [timeline-feixe-rastro](https://integra.arsenalpages.com/componentes/timeline-feixe-rastro) | visto | um feixe desce pela linha e acende 4 etapas | tempo | loop | em loop, sim | etapas reais do atendimento, preso à rolagem | 2 |
| [transicao-tipografia-cinetica](https://integra.arsenalpages.com/componentes/transicao-tipografia-cinetica) | visto (clique) | grade de 4 fotos; no clique, palavras gigantes giram 90° e tomam a tela, e a ficha abre (foto sobe por máscara, título e texto em cascata) | clique | ~1,5 s, voltar desfaz | não | **[CONDUZ]** do catálogo para a ficha sem trocar de página | 2 |
| [zoom-atraves-da-janela](https://integra.arsenalpages.com/componentes/zoom-atraves-da-janela) | visto (auto + rolagem) | moldura com janela cresce até sumir e a foto ocupa a tela | rolagem (ou auto) | preso | não | **[CONDUZ]** entrar pela porta ou vitrine real, ou pela boca da embalagem, até o produto | 2 |

### Efeitos de texto (38)
Na coluna "leitura": ↑ = a frase fica MAIS fácil de ler; ↓ = atrapalha; = = neutro.

| item | visto? | o que faz (verbo) | gatilho | duração / repete | enjoa em 10x? | ofício e verbo / leitura | nota |
|---|---|---|---|---|---|---|---|
| [laco-de-caneta](https://integra.arsenalpages.com/componentes/laco-de-caneta) | visto | laço em elipse aberta se desenha em volta de "OBRIGADO" e fica | entrar na tela | <0,4 s, uma vez | não | "circular": o vendedor marca o preço, o prazo ou o selo. ↑ | 3 |
| [letras-que-rolam](https://integra.arsenalpages.com/componentes/letras-que-rolam) | visto (hover) | cada letra rola por cópias de si e assenta; no hover, só a letra tocada rola de novo | carregar + hover | ~0,5 s por gesto | pouco | menu ou marca: "virar a placa". = (assenta rápido) | 2 |
| [onda-dupla-de-texto](https://integra.arsenalpages.com/componentes/onda-dupla-de-texto) | visto (tempo + rolagem) | 2 colunas de nomes; o do centro acende e a foto do objeto acompanha; as colunas ondulam e chegam a se cruzar | rolagem | contínuo | médio | **[CONDUZ]** índice de linhas, "a fileira para escolher" com a foto real ao lado. ↓ quando as colunas se cruzam | 2 |
| [rabisco-neon-desenhado](https://integra.arsenalpages.com/componentes/rabisco-neon-desenhado) | visto | rabisco neon desenha, segura e apaga | tempo | ~3 s, loop | sim | — (o laço faz melhor). = | 1 |
| [selo-brilhante](https://integra.arsenalpages.com/componentes/selo-brilhante) | visto | pílula com brilho passando e trecho do título em degradê que se move | tempo | loop | sim | — ↓ (degradê roxo baixa o contraste) | 0 |
| [texto-alterna-frases-desfoque](https://integra.arsenalpages.com/componentes/texto-alterna-frases-desfoque) | visto | linha fixa + linha de baixo que troca a cada ~2 s com desfoque | tempo | loop | sim | linhas reais, só com 3 s ou mais por frase. ↓ (some antes de ser lida) | 1 |
| [texto-aurora](https://integra.arsenalpages.com/componentes/texto-aurora) | visto | degradê multicor corre dentro da palavra | tempo | loop | sim | — ↓ (trechos claros perdem contraste) | 0 |
| [texto-brilho-passando](https://integra.arsenalpages.com/componentes/texto-brilho-passando) | visto | faixa branca atravessa o texto cinza | tempo | ~0,7 s, a cada 1,5 s | em loop, sim | o "polir" da casa, uma vez por hover. ↓ (o texto base é cinza) | 2 |
| [texto-camadas-3d](https://integra.arsenalpages.com/componentes/texto-camadas-3d) | visto | pilha de 14 sombras em degradê; entra com fade e para | carregar | parado | não | letreiro retrô. = | 1 |
| [texto-contorno-preenchido](https://integra.arsenalpages.com/componentes/texto-contorno-preenchido) | visto (hover) | a palavra em contorno se enche de cor da esquerda para a direita; ao sair, esvazia | hover | ~0,4 s por gesto | não | "encher": tinta, bebida, tanque. ↓ em repouso (contorno escuro), ↑ cheio | 2 |
| [texto-cromo-metalico](https://integra.arsenalpages.com/componentes/texto-cromo-metalico) | visto | cromo azul-prata espelhado; brilho de tempos em tempos | tempo | loop raro | médio | metal ou inox, com a cor medida. = | 1 |
| [texto-digitando](https://integra.arsenalpages.com/componentes/texto-digitando) | visto | digita, espera, apaga e passa para a próxima frase | tempo | loop | sim | placeholder de busca. ↓ (frase pela metade a maior parte do tempo) | 1 |
| [texto-embaralhado](https://integra.arsenalpages.com/componentes/texto-embaralhado) | visto | a palavra fica embaralhada (símbolos) por segundos e se resolve; alterna frases | tempo | ciclo longo | sim | — ↓ (ilegível a maior parte do ciclo) | 1 |
| [texto-escrito-a-mao](https://integra.arsenalpages.com/componentes/texto-escrito-a-mao) | visto (estado final) | letra de traço único, inclinada; a escrita traço a traço não foi captada | entrar na tela | uma vez | não | assinatura do dono, cardápio do dia: "escrever". = (só maiúsculas, sem acento) | 1 |
| [texto-glitch](https://integra.arsenalpages.com/componentes/texto-glitch) | visto | camadas rosa e ciano deslocadas o tempo todo | tempo | loop | sim | — ↓ | 0 |
| [texto-gradiente-animado](https://integra.arsenalpages.com/componentes/texto-gradiente-animado) | visto | degradê de 5 cores corre pela frase | tempo | loop | sim | — ↓ | 0 |
| [texto-gradiente-cursor](https://integra.arsenalpages.com/componentes/texto-gradiente-cursor) | visto (mouse) | um ponto de cor acompanha o mouse na palavra | mouse | por gesto | pouco | é o "brilhar" que a casa já tem. = | 1 |
| [texto-leitura-progressiva](https://integra.arsenalpages.com/componentes/texto-leitura-progressiva) | visto | cada palavra acende em sequência, no relógio da máquina | tempo | loop | sim | — ↓ (o ritmo não é o do leitor; preferir o `texto-varredura`) | 1 |
| [texto-letras-magneticas](https://integra.arsenalpages.com/componentes/texto-letras-magneticas) | visto (mouse) | as letras fogem do ponteiro e voltam com mola | mouse | por gesto | sim | — ↓↓ (quebra a frase onde a pessoa olha) | 0 |
| [texto-lupa-cursor](https://integra.arsenalpages.com/componentes/texto-lupa-cursor) | visto (mouse) | lente segue o mouse e mostra cópia ampliada e colorida | mouse | por gesto | pouco | em TEXTO ↓; em FOTO serve: lupa no veio, na trama, no grão. **[CONDUZ]** como lupa da parte | 1 |
| [texto-marca-texto](https://integra.arsenalpages.com/componentes/texto-marca-texto) | visto + celular | 3 palavras-chave ganham marca-texto desenhado da esquerda para a direita, uma após a outra | entrar na tela (loop na demo) | ~0,3 s cada | uma vez, não | destacar prazo, preço ou garantia. ↑ | 3 |
| [texto-marquee-gigante](https://integra.arsenalpages.com/componentes/texto-marquee-gigante) | visto | faixa gigante corre sem parar, alternando cheio e contorno | tempo | loop | sim | faixa de respiro com nomes reais de linhas. ↓ (contorno some, frase cortada) | 1 |
| [texto-multiestilo-subindo](https://integra.arsenalpages.com/componentes/texto-multiestilo-subindo) | visto | palavras sobem uma a uma; a palavra-chave entra em outra letra e cor | entrar na tela | ~0,4 s, uma vez | não | a palavra que vende com a cor do produto. ↑ | 3 |
| [texto-neon](https://integra.arsenalpages.com/componentes/texto-neon) | visto | neon rosa; uma letra falha de vez em quando | tempo | loop | sim | — ↓ (piscar cansa) | 0 |
| [texto-ondulado](https://integra.arsenalpages.com/componentes/texto-ondulado) | visto | as letras sobem e descem em onda | tempo | loop | sim | — ↓ | 0 |
| [texto-painel-aeroporto](https://integra.arsenalpages.com/componentes/texto-painel-aeroporto) | visto | placas viram letras aleatórias até assentar ("SAO PAULO") e embaralham de novo | tempo | ~1,3 s por palavra, loop | sim | logística: o destino da carga assentando UMA vez. ↓ em loop | 1 |
| [texto-palavra-por-palavra](https://integra.arsenalpages.com/componentes/texto-palavra-por-palavra) | visto | palavras sobem 10 px com mola, uma depois da outra | entrar na tela | ~0,4 s, uma vez | não | título de qualquer seção de respiro. ↑ | 3 |
| [texto-palavras-giratorias](https://integra.arsenalpages.com/componentes/texto-palavras-giratorias) | visto | uma palavra gira e dá lugar à próxima (cafeterias, advogados...) | tempo | ~0,7 s, loop | sim | — ↓ (rápido demais; e "para todo mundo" dilui a marca) | 1 |
| [texto-palavras-subindo](https://integra.arsenalpages.com/componentes/texto-palavras-subindo) | visto (estado final) | as palavras sobem de dentro de uma máscara | entrar na tela | uma vez | não | editorial. = | 2 |
| [texto-queda-elastica](https://integra.arsenalpages.com/componentes/texto-queda-elastica) | visto | as letras caem, quicam e somem para cair de novo | tempo | loop | sim | — ↓ (frase incompleta metade do tempo) | 0 |
| [texto-reflexo-chao](https://integra.arsenalpages.com/componentes/texto-reflexo-chao) | visto | título com reflexo desbotando embaixo; um brilho passa nas letras e no reflexo | tempo | ~2 s, loop | em loop, sim | marmoraria e porcelanato: o nome refletido no piso polido, brilho uma vez. = | 2 |
| [texto-revelar-letras](https://integra.arsenalpages.com/componentes/texto-revelar-letras) | visto (estado final) | as letras entram com desfoque e subida | entrar na tela | <0,3 s | não | = | 2 |
| [texto-traco-desenhado](https://integra.arsenalpages.com/componentes/texto-traco-desenhado) | visto | o contorno ciano se desenha, enche e apaga | tempo | ~2 s, loop | sim | — ↓ (meio ciclo ilegível) | 1 |
| [texto-transformacao](https://integra.arsenalpages.com/componentes/texto-transformacao) | visto | a palavra derrete e vira a próxima (borrão e limiar) | tempo | ~0,6 s, loop | sim | estado que muda, só junto com a foto. ↓ no meio da troca | 1 |
| [texto-varredura](https://integra.arsenalpages.com/componentes/texto-varredura) | visto (10 passos de rolagem) | as palavras do manifesto acendem conforme a rolagem; as palavras-chave em cor | rolagem | segue o dedo | não | manifesto curto e real. ↑ | 3 |
| [tipografia-cinetica-3d](https://integra.arsenalpages.com/componentes/tipografia-cinetica-3d) | visto parcial | "SEM FIM" repetido sobre um nó 3D que gira; botões trocam a forma | tempo + clique | loop | sim | — ↓ (vira textura) | 1 |
| [titulo-com-tinta-no-cursor](https://integra.arsenalpages.com/componentes/titulo-com-tinta-no-cursor) | visto (mouse) | logotipo gigante; o mouse deixa traços e gotas de tinta | mouse | permanente | médio | gráfica, tatuagem: "pintar". = | 1 |
| [titulo-sombra-relevo](https://integra.arsenalpages.com/componentes/titulo-sombra-relevo) | visto | sombra sólida em degraus de 1 px; parado | — | parado | não | carimbo e relevo, se for da marca. = | 1 |

### Quais efeitos de texto deixam a frase MAIS fácil de ler, e quais atrapalham
- **Ajudam (↑).** Todos assentam em até ~0,6 s e depois ficam parados, ou andam no ritmo do leitor.
  - `texto-marca-texto`, `laco-de-caneta` e `texto-multiestilo-subindo` levam o olho direto à palavra que importa.
  - `texto-varredura` acende as palavras no ritmo da rolagem da própria pessoa.
  - `texto-palavra-por-palavra` assenta em 0,4 s.
  - Contadores (`contador-numeros`, `estatisticas-contadores`, `animacao-contador-rolante`): o número chega e fica.
- **Neutros (=).** `texto-revelar-letras`, `texto-palavras-subindo` e `letras-que-rolam` são bonitos, mas não ajudam a ler. Só não atrapalham porque são rápidos.
- **Atrapalham (↓).** São três defeitos:
  - **A frase fica incompleta parte do tempo:** `texto-digitando`, `texto-embaralhado`, `texto-painel-aeroporto` em loop, `texto-palavras-giratorias`, `texto-alterna-frases-desfoque`, `texto-queda-elastica`, `texto-traco-desenhado` e `texto-transformacao`.
  - **Tremem ou deformam onde se lê:** `texto-letras-magneticas`, `texto-glitch`, `texto-ondulado`, `texto-neon` (letra que falha) e `tipografia-cinetica-3d`.
  - **Baixam o contraste:** `texto-aurora` e `texto-gradiente-animado` (trechos escuros no fundo preto), `texto-brilho-passando` e `texto-lupa-cursor` (texto base cinza), `texto-contorno-preenchido` em repouso, `texto-marquee-gigante` (palavras só em contorno) e `texto-leitura-progressiva` (o ritmo é o da máquina).
- **Regra que sai daqui:** com 1 s de página, a frase está inteira, parada e com contraste cheio. Efeito de texto só na entrada, ou no ritmo da rolagem. Nunca em loop sobre uma frase que vende.

---

## 2. Os melhores do grupo (nota 3)

1. **`preloader-mestres-antigos`**
   - **O print:** a palavra ARCADIA, só em contorno, se enche de baixo para cima enquanto o contador vai a 60, 95 e 100, dentro de uma greca que gira, com "PULAR" embaixo. Aos ~1,4 s a tela inunda de vermelho e estátuas sobem na frente da palavra, que pousa no chão.
   - **Rochas ornamentais:** o nome da marmoraria se enche com a textura da chapa mais vendida. Em vez da greca, um fio de serra gira. Termina a chapa ocupando a tela.
   - **Café:** o nome se enche de café, do fundo para cima, como numa xícara. Termina no grão real em close.
   - **Nos dois:** até 1,8 s, botão Pular e desligado com movimento reduzido.
2. **`texto-varredura`**
   - **O print:** um manifesto de 4 linhas em cinza; a cada passo de rolagem, mais palavras ficam brancas e as palavras-chave ficam laranja, até tudo acender no 3º passo.
   - **Distribuidora de alimentos:** uma frase de compromisso real, tirada do site antigo, com as palavras "prazo" e "rota" na cor da marca.
   - **Clínica:** uma frase de cuidado do próprio site; as palavras-chave são o que o paciente procura ("sem fila", "resultado no dia"), só se for declarado.
3. **`texto-marca-texto`**
   - **O print:** "simples", "rápido" e "bonito" ganham marca-texto amarelo, rosa e verde, desenhado da esquerda para a direita, um depois do outro. No celular a frase quebra bem.
   - **Distribuidora:** marca-texto em uma cor só (a da marca) sobre "entrega em 24 h", só se for declarado.
   - **Café:** sobre "torra da semana".
   - **Nos dois:** uma vez ao entrar, nunca em ciclo.
4. **`laco-de-caneta`**
   - **O print:** "OBRIGADO" ganha uma elipse aberta de caneta, que passa do ponto de partida e fica.
   - **Rochas:** o laço circula "corte sob medida" ou o prazo, como o vendedor faz no orçamento de papel.
   - **Clínica:** circula "atende convênio", só se for declarado.
5. **`texto-multiestilo-subindo`**
   - **O print:** "Uma rede de artistas unidos pela *paixão* e pela vontade de criar." Cada palavra sobe; "paixão" entra em serifa itálica rosa.
   - **Café:** a palavra da origem ("Cerrado") em itálico e na cor do grão torrado.
   - **Indústria:** a palavra do material em outra letra e na cor medida dele.
6. **`contador-numeros`, `estatisticas-contadores` e `animacao-contador-rolante` (uma família; escolher UM por site)**
   - **O print:** "+12.480 · 98% · R$ 3,2 mi · 4,9/5". Os dígitos giram como um painel mecânico e param em ~0,7 s.
   - **No celular:** a grade 2×2 aperta; "R$ 3,2 mi" encosta em "4,9/5". Precisa de respiro.
   - **Rochas:** "anos de mercado" e "metros quadrados entregues", só se forem declarados.
   - **Distribuidora:** "cidades atendidas" e "itens no catálogo".
7. **`texto-palavra-por-palavra`**
   - **O print:** "Conquiste o público com vídeos impressionantes" assenta palavra por palavra em 0,4 s.
   - **Qualquer cliente:** é o título padrão dos trechos de respiro. Na clínica, o nome da especialidade; no café, o nome do blend.

---

## 3. O que levar para a skill

1. **Regra de vontade de comprar e receita técnica: "o carregador é o produto".**
   - A abertura enche o nome do cliente com a textura do próprio produto (chapa, café, tecido).
   - As etapas que acendem são os verbos do ofício: serrando, polindo, conferindo; torrando, moendo, passando.
   - Até 1,8 s, com botão Pular.
   - De onde veio: `preloader-mestres-antigos` e `preloader-disco-de-vinil`.
2. **Verbo de toque novo: "esquadrejar".**
   - No hover, quatro cantos finos grudam no contorno do botão ou da foto, como um esquadro marcando o corte. O cursor não é trocado.
   - Serve à pedra, à marcenaria e à fotografia.
   - Variante para líquidos e tintas: "encher". A palavra em contorno se enche da cor do produto, uma vez por gesto.
   - De onde veio: `mira-seguidora` e `texto-contorno-preenchido`.
3. **Regra de dose contra o enjoo, para o texto:**
   - com 1 s de página, a frase está inteira, parada e com contraste cheio;
   - efeito de texto só na entrada ou no ritmo da rolagem;
   - nunca em loop numa frase que vende.
   - Ficam fora da skill: digitando, embaralhado, palavras giratórias, painel de aeroporto em loop, queda elástica, letras magnéticas, glitch, neon que pisca, onda, aurora e degradê correndo.
   - De onde veio: os 38 efeitos de texto (seção acima).
4. **Forma de descer nova: "leitura guiada".**
   - Um manifesto curto e real fica preso por no máximo 1 tela; as palavras acendem com a rolagem, e as palavras-chave ganham a cor do produto.
   - Conta como trecho preso na alternância da regra 8.
   - De onde veio: `texto-varredura`; e `texto-leitura-progressiva`, como contraexemplo de ritmo.
5. **Forma de descer nova [CONDUZ]: "entrar no produto".**
   - Preso à rolagem, uma moldura (a porta da loja, a boca da embalagem, a janela do showroom) cresce até a foto real ocupar a tela. Ou uma miniatura da foto cresce até tela cheia, entre duas linhas gigantes com o nome da linha.
   - De onde veio: `zoom-atraves-da-janela` e `texto-gigante-imagem-zoom`.
6. **Forma de descer nova [CONDUZ]: "um objeto só, em órbita".**
   - O mesmo recorte do produto real atravessa as seções: encolhe, gira e muda de lado, e o texto se rearruma em volta dele a cada quadro.
   - De onde veio: `especime-tipografico-lycoris`.
7. **Regra de vontade de comprar: um destaque por bloco.**
   - Marca-texto, laço de caneta ou palavra em outra letra, e só um por bloco, sempre sobre preço, prazo, garantia ou origem declarados.
   - De onde veio: `texto-marca-texto`, `laco-de-caneta` e `texto-multiestilo-subindo`.
8. **Receita técnica:**
   - Todo efeito de cursor desenha só nos vazios (nunca sobre texto, foto ou botão) e só liga em tela com mouse. De onde veio: `cursor-campo-de-caracteres`.
   - No celular, os números grandes em grade 2×2 precisam de respiro entre as colunas. De onde veio: `contador-numeros` no tamanho Celular.

---

## Serve ao produto que conduz a descida
Estes são os itens marcados [CONDUZ]. Para cada um, a montagem com a foto REAL. Não vale desenho nem produto inventado. Uma cena gerada por IA só serve como ambiente, nunca no lugar do produto.

- **`especime-tipografico-lycoris`: objeto que viaja entre seções.**
  - Recorte o produto real em PNG sem fundo (a chapa, a lata, o saco de café) e deixe-o fixo num palco sticky.
  - Cada seção tem um estado do recorte: posição, escala e rotação (inteiro, de lado, pequeno no canto). A rolagem interpola entre eles, e o texto da seção se arruma em volta.
  - No celular, no máximo 2 telas presas.
- **`transicao-tipografia-cinetica`: do catálogo para a ficha.**
  - Uma grade com as fotos reais dos produtos. No clique, o nome da linha cresce, gira e cobre a tela; a foto do produto escolhido sobe por máscara e a ficha (medida, acabamento, uso) entra em cascata.
  - "Voltar" desfaz tudo. Isso dá a "fileira para escolher" antes e o "inteiro com legenda" depois.
- **`zoom-atraves-da-janela` e `texto-gigante-imagem-zoom`: entrar no produto.**
  - Moldura com recorte (máscara CSS) na forma da porta da loja, da vitrine ou da boca do pacote, sobre a foto real em alta.
  - A rolagem cresce a janela até a foto ocupar a tela. As linhas gigantes, se houver, usam o nome real da linha e não carregam mensagem.
- **`onda-dupla-de-texto`: a fileira para escolher.**
  - Duas colunas com os nomes reais das linhas ou variedades. O nome que passa pelo centro acende, e o recorte real daquele produto troca ao lado.
  - Tirar o cruzamento das colunas, que embaralha a leitura.
- **`mira-seguidora`, `animacao-linha-desenhada` e `laco-de-caneta`: legenda da vista explodida.**
  - Na foto do produto aberto (as camadas do sanduíche, as peças do kit, o corte da chapa), quatro cantos grudam na parte apontada.
  - Um traço se desenha dali até a legenda, uma vez, e o laço circula o nome da parte.
- **`texto-lupa-cursor`: lupa sobre a foto (não sobre texto).**
  - Duas camadas da mesma foto real, e a de cima ampliada sob a lente. Serve ao veio da pedra, à trama do tecido e ao grão do café.
- **`cartoes-no-feixe-de-codigo`: troca de estado ao cruzar a linha.**
  - Fotos reais do mesmo produto em dois estados (bloco bruto e chapa polida; grão cru e grão torrado), só se a empresa mostrar os dois.
  - Ao arrastar, quem cruza a linha central muda de foto. Sem rolar sozinho.
- **`animacao-revelar-cortina`: cortina entre seções.**
  - Duas metades com a textura real do material (meia chapa de cada lado, ou o papel da embalagem) se abrem uma vez e revelam a seção seguinte.
- **`feixe-conector`: rota real.**
  - Um pulso sai do endereço real da empresa e chega às cidades atendidas declaradas, uma vez, ao entrar.

Nenhum item deste grupo faz fundo que muda de cor com a variante nem borda de papel rasgado. Isso fica para outros grupos.

---

## 4. Não serve, e por quê
- **Loop decorativo sem produto:** `animacao-bolhas-subindo`, `animacao-engrenagens`, `animacao-flutuar`, `animacao-ondas-sonoras`, `animacao-pulso-radar`, `animacao-relogio-analogico` e `orbitas`. São desenho no lugar do produto e repetem para sempre.
- **Cara de SaaS ou "template de IA":**
  - `borda-eletrica`, `borda-feixe` e `ilha-dinamica` (imita o iPhone);
  - `estrela-estoura-clique` e `modo-festa` (emoji);
  - `notificacao-sino`, mais `selo-brilhante`, `texto-aurora` e `texto-gradiente-animado`, com degradê roxo, rosa e azul que não vem do produto.
- **Dado ou atividade inventados:** `lista-animada` (pedidos falsos) e `medidor-velocimetro` (valor aleatório). Ferem a regra 4: nunca inventar.
- **Atrapalham a leitura:** `texto-letras-magneticas`, `texto-glitch`, `texto-neon`, `texto-ondulado` e `texto-queda-elastica`.
- **Escondem o produto no hover:** a família `repeticao-no-hover-*` (o produto vira túnel ou encolhe) e, em parte, `imagem-torcao-cursor`, que deforma a foto real.
- **Longos demais para abertura:** `preloader-palco-poeira-estelar` (4 atos, passa de 1,8 s) e `contagem-cinetica`.
