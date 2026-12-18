# Biblioteca cinematográfica: produto que vira protagonista na rolagem

Pesquisa de 18/12/2026, feita com busca na web, leitura das fichas e estudos de caso do Awwwards, download do HTML dos sites que a rede deixou abrir e consulta ao catálogo de modelos do Nim. **Regra: só entra aqui o que foi aberto nesta sessão.** O que a rede bloqueou está no fim, em "Não abriu", e não é descrito em nenhum outro ponto.

Como ler a coluna "como foi construído": **visto no HTML** = abri o código da página e achei o que está escrito; **ficha Awwwards** = etiquetas e destaques da ficha oficial do prêmio (o site em si não abriu); **estudo de caso** = texto técnico publicado pelo próprio estúdio no Awwwards; **não confirmado** = não vi.

---

## Referências abertas

| # | Site (página aberta) | Segmento | O que o produto faz | Como foi construído | O princípio que o Pixel leva |
|---|---|---|---|---|---|
| 1 | Apple AirPods Pro: https://www.apple.com/airpods-pro/ | eletrônico (fone) | Cada capítulo (encaixe, toque, estojo, bateria, batimento cardíaco) tem um filme curto do produto que roda quando a seção entra na tela. Antes de rodar mostra um quadro inicial; no fim fica parado no quadro final. | **Visto no HTML:** imagens `*_startframe_*` e `*_endframe_*` em 3 tamanhos × 1x/2x; pastas `/anim/hero/`, `/anim/case/`, `/anim/fit-feel/`…; atributos `data-inline-media-play-keyframe='{"start":"t - 65vh","end":"b - 25vh"}'` e `data-inline-media-load-keyframe` (carrega 150vh antes); `data-inline-media-alpha="true"` (vídeo com fundo transparente); `disabledWhen: ["no-inline-media","reduced-motion"]`; plugins `AnimLoad, AnimPlay, ViewportSourceOnce, WebmReadyEvent, LoadTimeout, PlayPauseButton`; filme do produto em HLS (`.m3u8`) e modelo AR `.usdz`. | Cada filme começa e termina numa foto perfeita: se o vídeo não carregar, ou se a pessoa pediu menos movimento, ela vê a foto e não perde nada. O filme só é baixado perto de aparecer. |
| 2 | Apple iPhone Air: https://www.apple.com/iphone-air/ | eletrônico (celular) | O celular gira e mostra a câmera conforme a pessoa rola, para frente e para trás: a rolagem é o controle do filme. | **Visto no HTML:** `<div class="video-scrub-container" data-component-list="VideoScrubLoader" role="img" aria-label="Animation of iPhone Air rotating…">`; `<video id="cameras-video-scrub" data-res="retina" data-page-fallback=true data-alpha="true" data-video-load-kf='{"start":"a0t - 200vh"…}' data-video-progress-kf-1='{"start":"a0t - 100vh","end":"a0t - 15vh","progress":[0.0, 0.87]}'>`; vistas explodidas da camada Ceramic Shield como imagem; `product-viewer-canvas`. | A rolagem "esfrega" o vídeo dentro de uma faixa exata da página (de 0 a 87% do filme num trecho, o resto no seguinte). A animação tem texto alternativo descrevendo o que acontece. |
| 3 | Apple Vision Pro: https://www.apple.com/apple-vision-pro/ | eletrônico | Vista explodida técnica mostrando chips, sistema térmico e sensores por dentro do aparelho. | **Visto no HTML:** imagens estáticas com `alt="Technical, exploded view inside Apple Vision Pro highlighting the M5 and R1 chips"`; 14 grupos `data-anim-scroll-group`. | Vista explodida não precisa ser 3D em tempo real: um render parado e bem iluminado, com texto alternativo, já conta "o que tem dentro". |
| 4 | Apple AirPods Max, MacBook Pro, Apple Watch Ultra 3 (HTML baixado de apple.com) | eletrônico | Mesmo sistema de grupos de animação por capítulo. | **Visto no HTML:** `data-anim-scroll-group` (11 no AirPods Max), modelo `.usdz` para ver em realidade aumentada. | Sistema único de "capítulos" reaproveitado em todas as páginas de produto: método, não efeito avulso. |
| 5 | More Nutrition (estudo): https://www.awwwards.com/more-nutrition-you-deserve-more.html | bebida (matcha gelado) | O copo do produto gira e se revela quadro a quadro conforme a rolagem (render 3D, não vídeo). | **Estudo de caso:** GSAP + Canvas API, Lenis, Swiper. Primeiro trocavam o `src` da imagem, mas "ficou travado ao rolar rápido"; passaram a desenhar os quadros no canvas. Site do Dia 03/11/2025, estúdio FUTURE THREE. | Sequência de quadros vai no canvas, nunca trocando `<img>`. |
| 6 | Organimo Sea Moss (elemento): https://www.awwwards.com/inspiration/product-page-scroll-organimo | suplemento / alimento | Página de produto guiada pela rolagem. | **Ficha Awwwards:** etiquetas Product, WebGL, scroll; estúdio Unseen Studio. Mecânica não descrita. | Até a página de produto (a de comprar) pode ter o momento cinematográfico, não só a home. |
| 7 | Delta Cafés: https://deltacafes.com/en e ficha https://www.awwwards.com/sites/delta-cafes | café | "Capítulos do ciclo do café" com vídeo guiado pela rolagem; vídeo de cabeçalho que dá zoom; quiz do café com vídeos; ilustração animada da sustentabilidade. | **Visto no HTML:** Nuxt; animações Rive (`.riv`) em `<canvas>` (inclusive uma de 3400×1280 para a sustentabilidade); `<video loop muted playsinline>` com `fetchpriority="high"` só no primeiro; CMS Sanity. **Ficha:** Vue.js, Sanity, Blender; Site do Dia 13/11/2026, Bürocratik. Nota de animação 8,2. | Do grão à xícara como capítulos: o processo do produto é o roteiro. Vídeo de verdade para o que é matéria; Rive para o que é diagrama. |
| 8 | Dialed Coffee: https://www.dialedcoffee.com/ | café gelado em lata | A lata aparece em WebGL e pode ser agarrada e girada com o mouse/dedo. | **Visto no HTML:** Webflow + Shopify; `<canvas data-gl-canvas="1" data-module="webgl" class="webgl_canvas">` e um segundo canvas; classes `.webgl-is-grab` / `.webgl-is-grabbing`; Lenis; preloader em Lottie; "Site by OFF+BRAND". | Deixar a pessoa pegar o produto. O cursor de "mão" diz sem palavras que dá para girar. |
| 9 | Lightweight: https://lightweight.info/ e ficha https://www.awwwards.com/sites/lightweight | rodas de carbono para bicicleta | Animação 3D da roda guiada pela rolagem e interação 3D. | **Visto no HTML:** Next.js, `GSAPSmoothScroll`, canvas de granulação (`GrainOverlay_grainCanvas`). **Ficha:** Three.js, React, Next.js; Site do Dia 15/02/2026, VKZ Studio. | Granulação de filme por cima de tudo tira a cara de "render de computador". |
| 10 | Agrumea Farm: https://www.awwwards.com/sites/agrumea-farm | cítricos / fazenda | Herói guiado pela rolagem, página de produto. | **Ficha:** Three.js, GSAP, Nuxt.js, Lenis; Studio K95; Site do Dia 05/11/2026. Mecânica não descrita. | Produto agrícola premium também pede 3D: a origem (Sicília) vira cenário. |
| 11 | Santioni Spirits: https://www.awwwards.com/sites/santioni-spirits | destilado | Destaques listados: "Pouring Beverage" (servir a bebida como interação de mouse), "Vortex", seleção de sabor, coleção Notturno. | **Ficha:** WebGL, som; Active Theory + plan8; Site do Dia 05/10/2026 (8,09) e Site do Mês. Se o derrame é simulado ou vídeo: não confirmado. | O gesto de servir vira a interação principal: o visitante "serve" a bebida. |
| 12 | SŌM: https://www.awwwards.com/sites/som | bebida funcional | "Product Details Scroll Experience" e interação 3D com mouse. | **Ficha:** WebGL, GSAP, Vercel; .RAW; Site do Dia 04/04/2026. | Os detalhes técnicos do produto contados por rolagem, um de cada vez, com o produto sempre na tela. |
| 13 | Royal Beverage: https://www.awwwards.com/sites/royal-beverage | refrigerante | "Product Scroll" com 3 vídeos; animações SVG fluidas. | **Ficha:** sem tecnologia listada; Clleancode; Menção Honrosa. | Líquido não precisa ser 3D: forma fluida em SVG pode fazer a ponte entre fotos. |
| 14 | Bunta Beer (elemento): https://www.awwwards.com/inspiration/3d-product-scroll-animation-bunta-beer | cerveja | Animação 3D do produto na rolagem, versão de celular própria. | **Ficha:** product, scroll, 3d. Biblioteca não confirmada. | Fazer a versão de celular como peça própria, não como a de computador encolhida. |
| 15 | Aupale Vodka: https://www.awwwards.com/sites/aupale-vodka | vodka | Seção "the-bottle" com vídeo de fundo; paralaxe. | **Ficha:** Astro, HTML5, JS; Locomotive; Site do Dia 17/03/2026. Sem WebGL. | Luxo sem 3D: vídeo bem filmado + tipografia editorial + silêncio. Nem toda marca pede espetáculo. |
| 16 | Cumulus: https://www.awwwards.com/sites/cumulus | máquina de cold brew | Experiência 3D na rolagem para revelar a máquina; galeria de café. | **Ficha:** 3D, Shopify; View Source; Site do Dia 25/07/2024. | Revelação: o produto não aparece inteiro de cara, vai se mostrando. |
| 17 | Rossini Caviar (elemento): https://www.awwwards.com/inspiration/explore-caviar-rossini-caviar | caviar | "Explorar o caviar": detalhes do produto com rolagem e animação. | **Ficha:** scroll, animation; Checkmate Digitalt Bureau. | Alimento de luxo: aproximar até a textura do grão. |
| 18 | Freshpet (elemento): https://www.awwwards.com/inspiration/food-bowl-freshpet-1 | ração / alimento | Tigela de comida animada pela rolagem + carrossel de ingredientes. | **Ficha:** 3D, render, **PNG sequence**, interactive scroll; Digital Surgeons. | Render 3D exportado como sequência de imagens: realismo de render sem pesar como 3D ao vivo. |
| 19 | UND NY (elemento): https://www.awwwards.com/inspiration/ingredients-scroll-animation-und-ny | padaria / doces | Animação de ingredientes por rolagem (pão, pão de chocolate, cookie de matcha). | **Ficha:** ingredients, scroll animation; LOWORKS. Mecânica não confirmada. | Cada sabor tem seu ingrediente-herói que entra em cena. |
| 20 | Crav Burgers: https://www.awwwards.com/sites/crav-burgers | hamburgueria | Conceito de pedido de lanche "divertido", com animação de rodapé, carregamento e transição. | **Ficha:** Next.js, SVG, GSAP. Como o lanche aparece: não descrito. | Restaurante popular pede energia e humor, não solenidade. |
| 21 | Deleito Burger: https://www.awwwards.com/sites/deleito-burger-barcelona | hamburgueria | Destaques "3D Models", "Night Animation Deleito City", "Optimization". | **Ficha:** Framer, 3D, vídeo; byfugu.com; Menção Honrosa 31/10/2024. | A cidade/bairro da marca vira cenário do lanche. |
| 22 | PUMA Deviate NITRO 2: https://www.awwwards.com/sites/puma-deviate-nitro-2 | tênis de corrida | "Aventura 3D na rolagem" mostrando a espuma Nitro e a sola PumaGrip. | **Ficha:** 3D, scrolling, storytelling; LIGANOVA HORIZON. Mecânica não descrita. | Cada tecnologia do tênis vira uma cena (a espuma, a sola). |
| 23 | Nike Reactor: https://www.awwwards.com/sites/nike-reactor | tênis | Fazer sentir a espuma React ("andar sobre penas, quicar em bolhas"); montar o próprio corredor. | **Ficha:** Three.js, WebGL, GSAP, React, WebSockets; DPDK; Site do Dia 14/05/2018 (8,17). | Traduzir uma sensação física (maciez, impulso) em movimento na tela. |
| 24 | Finely Crafted: https://www.awwwards.com/sites/finely-crafted | tênis personalizado | Passeio 3D pelo ateliê onde o tênis Shoe Surgeon × Jack Daniel's foi feito. | **Ficha:** WebGL, GSAP, Vue.js, som; Monks. | Mostrar onde e por quem o produto é feito: o ateliê é o cenário. |
| 25 | Lacoste Polo Factory: https://www.awwwards.com/sites/lacoste-polo-factory | moda / tecido | Destaques "Knitting Machine", "Dyeing Machine", "Embroidering Machine" (pelos nomes, a camisa polo nasce passando pelas máquinas; dedução). | **Ficha:** Three.js, WebGL; Merci Michel; Site do Dia 21/07/2026. | A fabricação vira passeio: tricotar, tingir, bordar, em ordem. |
| 26 | Lacoste Ace Breaker: https://www.awwwards.com/sites/lacoste-ace-breaker | moda / esporte | Jogo de quebrar tijolos para ganhar ingressos e camisas. | **Ficha:** Three.js, WebGL; Merci Michel; nota de animação 9,2. | Às vezes o "efeito" certo é um jogo curto com prêmio real. |
| 27 | Cartier 365 (estudo): https://www.awwwards.com/behind-the-scenes-designing-and-building-365-a-year-of-cartier.html | joalheria | Joias 3D interativas e imagens com distorção sobre a página; "Creative Alchemy" mostra as etapas de fazer uma joia. | **Estudo de caso (14islands):** todo o conteúdo em HTML (acessível) e uma camada WebGL por cima; React Three Fiber + three.js + r3f-scroll-rig; Framer Motion; imagens convertidas para **KTX2** porque o envio para a placa de vídeo travava a página. | Conteúdo sempre em HTML; o 3D é uma camada que enfeita, nunca a única forma de ler. |
| 28 | Cartier Le Chœur des Pierres: https://www.awwwards.com/sites/cartier-le-choeur-des-pierres | alta joalheria | "Gouaché reveal": as pedras revelam o desenho em guache, o ofício e a inspiração. | **Ficha:** WebGL, animação; makemepulse; Site do Dia 20/10/2026. | Do desenho à joia: o esboço do artesão é parte do luxo. |
| 29 | Cartier Watches & Wonders 2026: https://www.awwwards.com/sites/cartier-watches-wonders-2026 | relógios | Página de produto e "universos" percorridos pela rolagem. | **Ficha:** Three.js, GLSL, Blender, gestos; Immersive Garden; Site do Dia 25/05/2026. | Cada relógio tem um mundo próprio; a rolagem passa de mundo em mundo. |
| 30 | The Watch (60fps): https://www.awwwards.com/sites/the-watch | relógio | Relógio em WebGL em tempo real "que interage com o conteúdo em volta". | **Ficha:** WebGL, Three.js, 360; Site do Dia 17/08/2026. | O produto não fica preso numa caixa: reage ao texto e à página ao redor. |
| 31 | Unique Jewelry: https://www.awwwards.com/sites/unique-jewelry | joalheria | Elemento 3D controlado pela rolagem (a ficha não diz se é o anel), modo noite em GLSL e personalização do anel. | **Ficha:** Three.js, GLSL, GSAP; pixotronics entre os créditos; endereço webgi-jewelry.vercel.app. Uso do WebGi: não confirmado na ficha. | Personalizar (metal, pedra) ao vivo é o efeito que vende joia. |
| 32 | United Carriers: https://www.awwwards.com/sites/united-carriers | logística / frete | Herói 3D interativo, narrativa e "role para explorar os setores". | **Ficha:** Three.js, GSAP, Webflow; Bearplus; Site do Dia 06/09/2026. | Logística mostra a rede (rotas, setores), não a caixa. |
| 33 | Q Industrial: https://www.awwwards.com/sites/q-industrial | indústria (tintas industriais) | "Home 3D motion" na rolagem, catálogo por setor e por superfície. | **Ficha:** 3D; Artemii Lebedev, The Thirty7, Le:mma; Site do Dia 02/06/2024. | Indústria: organizar por superfície/aplicação e deixar o material ser o herói. |
| 34 | The Quarry House: https://www.awwwards.com/sites/the-quarry-house-1 | pedra natural | Experiência imersiva para "ligar a pessoa à pedra natural", juntando origem e material. | **Ficha:** 3D, 360, navegação incomum; CUSP + SALT AND PEPPER; Site do Dia 01/12/2022. | Pedra: da pedreira à peça; a origem é o argumento. |
| 35 | Marvell Tile & Stone: https://www.awwwards.com/sites/marvell-tile-stone | revestimento / pedra | Jornada contínua por obras de alto padrão. | **Ficha:** React, Next.js, gestos; Humaan; Site do Dia 07/05/2026. | Para pedra e arquitetura, a obra pronta em foto grande vale mais que efeito. Silêncio visual. |
| 36 | iyO One (elemento): https://www.awwwards.com/inspiration/interactive-webgl-exploded-view-iyo | eletrônico | Vista explodida interativa em WebGL guiada pela rolagem. | **Ficha:** WebGL, exploded view, scroll animation. | Vista explodida ao vivo quando o "por dentro" é o argumento de venda. |
| 37 | Superlist (estudo): https://www.awwwards.com/superlist.html | aplicativo (objetos 3D) | Objetos 3D animados avançam e recuam com a rolagem. | **Estudo de caso:** Blender → glTF; animação "assada" em quadros-chave ficou pesada, refizeram com esqueleto (rig) e ficou leve; script no Houdini apagou faces que a câmera não vê; Draco cortou o tamanho "pelo menos pela metade"; Three.js + GSAP percorrem os quadros-chave pela rolagem; matcap em vez de luz dinâmica. | Apagar o que a câmera não vê e trocar luz calculada por luz pintada (matcap) para caber no celular. |
| 38 | Floema (estudo): https://www.awwwards.com/floema-spaces-for-people-made-for-life.html | móveis | Cada produto tem modelo 3D que se pode girar; transições de estação geradas por IA; pássaros feitos por IA. | **Estudo de caso:** Midjourney na exploração, depois refeito em 3D; IA gerou as transições de estação a partir dos renders próprios; GLB processado no CMS com glTF Transform + Meshoptimizer + Draco; **o laço de renderização para quando nada se mexe**; sombras calculadas uma vez e guardadas; máscaras de folhas empacotadas nos canais de uma textura em vez de vídeo; Nuxt, Sanity, Lenis, GSAP, Rive, Three.js. | IA entra como ferramenta dentro do processo (exploração, transições), com direção de arte humana; não substitui o render do produto real. |
| 39 | Lusion (estudo): https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html | estúdio (técnica) | Vídeo pré-renderizado sincronizado com cena WebGL ao vivo; tecido simulado. | **Estudo de caso:** número do quadro gravado em binário dentro do próprio vídeo e lido com `readPixels()`, porque `video.currentTime` não é preciso em todo navegador; tecido simulado no Houdini e guardado (~220 KB); animação de vértices em texturas PNG, 11 quadros-chave para 66 quadros, interpolados ao vivo; 4.096 vértices no computador, 1.024 no celular. Frase: "Você não precisa fazer tudo em tempo real." | Pré-calcular o caro (física, luz) e deixar ao vivo só o que reage à pessoa. |
| 40 | ATMOS (estudo): https://www.awwwards.com/case-study-atmos.html | experiência (técnica) | A câmera voa por um trilho de nuvens conforme a rolagem. | **Estudo de caso (Leeroy):** trilho em curva Catmull-Rom; rolagem lida sem rolar a página (virtual-scroll-handler); nuvens do Blender comprimidas com Draco e duplicadas variando escala; partículas de vento só aparecem com rolagem rápida; troca de cena misturando dois passes com ruído Perlin; desfoque radial 2D no lugar de profundidade de campo real; granulação própria; no celular a câmera se afasta do trilho para o texto caber. | Efeito ligado à velocidade da rolagem (rolou rápido, venta). Imitar profundidade de campo de forma barata. |
| 41 | Igloo Inc. (estudo): https://www.awwwards.com/igloo-inc-case-study.html | experiência (técnica) | Blocos de gelo, partículas e volumes animados no navegador. | **Estudo de caso:** Three.js, Svelte, GSAP, Vite; abertura feita no motor (não vídeo); transições com aberração cromática, deslocamento e gelo em shader; exportador próprio de volumes VDB, comprimido "menor que uma imagem comum"; partículas que mudam de cor com a velocidade. | Quando o tema é matéria (gelo, fumaça), shader + volume leve substitui vídeo pesado. |
| 42 | Immersive Garden (estudo): https://www.awwwards.com/case-study-immersive-gardens-new-website.html | estúdio (técnica) | Projetos em 3D realista sem estourar a memória da placa de vídeo. | **Estudo de caso:** three.js; Blender, Houdini, ZBrush; exportação automática com gltf-transform; compressão KTX no servidor; empacotamento de canais nas texturas; GSAP + Lenis; Nuxt. | Realismo é orçamento: comprimir para a placa de vídeo é parte do acabamento. |
| 43 | Gentlerain.ai (elemento): https://www.awwwards.com/inspiration/test-gentlerain-ai | tecnologia | "Vídeo 3D guiado pela rolagem". | **Ficha:** scroll, 3d, animation, ai; Zajno. Como a IA foi usada: não confirmado. | Sinal de que vídeo 3D guiado pela rolagem já aparece em premiação ligado a IA (sem detalhe de processo). |
| 44 | VilenDesign: https://www.awwwards.com/sites/vilendesign | portfólio feito com IA | Portfólio "feito com IA (Claude Code)", com sistema próprio que gera logos, diagramas e cenas isométricas. | **Ficha:** CSS, TypeScript, Vite; Indicado 08/09/2026; notas 5,4–6,6. | Feito com Claude Code chega a ser indicado, mas nota mediana: a IA não dispensa direção de arte. |

