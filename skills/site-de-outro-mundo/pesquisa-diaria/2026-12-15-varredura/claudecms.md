# Varredura funda: galeria Claude CMS (claudecms.com/examples/)

Data: 15/12/2026. Frente: galeria de exemplos do Claude CMS, sites feitos com Claude para vários segmentos.
Método: Playwright (Chromium headless, sem GPU). No computador (1440×900), 6 prints por site (0, 20, 40, 60, 80 e 100% da rolagem, rolando pela roda do mouse). No celular (390×844, toque, UA de iPhone), 2 prints: topo e 45%. Um ou mais prints da interação principal. Prints com movimento reduzido nos sites que animam. Peso medido pelo CDP (bytes transferidos). Leitura do HTML, CSS e JS próprios de cada site (`claudecms-html/raw/`). O widget promocional do CMS (embed.js) foi bloqueado para não cobrir os prints.

Pastas:
- Prints: `/tmp/claude-0/s/445550524274/scratchpad/varredura/claudecms/` (471 JPGs) e `.../claudecms/sub/` (127 JPGs das subpáginas).
- Folhas de contato: `/tmp/claude-0/s/445550524274/scratchpad/varredura/claudecms-folhas/`.
- HTML, metadados e busca de técnica: `/tmp/claude-0/s/445550524274/scratchpad/varredura/claudecms-html/` (meta.json, sub_meta.json, tecnica.json, raw/).
- Scripts: `/tmp/claude-0/s/445550524274/scratchpad/varredura/scripts/ccms_*.py`.

Convenção dos prints: `<slug>-d1..d6` (computador), `-m1`/`-m2` (celular), `-i1..` (interação), `-rm` (movimento reduzido).

Com o cdn.jsdelivr.net liberado, o 3D das lojas abriu. Honeystone e MarbleArc /women carregam three.js, a bolsa GLB e o HDR. Continuam fora: os efeitos WebGPU (sem GPU no headless) e as fotos de produto servidas por commerce.receptive.media (host bloqueado). Por isso as grades de produto das quatro lojas aparecem vazias nos prints.

---

## 1. Inventário completo

URL base: `https://claudecms.com`. Galeria reaberta e rolada até o fim, com "Show 9 more" clicado até "44 of 44 shown". São 44 cards de exemplo, 3 cards de categoria (hero banners, efeitos, formulários) e o link de building blocks: **48 entradas**. **Novo em relação ao links.txt (47): `/vintry/`** (vinhateria independente de York).

Fontes: "sistema" quer dizer só fontes do sistema (Iowan Old Style, -apple-system, ui-monospace), sem webfont.

