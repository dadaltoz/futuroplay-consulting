# Varredura: o código das quatro demos premium da Profitize (Torra, Grau, Prado, Fermento) e da home

Data: 15/12/2026. Frente: ler o código, medir e filmar o movimento. A pesquisa anterior (prints `pc 1-8`/`cel 1-4` em `pesquisa-diaria/profitize-br/` e as notas em `pesquisa-diaria/2026-12-15-profitize.md`) já registrou o que se vê: a palavra gigante com a peça por cima, uma tela por produto, a mídia dentro da frase, a troca de matéria e o par tipográfico. Aqui fica **como isso é feito**: os números, as curvas, a carga e o que acontece no celular e no movimento reduzido. Também ficam as mecânicas que só aparecem rolando e que os prints parados não mostravam.

Pastas:
- arquivos baixados (sem mexer): `/tmp/claude-0/s/445550524274/scratchpad/varredura/demos-downloads/`;
- os mesmos bundles formatados para leitura: `/tmp/claude-0/s/445550524274/scratchpad/varredura/demos-legivel/`;
- scripts: `/tmp/claude-0/s/445550524274/scratchpad/varredura/scripts/medir_demos.py` e `/tmp/claude-0/s/445550524274/scratchpad/varredura/scripts/sequencia_demos.py`;
- medição completa, com cada recurso baixado: `/tmp/claude-0/s/445550524274/scratchpad/varredura/demos-medicao.json`;
- prints a cada 300 ms: `/tmp/claude-0/s/445550524274/scratchpad/varredura/demos/seq-<site>-<pc|cel|pcred>/NNN.jpg`, montados em folhas de contato `/tmp/claude-0/s/445550524274/scratchpad/varredura/demos/<site>-<dev>-folha-N.jpg`.

---

## 1. Inventário do que foi aberto

| # | Link | O que foi aberto | Situação |
|---|---|---|---|
| 1 | https://torra-demo.vercel.app | HTML, `index-DowEM1fW.js` (173 KB), `index-B84jf4lP.css` (31 KB), `/frames/filme/manifest.json`, 3 quadros de amostra e 6 imagens | aberto e lido; medido no pc e no cel; sequência pc (80 prints) |
| 2 | https://grau-demo.vercel.app | HTML, `index-k_6BdzwW.js` (749 KB, com three.js r186 e os shaders), `index-Bqh6Vzhr.css` (21 KB), 9 imagens e 4 fontes | aberto e lido; medido; sequência pc (80 prints). No Playwright o WebGL roda em placa de software e fica lento, mas renderiza. |
| 3 | https://prado-demo.vercel.app | HTML (37 KB), `index-BWen2XjN.js` (37 KB), `index-DNbPOGIY.css` (61 KB) e 19 imagens | aberto e lido; medido; sequência pc (32 prints) |
| 4 | https://fermento-demo.vercel.app | HTML, `index-ByRzbMc6.js` (172 KB), `index--pyNqtJO.css` (25 KB), 15 imagens e 9 fontes | aberto e lido; medido; sequências pc (64), cel (56) e pc com movimento reduzido (16) |
| 5 | https://profitize.com.br/ (seção #projetos) | HTML (92 KB), 5 scripts Astro, o módulo `gravura.CLWPzu_Q.js` e o `preload-helper` | aberto e lido; medido; sequência pc a partir de #projetos (32 prints). Os chunks `anima.*.js` e `ajuste.*.js` só carregam com `?anima`/`?ajuste` na URL e não foram baixados (são painéis internos de ajuste). |

Fora do escopo: os pedidos a commerce.receptive.media, googletagmanager, facebook, clerk.aitmpl.com e cdn.simpleicons.org recusados pelo proxy vieram de outras abas e agentes, não destas páginas.

## 2. Bibliotecas e versões (lidas no bundle)

| Demo | Stack | Rolagem | Animação | 3D/canvas | Outros |
|---|---|---|---|---|---|
| Torra | Vite, JS puro | Lenis 1.3.26 (`lerp: .1`), passos próprios por intenção da roda | GSAP 3.15.0 + ScrollTrigger + CustomEase | canvas 2D com sequência de quadros | fontes pelo npm (`@fontsource-variable/geist`, `geist-mono`, `playfair-display`) |
| Grau | Vite, JS puro | Lenis 1.3.x (`lerp: .065`, `wheelMultiplier: .8`) + **lenis/snap** (`proximity`, 30%, 0,9 s) | GSAP 3.15.0 + ScrollTrigger + CustomEase | **three.js r186**, shaders próprios (refração da lente, desfoque em pirâmide, exposição) | fonte "Optician Sans" (a fonte de tabela de exame de vista) só no carregamento |
| Prado | Vite, JS puro | Lenis 1.3.27 (`autoRaf`, `anchors`) | **sem GSAP**: `IntersectionObserver` + um laço de `requestAnimationFrame` que para sozinho quando tudo assenta | não | Newsreader e Geist pelo npm |
| Fermento | Vite, JS puro | Lenis 1.3.26 (`lerp: .1`, `touchMultiplier: 1.4`) | GSAP 3.15.0 + ScrollTrigger + Observer + CustomEase | não (só um canvas para medir texto) | fontes Fontshare servidas da própria pasta (Clash Display, Gambetta, Cabinet Grotesk) |
| Home profitize | Astro | Lenis 1.3.27, **desligado no toque** (`(hover: none) and (pointer: coarse)`) | CSS + IO, contador próprio | WebGL2 puro (gravura com lupa) com teste de placa de software | painel `?ajuste` / `?anima` com controles deslizantes para afinar o movimento ao vivo |

Ninguém usa Framer Motion, Splitting, SplitText, Barba, Swup, View Transitions ou marquee. A divisão de texto é própria (quebra nas `<br>` ou por letra). As quatro demos são de página única: a "troca de página" acontece dentro do filme, por `lenis.scrollTo` com duração ou pelo pulo com desfoque da Grau.

## 3. Medição (Playwright, deviceScaleFactor 1; pc 1440 × 900, cel 390 × 844)
LCP e CLS da carga foram medidos 6 s depois do `load`, antes de rolar. O peso total foi medido depois de rolar a página inteira.

| Demo | Disp. | LCP | Elemento do LCP | CLS carga | CLS depois de rolar | Peso na carga | Peso total | Altura (telas) |
|---|---|---|---|---|---|---|---|---|
| Torra | pc | 0,78 s | img da loja | 0,012 | **3,98** (pin + quadros) | 9,5 MB / 201 req. | **19,7 MB** / 394 req. | 20,8 |
| Torra | cel | **4,1 s** | a palavra "Torra" (só aparece depois da abertura) | 0 | 0,003 | 8,8 MB | **18,8 MB** | 20,1 |
| Grau | pc | 0,74 s | "20/20" | 0 | 0 | 3,0 MB | 3,0 MB (737 KB de JS) | 32,4 |
| Grau | cel | 0,75 s | "20/20" | 0 | 0 | 3,0 MB | 3,0 MB | 32,4 |
| Prado | pc | 0,67 s | colinas 1600 | 0,002 | 0,002 | 3,0 MB | 3,1 MB | 6,8 |
| Prado | cel | 0,49 s | colinas versão celular | 0 | 0 | 2,0 MB | 2,2 MB | 7,8 |
| Fermento | pc | 0,90 s | a pizza (preload + fetchpriority) | 0,001 | 0,13 | 4,0 MB | 4,0 MB | 14,9 |
| Fermento | cel | 0,86 s | a pizza | 0,001 | 0,15 | 4,0 MB | 4,0 MB | 14,6 |
| Profitize | pc | 0,50 s | mão (gravura) 800 | 0,017 | 0,017 | 0,36 MB | 1,2 MB | 7,6 |
| Profitize | cel | 0,55 s | mão 480 | 0 | 0 | 0,32 MB | 1,2 MB | 7,8 |

