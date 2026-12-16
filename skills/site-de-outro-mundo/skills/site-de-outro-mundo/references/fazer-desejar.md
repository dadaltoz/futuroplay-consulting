# Fazer a pessoa querer: o padrão dos sites caros

Leia antes dos três conceitos e de novo antes da conferência.

## A regra de ouro: o site tem que fazer a pessoa QUERER
O site não é bonito por ser bonito. Quem abre tem que desejar o produto em 3 segundos.
- **Comida:** água na boca.
- **Imóvel:** se ver morando lá.
- **Indústria:** confiar na precisão.
- **Consultoria:** enxergar o resultado.
- **Clínica:** sentir alívio.

Para cada cliente, escreva numa frase **qual é o desejo** e **qual cena desperta esse desejo**. Essa cena é a abertura do site.

O que deixa um site amador, e por isso está proibido:
- **Produto genérico:** desenho, 3D de código ou banco de imagem no lugar do produto real. Se o cliente tem foto boa, use. Se não tem, gere no Higgsfield uma versão realista, igual ao produto dele, e marque como "imagem ilustrativa, trocar pela foto real" na lista de pendências.
- **Layout de template:** cartões iguais em grade, fundo chapado, a mesma seção repetida.
- **Animação que não tem a ver com o negócio.** Toda animação conta algo do produto.
- **Texto vazio de propaganda.** Use palavras concretas do que a pessoa vê, sente e ganha.

## Como usar o Higgsfield
- **Dirija como diretor de fotografia, nunca com pedido vago.** Pedido vago dá vídeo genérico. Diga:
  - o que acontece na cena;
  - a lente (macro, 35 mm, aérea);
  - o movimento de câmera;
  - a luz (dura lateral, contraluz, hora dourada);
  - o fundo;
  - a velocidade (câmera lenta);
  - o detalhe que dá desejo (vapor, brilho, textura, gente usando).
- **Uma sessão de fotos só.** Mesma luz, mesmo fundo e mesma paleta em todas as peças do site.
- **Peças típicas:**
  - vídeo de abertura em loop de 6 a 8 s;
  - vídeo de "montagem" ou "revelação" para a rolagem controlar;
  - uma foto por produto principal;
  - duas ou três fotos de ambiente ou de uso;
  - versão vertical e leve para o celular.
- **Pode gerar sem esperar o meu ok,** escolhendo pelo custo-benefício (seção "Efeito: código ou Nim?"). Na entrega, me diga a lista do que gerou e os créditos gastos.
- **Confira cada peça olhando.** Mão, texto ou logo deformado, produto diferente do real, cara de IA: refaça.

## A técnica dos sites caros
- **Rolagem que controla o vídeo:**
  - extraia o vídeo em até 120 quadros `.webp` por capítulo (metade da resolução no celular) com ffmpeg e desenhe num `<canvas>`, controlado pelo GSAP ScrollTrigger. Carregue do grosso para o fino (receita 24): a demo de café com 365 quadros pesou 18 MB e levou 4,1 s para abrir no celular;
  - no celular, ligue os quadros à altura total da página e pré-carregue os quadros, senão o toque passa voando pelo vídeo.
- **Acabamento de cinema, sem exagero:** granulação de filme, vinheta e partículas leves, só quando combinarem com a marca.
- **Comece pela interação de um site de referência, não por um tema visual.** Pesquise antes:
  - Awwwards, Godly, One Page Love;
  - os líderes do segmento no mundo;
  - os concorrentes da região.
- **Ordem do pedido para você mesmo:** propósito → interação-assinatura → peças a gerar → sistema visual (cores medidas da marca, tipografia, espaçamento).
- **A primeira versão é rascunho.** Confira e melhore em rodadas antes de me mostrar.
- **O que um site de vitrine não resolve sozinho:** pagamento, agendamento, login, formulário ligado a sistema. Liste como pendência e não finja que funciona.

## Acabamento premium: o que separa o site caro do site de template
O que o Lucas quer é a sensação de marca internacional cara: cada detalhe tem luz, peso e matéria. Isso se decide nos mínimos detalhes, não no layout.