| # | Slug | URL completa | Segmento | Peso | Fontes | Abriu? / observação |
|---|---|---|---|---|---|---|
| 1 | store-demo | https://claudecms.com/store-demo/ | loja-modelo do CMS | 34 KB | sistema | Abriu. Loja padrão vazia, sem conteúdo próprio. Não agrega. |
| 2 | 38-bauhaus | https://claudecms.com/uploads/examples/38-bauhaus.html | cultura, história | 2,75 MB | Helvetica Neue | Abriu. Vídeo 720p de 2,1 MB. Movimento reduzido ok. |
| 3 | marblearc | https://claudecms.com/marblearc/ | moda | 5,3 MB | Inter, Outfit | Abriu. Fotos de produto (receptive.media) bloqueadas. Lookbook e hero ok. |
| 3b | marblearc /women | https://claudecms.com/marblearc/women | moda | | Inter, Outfit | Abriu. Bolsa 3D GLB no mosaico (marblearc-women-i1). |
| 4 | honeystone | https://claudecms.com/honeystone/ | moda, boutique | 8,9 MB | Inter, Fraunces | Abriu. GLB de 630 KB, studio.hdr de 1,6 MB, hero.webm de 1,6 MB. 3D ok via jsdelivr. |
| 5 | 35-glide | https://claudecms.com/uploads/examples/35-glide.html | produto (calçado) | 7,3 MB | Inter Tight | Abriu. Com movimento reduzido ainda toca 1 vídeo (falha). |
| 6 | 35-glide-air | https://claudecms.com/uploads/examples/35-glide.html?edition=air | produto, edição 2 | 6,1 MB | Inter Tight | Abriu. Mesma página, outra edição (JSON + data-t). |
| 7 | 36-ashcombe-vale | https://claudecms.com/uploads/examples/36-ashcombe-vale.html | escritório de advocacia | 1,4 MB | Fraunces, system-ui | Abriu. |
| 8 | pannier | https://claudecms.com/pannier/ | torrefação, assinatura | 10,2 MB | Inter, Bricolage Grotesque | Abriu. Fotos de produto bloqueadas. Vídeo do torrador ok. |
| 9 | **vintry** (NOVO) | https://claudecms.com/vintry/ | vinhateria | 5,8 MB | Inter, Cormorant Garamond | Abriu. Confirmação de idade (só cliquei "tenho idade", sem formulário). |
| 10 | 37-arc | https://claudecms.com/uploads/examples/37-arc.html | álbum de fotos | 3,8 MB | Iowan Old Style, Helvetica Neue | Abriu. |
| 11 | 01-saas-analytics | https://claudecms.com/uploads/examples/01-saas-analytics.html | SaaS | 12 KB | sistema | Abriu. Visual genérico de IA. Não entra. |
| 12 | 02-fintech | https://claudecms.com/uploads/examples/02-fintech.html | banco digital | 12 KB | sistema | Abriu. Números sem fonte. Não entra. |
| 13 | 03-fitness | https://claudecms.com/uploads/examples/03-fitness.html | academia | 9 KB | sistema | Abriu. Genérico. |
| 14 | 04-restaurant | https://claudecms.com/uploads/examples/04-restaurant.html | restaurante | 10 KB | sistema | Abriu. Genérico, sem foto. |
| 15 | 05-travel | https://claudecms.com/uploads/examples/05-travel.html | turismo | 12 KB | sistema | Abriu. Genérico. |
| 16 | 06-mobile-app | https://claudecms.com/uploads/examples/06-mobile-app.html | app | 12 KB | sistema | Abriu. Bolhas pastel. Não entra. |
| 17 | 07-agency | https://claudecms.com/uploads/examples/07-agency.html | agência | 7 KB | sistema | Abriu. Genérico. |
| 18 | 08-product | https://claudecms.com/uploads/examples/08-product.html | relógio | 9 KB | sistema | Abriu. Relógio desenhado em CSS. Não entra. |
| 19 | 09-realestate | https://claudecms.com/uploads/examples/09-realestate.html | imobiliária | 10 KB | sistema, Palatino | Abriu. Casa em CSS. Fraco. |
| 20 | 10-event | https://claudecms.com/uploads/examples/10-event.html | evento | 12 KB | sistema | Abriu. Genérico. |
| 21 | 11-lawfirm | https://claudecms.com/uploads/examples/11-lawfirm.html | advocacia | 10 KB | sistema, Georgia | Abriu. Sóbrio, sem mecânica. |
| 22 | 12-education | https://claudecms.com/uploads/examples/12-education.html | educação infantil | 11 KB | sistema | Abriu. Genérico. |
| 23 | 13-podcast | https://claudecms.com/uploads/examples/13-podcast.html | podcast | 10 KB | sistema | Abriu. Genérico. |
| 24 | 14-devtool | https://claudecms.com/uploads/examples/14-devtool.html | ferramenta dev | 11 KB | ui-monospace | Abriu. Terminal. Fraco. |
| 25 | 15-nonprofit | https://claudecms.com/uploads/examples/15-nonprofit.html | ONG | 12 KB | sistema | Abriu. "£50 = 5 m² de recife" é boa mecânica, mas os números são inventados. |
| 26 | 16-architecture | https://claudecms.com/uploads/examples/16-architecture.html | arquitetura | 9 KB | sistema | Abriu. Genérico. |
| 27 | 17-coffee | https://claudecms.com/uploads/examples/17-coffee.html | café | 11 KB | Iowan Old Style | Abriu. Pacote em CSS. Não entra. |
| 28 | 18-wedding | https://claudecms.com/uploads/examples/18-wedding.html | fotografia de casamento | 11 KB | Georgia | Abriu. Sem foto real. |
| 29 | 19-health | https://claudecms.com/uploads/examples/19-health.html | clínica | 12 KB | sistema | Abriu. Genérico. |
| 30 | 20-skincare | https://claudecms.com/uploads/examples/20-skincare.html | cosmético | 10 KB | sistema | Abriu. Antes e depois desenhado em CSS, "104 participants" inventado. Não entra. |
| 31 | 21-photography-modernist | https://claudecms.com/uploads/examples/21-photography-modernist.html#dark | fotógrafo | 15 KB | Helvetica Neue | Abriu. "Fotos" em CSS. A mecânica de troca de parede vale. |
| 32 | 22-photography-portrait | https://claudecms.com/uploads/examples/22-photography-portrait.html?v=2#light | fotógrafo de retrato | 591 KB | Helvetica Neue, mono | Abriu. Fotos webp reais. |
| 33 | 23-photography-street | https://claudecms.com/uploads/examples/23-photography-street.html#dark | fotógrafo de rua | 18 KB | Helvetica Neue | Abriu. "Fotos" em CSS. |
| 34 | 24-film-studio | https://claudecms.com/uploads/examples/24-film-studio.html | estúdio de cinema | 34 KB | sistema | Abriu. |
| 35 | 25-auction-house | https://claudecms.com/uploads/examples/25-auction-house.html | leiloeiro | 36 KB | sistema | Abriu. Esculturas em SVG (o objeto não entra; a mecânica entra). |
| 36 | 26-audio-hardware | https://claudecms.com/uploads/examples/26-audio-hardware.html | fabricante de módulos de som | 38 KB | sistema | Abriu. |
| 37 | 27-museum-exhibition | https://claudecms.com/uploads/examples/27-museum-exhibition.html | museu | 34 KB | sistema | Abriu. **Celular quebra**: scrollWidth 1195, painel de ingresso cortado (m2). |
| 38 | 28-tea-house | https://claudecms.com/uploads/examples/28-tea-house.html | casa de chá | 34 KB | sistema | Abriu. |
| 39 | 29-ski-resort | https://claudecms.com/uploads/examples/29-ski-resort.html | estação de esqui | 39 KB | sistema | Abriu. **Celular estoura** (scrollWidth 738). Movimento reduzido ok. |
| 40 | 30-sailmaker | https://claudecms.com/uploads/examples/30-sailmaker.html | veleria | 38 KB | sistema | Abriu. |
| 41 | 31-private-aviation | https://claudecms.com/uploads/examples/31-private-aviation.html | fretamento de jato | 36 KB | sistema | Abriu. Jato em SVG. |
| 42 | 32-bespoke-tailoring | https://claudecms.com/uploads/examples/32-bespoke-tailoring.html | alfaiataria | 35 KB | sistema | Abriu. |
| 43 | 33-fusion-energy | https://claudecms.com/uploads/examples/33-fusion-energy.html | energia (indústria de ponta) | 42 KB | sistema | Abriu. O segundo disparo estourou o tempo; i1 e i9 bastam. |
| 44 | 34-hardware-store | https://claudecms.com/uploads/examples/34-hardware-store.html | material de construção | 97 KB | Inter, Archivo | Abriu. Produtos em SVG chapado. Não entra como visual. |
| 45 | hero-banners | https://claudecms.com/hero-banners | categoria (25 heroes) | 5,3 MB | Jost, Inter | Abriu. Ver subpáginas. |
| 46 | animation-effects | https://claudecms.com/animation-effects | categoria (6 efeitos) | 1,9 MB | Jost, Inter | Abriu. |
| 47 | forms | https://claudecms.com/forms | categoria (6 formulários) | 329 KB | Jost, Inter | Abriu. Nada enviado. |
| 48 | building-blocks | https://claudecms.com/building-blocks | documentação de padrões | 479 KB | Jost, Inter | Abriu. Pouco valor. |