Leitura:
- **O CLS "depois de rolar" das páginas com pin é artefato.** O pin e os `transform` contam como deslocamento sem entrada recente. Confirma a correção do `conferir.py` de 15/12: o CLS se mede antes de rolar.
- **A Torra estoura o peso** com 365 quadros WebP 1280 × 720 (17,9 MB pelo manifest), os mesmos no celular. O LCP de 4,1 s no celular vem da abertura, que espera 1 em cada 8 quadros antes de mostrar a palavra. É o anti-exemplo do nosso limite de 3 MB: a técnica de carga é boa (receita 24), o tamanho não.
- **A Fermento carrega tudo de uma vez (4 MB):** as 5 pizzas de 436 a 525 KB são decodificadas antes de abrir. Isso faz a troca de sabor nunca piscar, mas cada pizza poderia ter metade do peso.
- **A Prado é a mais disciplinada:** imagem própria para o celular (retrato 1024 × 1536) e LCP de 0,49 s.

## 4. Imagens, vídeo e fontes

**Formato:** 100% WebP. Não há AVIF, não há MP4 e não há `<video>`. O "vídeo" da Torra é sequência de quadros WebP num `canvas`. A Grau não tem vídeo: é WebGL.

| Demo | Imagens (tamanho) |
|---|---|
| Torra | quadros 24 a 50 KB (média 49 KB); cardápio 38 a 55 KB; loja 145 KB; pacote 82 KB |
| Grau | lentes 231 a 414 KB; praia 369 KB; textura tartaruga 158 KB; os "7 dias" 101 a 159 KB |
| Prado | céu 429 KB / 1600 = 246 KB / celular 252 KB; colinas 375 / 213 / 350 KB; pessoas 44 a 93 KB; sombra de folhas 124 KB |
| Fermento | pizzas 436 a 525 KB; forno 174 KB; massa 193 KB; kraft 120 KB; caixa 119 KB; gravura do rodapé 607 KB; **rasgo do papel em 4 tiras de 2 a 22 KB**; grão 8 KB |
| Profitize | mãos em gravura 480/800/1448; prints das demos 800/1200/2400 com `srcset` |

**Fontes, com nome e pesos (todas woff2 da própria pasta, nenhuma do Google Fonts):**
- Torra: Geist Variable 100–900 (texto, 560 nos títulos), Playfair Display Variable *itálico* 400–900 (a palavra que canta: "Café", nomes dos lotes) e Geist Mono Variable (etiquetas).
- Grau: Satoshi 400/500/700/900 (tudo; o 900 no "Tudo em foco") e Optician Sans (a fonte das tabelas de exame) só no "20/200 → 20/20" do carregamento.
- Prado: Newsreader Variable 200–800 normal e *itálico* ("cada real") e Geist.
- Fermento: Clash Display 600/700 (a palavra gigante, "48 h", "90 segundos"), Gambetta *itálico* 400/500/600 (os nomes dos sabores) e Cabinet Grotesk 400/500/700/800 (texto e botões). As três são da Fontshare (licença gratuita para uso comercial).
- Home: Geist e "Apoteose Mono".

## 5. Como cada coisa é feita (lido no código e visto nas sequências)