**A peça-assinatura (o produto que a pessoa monta, escolhe ou mexe):**
- **É imagem ou vídeo realista, nunca desenho.** Gere no Nim ou no Higgsfield cada estado da peça com a mesma luz, a mesma lente e o mesmo fundo: o copo vazio, cada bola separada com fundo transparente, o copo cheio. Monte por camadas sobre essas imagens, não com círculos de CSS.
- **Peso e contato:** toda peça que pousa tem sombra de contato macia embaixo, afunda um pouco no que está por baixo e assenta com um quique curto. Nada flutua solto.
- **Luz coerente:** a luz vem do mesmo lado em todas as peças, com brilho na parte de cima e sombra própria embaixo. Peças geradas em sessões diferentes não combinam: gere todas na mesma rodada.
- **Variedade real:** cada sabor, cada produto com a própria imagem. Nunca a mesma foto recortada em vários lugares.
- **Matéria viva:** o que é líquido respinga, o que é gelado sua e solta névoa fria, o que é quente solta vapor, o que é cremoso escorre. Em bebida, a água pulando realista, as gotas no vidro e as bolhas subindo são o que faz parecer comercial de TV.
- **A matéria ganha um capítulo inteiro** (receita 31): entre duas seções de produto, um close macro em tela cheia, preso à rolagem, com legenda de processo. É a diferença entre o 8 e o 10 da Fioretto. Efeito pequeno por cima da peça (receita 10) não substitui o capítulo.
- **Teste literal, antes de gerar qualquer cena:** "a cena mostra X; o assunto do site é X". Se os dois X não forem o mesmo substantivo, recuse. Tinta escorrendo não é calda; fumaça colorida não é vapor de café.
- **O fundo do vídeo é o fundo da seção onde ele vai pousar.** Escreva no pedido o hex da seção. Cena escura numa página clara parece um buraco na página; se não der para casar, faça uma janela emoldurada de propósito.
- **Loop sem emenda:** vaivém só para matéria simétrica (vapor, névoa, brilho); para calda, respingo e água, a emenda cruzada (receita 31). O loop que pula a cada 6 s é o defeito que mais entrega vídeo gerado.

**Como chegar lá (escolha pelo segmento):**
- **Vídeo gerado controlado pela rolagem ou pelo clique:** o respingo, a queda e a calda escorrendo são vídeos curtos de 3 a 6 s, gerados com câmera lenta e fundo liso, fatiados em quadros (receita 10 de `receitas-tecnicas.md`).
- **Vídeo com fundo transparente** (WebM com transparência ou quadros PNG/WebP com alfa) para o efeito cair por cima da página sem caixa em volta.
- **Partículas e líquido em canvas ou WebGL** só para o detalhe fino (gotas, névoa, brilho, bolhas), por cima da imagem real, nunca no lugar dela.
- **Microdetalhes em tudo que se toca:** botão que afunda com sombra, cursor que reage ao produto (só com mouse de verdade), transição com desfoque de movimento, som opcional (desligado até a pessoa ligar).
- **A marca nos cantos que ninguém lembra:** cor da seleção de texto (`::selection`), cursor de digitação (`caret-color`), barra de rolagem e anel de foco nas cores da marca; números e preços com `tabular-nums`.
- **Tudo que se mexe sozinho por mais de 5 segundos** (inclusive o vídeo de abertura em loop) tem botão de pausa, e para quando sai da tela ou a aba fica escondida.

**Antes de gerar, escreva a lista de estados da peça.** Exemplo, para o copinho: copo vazio em três quartos, 38 bolas soltas com alfa vistas de cima e de lado, respingo de calda, copo cheio de frente.

## Efeito: código ou Nim? Escolha pelo custo-benefício
O Lucas autorizou: **decida sozinho** entre fazer em código ou gerar no Nim, sempre pelo melhor custo-benefício, e diga na entrega quantos créditos gastou e em quê. Não precisa esperar o ok para cada geração.

**Faça em código (custo zero) tudo o que o código faz parecer real:**
- sombra de contato, sombra própria, brilho de luz por cima, reflexo;
- achatar, quicar, assentar, empilhar com sobreposição e giro leve;
- gotas de condensação, bolhas subindo, névoa, vapor, faíscas, granulação, desfoque de movimento (canvas ou WebGL por cima da imagem real);
- reação ao cursor, ao toque e à rolagem.

**Gere no Nim só o que o código não faz parecer real:**
- **Imagem** (o mais barato): o produto, cada estado da peça e os recortes com fundo liso para tirar. **Junte vários numa geração só** e recorte depois: na Fioretto, 3 imagens de vitrine viraram 36 cubas. Mesma rodada, mesma luz.
- **Vídeo** (o mais caro): só o momento de maior impacto, de 3 a 6 s, em que a matéria se mexe (o respingo, a calda escorrendo, a água pulando). Um vídeo bom, reaproveitado em várias peças, vale mais que vários medianos.
- Consulte o preço no `models_explore` e o saldo no `get_credit_balance` antes. Comece na resolução menor que fica nítida no tamanho em que a peça aparece; não pague 4K para mostrar com 600 px.
- Confira cada geração olhando (skill de conferência do Nim). Gerou mal: corrija o pedido e gere de novo uma vez; se errar de novo, troque por código e anote como pendência.

**A conta que decide:** o efeito aparece na peça-assinatura ou na abertura? Vale crédito. Aparece em detalhe de seção? Faça em código.