### Subpáginas (55)

Hero banners (`https://claudecms.com/uploads/hero-banners/<nome>.html`): 01-split-gradient, 02-aurora (estoura no celular, 687 px), 03-particle-field, 04-typewriter, 05-product-shot, 06-logo-marquee, 07-spotlight, 08-bento, 09-diagonal-split, 10-image-collage, 11-kinetic-words, 12-glass-panel, 13-terminal (estoura no celular, 561 px), 14-parallax-layers, 15-editorial, 16-slider, 17-stats-bar, 18-video-loop, 19-brutalist e 20-countdown. Todos abriram. Nenhum entra: aurora, vidro, gradiente roxo, bento genérico. Renderizaram e são citáveis: 21-liquid-metaballs, 22-world-is-yours (Terra procedural), 24-bauhaus e 25-bauhaus-mosaic (triângulos recortando vídeo de drone). 23-more-fire **não renderizou** ("No WebGPU support").

Efeitos (`https://claudecms.com/uploads/effects/<nome>.html`): earth-night abriu (sol nasce sobre a Terra com a rolagem), neon-sign e cube-intro abriram. edge-fire e emboss-flat saíram pretos ou vazios (WebGPU, sem GPU no headless). point-cloud estourou o tempo no computador (60 s) e abriu no celular.

Formulários (`https://claudecms.com/uploads/forms/<nome>.html`): 01-wizard, 02-dontmakemethink, 03-checkout, 04-booking (o bilhete da reserva vai se preenchendo ao lado), 05-signup (mascote que acompanha o cursor, truque) e 06-feedback. Todos abriram. Nenhum foi enviado.

Building blocks (`https://claudecms.com/building-blocks/<nome>`), 18 páginas: accordions-tabs, auth-members, blog-layouts, booking-scheduling, cards-and-grids, contact-forms, dark-mode, data-tables-search, email-newsletter, image-galleries, js-animations, maps-location, modals-overlays, multi-step-forms, navigation-menus, pricing-tables, seo-structured-data e testimonials. Todas abriram. São documentação de código genérica e não entram.

### Leitura geral da galeria

Há três gerações:
- **01 a 20**: 7 a 12 KB, fontes do sistema, sem imagem. É o "site de IA" genérico. Quase nada entra.
- **21 a 34**: 34 a 42 KB, tudo em SVG e canvas, sem uma foto sequer. Cada arquivo abre com um comentário de brief (Page / Design style / assinatura / Suits) e cada site tem um **simulador do ofício** que mexe na página inteira. É a geração mais rica em mecânica e a mais pobre em matéria (não tem foto).
- **35 a 38 e as lojas** (marblearc, honeystone, pannier, vintry): de 1,4 a 10 MB, com foto real, vídeo e GLB. É a geração mais perto da nossa régua.

---

## 2. Tabela de achados