### 5.1 Troca de material e de cor entre seções
- **Fermento: um palco só.** O comentário no HTML diz: "um pin só, do hero ao card de pedido. A pizza atravessa todas as cenas." É uma seção presa de 13,5 telas, com um relógio de cenas (`rise 0-1`, `cut .95`, `menu 1.9`, passos 1,9/2,65/3,4/4,15/4,9, `toDark 5.95-6.45`, `ovenIn 6.1-6.95`, `massa 8.7-9.65`, `kraft 9.67-10.2`, `drop 10.3`, `lid 10.7`, `card 11.15`). O fundo não troca: **interpola uma rampa de 4 cores** (creme 240,232,219 → tostado 214,158,96 → marrom 104,44,16 → quase preto 18,11,8). Uma **janela com `clip-path: inset(... round rx / ry)`** muda de forma: arco do forno → cartão de cantos 18-30 px → caixa de 8 px. Dentro dela, as camadas (forno aceso, miolo da massa, kraft, fundo da caixa) sobem com `translateY(100% → 0)`. Prova: `demos/fermento-pc-folha-3.jpg` (9,6 s a 14,1 s).
- **Torra: cada seção chega com o topo em arco** (`clip-path: inset(0 round 50% 50% 0 0 / 30vh 30vh 0 0)` → reto; 18 vh no celular) e traz outra cor de matéria: preto do cinema → creme do cardápio → verde-escuro do cafezal → kraft da torra → creme da loja → preto da compra. O menu troca de tema pelo `data-theme` da seção. Prova: `demos/torra-pc-folha-3.jpg` e `demos/torra-pc-folha-4.jpg`.
- **Fermento: borda de papel rasgado** entre o cartão de pedido e o rodapé. São 3 imagens repetidas (máscara da forma, luz da fibra, sombra) mais grão em `soft-light`, e o mesmo rasgo em 14 px vira o sublinhado dos links. Prova: `demos/fermento-pc-folha-4.jpg` (15,0 s).
- **Grau:** o fundo é a própria cena WebGL. O preto vira o papel (#f6f3ec) por `lerp` quando chega a praia.

### 5.2 Mídia dentro da frase
- Torra: `<span class="hero__thumb">` de **1,46 em × 0,82 em** dentro do `h1`. O tamanho em `em` acompanha a fonte. O vídeo não está no span: o `canvas` do palco desenha no retângulo do span e, na rolagem, interpola esse retângulo até a tela cheia. As palavras são empurradas para fora com `translate3d`. Parado, o quadro vai e volta a 24 qps e há botão de pausa (`aria-pressed`). No rodapé a frase volta e abre do centro. Prova: `demos/torra-pc-folha-1.jpg` (3,0 s a 4,5 s) e `demos/torra-pc-folha-2.jpg` (6,0 s a 6,6 s).

### 5.3 Produto fixo que muda
- **Fermento:** a pizza é uma só e as fatias são 8 `div` com a mesma foto e `clip-path: polygon` de borda irregular (sorteio fixo). No cardápio, os pratos ficam numa roda de raio maior que a tela (3 visíveis), que gira 72° por sabor em 1 a 1,7 s (`fm-swing`). O nome gigante troca **letra por letra**: a saída faz `scaleY → 0` em ordem aleatória (0,38 s) e a entrada faz `scaleY 0 → 1` (1 s, `fm-rise`). Botão "Pedir margherita"; `aria-label` "Sabor 1 de 5, Margherita. Girar o prato para Marinara"; setas do teclado. Prova: `demos/fermento-pc-folha-2.jpg`.
- **Torra (cardápio):** o nome sai para cima e entra por baixo. A foto abre em círculo girando (`circle(0%) → circle(71%)` com `rotate -28° → 0`, 1,05 s), um anel de 12 marcas gira 30° e as linhas da lista trocam uma a uma. Um passo por gesto, com detecção de intenção da roda e trava de 0,8 s. Prova: `demos/torra-pc-folha-3.jpg` (11,4 s a 13,2 s).
- **Grau:** a armação muda de **forma** (morph entre os campos da armação A e B) com uma **varredura de cor** que atravessa a peça (0,95 e 1,25 s), e a página inteira desfoca e foca na troca. Prova: `demos/grau-pc-folha-3.jpg`.

### 5.4 Preloader (cada um conta o ofício)
- Fermento: "1 h → 48 h de fermentação", e as letras de "Fermento" crescem como massa (`scaleY .6 → .8` com o progresso e depois 1 com passada). Mínimo de 1,4 s; a pizza entra subindo de baixo girando −55° (1,9 s `expo.out`). Prova: `demos/fermento-pc-folha-1.jpg` e `demos/fermento-cel-folha-1.jpg`.
- Torra: um grão em contorno que **se enche com as cores da torra** (#7f8a52 → #b3a064 → #c48a4f → #8a5430 → #4a2c19) e "20 °C → 210 °C". A velocidade é limitada a 75% por segundo e o número nunca passa do que já carregou. Prova: `demos/torra-pc-folha-1.jpg`.
- Grau: o símbolo dos óculos se desenha (`stroke-dashoffset`) e a acuidade vai de "20/200" a "20/20" na fonte de exame. A saída é **desfoque de 18 px**, e a entrada do site imita o "melhor assim ou assim?" do oftalmologista (desfoque 16 → 1,6 → 6,5 → 0 px). Prova: `demos/grau-pc-folha-1.jpg`.

### 5.5 Cursor
Só a Torra tem. É um ponto com `gsap.quickTo` de 0,45 s, aumenta sobre links, tem rótulo vindo de `data-cursor` e encolhe ao apertar. Só com `(pointer: fine)` e sem movimento reduzido. As quatro (e a home) têm **barra de rolagem própria**: fina, aparece ao rolar, some depois de 0,9 a 1,1 s e pode ser arrastada.

### 5.6 Texto que se revela
Linha com máscara: `yPercent 118-160 → 0`, entrada de 0,95 a 1,05 s, 0,07 a 0,08 s entre linhas, saída para −120 em 0,32 a 0,4 s. A home usa "desfoque e sobe" (8 px de desfoque, 0,25 em de subida, 0,9 s) e o herói "só desfoque" (16 px, 1,1 s, `quart`).

### 5.7 Vídeo ou sequência de quadros
Torra: um `manifest.json` (`count 365, fps 24, 1280×720, webp, 17.9 MB, chapters [0,120,221,365]`). A carga vai **do grosso para o fino** (primeiro, último, 1 em 16, 8, 4, 2, 1), com 6 pedidos simultâneos, e o desenho usa o quadro carregado mais próximo. A página abre com 1 em cada 8. Os capítulos entram **desenhados no mesmo canvas com o topo em elipse e sombra** de 48 px, e o anterior escurece até 62%. O DPR fica limitado a 1,5 no celular e há o modo `?hd`.

### 5.8 Números
Contador do forno "00 → 90" segundos (1,6 s `power2.out`, com zeros à esquerda); na Prado, 1,1 s em cubic out com um pulso de classe `is-mudou`; na home, `1-(1-t)^4` em 1,6 s; e o termômetro da Torra, cuja temperatura vem de uma **curva real da torra interpolada** (Catmull-Rom em 10 pontos) e gira um ponteiro num mostrador desenhado em SVG. Prova: `demos/torra-pc-folha-4.jpg`.

### 5.9 Transição entre "páginas"
Não há várias páginas. O menu leva ao **tempo** do capítulo (`lenis.scrollTo`, 1,6 a 1,8 s, curva cúbica). Na Grau a duração é proporcional à distância (0,9 + 0,16 por tela, no máximo 2,6 s), e acima de 1,5 seção vira **pulo com desfoque** (0,3 s para borrar, corte, 0,9 s para focar). A Grau também **limita a velocidade da cena** (no máximo 0,75 tela por segundo de avanço suavizado), para a peça 3D nunca "voar".

### 5.10 Movimento reduzido
- Fermento: Lenis desligado, a abertura some e a história **continua inteira**: o mesmo palco preso, com cada estado entrando por corte (duração 0). No CSS, `transition: none !important; animation: none !important`. Prova: `demos/fermento-pcred-folha-1.jpg`, com todas as cenas presentes e paradas.
- Torra: sem Lenis, sem cursor e sem vai-e-vem; os passos ficam com 0,15 s; a tela cheia abre em degrau.
- Grau: sem Lenis, sem o desfoque da abertura e sem o mouse mexendo os óculos; a troca de armação dura 0,35 s linear.
- Prado e home: a classe `.js .entra` fica visível sem transição. Na home o Lenis também não liga.

### 5.11 Celular
- **O ponto de corte depende da forma da tela, não só da largura.** Fermento: `(width<=759px), (aspect-ratio<=4/5)`. Prado: `(max-width: 760px), (orientation: portrait) and (max-width: 1100px)`. O tablet em pé recebe o layout de celular.
- Fermento no celular: a pizza do herói tem 1,36 × a largura (vaza pelas bordas), a suavização é 0,13 (contra 0,16 no pc) e o toque rola 1,4 ×. O botão fica a 64 px do pé da tela. Prova: `demos/fermento-cel-folha-1.jpg`.
- Em todas: `ScrollTrigger.config({ ignoreMobileResize: true })`, `history.scrollRestoration = "manual"` e `syncTouch: false` (rolagem nativa no dedo). Na home, o Lenis não liga no toque.
- Toque: o estado "apertado" entra 70 ms depois do dedo, é cancelado se o dedo andar mais de 10 px e dura 380 ms depois de soltar. Isso evita botão aceso quando a pessoa só rola.
- **Hover desligado enquanto rola:** `html.is-scrolling` só sai quando o mouse anda de verdade (Fermento e Prado).

### 5.12 Curvas e durações (CustomEase de cada demo)
| Demo | Entrada | Saída | Troca | Especial |
|---|---|---|---|---|
| Fermento | `0.16,1,0.3,1` | `0.7,0,0.84,0` | `0.76,0,0.24,1` e `0.62,0,0.22,1` (o prato girando) | `fm-rise` (passa 8,5% do ponto e volta), `fm-back 0.2,1.6,0.38,1`, `fm-drop` (a pizza caindo na caixa) |
| Torra | `0.12,0.75,0.22,1` | `0.6,0,0.86,0.3` (0,4 s) | `0.72,0,0.14,1` | — |
| Grau | `0.16,0.84,0.3,1` | `0.55,0,0.85,0.4` | `0.62,0,0.18,1` | `snap 0.3,0.9,0.4,1`, `bounce.out` no estojo |
| Prado | `0.22,1,0.36,1` | `0.55,0,1,0.45` | `0.65,0,0.35,1` | — |

### 5.13 Defeitos vistos (o que não copiar)
- **Lampejo antes da abertura:** no primeiro quadro da Fermento (pc e cel) aparece o rodapé ("Pede que a gente assa.") antes do carregamento cobrir a tela (`demos/fermento-pc-folha-1.jpg`, 0,0 s). Falta CSS crítico em linha escondendo o conteúdo até a abertura.
- **Rolagem rápida no celular:** com passos de 600 px, a roda de pratos ainda girava quando o forno já entrava, e apareceram 4 pizzas sobrepostas (`demos/fermento-cel-folha-2.jpg`, 6,3 s).
- **Cartões empilhados da home com a tela vazia:** a imagem com `loading="lazy"` do próximo cartão chega depois de ele aparecer (`demos/profitize-pc-folha-1.jpg`, 3,0 s a 3,6 s).
- Torra: 19 MB no celular.

---

## 6. Tabela de achados

| Link | Segmento | Mecânica | O detalhe que faz parecer caro | Como fazer | Agrega ou não entra |
|---|---|---|---|---|---|
| fermento-demo | alimentação (pizzaria) | um palco preso de 13,5 telas, e a mesma pizza atravessa herói, cardápio, forno, massa, caixa e pedido | nunca há corte: o produto é o fio da história e cada seção é a próxima etapa do ofício | código (receita 19) + fotos reais recortadas de cada etapa | **agrega (8 → 10).** É a "troca de material" que faltou na Fioretto: o copinho atravessando vitrine, balcão e embalagem |
| fermento-demo | alimentação | janela `clip-path` que vira arco do forno, cartão e caixa, com camadas de matéria dentro e a cor do fundo por rampa | a forma da janela é um objeto do ofício (a boca do forno, a caixa) | código (receita 20) + fotos do Nim ou reais (forno, massa, kraft) | **agrega (8 → 10)** |
| fermento-demo | alimentação | letras do nome sobem como massa; contador de fermentação no carregamento | o carregamento conta o processo (48 h) | código (receitas 18 e 25) | agrega (9 → 10), só com número real do cliente |
| fermento-demo | alimentação | a pizza se corta em 8 fatias na rolagem | o produto faz o gesto de quem come | código com `clip-path: polygon` sobre a mesma foto | agrega (9 → 10) em comida de fatia; para sorvete vale "a colher entra" |
| fermento-demo | alimentação | borda de papel rasgado, com o mesmo rasgo no sublinhado dos links | matéria no detalhe pequeno | 3 tiras WebP (2 a 22 KB) + `mask` (receita 21) | agrega (9 → 10) |
| fermento-demo | alimentação | modo pressa: rolagem acima de 2,5 telas por segundo corta as saídas para 0,12 s | o site nunca parece atrasado | código (receita 19) | agrega: evita o "travado" que derruba a nota |
| torra-demo | alimentação (café) | mídia na frase que cresce até tela cheia, empurrando as palavras | o vídeo nasce do tamanho de uma palavra | código (receita 23) + vídeo real ou do Nim fatiado | **agrega (8 → 10)**, com o peso controlado |
| torra-demo | alimentação | capítulos do filme sobem com borda curva e sombra; seções chegam com topo em arco | parece folha de papel, não corte | código (receitas 21 e 23) | agrega (9 → 10) |
| torra-demo | alimentação | quadros do grosso para o fino, manifest com capítulos | rola sem buraco desde o primeiro segundo | código (receita 24) | agrega a técnica; **não entra o tamanho** (17,9 MB) |
| torra-demo | alimentação | um gesto = um passo no cardápio (intenção da roda) | o trackpad não pula três produtos | código (receita 22) | agrega (9 → 10): resolve o defeito clássico da "uma tela por produto" |
| torra-demo | alimentação | mostrador da torra com a curva real de temperatura | o número é do processo, não enfeite | código SVG + curva real do cliente | agrega só com curva real; os valores da demo não entram |
| torra-demo | alimentação | "Aberto agora · fecha às 19h" calculado no navegador | faixa viva de verdade | código + horário real | já está na skill (faixa viva); fica o detalhe de recalcular a cada 60 s |
| grau-demo | saúde/varejo (ótica) | a página fica fora de foco e só a lente mostra nítido; cada lente demonstra a propriedade dela | o produto faz a função dele sobre o site | WebGL no original; versão leve com máscara (receita 30) | **agrega (9 → 10)** na versão leve; o WebGL de 737 KB não entra |
| grau-demo | ótica | troca e pulo de navegação por desfoque e foco; abertura "melhor 1 ou 2?" | a transição é o verbo do ofício | código (receita 26) | agrega (9 → 10) |
| grau-demo | ótica | limite de velocidade da cena e snap por proximidade | o 3D nunca voa | Lenis + lenis/snap | agrega se houver 3D; senão é detalhe |
| grau-demo | ótica | fonte de tabela de exame só no carregamento | tipografia do mundo do cliente num lugar só | fonte livre do ofício | agrega como regra ("uma fonte do ofício num ponto só") |
| prado-demo | serviço financeiro | painel do app nascendo da paisagem; a crista das colinas foi medida (41 amostras) para esconder a borda do app | a foto e a interface se encaixam no pixel | código + foto com versão retrato | agrega para serviços/B2B (9 → 10); a mecânica já está na skill, o novo é o encaixe medido |
| prado-demo | serviço | imagem própria para o celular, LCP 0,49 s, sem GSAP | leveza | `<picture>` + IO | agrega como régua de peso |
| profitize.com.br | estúdio | foto transformada em gravura de linhas por shader, com lupa que revela o texto; teste de placa de software antes do WebGL | acabamento de impressão | WebGL2 + fallback para a foto | agrega a regra do teste de GPU (receita 29); a gravura só se combinar com a marca |
| profitize.com.br | estúdio | painel `?ajuste` para afinar o movimento ao vivo (durações, curvas, desfoque) | o movimento é afinado com o cliente, não chutado | painel só com parâmetro na URL | agrega ao processo (rodada de ajuste com o Lucas) |
| as quatro | — | 4 curvas com nome por site, saída sempre mais curta que a entrada | coerência | receita 27 | agrega |
| as quatro | — | movimento reduzido mantém a história, troca animação por corte | ninguém perde conteúdo | receita 29 | agrega |
| torra/fermento | — | preços, lotes, CNPJ, "R$ 58", "Sítio Pedra Alta", curva 152 → 210 °C | — | — | **não entra:** é conteúdo inventado da demo |

---

## 7. O que é novo para a skill

1. **A troca de material se faz com um produto que atravessa as seções, não com seções que trocam de fundo.** Um palco preso só; a peça vai do herói ao cardápio, ao forno, à caixa e ao pedido, e cada seção é uma etapa do ofício.
   - Prova: fermento-demo, `demos/fermento-pc-folha-2.jpg` e `demos/fermento-pc-folha-3.jpg`, e o comentário no HTML ("um pin só… a pizza atravessa todas as cenas").
   - Arquivo: `padrao-internacional.md` §2, item 4 (reescrever) e `receitas-tecnicas.md` (receita 19).
   - Sobe: **8 → 10.** É exatamente o item que faltou na Fioretto.
2. **A janela da cena tem a forma de um objeto do ofício e muda de forma**: arco do forno → cartão → caixa, com as camadas de matéria subindo dentro e o fundo interpolando uma rampa de 4 cores tirada das fotos.
   - Prova: `demos/fermento-pc-folha-3.jpg`.
   - Arquivo: `direcao-de-arte.md` (nova seção "Matéria") e receita 20.
   - Sobe: 9 → 10.
3. **As seções chegam com borda de matéria** (topo em arco que assenta, papel rasgado), nunca com reta seca.
   - Prova: `demos/torra-pc-folha-3.jpg` e `demos/torra-pc-folha-4.jpg`; `demos/fermento-pc-folha-4.jpg`, 15,0 s.
   - Arquivo: receita 21 e `checklist-qualidade.md` (vitrine).
   - Sobe: 8 → 9.
4. **"Uma tela por produto" só funciona com um gesto = um passo.** É preciso detectar a intenção da roda, travar 0,8 s, ter fila com mínimo de 0,65 s, setas, pontos e teclado. Sem isso, o trackpad pula três sabores.
   - Prova: torra-demo, cardápio (`demos/torra-pc-folha-3.jpg`).
   - Arquivo: receita 22 e `checklist-qualidade.md` (teste do trackpad).
   - Sobe: 9 → 10.
5. **A abertura conta o número do processo do cliente** (48 h de fermentação, 20 → 210 °C, 20/200 → 20/20) e nunca passa do que realmente carregou. A saída é o gesto do ofício.
   - Prova: `demos/fermento-pc-folha-1.jpg`, `demos/torra-pc-folha-1.jpg` e `demos/grau-pc-folha-1.jpg`.
   - Arquivo: receita 25 (supera a 7 quando há número) e `biblioteca-de-gestos.md`.
   - Sobe: 9 → 10.
6. **A transição entre estados é o verbo do ofício**: a pizzaria corta, o café sobe como folha, a ótica desfoca e foca. A troca de produto e o pulo longo do menu usam esse verbo.
   - Prova: `demos/grau-pc-folha-1.jpg` (abertura "melhor 1 ou 2?"), `demos/grau-pc-folha-3.jpg` e `demos/fermento-pc-folha-2.jpg` (as fatias).
   - Arquivo: `biblioteca-de-gestos.md` (nova coluna "verbo da transição") e receita 26.
   - Sobe: 9 → 10.
7. **O produto faz a função dele sobre a própria página**: a lente deixa nítido o site embaçado; a lente de sol escurece; a multifocal lê o livro.
   - Prova: grau-demo, `demos/grau-pc-folha-3.jpg` e `demos/grau-pc-folha-4.jpg`.
   - Arquivo: `padrao-internacional.md` §1 (ao lado do simulador do ofício) e receita 30.
   - Sobe: 9 → 10.
8. **A palavra gigante é medida pela tinta da fonte, não por vw**, e o nome de cada produto troca letra por letra (escala em ordem aleatória).
   - Prova: fermento-demo (as funções de medir com `measureText`) e `demos/fermento-pc-folha-2.jpg`.
   - Arquivo: `direcao-de-arte.md` Tipografia (trocar "15 a 20 vw") e receita 18.
   - Sobe: 8 → 9.
9. **Movimento reduzido mantém a história inteira**, com corte seco no lugar da animação. O mesmo palco preso continua; não vira uma página "sem nada".
   - Prova: `demos/fermento-pcred-folha-1.jpg`.
   - Arquivo: `checklist-qualidade.md` Técnica e receita 29.
   - Sobe: 8 → 9 (evita a regressão mais comum).
10. **O celular se decide pela forma da tela** (`aspect-ratio <= 4/5`), o Lenis fica fora do toque e a peça do herói vaza pelas bordas (1,36 × a largura).
    - Prova: `demos/fermento-cel-folha-1.jpg` e o CSS da Fermento e da Prado.
    - Arquivo: receita 13 e receita 29.
    - Sobe: 8 → 9.
11. **O peso da sequência de quadros tem orçamento.** A Torra, com 365 quadros (17,9 MB, LCP de 4,1 s no celular), mostra o limite. A regra: carga do grosso para o fino, no máximo 120 quadros por capítulo, versão de celular com metade da resolução, e a página libera com 1 em cada 8 quadros.
    - Prova: `demos-medicao.json` (torra cel) e o `/frames/filme/manifest.json`.
    - Arquivo: receita 24 (supera o item "10 primeiros" da 2 e da 9) e `fazer-desejar.md` ("120 a 180 quadros").
    - Sobe: 9 → 10 (sem isso, a técnica certa reprova na conferência).
12. **Polimento invisível**: hover desligado enquanto se rola, "apertado" no toque só depois de 70 ms, modo pressa, barra de rolagem fina, foco do Tab levando ao capítulo certo e o teste de GPU de software antes do WebGL.
    - Prova: o código da Fermento, da Torra e da home (seção 5.11 e §5.13).
    - Arquivo: receitas 27, 28 e 29 e `checklist-qualidade.md`.
    - Sobe: 9 → 10.
13. **O movimento se afina numa rodada com o cliente**, num painel escondido (`?ajuste`) com durações, curvas e desfoque, e não no chute.
    - Prova: profitize.com.br, chunks `ajuste.*.js` e `anima.*.js` chamados pelo `Base` e pelo `Hero` com parâmetro na URL.
    - Arquivo: `SKILL.md` (etapa de conferência).
    - Sobe: 9 → 10, pelo processo.

**Receitas existentes que ficam superadas ou precisam de ajuste:**
- **Receita 2 (sequência de quadros):** a carga "dos 10 primeiros" é superada pela receita 24 (grosso para o fino, manifest, quadro mais próximo, vai-e-vem parado).
- **Receita 9, item "Quadros: carregue os 10 primeiros…":** é superado pela 24.
- **Receita 7 (abertura com o logo):** é superada pela 25 sempre que o cliente tiver um número de processo. A 7 continua para quem só tem o logo.
- **Receita 8, parágrafo "Tempos":** é ampliado pela 27. As faixas de 150 a 300 ms e 300 a 400 ms valem para microinteração; título e troca de cena ficam entre 0,95 e 1,25 s, e a saída é sempre mais curta que a entrada.
- **Receita 12:** o `clamp()` fica para os títulos; a palavra de exibição passa para a receita 18.
- **Receita 13:** ganha o ponto de corte por `aspect-ratio` e o Lenis fora do toque (receita 29).
- **Receita 1:** acrescentar `ScrollTrigger.config({ ignoreMobileResize: true })`, `history.scrollRestoration = "manual"` e o Lenis desligado em `(hover: none) and (pointer: coarse)`.
- **`padrao-internacional.md` §2, item 1 ("15 a 20 vw") e item 4 ("a matéria troca o fundo"):** reescrever com as lições 1, 2 e 8.
- **`fazer-desejar.md`, "120 a 180 quadros":** vira "até 120 por capítulo e metade da resolução no celular".

---

## 8. Como cada segmento se comunica (o que estas cinco páginas mostram)

| Família | Tom | Material | Tipografia | Cor | Prova que usa |
|---|---|---|---|---|---|
| **Alimentação de forno** (pizzaria, padaria) | apetite e calor, frases curtas de processo ("Pede que a gente assa.") | farinha (creme com grão), boca do forno, miolo da massa, kraft da caixa, gravura do campo | grotesca larga e pesada (Clash Display 700) para o nome; serifada itálica (Gambetta) para o nome do sabor; grotesca de texto (Cabinet) | vermelho de tomate sobre creme; a rampa vai até o preto do forno | horas de fermentação, segundos no forno, temperatura (só os números reais do cliente) |
| **Bebida de ritual** (café, chá, vinho) | calma e cinema, frases de tempo ("Vinte e oito segundos.") | preto do balcão, creme do cardápio, verde do cafezal, kraft do pacote | grotesca neutra (Geist) com serifada itálica (Playfair) na palavra que canta | marrons da torra, verde-escuro da origem | curva da torra, altitude e lote da origem, horário aberto agora |
| **Saúde e varejo técnico** (ótica, farmácia, clínica) | precisão e cuidado, frase curta e firme ("Tudo em foco.") | escuro de consultório, vidro, papel da receita, praia (o uso) | uma grotesca só em 4 pesos (Satoshi), com a fonte do ofício (tabela de exame) num ponto só | preto, branco, a cor da armação | o produto demonstrando a função (lente), prazo real ("em até 7 dias") com etapas |
| **Serviços e finanças de pequena empresa** | tranquilidade ("Financeiro em dia. Sem planilha."), sem jargão | paisagem calma (céu, colinas), papel claro, sombra de folhas, fotos de donos reais de negócio | serifada editorial (Newsreader) nos títulos com itálico em "cada real"; Geist no app | azul de céu, verde de colina, branco | o app de verdade funcionando dentro da paisagem; quem usa (padaria, oficina, pet) |
| **Estúdio / B2B premium** (a própria home) | autoridade calma ("Páginas que ninguém confunde com template.") | gravura de linhas, preto profundo, cartões empilhados | Geist e uma mono própria | preto e creme, um tom por projeto | os próprios projetos ao vivo, em monitores |

O que se repete nas cinco: (1) uma fonte de exibição com personalidade e uma de texto neutra, sem terceira família; (2) a cor dominante vem da matéria do ofício; (3) a prova é um número do processo ou o produto funcionando, nunca selo ou depoimento genérico; (4) um gesto-assinatura do ofício (cortar, coar, focar, conciliar).

---

## 9. Receitas prontas para `references/receitas-tecnicas.md` (continuam a numeração; a última existente é a 17)
Texto e código próprios. Nada foi copiado: as curvas e os números são medidas tiradas das demos.

## 18. Palavra gigante que encosta nas duas bordas (medida, não chutada)
O "15 a 20 vw" erra por fonte: cada letra tem uma sobra lateral diferente, e a palavra nunca encosta de verdade. Meça a tinta da palavra com o `canvas` e calcule o tamanho que faz a tinta ocupar a largura exata.
```js
const regua = document.createElement("canvas").getContext("2d");
function encaixar(el, { familia, peso = 700, estilo = "normal", folga = 8 }) {
  regua.font = `${estilo} ${peso} 100px ${familia}`;           // mede a 100 px e escala
  const t = regua.measureText(el.textContent.trim());
  const tinta = t.actualBoundingBoxLeft + t.actualBoundingBoxRight; // largura da tinta, sem a sobra lateral
  const largura = el.parentElement.clientWidth - folga * 2;
  const tam = (100 * largura) / tinta;
  el.style.fontSize = `${tam}px`;
  el.style.marginLeft = `${folga + (t.actualBoundingBoxLeft * tam) / 100}px`; // a primeira letra encosta na folga
  el.style.whiteSpace = "nowrap";
}
await document.fonts.load('700 100px "Fonte-da-marca"');        // mede só depois da fonte carregada
encaixar(document.querySelector(".palavra"), { familia: '"Fonte-da-marca"' });
addEventListener("resize", () => encaixar(document.querySelector(".palavra"), { familia: '"Fonte-da-marca"' }));
```
- Folga de 6 a 10 px no celular e cerca de 0,6% da largura no computador.
- O nome de cada produto (receita 22) usa a mesma conta, com teto de 34% da altura da tela para não engolir a foto.
- **Letras que crescem como massa:** quebre a palavra em `<span>` por letra (o texto inteiro fica num `.sr-only` para o leitor de tela) e anime `scaleY` de 0,6 a 1 com `transform-origin` na linha de base, ordem aleatória, 1 s, curva com leve passada do ponto (`M0,0 C0.14,0 0.2,1.09 0.4,1.085 C0.56,1.08 0.6,0.976 0.74,0.982 C0.86,0.988 0.9,1 1,1` no `CustomEase`). Para sair, `scaleY` até 0 em 0,38 s.

## 19. Um palco só: o produto atravessa o site inteiro
Em vez de várias seções presas, uma seção presa (`pin`) longa, medida em "telas" (ex.: 13,5 telas). A rolagem vira um relógio `s` de 0 a 13,5, e cada cena é um intervalo desse relógio. A peça (a pizza, o copinho, a embalagem) é **um único elemento** que vai de cena em cena: do herói ao cardápio, ao forno, à caixa, ao pedido.
```js
const CENAS = { heroi: [0, 1], corte: 0.95, cardapio: [1.9, 5.65], forno: [6.1, 7.95], caixa: [10.05, 10.7], fim: 13.5 };
const lim = (x) => Math.min(1, Math.max(0, x));
const faixa = (s, a, b) => lim((s - a) / (b - a));
const suave = (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const mistura = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, d: a.d + (b.d - a.d) * k, giro: a.giro + (b.giro - a.giro) * k });

let alvo = 0, s = 0, poses;                       // poses = posições calculadas do layout (refaça no resize)
ScrollTrigger.create({ trigger: ".palco", start: "top top", end: () => `+=${CENAS.fim * innerHeight}`,
  pin: true, invalidateOnRefresh: true, onUpdate: (st) => (alvo = st.progress * CENAS.fim) });

gsap.ticker.add((_, dt) => {
  const k = 1 - (1 - (celular ? 0.13 : 0.16)) ** Math.min(4, dt / 16.67);   // suaviza igual em 60 e 120 Hz
  s += (alvo - s) * k;
  let p = mistura(poses.heroi, poses.centro, suave(faixa(s, ...CENAS.heroi)));
  p = mistura(p, poses.forno, suave(faixa(s, ...CENAS.forno)));
  peca.style.transform = `translate3d(${p.x - p.d / 2}px, ${p.y - p.d / 2}px, 0) scale(${p.d / TAM}) rotate(${p.giro}deg)`;
  disparos(s);                                     // eventos por limiar (abaixo)
});
```
- **Duas velocidades:** o que é viagem (a peça andando, a janela mudando de forma) acompanha a rolagem; o que é acontecimento (o corte em fatias, o título que entra, o contador de 0 a 90 s) **dispara ao cruzar o limiar e toca no próprio tempo** (0,9 a 1,1 s). Assim o texto nunca fica pela metade.
- **Modo pressa:** meça a velocidade do relógio; acima de ~2,5 telas por segundo, saídas duram 0,12 s e entradas não começam. Quem rola rápido não vê nada atrasado.
- **Poses vêm do layout:** calcule cada pose (x, y, diâmetro, giro) a partir das medidas da tela no `resize` e no `ScrollTrigger.refresh`, com regras próprias para celular (no celular a peça do herói tem 1,36 × a largura e vaza pelos lados).
- **Menu e Tab levam ao tempo certo:** cada item do menu guarda o `s` do capítulo e chama `lenis.scrollTo(inicio + s * innerHeight, { duration: 1.8 })`. Na tecla Tab, leve ao próximo capítulo e foque o botão dele só quando ficar visível.
- Com movimento reduzido: o palco e as cenas continuam; os disparos viram corte seco (duração 0) e não há Lenis.

## 20. Janela que troca de matéria (arco do forno → cartão → caixa)
A troca de material entre seções não é um corte de cor: é uma janela que muda de forma e, dentro dela, camadas de matéria que sobem uma sobre a outra.
```js
// cada forma: lados (px) + raios horizontais e verticais dos 4 cantos
const arco   = { l, r, t, b, rx: [w/2, w/2, 6, 6], ry: [h*.8, h*.8, 6, 6] };   // boca do forno
const cartao = { l: 12, r: W-12, t: 84, b: H-12, rx: [24,24,24,24], ry: [24,24,24,24] };
const caixa  = { l: cx-q, r: cx+q, t: cy-q, b: cy+q, rx: [8,8,8,8], ry: [8,8,8,8] };
const mix = (a, b, k) => ({ ...Object.fromEntries(["l","r","t","b"].map((n) => [n, a[n] + (b[n]-a[n]) * k])),
  rx: a.rx.map((v, i) => v + (b.rx[i]-v) * k), ry: a.ry.map((v, i) => v + (b.ry[i]-v) * k) });
function janela(f) {
  janelaEl.style.clipPath = `inset(${f.t}px ${W - f.r}px ${H - f.b}px ${f.l}px round ${f.rx.join("px ")}px / ${f.ry.join("px ")}px)`;
}
// no relógio da receita 19:
const abre = suave(faixa(s, 8, 8.7)), fecha = suave(faixa(s, 9.65, 10.3));
janela(fecha > 0 ? mix(cartao, caixa, fecha) : mix(arco, cartao, abre));
camadaMassa.style.transform = `translateY(${(1 - suave(faixa(s, 8.05, 8.65))) * 100}%)`;
camadaKraft.style.transform = `translateY(${(1 - suave(faixa(s, 9.67, 10.2))) * 100}%)`;
```
- **O fundo da página muda de cor pela matéria, por interpolação de uma rampa**, não por troca: creme da farinha → tostado → marrom da casca → preto do forno (4 cores tiradas das fotos). Ao passar de 50% da rampa, o menu troca para o tema escuro (`data-theme`).
- As camadas internas são fotos reais (forno aceso, miolo da massa, papel kraft, fundo da caixa). A luz do forno (`--lit`) acende com a rampa.
- Na sorveteria: vitrine (vidro gelado) → balcão de mármore → copinho → embalagem para viagem. Na indústria: galpão → bancada → caixa de expedição.

## 21. Seção que chega com borda de matéria (curva ou papel rasgado)
**Curva que assenta:** a seção seguinte sobe com o topo em arco e fica reta ao encostar no topo da tela.
```js
function chegaCurva(sec, alturaVh = celular ? 18 : 30) {
  ScrollTrigger.create({ trigger: sec, start: "top bottom", end: "top top", onUpdate: ({ progress }) => {
    const r = alturaVh * (1 - suave(progress));
    sec.style.clipPath = r < .05 ? "none" : `inset(0 round 50% 50% 0 0 / ${r}vh ${r}vh 0 0)`;
  } });
}
document.querySelectorAll("[data-chega]").forEach((s) => chegaCurva(s));
```
**Papel rasgado** (cardápio, embalagem, comanda): a borda é uma faixa repetida com três imagens geradas uma vez (a forma do rasgo como máscara, a luz da fibra e a sombra), mais um grão leve.
```css
.rasgo { position: relative; height: 48px; }
.rasgo::before { content: ""; position: absolute; inset: 0; background: url(/img/rasgo-sombra.webp) top / auto 100% repeat-x; }
.rasgo::after  { content: ""; position: absolute; inset: 0;
  background: url(/img/rasgo-luz.webp) top / auto 100% repeat-x, url(/img/grao.webp) 0 0 / 300px, var(--papel);
  background-blend-mode: normal, soft-light;
  mask: url(/img/rasgo-forma.webp) top / auto 100% repeat-x; }
```
As três peças do rasgo saem de uma foto real de papel rasgado (ou do Nim, com fundo liso), recortadas em faixas de 1 a 2 KB cada. O mesmo rasgo, em 14 px, vira o sublinhado dos links.

## 22. Uma tela por produto: um gesto, um passo
A seção fica presa e cada produto ocupa um passo. O passo não depende de quanto a pessoa rolou, e sim de ela ter feito **um gesto deliberado**.
```js
// fila: nunca pula dois passos de uma vez e respeita um tempo mínimo entre trocas
function fila(aplicar, minimo = 0.65) {
  let atual = 0, alvo = 0, ocupado = false;
  const anda = () => { if (ocupado || atual === alvo) return;
    const de = atual; atual += Math.sign(alvo - atual); ocupado = true;
    aplicar(atual, de, Math.sign(atual - de));
    gsap.delayedCall(minimo, () => { ocupado = false; anda(); }); };
  return { ir: (n) => { alvo = n; anda(); } };
}
const passos = fila(trocar, reduzido ? 0.15 : 0.65);
ScrollTrigger.create({ trigger: ".sabores", start: "top top", end: () => `+=${innerHeight * (N + 1)}`, pin: true,
  onUpdate: (st) => passos.ir(Math.round(Math.min(1, st.progress * 1.4) * (N - 1))) });
```
- **Intenção da roda** (trackpad solta inércia por 1 s): guarde os últimos 36 valores de `deltaY`; só conta como gesto novo quando a média dos 6 últimos for maior ou igual à dos 36 e passar de 3, somando 24 px. Depois de um passo, trave 0,8 s. No toque, um arrasto acumulado acima de 36 px = um passo.
- **A troca:** o nome gigante sai para cima (`yPercent: -120`, 0,4 s, curva de saída) e o novo entra por baixo (1 s, curva de entrada); a foto nova abre em círculo girando (`clip-path: circle(0%)` → `circle(71%)` com `rotate: -28°` → 0, 1,05 s); um anel de 12 marcas em volta gira 30° por produto; a lista de itens troca linha a linha (0,05 s entre linhas).
- **Peça que assenta:** quando o prato é o produto, ele gira numa roda (raio maior que a tela, só 3 visíveis); no passar do mouse ou no toque ele sobe 1% e a sombra cresce 3,5%; no clique, achata 4% e volta com mola (`cubic-bezier(.2,1.6,.38,1)`).
- **Sem depender da rolagem:** setas e pontos com `aria-current`, teclas ← e →, e `aria-label` "Sabor 2 de 5, Marinara. Girar para Calabresa". O botão do passo leva o nome do produto.

## 23. Mídia dentro da frase que vira a tela inteira
"Torra [▶] Café": o vídeo começa do tamanho de uma palavra e cresce até a tela cheia na rolagem; as palavras são empurradas para os lados.
```html
<h1 class="frase"><span class="w" data-lado="esq">Torra</span><span class="miolo" aria-hidden="true"></span><span class="w serif" data-lado="dir">Café</span></h1>
<canvas class="tela-filme" aria-hidden="true"></canvas>
```
```css
.miolo { display: inline-block; width: 1.46em; height: .82em; }   /* em: cresce junto com a fonte */
.tela-filme { position: absolute; inset: 0; }
```
```js
let caixa;                                         // onde está o miolo dentro do palco (medir no resize)
function medir() { const p = palco.getBoundingClientRect(), m = miolo.getBoundingClientRect();
  caixa = { x: m.left - p.left, y: m.top - p.top, w: m.width, h: m.height }; }
function abrir(k) {                                // k de 0 (palavra) a 1 (tela cheia), já suavizado
  const x = caixa.x * (1 - k), y = caixa.y * (1 - k), w = caixa.w + (W - caixa.w) * k, h = caixa.h + (H - caixa.h) * k;
  tela.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${3 * (1 - k)}px)`;
  esq.style.transform = `translateX(${x - caixa.x}px)`;
  dir.style.transform = `translateX(${x + w - (caixa.x + caixa.w)}px)`;
}
```
- **Parado, o vídeo não congela:** enquanto ninguém rola (s < 0,2 tela), os quadros vão e voltam a 24 por segundo (vai-e-vem), e o canto tem botão de pausa.
- **Capítulos que sobem como folha:** o capítulo seguinte entra de baixo desenhado no mesmo `canvas` com o topo em elipse (altura 30% da tela no começo, 0 no fim) e uma sombra de 48 px para cima; o anterior escurece até 62%. Um contador "01 / 03" e uma barra fina mostram o capítulo.
- No celular, a primeira palavra fica em cima (empurrada para cima, não para o lado).
- No rodapé, a mesma frase volta (abrindo do centro: `inset(0 50% 0 50%)` → `inset(0)`), fechando o site como abriu.

## 24. Quadros carregados do grosso para o fino
Substitui o "carregue os 10 primeiros" da receita 2. A sequência fica numa pasta com um `manifest.json` (`count`, `fps`, `width`, `height`, `ext`, `chapters`).
```js
async function carregarQuadros(base, { simultaneos = 6, aoAvancar } = {}) {
  const m = await (await fetch(`${base}/manifest.json`)).json();
  const quadros = Array(m.count), nome = (i) => `${base}/${String(i + 1).padStart(4, "0")}.${m.ext}`;
  const ordem = [0, m.count - 1], visto = new Set(ordem), essenciais = new Set(ordem);
  for (let passo = 16; passo >= 1; passo /= 2)
    for (let i = 0; i < m.count; i += passo) { if (passo >= 8) essenciais.add(i); if (!visto.has(i)) { visto.add(i); ordem.push(i); } }
  let feitos = 0, faltam = essenciais.size, liberar;
  const grosso = new Promise((r) => (liberar = r));
  const um = async (i) => { const im = new Image(); im.src = nome(i);
    try { await im.decode(); quadros[i] = im; } catch {} aoAvancar?.(++feitos, essenciais.size);
    if (essenciais.has(i) && --faltam <= 0) liberar(); };
  await um(ordem.shift());
  Promise.all(Array.from({ length: simultaneos }, async () => { for (let i; (i = ordem.shift()) !== undefined;) await um(i); })).then(liberar);
  const pegar = (i) => { i = Math.max(0, Math.min(m.count - 1, Math.round(i)));       // o carregado mais perto
    for (let d = 0; d < m.count; d++) { if (quadros[i - d]) return quadros[i - d]; if (quadros[i + d]) return quadros[i + d]; } return null; };
  return { m, pegar, grosso };
}
const filme = await carregarQuadros("/quadros/filme", { aoAvancar: (f, t) => abertura.progresso(f / t) });
await filme.grosso;          // 1 em cada 8 quadros: já dá para rolar sem buraco
```
- Medida de referência: 365 quadros de 1280 × 720 em WebP somam 17,9 MB (24 a 50 KB cada). Libera a página depois do 1 em cada 8 (~46 quadros, ~2 MB); o resto vem enquanto a pessoa olha a abertura.
- Celular: `devicePixelRatio` limitado a 1,5 no canvas. Pasta `-hd` só se pedirem (`?hd`).
- Desenhe só quando a chave mudar (quadro + posição + tamanho), não a cada volta do `requestAnimationFrame`.

## 25. Abertura que conta o fato do ofício
A barra de carregamento vira o número do ofício, e só com número real do cliente:
- pizzaria: "0 h → 48 h de fermentação" enquanto as letras do nome sobem como massa (receita 18);
- torrefação: um grão em contorno que se enche com as cores da torra (verde → amarelo → caramelo → marrom → escuro) e "20 °C → 210 °C";
- ótica: a acuidade "20/200 → 20/20" enquanto o símbolo se desenha, e a saída é um desfoque (receita 26).
```js
const RAMPA = ["#7f8a52", "#b3a064", "#c48a4f", "#8a5430", "#4a2c19"];       // cores medidas nas fotos do processo
const cor = gsap.utils.interpolate(RAMPA);
const estado = { v: 0 }; let teto = 0;                                       // teto = quanto já carregou de verdade
gsap.ticker.add(() => { estado.v = Math.min(teto, estado.v + gsap.ticker.deltaRatio() / 60 * 0.75);
  enchimento.style.transform = `translateY(${(1 - estado.v) * 100}%)`; enchimento.style.fill = cor(estado.v);
  numero.textContent = Math.round(20 + estado.v * 190); });
```
- O número anda no máximo a 75% por segundo e nunca passa do que carregou: dura no mínimo 1,3 a 1,4 s e não mente.
- A saída é o gesto do ofício (desfoque, vapor, porta do forno), 0,45 a 0,7 s. Depois a peça entra (subindo de baixo e girando −55°, 1,9 s, `expo.out`).
- Com movimento reduzido: número final direto, sem enchimento, 0,3 s de esmaecer.
- Supera a receita 7 quando o cliente tem um número de processo; a receita 7 fica para quem só tem logo.

## 26. A troca no verbo do ofício (exemplo da ótica: foco)
Escolha a transição pelo que o ofício faz com a matéria: a pizzaria **corta** (a peça se abre em 8 fatias com `clip-path: polygon`), o café **sobe** (folha com borda curva), a ótica **foca**. A versão leve, sem WebGL, desfoca a página inteira:
```js
const foco = { px: 0 }, aplicar = () => (interface.style.filter = foco.px > .05 ? `blur(${foco.px}px)` : "none");
function trocarComFoco(trocar) {
  return gsap.timeline()
    .to(foco, { px: 10, duration: .7, ease: "power2.in", onUpdate: aplicar })
    .add(trocar)                                                            // troca o produto no ponto mais embaçado
    .to(foco, { px: 0, duration: 1.5, ease: "power2.out", onUpdate: aplicar });
}
// abertura "melhor assim ou assim?": 16 → 1,6 → 6,5 → 0 px
gsap.timeline().to(foco, { px: 1.6, duration: .7, ease: "power2.inOut", onUpdate: aplicar })
  .to(foco, { px: 6.5, duration: .42, ease: "power2.inOut", onUpdate: aplicar })
  .to(foco, { px: 0, duration: .75, ease: "power3.out", onUpdate: aplicar });
```
- **Pulo longo no menu** (mais de 1,5 seção): em vez de rolar 6 telas, desfoque 0,3 s, salte (`lenis.scrollTo(y, { immediate: true })`) e foque em 0,9 s. Vale para qualquer segmento com outra matéria (vapor no café, farinha na padaria).
- Use `filter: blur` só num invólucro e só durante a troca (custa caro); remova (`none`) no fim.
- **Fatias:** para cortar a peça, monte 8 `div` com a mesma foto e `clip-path: polygon(...)` de cada fatia, com borda levemente irregular (sorteio fixo por fatia); cada fatia afasta 7% do diâmetro na direção da sua bissetriz e gira de 1 a 3°.

## 27. Curvas e tempos da casa (um jogo por site)
Cada demo define 4 curvas com nome e usa só elas. Registre no `CustomEase` (grátis no pacote `gsap`) e espelhe em variáveis CSS:
```js
CustomEase.create("casa-entra", "0.16,1,0.3,1");    // entradas: rápida no começo, pousa devagar
CustomEase.create("casa-sai",   "0.7,0,0.84,0");    // saídas: começa devagar e some rápido
CustomEase.create("casa-troca", "0.76,0,0.24,1");   // viagens e trocas de cena
CustomEase.create("casa-mola",  "0.2,1.6,0.38,1");  // só para o que volta de um aperto
```
```css
:root { --entra: cubic-bezier(.16,1,.3,1); --sai: cubic-bezier(.7,0,.84,0); --troca: cubic-bezier(.76,0,.24,1); }
```
- **Tempos medidos nas quatro demos:** entrada de título 0,95 a 1,05 s; texto de apoio 0,9 s, 16 a 18 px de subida; saída 0,32 a 0,4 s (sempre menor que a entrada); troca de cena 0,95 a 1,25 s; contador 1,1 a 1,6 s; intervalo entre linhas 0,07 a 0,08 s; entre letras 0,035 a 0,05 s.
- **Revelação de linha com máscara:** cada linha num `span` com `overflow: hidden`; o filho sai de `yPercent: 118` (ou 120) para 0. Na saída, vai para −120 e esmaece. Sem `SplitText`, quebre nas `<br>` do próprio título.
- **Saída rápida quando a pessoa rola rápido** (receita 19) e **hover desligado enquanto rola**: `html.rolando` entra no `scroll` e só sai quando o mouse se mexe de verdade (mais de 2 px), e os efeitos de hover ficam sob `html:not(.rolando)`.
- Toque: o estado de "apertado" entra 70 ms depois do dedo (para não acender ao rolar), sai se o dedo andar mais de 10 px e dura 380 ms depois de soltar.

## 28. Cursor e barra de rolagem da marca (só com mouse)
```js
if (!reduzido && matchMedia("(pointer: fine)").matches) {
  const c = Object.assign(document.createElement("div"), { className: "cursor", ariaHidden: "true" });
  c.innerHTML = "<i></i><span></span>"; document.body.append(c); document.documentElement.classList.add("com-cursor");
  const vx = gsap.quickTo(c, "x", { duration: .45, ease: "casa-entra" }), vy = gsap.quickTo(c, "y", { duration: .45, ease: "casa-entra" });
  addEventListener("pointermove", (e) => { vx(e.clientX); vy(e.clientY); c.classList.add("on"); }, { passive: true });
  addEventListener("pointerover", (e) => { const a = e.target.closest("a, button, label, [data-cursor]");
    c.classList.toggle("link", !!a); c.querySelector("span").textContent = a?.dataset.cursor ?? ""; });
}
```
- O rótulo vem do HTML (`data-cursor="Arrastar"`, `"Pedir"`), nunca de enfeite. Sem o cursor próprio, o site funciona igual.
- **Barra de rolagem fina:** 4 px, aparece ao rolar e some 0,9 s depois; ao passar o mouse vira 7 px e pode ser arrastada (`setPointerCapture` e `lenis.scrollTo(y, { immediate: true })`); no tema escuro troca de cor; no toque não existe.

## 29. Movimento reduzido e celular (o que as quatro fazem igual)
- **Reduzido não apaga a história:** as cenas presas e os passos continuam; cada animação vira corte (duração 0 a 0,15 s), sem Lenis, sem cursor, sem vai-e-vem, sem o desfoque da abertura. No CSS: `transition: none !important; animation: none !important` em tudo.
- **Celular é decidido pela forma da tela, não só pela largura:** `(width <= 759px), (aspect-ratio <= 4/5)` ou `(max-width: 760px), (orientation: portrait) and (max-width: 1100px)`. Tablet em pé recebe o layout do celular.
- **Lenis só onde há roda:** desligue em `(hover: none) and (pointer: coarse)` ou deixe `syncTouch: false`; no toque a rolagem é a nativa. `ScrollTrigger.config({ ignoreMobileResize: true })` para a barra do navegador não refazer tudo. `history.scrollRestoration = "manual"` e `scrollTo(0, 0)` no início do filme.
- **Imagens próprias para o celular:** fotos do herói em retrato (1024 × 1536) e paisagem (1536 × 1024), servidas por `<picture>`/`media`; a peça do herói maior que a tela, vazando nas laterais.
- **WebGL só com placa de vídeo de verdade:** antes de ligar, teste num `Worker` se o `WEBGL_debug_renderer_info` responde `swiftshader|llvmpipe|software`; se sim, mostre a foto. (O Playwright roda em placa de software: o teste também evita falso erro na conferência.)

## 30. O produto faz a função dele sobre a própria página (versão leve, sem WebGL)
Na ótica Grau, a página inteira fica desfocada e só o que está atrás das lentes dos óculos aparece nítido ("Tudo em foco"); cada tipo de lente mostra a sua propriedade (perto e longe, sem reflexo à noite, grau alto). O original usa three.js e um shader de refração (pesado demais para o nosso padrão). A versão leve faz o mesmo efeito com duas camadas e uma máscara:
```html
<div class="cena">
  <div class="camada borrada" aria-hidden="true">…mesmo conteúdo…</div>
  <div class="camada nitida">…conteúdo real (é esta que o leitor de tela lê)…</div>
  <img class="produto" src="/img/oculos-recortado.webp" alt="Armação redonda de acetato">
</div>
```
```css
.camada { position: absolute; inset: 0; }
.borrada { filter: blur(10px) saturate(.9); }
.nitida { mask: radial-gradient(circle var(--r) at var(--ax) var(--ay), #000 98%, transparent),
                 radial-gradient(circle var(--r) at var(--bx) var(--by), #000 98%, transparent); }
```
```js
function seguirLentes() {                       // centro das lentes medido na foto recortada (em % da imagem)
  const r = produto.getBoundingClientRect(), c = cena.getBoundingClientRect();
  const lente = (px, py) => [r.left - c.left + r.width * px, r.top - c.top + r.height * py];
  const [ax, ay] = lente(.29, .52), [bx, by] = lente(.71, .52);
  Object.entries({ ax, ay, bx, by, r: r.width * .17 }).forEach(([k, v]) => cena.style.setProperty(`--${k}`, `${v}px`));
}
gsap.ticker.add(seguirLentes);                    // o produto se move com a rolagem; as lentes vão junto
```
- O produto é foto real recortada; as lentes são medidas na própria foto.
- Outros ofícios: o protetor solar escurece só a área que ele cobre (`filter: brightness(.7) sepia(.2)` na máscara); a lupa do joalheiro amplia (`scale(1.6)` na camada nítida); a película automotiva escurece o vidro; o filtro de água deixa nítido o que passa por ele.
- Com movimento reduzido: as lentes ficam paradas no centro e a camada borrada perde o desfoque (fica só 20% mais escura).