Listas de prêmio abertas para escolher as referências: https://www.awwwards.com/websites/e-commerce/ , https://www.awwwards.com/inspiration_search/food-drink/ , https://www.awwwards.com/inspiration_search/winner_category_product/ , perfis https://www.awwwards.com/active_theory/ e https://www.awwwards.com/locomotive/ , fichas https://www.awwwards.com/sites/savor (Resn, alimento, Site do Dia 10/09/2025, rolagem narrativa sem 3D listado) e https://www.awwwards.com/sites/the-watch.

---

## Técnicas por trás (todas vistas acima)

### 1. Filme curto com quadro inicial e final (modelo AirPods Pro)
- **O que é:** cada capítulo tem um vídeo de 2–6 s. Antes de tocar mostra a foto do primeiro quadro; quando acaba, fica a foto do último. O vídeo só baixa quando a seção está a ~1,5 tela de distância e toca quando entra na faixa certa.
- **Quando vale:** quase sempre. É o jeito mais seguro de dar vida ao produto (pacote abrindo, tampa girando, café caindo na xícara).
- **Peso:** baixo a médio; um vídeo curto por capítulo, carregado sob demanda. Fundo transparente (vídeo com alfa) custa mais.
- **Celular / menos movimento:** a Apple troca o tamanho pelo mapa de tamanhos (`xlarge→large`, `xsmall→small`) e desliga tudo com `reduced-motion` ou sem suporte: fica a foto final, que já conta a história. **No Pixel: o quadro final é sempre uma foto boa por si só.**