| Link | Segmento | Mecânica | O detalhe que faz parecer caro | Como fazer | Agrega ou não entra |
|---|---|---|---|---|---|
| 35-glide | produto | Clipes curtos que tocam uma vez quando entram no quadro, seguram o último quadro e voltam a zero só quando saem. Só o hero tem `src`; os outros guardam em `data-src` e soltam o decodificador ao sair. | O vídeo "acontece" quando você chega e fica parado no quadro final, como foto. Nada fica em loop. | IntersectionObserver com dois limiares (entra ≥55%, sai ≤12%), `warm()` a uma tela de distância, `release()` que tira o src. Clipes de 2 a 4 s, 200 a 800 KB, com poster. Nim gera o clipe a partir da foto real. | **Agrega**: resolve a lacuna 2 (matéria filmada) sem matar o celular. |
| 37-arc | álbum | `--p` de 0 a 1 com a rolagem; `--page-bg: color-mix(in srgb, var(--dark) calc(var(--p)*100%), #fff)`. Texto e tons secundários também por color-mix. | A sala escurece enquanto você entra na galeria. A troca de material acontece sem corte. | Uma variável por seção (ScrollTrigger `onUpdate` ou scroll-timeline) e todas as cores derivadas por color-mix. | **Agrega**: resolve a lacuna 3 (troca de material entre seções). |
| 21/22/23 | fotógrafo | Botão de parede (branco/escuro) que "re-pendura" as obras: a parede muda e as fotos ficam. | Galeria física, e não tema escuro. | Tokens de parede, moldura e passe-partout num atributo `data-wall`. | Agrega como gesto (a parede como material). As "fotos" em CSS de 21 e 23 não entram. |
| 28-tea-house | casa de chá | Um token `--hue` gera a paleta inteira em hsl (accent, ink, mid, soft, wash). Escolher a folha repinta a página. Avisa ao escaldar: "Too hot. Sencha scalds above 82°C, you are 17°C over". | A cor vem da folha escolhida, não do designer. O site corrige o cliente como um mestre de chá faria. | 6 a 8 tokens derivados de `--hue` e `--sat`, com contraste verificado nos extremos. | **Agrega** (repintar e simulador que diz não). |
| 27, 24, 29, 32 | museu, cinema, esqui, alfaiataria | A escolha repinta os tokens de destaque: sala do museu, LUT do filme (até o botão "Book tickets" muda de cor), hora do dia (amanhecer, noite), tecido do terno. | A página inteira responde a uma decisão do visitante. | Mesmo mecanismo do chá. No esqui, a hora move altitude e azimute do sol. | Agrega. 27 e 29 quebram no celular: aviso. |
| 33-fusion | indústria de ponta | Simulador que **recusa** o disparo impossível: o plasma fica vermelho e aparece "interlock held". Magenta só no plasma. | Mostra domínio técnico pela recusa, não pela promessa. | Estado de erro desenhado com a linguagem do próprio ofício (intertravamento). | Agrega. Já está parcialmente na skill (fusão); o novo é o padrão "não, porque, faça isto". |
| 31-aviation | fretamento | "1 passenger over capacity… Latitude takes 9 [Switch to midsize]"; preço £15.637 detalhado. | Diz não e oferece o botão da saída. | Validação com sugestão acionável. | Agrega (mecânica). Jato em SVG não entra. |
| 25-auction | leiloeiro | Lances ao vivo de £7.000 a £7.500; pílula no menu "Sale 402 Lot 11 £7,500"; "The hammer is not the invoice" com a fatura detalhada; cadeia de procedência com documento em cada elo. | Transparência de custo total e prova encadeada. | Pílula fixa no menu que recebe o estado do simulador. Linha do tempo com anexo por elo. | **Agrega** (3 mecânicas). Esculturas em SVG não entram. |
| 30, 32 | veleria, alfaiataria | O resultado do simulador viaja no menu: "Suit £17,992", "Estimate £5,047". No celular essa pílula some. | O orçamento acompanha a navegação. | `position:sticky` no header e estado global. No celular, levar para a barra de baixo, o que eles não fazem. | Agrega com a correção do celular. |
| 30-sailmaker | veleria | O polar recalcula; o rodapé diz "figures modelled, not marketing". A página é uma folha de desenho naval. | A página tem a cara do documento do ofício. | Grade de prancha, carimbo, cotas, legenda técnica. | **Agrega** (página como documento). |
| 26-audio | fabricante | "Eurorack panel hardware rendered as a page"; presets mudam os knobs; "exactly two jack colours". | Disciplina de cor que vem do próprio objeto. | Duas cores de destaque e nenhuma terceira. | Agrega (a cor pertence à matéria). |
| 29-ski | estação | Relatório de neve "Measured at five stakes… No modelled averages". Rodapé "Drawn, not photographed". | A prova é o método de medir, não o número solto. | Texto de método junto de cada dado. | Agrega (o tipo de prova). Números são de demo: no cliente, só dado real. |
| 38-bauhaus | cultura | Uma linha que corre sob os créditos e desce a página. As fotos de 1922, 1924 e 1925 se abrem a partir dela (`clip-path: inset(...)` movido por `--r`, `--e`, `--x`), com smoothstep e lerp. Container `cqw`/`cqh`. | Um único fio conduz a história inteira. | Variáveis CSS movidas pela rolagem (ScrollTrigger) e clip-path inset ancorado na posição da linha. | **Agrega**. Movimento reduzido ok (38-bauhaus-rm). |
| honeystone, marblearc /women | moda | Bolsa GLB (meshopt, texturas WebP, 630 KB) no meio do mosaico de fotos. Clique abre o visualizador em tela cheia ("Drag to turn · scroll or pinch to zoom") com HDR de estúdio e sombra PCF sobre mármore. Import preguiçoso por IntersectionObserver; fora da tela, para; movimento reduzido sem autoRotate. | O objeto real se mexe entre as fotos. | three pelo npm, gltf-transform com meshopt, HDR pequeno, IO para carregar. Na indústria, o CAD do cliente vira GLB. | **Agrega**. A biblioteca deles vem de link externo; nós usamos npm. |
| marblearc | moda | Conceito fotográfico único: toda peça em estátua de mármore ("Every model is marble. Every piece is real."). Lookbook com pinos sobre fotos inclinadas. | Uma ideia de direção de arte segura o site todo. | Nim com o mesmo conceito para todas as imagens; a peça real é fotografada. | **Agrega** (conceito único). |
| pannier | torrefação | Pílula "Next roast Thursday 17 December · Order by 12pm Wednesday" com data correta, calculada no servidor. Vídeo do vapor do torrador. | O produto tem data de nascimento. | Data calculada no build ou no servidor pela regra de torra real do cliente. | Agrega (a data de corte que é verdade). O vídeo do vapor é a "matéria filmada". |
| vintry | vinhateria | "Order by 1pm Wednesday for delivery on Thursday"; caixas mistas com composição exata (4 tintos, 4 brancos, 2 rosés, 2 espumantes); Cellar Club; confirmação de idade. | Curadoria visível e regra de entrega honesta. | Lista de composição e regra de corte. | Agrega para bebida e distribuição. |
| 36-ashcombe | advocacia | Mega menu sobre o skyline apagado; texto que se preenche com a rolagem; trilho de progresso em bronze. | Sobriedade com um único metal. | Trilho `.srail` com cor de material. | Agrega pouco (refinamento). |
| 34-hardware | material de construção | "Open a trade account" (porta para o profissional), filiais com horário, WhatsApp. | Separa obra de balcão. | Dois caminhos no hero: cliente final e profissional. | A mecânica entra. O visual em SVG não entra. |
| 35-glide-air | produto | Mesma página, nova edição por `?edition=air`: conteúdo num JSON e ganchos `data-t`. Odômetro de dígitos. | Lançamento novo sem refazer o site. | Já coberto pela receita 15 (escolha no endereço). O odômetro é detalhe. | Pouco novo. |
| f-04-booking | formulário | O bilhete da reserva se preenche ao lado enquanto você digita. | Você vê o resultado antes de enviar. | Já parecido com a receita 14. | Pouco novo. |
| 01–20, heroes 01–20 | vários | Genérico, sem foto, produto em CSS, números inventados. | — | — | **Não entra.** |
| WebGPU (more-fire, edge-fire, emboss-flat) | efeitos | three.webgpu sem fallback visível. | — | — | **Não entra**: tela preta sem GPU. |