## Fotos sempre em HD (regra do Lucas: "HD ultra 4K bonito")
Toda foto que aparece grande no site novo tem de estar nítida numa tela 4K. Foto do site antigo quase sempre vem pequena (de 500 a 1.900 px), e esticar no navegador é reprovado. O caminho:
1. **Separe o que vai aparecer grande:** tela cheia, palco de produto, cabeçalho de aba. Miniatura de loja (72 px) não precisa.
2. **Amplie no Nim com o `upscale_image` (SeedVR2):** de 4× para embalagem e de 2× para foto, até chegar perto de 3.840 px no lado maior. Custo medido na Camocim: cerca de 3 créditos por embalagem (4×) e de 4 a 6 por foto (2×). Confira o saldo antes com `get_credit_balance`.
3. **Mínimo de 512 px por lado na entrada.** Se a embalagem tem 500 × 630, ponha uma borda branca até 520 × 648 antes de mandar.
4. **Envio:** `media_upload` dá o endereço de envio; um mesmo endereço serve para vários arquivos (`curl -F file=@...`). O host `mcp.nim.video` precisa estar liberado na rede do ambiente.
5. **Confira a 200%:** a letra grande e o logo do rótulo têm de sair iguais ao original. A letra miúda pode embaralhar; se embaralhou, mostre a peça menor ou corte essa parte. Nunca use a IA para "consertar" rótulo.
6. **Gere os tamanhos para o site** (640, 1.280, 1.920 e 3.840 de largura em webp, nunca maior que o arquivo ampliado) e guarde as medidas num `medidas.json`, para o `srcset` escolher o arquivo certo em cada tela.
7. **Registre:** cada foto ampliada entra na lista das peças ilustrativas da entrega ("ampliada por IA a partir da foto do site; pedir o original em alta").

Sem crédito no Nim: avise o Lucas, use a foto no tamanho em que ela fica nítida (nunca esticada) e peça o original à empresa.

## Sem crédito no Nim: o Lucas gera as fotos no ChatGPT
Antes de gerar, some o custo de todas as peças (`models_explore`) e compare com o saldo (`get_credit_balance`). Se não der, ou se o Nim não estiver conectado, **não troque a foto por desenho e não pare o projeto.** Escreva o arquivo `projetos/<empresa>/pedido-de-fotos.md` e mande ao Lucas. Ele gera no ChatGPT e devolve as imagens na conversa.

O arquivo tem:
1. **Uma instrução de abertura**, para colar primeiro e uma vez só: "Vou te pedir N imagens para o site da [empresa]. Todas precisam parecer da mesma sessão de fotos: mesma luz, mesma lente, mesmo fundo e mesma paleta. Gere uma por vez, na ordem, nesta mesma conversa." Manter tudo numa conversa só é o que segura a luz igual entre as fotos.
2. **Um bloco por imagem, pronto para colar**, com:
   - o **nome do arquivo** que ele deve usar ao salvar (`03-calda-fundo-cacau.png`);
   - o **formato** (`16:9`, `4:3`, `1:1` ou `9:16`) e onde a imagem entra no site;
   - o **pedido em inglês**, escrito como diretor de fotografia: o que aparece, a lente, o ângulo da câmera, a luz e de que lado ela vem, o fundo **com o hex** da seção onde a foto vai pousar (ou "transparent background" para peça recortada), a textura que dá vontade e o que **não** pode aparecer (texto, logo, mão deformada, rótulo inventado).
3. **Uma lista de conferência**, para ele olhar antes de mandar: luz do mesmo lado em todas, nada de texto ou logo inventado, produto parecido com o real.
4. **Como devolver:** anexar as imagens aqui na conversa, com o nome do arquivo de cada uma.

Regras que valem igual ao Nim:
- Nunca pedir a embalagem, o rótulo ou o logo da marca para a IA desenhar. Isso vem de foto da empresa.
- Ao receber, **olhe cada imagem**. Confira a borda do recorte ampliando a 200%, o tamanho real e a luz. Se alguma reprovar, mande de volta só o bloco dela corrigido, dizendo o que mudou.
- Guarde os originais em `projetos/<empresa>/brutos/chatgpt/` e marque cada uma como "ilustrativa, gerada no ChatGPT" na lista de peças da entrega.
- Vídeo (calda, respingo) o ChatGPT não entrega com a mesma confiança: peça a foto do instante mais bonito e faça o movimento em código (receitas 10, 11 e 33), ou deixe o capítulo de matéria como pendência.

## Conferência antes de me mostrar
1. Prints no computador (1440 px) e no celular (390 px) de cada aba. **Olhe os prints.**
2. **Teste dos 3 segundos:** olhando só o print da abertura, dá vontade? Se não, refaça a abertura.
3. **Teste do zoom:** amplie a 200% o print da peça-assinatura no meio do gesto. Se parecer adesivo, recorte, ícone ou desenho, refaça.
4. **Teste da troca de logo:** se eu trocar o logo, o site serve para o concorrente? Se sim, ainda está genérico.
5. Lighthouse no celular: desempenho, acessibilidade e SEO.
6. Todos os links e botões testados (`scripts/testar_links.py`) e antes e depois (`scripts/antes_depois.py`).
7. Nada inventado: número, preço, prêmio e depoimento só com fonte. O que falta vira pendência.