### 2. Vídeo esfregado pela rolagem (modelo iPhone Air)
- **O que é:** o `currentTime` do vídeo segue a posição da rolagem; rolar para trás volta o filme. A Apple define faixas: de tal ponto a tal ponto, o vídeo vai de 0% a 87%.
- **Quando vale:** quando o movimento do produto é o argumento (girar para mostrar a câmera, abrir o pacote, servir a bebida) e a pessoa precisa controlar.
- **Peso:** médio a alto; o vídeo inteiro precisa estar baixado antes da faixa (Apple carrega 200vh antes). **Não confirmado no HTML da Apple:** como o vídeo é codificado. Na prática nossa, para o vídeo responder bem ao voltar, ele precisa de quadro-chave muito frequente; isso é recomendação nossa, não algo visto.
- **Celular / menos movimento:** `data-page-fallback=true` (imagem parada); `role="img"` com descrição da animação. Pixel: no celular, se o vídeo não estiver pronto, mostrar a foto e liberar a rolagem; com menos movimento, foto final.

### 3. Sequência de quadros desenhada em canvas (More Nutrition, Freshpet)
- **O que é:** exportar o render (ou o vídeo do Nim) como 60–150 imagens numeradas e desenhar no `<canvas>` o quadro que corresponde à rolagem (GSAP ScrollTrigger).
- **Quando vale:** quando o vídeo esfregado engasga, quando o fundo precisa ser transparente com recorte limpo, ou quando cada quadro precisa ser perfeito (embalagem com rótulo legível).
- **Peso:** alto em quantidade de arquivos; resolver com WebP/AVIF, menos quadros no celular e pré-carga dos primeiros. More Nutrition provou: trocar o `src` de `<img>` trava em rolagem rápida; canvas não.
- **Celular / menos movimento:** metade dos quadros e menor resolução; com menos movimento, só o quadro final.