---

## 3. O que é novo para a skill

Conferido contra SKILL.md e references/ (padrao-internacional, direcao-de-arte, receitas-tecnicas 0–17, checklist-qualidade, cena-por-segmento, biblioteca-de-gestos, fazer-desejar). O que já existe (simulador do ofício com chá, esqui, velaria, alfaiataria, leilão, jato e fusão; faixa viva; escolha no endereço; formulário WhatsApp) não foi repetido.

1. **Clipe que toca uma vez, segura o último quadro e volta, com orçamento de decodificador.** Matéria filmada (calda, vapor, respingo) em clipes de 2 a 4 s que tocam ao entrar no quadro, param no quadro final e só voltam a zero quando saem. Só o hero tem `src`; o resto fica em `data-src`, aquecido a uma tela de distância e liberado ao sair ("a phone has a small number of video decoders, and twenty attached video elements is enough for play() to start failing"). Prova: 35-glide (35-glide-i2, 35-glide-i3, 35-glide-d3); pannier-i1 (vapor). Entra em: receitas-tecnicas §9 (desempenho) e §10, mais fazer-desejar (Nim gera o clipe da foto real). Nota: **8→9 e 9→10** (é a lacuna 2 da Fioretto). Cuidado: o Glide falha com movimento reduzido (35-glide-rm ainda toca). Nós mostramos o poster.
2. **A parede muda com a rolagem: uma variável `--p` e todas as cores por color-mix.** O fundo vai do branco ao preto (ou do creme ao cacau) enquanto a seção entra, e texto e tons secundários acompanham. A troca de material acontece sem corte. Prova: 37-arc (37-arc-d3, d4, d5, d6). Variante por escolha: 21/22/23 (21-photography-modernist-i1, 22-photography-portrait-i1). Entra em: receitas-tecnicas (receita nova) e checklist (vitrine: "a matéria muda entre seções"). Nota: **9→10** (lacuna 3).
3. **A página é o documento do ofício.** Folha de desenho naval para a veleria, painel Eurorack para o fabricante, catálogo de leilão impresso, corte técnico de engenharia para a fusão, papel de arroz e nanquim para o chá. O brief no topo de cada arquivo nomeia o documento ("A naval architect's drawing sheet", "set like a printed catalogue", "ruled like an engineering section drawing"). Para o Brasil: romaneio para distribuidora, laudo para laboratório, planta para construtora, ficha técnica para indústria, receituário para clínica, nota de corte para confecção. Prova: 30-sailmaker-d1, 26-audio-hardware-d1, 25-auction-house-d3, 33-fusion-energy-d1, 28-tea-house-d1. Entra em: cena-por-segmento (uma linha "documento do ofício" por segmento) e padrao-internacional §2. Nota: **8→9**.
4. **A escolha repinta a página.** Um token (`--hue`, `--sat`) gera 6 a 8 cores em hsl, e a decisão do visitante (folha, sala, LUT, tecido, hora do dia) repinta tudo, até o botão de compra. Prova: 28-tea-house-i1/i2, 27-museum-exhibition-i1/i2, 24-film-studio-i1..i3, 29-ski-resort-i2, 32-bespoke-tailoring-i1. Entra em: receitas-tecnicas (receita nova "paleta derivada de um token") e biblioteca-de-gestos. Nota: **8→9**. Teste de contraste nos dois extremos é obrigatório.
5. **O simulador diz não, explica por quê e oferece a saída.** "Too hot. Sencha scalds above 82°C, you are 17°C over"; "1 passenger over capacity… [Switch to midsize]"; plasma vermelho e "interlock held". Prova: 28-tea-house-i3, 31-private-aviation-i2, 33-fusion-energy-i9. Entra em: padrao-internacional §1 (simulador) e receitas §16 (estados). Nota: **8→9**.
6. **O resultado viaja no menu, e no celular vai para a barra de baixo.** O orçamento do simulador vira uma pílula fixa no cabeçalho ("Suit £17,992", "Estimate £5,047", "Sale 402 Lot 11 £7,500"). Eles escondem a pílula no celular; nós levamos para uma barra inferior com o botão de WhatsApp. Prova: 30-sailmaker-i2, 32-bespoke-tailoring-i2, 25-auction-house-i2. Entra em: padrao-internacional §1 e receitas §13 (celular). Nota: **8→9**.
7. **Fio condutor.** Uma linha atravessa a página, e cada foto se abre a partir dela por `clip-path: inset()` movido por variáveis (`--r`, `--e`, `--x`), com smoothstep e lerp. Fica parado com movimento reduzido. Prova: 38-bauhaus-i1..i4, 38-bauhaus-d3..d6, 38-bauhaus-rm. Entra em: biblioteca-de-gestos e receitas-tecnicas. Nota: **8→9**.
8. **Objeto 3D real no meio do mosaico de fotos.** GLB comprimido (meshopt, WebP), HDR de estúdio, sombra sobre o material da marca, carregado só quando entra no quadro, parado fora da tela e sem autoRotate com movimento reduzido. O clique abre em tela cheia com "arraste para girar". Para a indústria, o CAD do cliente vira GLB. Prova: honeystone-i1..i3, marblearc-women-i1. Entra em: receitas-tecnicas (complementa a receita de Three com câmera). Nota: **8→9**. Usar three pelo npm, não pelo link externo deles.
9. **A conta inteira, e não o preço de vitrine.** "The hammer is not the invoice", com fatura linha a linha; o jato com o preço £15.637 detalhado. Para o Brasil: frete, instalação e impostos visíveis no simulador, sempre com a regra real do cliente. Prova: 25-auction-house-i3, 31-private-aviation-i2. Entra em: padrao-internacional §1. Nota: **8→9**.
10. **Um conceito fotográfico único para todas as imagens.** Toda peça vestida em estátua de mármore ("Every model is marble. Every piece is real."); a Honeystone usa as cores da pedra local. É a ideia que faz 40 fotos parecerem uma campanha. Prova: marblearc-d1, marblearc-d6, marblearc-i1, honeystone-d1. Entra em: fazer-desejar (seção Nim) e direcao-de-arte. Nota: **8→9**.
11. **A cor de destaque pertence à matéria.** "Exactly two jack colours"; "plasma magenta spent only on the plasma itself"; "one amber runway light used sparingly"; o âmbar de sódio só dentro das fotos, nunca na interface. Para nós: o dourado da calda só na calda, o laranja da fagulha só na solda. Prova: 26-audio-hardware-d2, 33-fusion-energy-i1, 31-private-aviation-d1. Entra em: direcao-de-arte. Nota: **8→9**.
12. **Cadeia de procedência com prova em cada elo.** Cada dono ou etapa tem um documento anexo. Para alimentação: fazenda, lote, torra, envase. Para indústria: matéria-prima, laudo, ensaio. Prova: 25-auction-house-d3. Entra em: cena-por-segmento (alimentação e indústria). Nota: **8→9**, só com dado real do cliente.
13. **Prova pelo método de medir.** "Measured at five stakes… No modelled averages"; "figures modelled, not marketing". Dizer como o número foi obtido vale mais que o número. Prova: 29-ski-resort-d3, 30-sailmaker-d6. Entra em: checklist-qualidade (Conteúdo: "cada número diz de onde veio"). Nota: **8→9**.
14. **A data que é verdade.** "Next roast Thursday 17 December · Order by 12pm Wednesday" e "Order by 1pm Wednesday for delivery on Thursday", calculadas pela regra real (no build ou no servidor), nunca escritas à mão. Prova: pannier-i1, vintry-i2. Entra em: padrao-internacional (faixa viva, como variante "data de corte"). Nota: **8→9**.

Avisos que valem para o checklist:
- 27-museum e 29-ski estouram a largura no celular (27-museum-exhibition-m2).
- O Glide toca vídeo com movimento reduzido (35-glide-rm).
- Efeitos WebGPU sem fallback deixam a tela preta: sempre ter um quadro estático.
- As grades de produto dependem de um host de imagem de terceiros: se cair, a loja fica vazia. Servir as fotos do próprio domínio.

---

## 4. Como cada segmento se comunica

A pergunta do Lucas era: "cada segmento exige uma forma de comunicar mantendo o premium". O que a galeria mostra é que o premium **não muda de segmento para segmento**. O que muda é o **documento**, a **matéria** e o **tipo de prova**. Os sites fortes têm em comum: (a) uma só ideia de material, (b) uma cor que pertence a essa matéria, (c) um simulador que fala a língua do ofício e (d) prova pelo método. Os fracos (01 a 20) usam a mesma casca para todos os segmentos: é isso que denuncia o site de IA.

### Indústria e tecnologia de ponta (33 fusão, 26 módulos de som, 30 veleria, 14 devtool)
- **Tom**: engenheiro falando com engenheiro. Frases curtas, unidades sempre presentes, nenhum adjetivo de marketing. Admite limite ("interlock held").
- **Material**: o desenho técnico. Corte de engenharia, painel de equipamento, prancha com cotas e carimbo. Fundo papel ou grafite.
- **Tipografia**: serifa de livro técnico (Iowan Old Style) para títulos e monoespaçada para medidas, códigos e legendas.
- **Cor**: neutra, com **uma** cor que pertence ao processo (magenta só no plasma, duas cores de jack).
- **Prova**: o simulador que obedece à física e recusa o impossível; método de cálculo declarado ("figures modelled, not marketing").
- **Para o Brasil**: metalúrgica, usinagem, química. Ficha técnica como página, GLB da peça vindo do CAD, laudo e ensaio na cadeia de procedência, simulador de tolerância ou capacidade que diz não.