### 4. 3D em tempo real com modelo comprimido (Floema, Superlist, Unique Jewelry, Dialed Coffee)
- **O que é:** modelo GLB do produto girado pela pessoa ou pela rolagem (Three.js / React Three Fiber).
- **Quando vale:** quando a pessoa precisa **pegar** e **escolher** (personalizar joia, trocar sabor, girar a lata). Não vale para líquido, comida ou tecido realista: aí é vídeo.
- **Peso:** médio; Draco/Meshoptimizer reduzem a malha pela metade ou mais (Superlist); matcap no lugar de luz calculada; **parar o laço de renderização quando nada se mexe** (Floema); sombras calculadas uma vez.
- **Celular / menos movimento:** menos vértices; sem giro automático; imagem estática do modelo se a placa de vídeo for fraca.

### 5. Pré-calcular o caro, deixar ao vivo só a reação (Lusion, Superlist)
- **O que é:** física (tecido, líquido, grãos) simulada antes no Houdini/Blender e guardada como animação; ao vivo só a luz que segue o mouse ou a mistura entre estados.
- **Quando vale:** sempre que houver matéria se mexendo (tecido caindo, grãos derramando).
- **Peso:** baixo a médio (o tecido da Lusion: ~220 KB; 983 KB no computador, 246 KB no celular).
- **Celular / menos movimento:** versão com menos pontos; com menos movimento, o estado final.