### Serviços profissionais (36 Ashcombe, 11 Barrett, 25 leiloeiro, 02 fintech)
- **Tom**: discreto, institucional, frases de quem não precisa vender. O leilão é o melhor: explica o custo real ("the hammer is not the invoice").
- **Material**: papel encorpado, catálogo impresso, skyline apagado. Um metal (bronze) como detalhe.
- **Tipografia**: serifa clássica (Fraunces, Georgia, Iowan) e sem-serifa neutra para navegação.
- **Cor**: tinta, papel e um metal. Nada saturado.
- **Prova**: cadeia de documentos, fatura detalhada, nomes e casos. A fintech 02 erra ao usar números sem fonte.
- **Para o Brasil**: advocacia, contabilidade, consultoria. A página como parecer ou petição bem diagramada. O simulador é o "quanto custa de verdade" (honorários, prazos, etapas), com cada número de onde veio.

### Alimentação e bebida (28 chá, pannier, vintry, 17 café, 04 restaurante)
- **Tom**: o mestre do ofício ensinando, com regra precisa ("82°C") e calendário real ("torra quinta, peça até quarta ao meio-dia").
- **Material**: o ingrediente em movimento (vapor do torrador), papel de arroz e nanquim, a garrafa. Aqui é onde a foto real e o vídeo curto mais pesam; 17 e 04, sem foto, morrem.
- **Tipografia**: serifa expressiva (Cormorant, Fraunces) ou grotesca com personalidade (Bricolage) mais a sem-serifa de serviço.
- **Cor**: tirada do produto e, no chá, **variável conforme o produto escolhido** (`--hue`).
- **Prova**: data de torra ou de corte verdadeira, composição exata da caixa, procedência por lote.
- **Para o Brasil**: sorveteria, café, doceria, cervejaria, distribuidora de bebidas. Clipe curto da calda que toca uma vez e segura o quadro, cor da página puxada pelo sabor escolhido, "produção de hoje" com data real, troca de fundo entre seções (creme para cacau).