### 6. Vídeo pré-renderizado casado com camada ao vivo (Lusion)
- **O que é:** o fundo cinematográfico é vídeo (luz perfeita) e por cima roda uma cena WebGL simples alinhada à mesma câmera, que reage ao cursor. Para casar quadro a quadro, a Lusion gravou o número do quadro dentro do vídeo e leu com `readPixels()`.
- **Quando vale:** raramente; só em herói de alto orçamento onde a luz realista e a interação precisam coexistir.
- **Peso:** alto (o próprio estúdio diz que é caro). Pixel: versão barata = vídeo de fundo + brilho/partículas em canvas sem sincronia exata.
- **Celular / menos movimento:** só o vídeo (ou a foto final).

### 7. Câmera em trilho guiada pela rolagem (ATMOS)
- **O que é:** a rolagem move a câmera por uma curva dentro de uma cena; textos e objetos ficam ao longo do caminho.
- **Quando vale:** viagem pela origem (fazenda, pedreira, fábrica, rota logística).
- **Peso:** médio. Truques vistos: duplicar poucos modelos variando escala; partículas só com rolagem rápida; desfoque radial 2D no lugar de profundidade de campo real; granulação.
- **Celular / menos movimento:** a ATMOS afasta a câmera e aproxima o texto no celular; com menos movimento, capítulos com fotos fixas.

### 8. Texturas prontas para a placa de vídeo (Cartier 365, Immersive Garden, Floema)
- **O que é:** converter imagens usadas no WebGL para KTX2 e empacotar várias máscaras em tons de cinza nos canais R, G, B, A de uma só textura.
- **Quando vale:** em todo site com WebGL e muitas imagens; a Cartier fez porque o envio das imagens para a placa travava a página.
- **Peso:** arquivo um pouco maior, mas página sem travadas.
- **Celular / menos movimento:** texturas menores por tamanho de tela.

### 9. HTML acessível por baixo, WebGL por cima (Cartier 365, Superlist, Apple)
- **O que é:** todo texto e conteúdo ficam no HTML; o 3D/distorção é uma camada que acompanha os elementos da página (r3f-scroll-rig, mapeamento DOM→WebGL). Animação tem descrição em `aria-label`.
- **Quando vale:** sempre. É o que deixa o site ser encontrado no Google e lido por leitor de tela.
- **Peso:** nenhum extra; é organização.
- **Celular / menos movimento:** desligar a camada e o site continua inteiro.

### 10. Ilustração animada em Rive (Delta Cafés, Floema)
- **O que é:** animação vetorial interativa (`.riv`) em canvas, muito mais leve que vídeo.
- **Quando vale:** diagramas de processo, ícones vivos, mapas de origem, ciclo de sustentabilidade. Não para o produto em si (o produto pede foto/vídeo real).
- **Peso:** baixo.
- **Celular / menos movimento:** pausar no estado final.