### Varejo de moda e produto (marblearc, honeystone, 35 Glide, 08 relógio)
- **Tom**: campanha. Pouco texto, frases de conceito ("Every model is marble").
- **Material**: um conceito fotográfico único (mármore, pedra local) mais o objeto 3D real no mosaico. Vídeos curtos de produto.
- **Tipografia**: sem-serifa moderna (Inter, Outfit, Inter Tight) com uma serifa de display (Fraunces) para a voz da marca.
- **Cor**: a da matéria do conceito (pedra, mármore), produto colorido por cima.
- **Prova**: o produto real girável, o lookbook com pinos, edições por endereço. O 08 erra ao desenhar o relógio em CSS.
- **Para o Brasil**: confecção, calçado, ótica, joalheria. Uma ideia de ensaio para todas as fotos (Nim, com a peça real), GLB de 1 ou 2 peças-ícone, clipes que tocam uma vez.

### Hospitalidade, turismo e transporte (29 esqui, 31 jato, 05 viagem)
- **Tom**: concierge. Planeja com você, avisa o que não dá e oferece a alternativa.
- **Material**: luz do dia e do lugar (o sol que muda a paleta), mapa e rota.
- **Tipografia**: sem-serifa de sinalização mais monoespaçada para horários e cotas.
- **Cor**: muda com a hora (amanhecer, noite) e com uma luz-sinal usada com parcimônia (âmbar de pista).
- **Prova**: medição declarada ("cinco estacas, sem média modelada"), preço por pessoa por dia, capacidade real da aeronave.
- **Para o Brasil**: pousada, hotel, frota executiva, turismo rural. Seletor de hora ou estação que repinta a página, planejador com limites reais. Atenção: os dois exemplos deles quebram no celular.

### Cultura, arte e fotografia (27 museu, 21–23 fotógrafos, 37 Arc, 38 Bauhaus, 24 cinema)
- **Tom**: curador. Cronologia, créditos, legenda de obra.
- **Material**: a parede da galeria (que muda de branca para escura), a película, a linha do tempo.
- **Tipografia**: Helvetica Neue ou grotesca suíça, mais monoespaçada para fichas.
- **Cor**: neutra, e a obra traz a cor. O LUT do filme e a sala do museu empurram o destaque.
- **Prova**: datas, procedência, ficha técnica de cada obra.
- **Para o Brasil**: galeria, fotógrafo, produtora, escola de arte. Fio condutor (Bauhaus), troca de parede pela rolagem (Arc).

### Ofício sob medida (32 alfaiataria, 30 veleria)
- **Tom**: o mestre que mede você. Linguagem de prova, ajuste e calendário.
- **Material**: tecido (lã carvão e giz), molde técnico, carta de tecidos.
- **Tipografia**: serifa de livro mais monoespaçada para medidas.
- **Cor**: a do tecido escolhido repinta a página.
- **Prova**: o molde se redesenha com as suas medidas; calendário das provas; estimativa que segue no menu.
- **Para o Brasil**: marcenaria sob medida, móveis planejados, alfaiataria, joias por encomenda. O desenho técnico é aceitável aqui porque é o documento do ofício; o produto final continua sendo foto real.

### Comércio local e distribuição (34 material de construção; vintry pela logística)
- **Tom**: balcão direto, horário, filial, telefone.
- **Material**: deveria ser foto real do estoque e da obra. O 34 usa SVG chapado e perde.
- **Tipografia**: grotesca condensada de sinalização (Archivo) mais Inter.
- **Cor**: a da sinalização da loja.
- **Prova**: filiais com horário, regra de entrega, conta para profissional.
- **Para o Brasil**: distribuidora, home center, autopeças. Dois caminhos no hero (consumidor e profissional), data de corte real ("pediu até 13h, chega amanhã"), WhatsApp por filial.

### Saúde e beleza (19 clínica, 20 skincare)
- **Fraco na galeria.** 19 é genérico. O 20 desenha o antes e depois em CSS e inventa "104 participants". Não serve de régua.
- O que dá para transpor de outros exemplos: a **prova pelo método** (como o resultado foi medido), o **simulador que diz não** (tipo de pele ou indicação que não serve, com encaminhamento) e a **cor de destaque que pertence à matéria** (a textura do produto real filmada em clipe curto).

### Imobiliário (09)
- **Fraco.** A casa é desenhada em CSS. O que transpor: página como planta ou memorial descritivo (lição 3), GLB ou tour, cadeia de documentos do imóvel (lição 12) e a conta inteira (ITBI, cartório, condomínio; lição 9), só com dado real.

### Educação, eventos, podcast, ONG, SaaS e app (01, 03, 06, 07, 10, 12, 13, 15, 16, 18)
- Primeira geração: mesma casca para todos, fontes do sistema, sem imagem, bolhas e gradientes. Única ideia aproveitável: a ONG 15 traduz doação em resultado concreto ("£50 = 5 m² de recife"). É uma boa mecânica, desde que o dado venha do cliente.

### Síntese para a skill
O premium se mantém quando o segmento escolhe **o seu documento, a sua matéria e a sua prova**, e a página inteira obedece a essa escolha: a cor sai da matéria, o simulador fala a unidade do ofício e o número diz como foi medido. O que denuncia o site barato é a mesma casca servindo para qualquer segmento.