### 11. Vista explodida (Apple Vision Pro, iPhone Air, iyO)
- **O que é:** as partes do produto se separam para mostrar camadas (chips, lentes, camadas de vidro, ingredientes de um lanche, camadas de um piso).
- **Quando vale:** quando o "por dentro" vende: eletrônico, calçado (entressola), lanche (camadas do burger), revestimento (camadas do porcelanato), máquina.
- **Peso:** baixo como imagem parada (Apple usa render parado); alto como 3D ao vivo (iyO).
- **Celular / menos movimento:** a imagem explodida parada.

### 12. Pós-processamento que tira a cara de computador (Lightweight, ATMOS, Igloo)
- **O que é:** granulação de filme em canvas, aberração cromática, desfoque radial, transições por ruído.
- **Quando vale:** em doses pequenas, para dar textura de câmera de cinema.
- **Peso:** baixo (granulação) a médio (cadeia de shaders).
- **Celular / menos movimento:** granulação parada; sem transições com distorção.

---

## Ferramentas de IA para imagem e vídeo

**Aviso honesto:** as páginas oficiais (Runway, Kling, Google Veo, Luma, Higgsfield, Seedance/ByteDance, OpenAI) **não abriram** nesta sessão (a rede não permite esses endereços; ver "Não abriu"). O que segue foi **confirmado no catálogo de modelos do Nim** (`models_explore`, consulta de 18/12/2026), que é a ferramenta que o estúdio usa de fato. Preço em créditos muda; não está aqui.

### Vídeo
| Modelo (no Nim) | Entrada | Duração | Resolução | O que serve para o Pixel |
|---|---|---|---|---|
| **Kling O1 Keyframes** | **exatamente 2 imagens: primeiro quadro, depois último quadro ("a ordem importa")** + texto até 2.500 caracteres | não exposta | não exposta (sem escolha de proporção) | O mais direto para "pacote fechado → pacote aberto", "lata parada → lata servindo": nós desenhamos o começo e o fim, a IA faz o meio. Sem som. |
| **Seedance 2** (imagem→vídeo) | até 9 imagens de referência | 4–15 s | 480p, 720p, 1080p, 4k; proporções 16:9, 9:16, 1:1, 4:3, 3:4, 21:9 | Qualidade cinematográfica, movimento natural; 4k para herói. Gera som. |
| **Seedance 2 Fast** | até 9 imagens | 4–15 s | 480p, 720p | Descrito como o padrão para animar uma foto "preservando bem o quadro de entrada": rascunhos baratos. |
| **Seedance 2.5** | até 30 imagens | 4–30 s | até 1080p | Planos mais longos com o produto consistente. |
| **Seedance 2.6** | até 30 imagens, 10 vídeos e 10 áudios de referência | 4–30 s | 720p, 1080p | Muitas referências do produto real para manter rótulo e forma. |
| **Seedance 2 / 2.5 Advanced Mode** | imagem + vídeo + áudio de referência (2.5 também edita vídeo existente) | até 15 s / 30 s | até 4k / 1080p | Usar um vídeo de referência de movimento (ex.: derrame filmado) para guiar o gesto. |
| **Veo 3.1** (com e sem som; Fast; Lite) | 1 imagem | 8 s | 720p, 1080p; 16:9 e 9:16 (confirmado no Fast + Sound) | Quando o som faz parte (chiado da chapa, gelo no copo). |
| **Kling 4.0** | até 10 imagens | 3–30 s | 720p/1080p (texto) | Alternativa com várias referências. |
| **Omni Flash 1.2** (Gemini) | até 10 imagens de referência (produto, pessoa, lugar) | 3–10 s | 360p até 4K; 16:9 ou 9:16 | Descrito "para planos de produto montados a partir de referências", não para animar uma foto única. |
| **HappyWan / Prime** (Alibaba) | até 50 imagens (avançado: +10 vídeos, +10 áudios) | 2–45 s | 480p–1080p | Plano longo contínuo com produto que precisa ficar igual. |
| **LTX-2.5 Fast** | 1 imagem | até 20 s | até 4K | Clipe longo em alta resolução. |
| **Runway** (imagem→vídeo) | 1 imagem | até 10 s | não exposta | Sem som. |

### Imagem (para criar o quadro inicial, o final e as variações)
| Modelo (no Nim) | Referências | Resolução | Para quê |
|---|---|---|---|
| **Nano Banana 3 Edit** | até 14 imagens | até 8K | Padrão do catálogo para editar e combinar referências "mantendo identidades" (produto, pessoa, lugar). Bom para gerar o quadro final a partir da foto real. |
| **Nano Banana Pro Edit** | até 14 | até 4K | Edições que precisam manter a identidade reconhecível. |
| **GPT Image 2** | até 5 na edição | 1K, 2K, 4K | Edição a partir da foto real. |
| **GPT Image 2.5 / 2.6** (Flare, Sunburst) | até 16 | 1K, 2K, 4K | Muitas referências por geração. |
| **FLUX 3.1 Edit** | até 10 ("imagem 1, imagem 2") | até 4K | Colocar o produto numa cena "deixando o resto da imagem intacto"; rápido. |
| **Seedream 5.5 Edit** | até 10 | até 2K | Reiluminação de estilo cinematográfico. |
| **Higgsfield Soul** | só texto | não exposta | Sem descrição no catálogo; capacidade não confirmada. |

**Não confirmado:** Luma (não aparece no catálogo do Nim e o site não abriu); controle de câmera nomeado (órbita, travelling) de qualquer modelo: o catálogo não expõe esse parâmetro.

---

## Não abriu

**Bloqueados pela rede desta sessão (tentei e falhou):**
- Marcas: www.rolex.com, www.porsche.com, www.nike.com, www.louisvuitton.com (endereço não resolve: fora da lista de domínios permitidos).
- Sites premiados (o Awwwards abriu, o site em si não): agrumeafarm.it, santionispirits.com, accentboissons.com, thunder-buns.com, kingriver.com.au, yaas-energy.com, impastofornoantico.com, otsuka-air.jp, theobromachocolat.com, morphowater.com, thewatch.60fps.fr, members-play.lacoste.com, premotio.com, drone.riotters.com, organimo.com, girard-perregaux.com, project2075.oakley.com, mola-zone.com, selvafragrances.com, matchayama.com, ceragres.ca, ayocin.com (todos recusados pelo filtro de rede, HTTP 403).
- https://www.apple.com/iphone-17-pro/ abriu, mas a leitura não mostrou nada sobre animação; não usado.
- Fichas Awwwards que deram erro: https://www.awwwards.com/sites/truck-n-roll (404).

**Não tentados depois do bloqueio** (a orientação da sessão foi parar de testar endereços novos): CSS Design Awards, FWA, Webby Awards; páginas oficiais de Runway, Kling, Google Veo/DeepMind, Luma, Higgsfield, ByteDance Seed, OpenAI; sites dos estúdios (Active Theory, Lusion, Locomotive, Resn, Immersive Garden, Dogstudio, 14islands); tutoriais da CSS-Tricks e fórum do GSAP sobre a técnica da Apple (apareceram só na busca, não foram abertos). Para completar esta biblioteca com eles, é preciso liberar esses domínios na rede do ambiente.
