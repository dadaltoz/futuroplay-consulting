# Varredura: biblioteca Profitize Build (profitize.com.br/build)

Feita em 15/12/2026, sem login, sem compra e sem enviar formulário. Tudo o que está aqui veio de páginas públicas e das prévias em vídeo, que são públicas.

**Pastas**
- Prints escolhidos (30 segmentos): `/tmp/claude-0/s/445550524274/scratchpad/varredura/biblioteca/NN-<item>-folha.jpg` (8 quadros do vídeo de prévia) e `NN-<item>-capa.jpg` (a capa oficial).
- Folhas de TODAS as 92 landing pages: `/tmp/claude-0/s/445550524274/scratchpad/varredura/biblioteca/raw/folhas/<item>.jpg`. Capas: `raw/posters/<item>.webp`.
- Prints das páginas da plataforma: `/tmp/claude-0/s/445550524274/scratchpad/varredura/biblioteca/paginas/`.
- Dados brutos (JSON com segmento, descrição, tags, bundle e prévia de cada item): `raw/lp-rows.json`, `raw/componentes-details.json`, `raw/motion-details.json`, `raw/lessons.json`, `raw/llms-build.txt`.
- Scripts: `/tmp/claude-0/s/445550524274/scratchpad/varredura/scripts/` (`rsc_items.py`, `fetch_lps.py`, `folha.py`, `mecanicas.py`, `comp.py`, `pb_pages.py`).

**Ressalva importante, antes de tudo:** a skill já conhece esta biblioteca. `cena-por-segmento.md` diz "91 sites, estudado em 14/12/2026", e `padrao-internacional.md` já tem a "composição de vitrine" tirada de Fermento, Torra, Grau e Prado. Por isso este relatório só destaca o que ainda NÃO está na skill. O que só confirma o que ela já diz fica na tabela, marcado como "já coberto".

---

## 0. Números que corrigem o que a skill supõe

| O que | A skill diz | O que a biblioteca mostra (92 páginas) |
|---|---|---|
| Quantidade | "91 sites" | 91 itens e mais 1 variante (Linno é a segunda versão do Kromo): 92 páginas. O "cerca de 119" do pedido não existe: o site, o sitemap e o llms.txt dão 163 itens no total (91 landing pages, 61 componentes e 10 motions; o 163º do JSON interno é só a ficha da própria biblioteca). |
| Tamanho do prompt | "~5 mil tokens" | de 2,2k a 8,9k, com média de 5,0k. O tamanho não segue a qualidade: Akari (2,6k) e Lastro (2,2k) estão entre os melhores. |
| Checklist de ajuste | "cerca de 11 passos" | 82 têm 11 passos, 6 têm 10, e os de filme pesado de carro têm mais: Torra 15, M4 15, Classe G 16, Rastro 18. **O checklist cresce com o número de peças filmadas a trocar.** |
| CLAUDE.md | sim | Está em 92 de 92 landing pages e em 10 de 10 motions. Nenhum componente tem CLAUDE.md: componente vem só com prompt e um checklist de 4 passos. |
| Pasta de arquivos | "5 a 7 MB" | de 283 KB (Traço, feito todo em código) a 46,2 MB (Sulko). Mediana de cerca de 5,6 MB. **Dos 16 itens com 20 MB ou mais, 15 são de filme preso à rolagem** (Sulko, Clareira, Maison, Proa, Corda, Gaivota, Aroeira, Rastro, Skeleton, Uvra, Prumo, Akari, Bilda, Torra e Sereno). O 16º é a Arbo (23 MB), que pesa por causa das maquetes 3D feitas no Blender. |
| Técnica | — | Lenis em 79 de 92, GSAP em 67, "mobile" declarado em 53, Vite em 43, WebGL em 28, 3D ou Three.js em 42, quadros no canvas em 13, vídeo preso à rolagem em 11, vista explodida em 5. Tom: 51 escuros e 41 claros. |
| Para quem é feita | — | A ferramenta Busca Leads deles mostra o público: dentista, estética, nutricionista, psicólogo, fisioterapia, pilates, personal, veterinária, barbearia, salão, manicure, tatuagem, estética automotiva, oficina, lava-car, confeitaria, hamburgueria, pizzaria, restaurante, padaria, advogado, contabilidade, pet shop, arquiteto, imobiliária, fotógrafo, escola de idiomas e autoescola. **Não há indústria, distribuidora, atacado nem agro.** A biblioteca é de negócio local e B2C; para os clientes B2B do Lab ela só dá análogos. |

---

## 1. Inventário completo do que foi aberto

### 1.1 Páginas da plataforma

| Link | Abriu? | O que tem (resumo) |
|---|---|---|
| https://profitize.com.br/build (home) | sim, 200; print `paginas/home.jpg` e `home-inteira.jpg` | Vitrine com uma faixa por tipo: Sites, Componentes, Motion e Shaders. Cada card é um vídeo de prévia em loop. |
| https://profitize.com.br/build/landing-pages | sim | 91 itens, com filtros por acesso (premium ou grátis) e por segmento (Comida e bebida, Tech e SaaS, Agência e portfólio, Moda e beleza, Imóveis e construção, Serviços locais, Automotivo, Saúde e bem-estar, Fintech, Educação, Turismo e hospedagem, Agronegócio, Energia). |
| https://profitize.com.br/build/templates | sim; `paginas/templates.jpg` | A biblioteca inteira, com 162 itens visíveis e os mesmos filtros. |
| https://profitize.com.br/build/componentes | sim | 61 componentes em 27 categorias (Shader 10, Botão 7, Hero 4, Rodapé 4, Dashboard 4…). |
| https://profitize.com.br/build/componentes?categoria=shader | sim; `paginas/componentes-shader.jpg` | 10 shaders: Lente, Fluxo, Moldura, Nebulosa, Aurora, Topografia, Pontilhado, Limalha, Tipos e Cromo. |
| https://profitize.com.br/build/motion | sim; `paginas/motion.jpg` | 10 vídeos feitos em código (lançamento de app, IA, produto e vídeo de landing page). |
| https://profitize.com.br/build/design-systems | sim; `paginas/design-systems.jpg` | 9 estilos "inspirados em" Apple, Wise, Cursor, Duna, Linear, Notion, Vercel, Duolingo e Anthropic. Abri as 9 páginas (texto em `raw/pg/ds-*.txt`). |
| https://profitize.com.br/build/skills | sim; `paginas/skills.jpg` | 9 skills: Direção de Arte ("247 sites de referência"), SEO, Tráfego Pago, Anúncios da Concorrência, Banco de Dados, Backend, Jogos, PowerPoint e Word. Abri as 9 páginas (`raw/pg/skill-*.txt`). |
| https://profitize.com.br/build/tools | sim; `paginas/tools.jpg` | 6 tools: Skills, Design Systems, Raio-X, Busca Leads, e "em breve" Briefing → prompt (seis perguntas viram o prompt) e Termos e Privacidade (LGPD/CDC). |
| https://profitize.com.br/build/raio-x | sim; `paginas/raio-x.jpg` | Campo de endereço que dá a nota do site em velocidade, celular, SEO, Pixel da Meta e privacidade, com o prompt de correção. Não usei, porque é um formulário. |
| https://profitize.com.br/build/busca-leads | sim; `paginas/busca-leads.jpg` | Busca de negócios sem site por nicho e bairro (lista de nichos acima). Não usei, porque é formulário e pede conta. |
| https://profitize.com.br/build/mcp | sim; `paginas/mcp.jpg` | O servidor MCP (mcp.profitize.com.br/mcp): busca, recomenda de 2 a 3 modelos para o ramo, pega o prompt inteiro **ou só uma seção** e pergunta os dados antes de montar. Não conectei. |
| https://profitize.com.br/build/sugestoes | **não abriu**: manda para `/entrar?next=/sugestoes` | Pede login. Pela página de planos, é a "sugestão de nicho por semana" do Max. |
| https://profitize.com.br/build/aulas | sim | 3 cursos e 23 aulas; o módulo 1.1 é aberto. |
| https://profitize.com.br/build/sobre | sim | Como funciona e o que vem em cada item (ver seção 5). |
| https://profitize.com.br/build/planos | sim | Preços e a comparação "prompt comum × prompt da biblioteca" (com a Lastro). |
| https://profitize.com.br/build/afiliados | sim (texto) | Programa de afiliados; não tem nada de design. |
| /build/entrar, /build/conta, /build/assinar/* | não abri | São login e pagamento, fora do escopo. |
| https://profitize.com.br/build/llms.txt e /build/sitemap.xml | sim | Lista oficial dos 163 itens com uma frase cada; serviu para conferir que nada ficou de fora. |
| https://www.profitizebuild.com/ (/landing-pages, /courses) | sim; `paginas/pbc*.jpg` | **É a versão em inglês do mesmo catálogo**: os mesmos 163 itens, os mesmos slugs, preços em dólar (Pro US$ 19, Max US$ 29, Vitalício US$ 79) e vídeos de prévia com os textos em inglês (`/media/<id>/en/...`). Não tem nenhum item a mais. |
| https://hub.profitize.com.br/ | sim | É o "ProfitizeHub", outro produto (lista de espera para gerir lançamentos digitais). Na biblioteca, esse host só entra como script de analytics (`t.js`). **Não serve prévia nenhuma.** |
| https://profitize-build.vercel.app/ | a raiz dá 404 e `/build` dá 200 | É a origem do mesmo app de /build. Não tem demos ao vivo. |

**Prévias:** as 92 landing pages têm capa (`poster-*.webp`) e vídeo (`previa-card-*.mp4`, 960 px, de 8 a 60 s), servidos pelo próprio `profitize.com.br/build/media/<id>/`. Nenhuma página de item tem o site ao vivo num iframe: a "prévia" é o vídeo. Baixei os 92 vídeos, tirei 8 quadros de cada (`raw/folhas/`) e depois apaguei os vídeos para não ocupar disco.

### 1.2 As três aulas abertas (texto inteiro lido)
As três aulas grátis são as aulas 01, 02 e 03 do Curso 01, "Do prompt ao site no ar". O vídeo de cada aula não carrega sem conta, e a página não traz transcrição. Registro aqui o texto e os tópicos completos:
1. **Entenda a biblioteca e o que vem num prompt** (2:16) — https://profitize.com.br/build/aulas/entenda-a-biblioteca. Faz o tour pela biblioteca, usa a Torra como o site do curso e mostra o que vem num item. Tópicos: o que é um prompt e o que a IA faz com ele; landing pages, componentes e motion; "o que vem num item: **o prompt, o guia, o checklist e os arquivos**"; por que não precisa saber programar.
2. **Escolha e instale a sua IA** (2:47) — https://profitize.com.br/build/aulas/escolha-e-instale-a-sua-ia. Tópicos: Claude Code ou Codex; o plano e a conta; instalar no Mac ou no Windows; abrir a IA na pasta do projeto; o mesmo caminho no Codex.
3. **Do prompt ao site rodando** (2:30) — https://profitize.com.br/build/aulas/do-prompt-ao-site-rodando. Tópicos: copiar o prompt e baixar os arquivos do item; mandar do celular para o computador; colar na IA e **responder às perguntas dela**; abrir o site rodando; o que fazer se der erro.

Também abri as duas aulas que estavam na lista de links, mas elas são do plano Max, então só li a página e a descrição:
- **Monte o seu portfólio**: usa a Kairo. A página mostra o começo de um prompt de retrato ("edite a foto anexada, não crie pessoa nova, mesmo rosto com outra luz").
- **Instale a sua primeira skill**: instala a skill Direção de Arte.

As descrições das aulas pagas também ajudam a entender o método. A aula 06 do Curso 02, "Faça a demo com a cara do cliente", ensina a usar a base do nicho com o material do cliente tirado do Instagram e do Google, e a publicar a demo na Vercel. A aula 08, "Entregue o site do cliente", ensina a cobrar metade no Pix, fazer o pente-fino com SEO, Raio-X, privacidade e assinatura no rodapé, receber a outra metade e ligar o domínio.

### 1.3 As 92 landing pages, agrupadas por família de segmento
Todas têm "Prompt pronto para Claude Code, Codex e outras IAs", "CLAUDE.md na raiz do projeto", "Checklist de ajuste" e o zip `<item>-arquivos.zip`. A coluna "Bundle" mostra só o que varia de um item para outro.

### 1.4 Os 61 componentes (incluindo os 10 shaders)
Cada componente vem com o prompt e um checklist de 4 passos. Só o Beaded Reveal (6 passos) e o Stacked Work Cards (5 passos) fogem disso. Nenhum traz CLAUDE.md. O prompt vai de 1k a 41k tokens, com média de 10k; os componentes de interação, como o Mascot Login (31k) e o Product Feature Bento (41k), têm prompts muito maiores que os de uma landing page inteira. 23 dos 61 são grátis. Só o "Campo" mostra os arquivos um por um: a mesma foto em dois tamanhos (1536 e 1024 px), o recorte da pessoa e uma textura de ruído.
| Componente (link) | Categoria | O que faz, com as nossas palavras | Grátis? | Prompt · checklist |
|---|---|---|---|---|
| [Animated Mosaic Portrait](https://profitize.com.br/build/componentes/animated-mosaic-portrait) | ASCII Art | Retrato refeito em ladrilhos com onda de luz diagonal (canvas puro) | sim | ~5,3k · 4 passos |
| [Apoteose](https://profitize.com.br/build/componentes/apoteose) | ASCII Art | Pintura clássica refeita em milhares de caracteres, com lupa no cursor | sim | ~6,2k · 4 passos |
| [Avatar Group](https://profitize.com.br/build/componentes/avatar-group) | Avatar | Fileira de avatares sobrepostos que sobem com mola e mostram o nome | sim | ~4,5k · 4 passos |
| [Product Feature Bento](https://profitize.com.br/build/componentes/product-feature-bento) | Bento | Bento de recursos com a interface do produto rodando em loop | não | ~41k · 4 passos |
| [Confetti Submit Button](https://profitize.com.br/build/componentes/confetti-submit-button) | Botão | Botão de enviar que narra o envio (pontos, confete, visto, erro que treme) | não | ~17,6k · 4 passos |
| [Cristal](https://profitize.com.br/build/componentes/cristal) | Botão | Par de botões em pílula, um claro e um de vidro | não | ~1,7k · 4 passos |
| [Delivery Order Button](https://profitize.com.br/build/componentes/delivery-order-button) | Botão | Botão de finalizar pedido que conta a entrega com uma moto | não | ~13,3k · 4 passos |
| [Gota](https://profitize.com.br/build/componentes/gota) | Botão | Botão azul no estilo ícone de app | sim | ~1,3k · 4 passos |
| [Liquid Glass](https://profitize.com.br/build/componentes/liquid-glass) | Botão | Botão de vidro que refrata o fundo de verdade (filtro SVG) | não | ~4,1k · 4 passos |
| [Mercúrio](https://profitize.com.br/build/componentes/mercurio) | Botão | Botão com anel de metal líquido em shader | não | ~2,7k · 4 passos |
| [Slide Confirm Button](https://profitize.com.br/build/componentes/slide-confirm-button) | Botão | Botão de arrastar para confirmar, elástico | não | ~14,8k · 4 passos |
| [Holo Trading Card](https://profitize.com.br/build/componentes/holo-trading-card) | Card | Carta colecionável com foil holográfico em WebGL | não | ~10,2k · 4 passos |
| [Mascot Card Stack](https://profitize.com.br/build/componentes/mascot-card-stack) | Card | Pilha de cartões com mascote de gelatina que inclina e troca | não | ~20,7k · 4 passos |
| [Progressive Blur Card](https://profitize.com.br/build/componentes/progressive-blur-card) | Card | Cartão de foto com desfoque progressivo no pé | sim | ~5,2k · 4 passos |
| [Holo Card](https://profitize.com.br/build/componentes/holo-card) | Card 3D | Cartão de passe que inclina em 3D com brilho holográfico e sombra | não | ~7,6k · 4 passos |
| [Relevo](https://profitize.com.br/build/componentes/relevo) | Card 3D | Painel do produto em perspectiva que inclina e se monta | não | ~5,2k · 4 passos |
| [Sushi Conveyor Menu](https://profitize.com.br/build/componentes/sushi-conveyor-menu) | Cardápio | Cardápio numa esteira de sushi giratória em perspectiva | não | ~20,8k · 4 passos |
| [Card Fan Carousel](https://profitize.com.br/build/componentes/card-fan-carousel) | Carrossel | Cartões em leque como cartas na mão, com mola | sim | ~7,1k · 4 passos |
| [Glassy Coverflow Carousel](https://profitize.com.br/build/componentes/glassy-coverflow-carousel) | Carrossel | Carrossel de pôsteres em perspectiva 3D que abre trailer | não | ~10,9k · 4 passos |
| [Polaroid Line Carousel](https://profitize.com.br/build/componentes/polaroid-line-carousel) | Carrossel | Fotos instantâneas num varal que balança no arrasto | sim | ~8,9k · 4 passos |
| [AI Prompt Box](https://profitize.com.br/build/componentes/ai-prompt-box) | Chat | Caixa de mensagem de chat com modos, anexo e botão que muda de função | não | ~11,5k · 4 passos |
| [Ruler Picker](https://profitize.com.br/build/componentes/ruler-picker) | Controle | Régua de valor arrastável com inércia e encaixe | não | ~14,4k · 4 passos |
| [Draggable Widget Grid](https://profitize.com.br/build/componentes/draggable-widget-grid) | Dashboard | Painel de widgets reorganizável por arrasto, com mola | não | ~17,2k · 4 passos |
| [Finance Bento](https://profitize.com.br/build/componentes/finance-bento) | Dashboard | Painel de finanças pessoais em bento que se redesenha contando | não | ~17,7k · 4 passos |
| [Progress Metric Card](https://profitize.com.br/build/componentes/progress-metric-card) | Dashboard | Cartão de indicador com número grande e gráfico atrás | sim | ~15k · 4 passos |
| [Web3 Bento](https://profitize.com.br/build/componentes/web3-bento) | Dashboard | Painel de carteira cripto em bento | sim | ~18,4k · 4 passos |
| [3D Testimonials](https://profitize.com.br/build/componentes/3d-testimonials) | Depoimentos | Parede inclinada de depoimentos em colunas que correm em sentidos opostos | não | ~6k · 4 passos |
| [Floating Dock](https://profitize.com.br/build/componentes/floating-dock) | Dock | Dock de ícones estilo macOS que cresce com mola | sim | ~6,6k · 4 passos |
| [Liquid Glass Dock](https://profitize.com.br/build/componentes/liquid-glass-dock) | Dock | Dock de ícones em vidro líquido | não | ~6,2k · 4 passos |
| [Interactive Selector](https://profitize.com.br/build/componentes/interactive-selector) | Galeria | Faixa de fotos em que a escolhida abre e as outras viram tiras | sim | ~6,3k · 4 passos |
| [3D Globe](https://profitize.com.br/build/componentes/3d-globe) | Globo | Terra 3D com relevo, fotos presas às cidades, arrastar para girar | sim | ~9,4k · 4 passos |
| [Cobe Globe](https://profitize.com.br/build/componentes/cobe-globe) | Globo | Globo WebGL com cidades, arcos e rótulos, com inércia no arrasto | não | ~5,2k · 4 passos |
| [Indicator Chart](https://profitize.com.br/build/componentes/indicator-chart) | Gráfico | Gráfico financeiro em três painéis com eixo comum | sim | ~16,3k · 4 passos |
| [Beaded Reveal Hero](https://profitize.com.br/build/componentes/beaded-reveal-hero) | Hero | Nome gigante com uma flor bordada em miçangas que o cursor revela como foto | não | ~16,1k · 6 passos |
| [Clothing Rail Hero](https://profitize.com.br/build/componentes/clothing-rail-hero) | Hero | Arara de roupas: a peça sob o mouse gira de frente e dá para tirar do cabide | não | ~26,1k · 4 passos |
| [Hélice](https://profitize.com.br/build/componentes/helice) | Hero | Hero com duas fitas de luz granulada enroscadas em volta da marca | não | ~4,7k · 4 passos |
| [Perspective Tunnel Hero](https://profitize.com.br/build/componentes/perspective-tunnel) | Hero | Hero em túnel 3D: cartões nascem no fundo e passam pelo título | não | ~6,2k · 4 passos |
| [Day Night Toggle](https://profitize.com.br/build/componentes/day-night-toggle) | Interruptor | Interruptor claro/escuro que é uma paisagem (lua vira sol) | não | ~11,1k · 4 passos |
| [Mascot Login Page](https://profitize.com.br/build/componentes/mascot-login-page) | Login | Login com um mascote que reage ao que se digita | não | ~31,3k · 4 passos |
| [Sign In Page](https://profitize.com.br/build/componentes/sign-in-page) | Login | Tela de login em duas colunas com depoimentos | sim | ~8,4k · 4 passos |
| [Esteira](https://profitize.com.br/build/componentes/esteira) | Marquee | Duas fileiras de cartões correndo em sentidos opostos com a rolagem | não | ~4,3k · 4 passos |
| [Circular Navigation](https://profitize.com.br/build/componentes/circular-navigation) | Menu | Menu que abre num círculo de vidro com os itens em volta | sim | ~7k · 4 passos |
| [Glass Folder](https://profitize.com.br/build/componentes/glass-folder) | Pasta | Pasta de vidro fosco que abre os arquivos em leque | sim | ~15,2k · 4 passos |
| [Stacked Work Cards](https://profitize.com.br/build/componentes/stacked-work-cards) | Portfólio | Cartões de trabalho que se empilham presos na rolagem | não | ~11,8k · 5 passos |
| [Works Wheel](https://profitize.com.br/build/componentes/works-wheel) | Portfólio | Portfólio em roda/tambor 3D que gira com a rolagem | sim | ~9,5k · 4 passos |
| [Âncora](https://profitize.com.br/build/componentes/ancora) | Preços | Card de preço com seletor deslizante, dígitos que rolam e adicionais somando | não | ~6,4k · 4 passos |
| [Campo](https://profitize.com.br/build/componentes/campo) | Rodapé | Rodapé com foto de campo ao entardecer e a marca em metal líquido no horizonte | não | ~3,8k · 4 passos |
| [Doodle Crew Footer](https://profitize.com.br/build/componentes/doodle-crew-footer) | Rodapé | Rodapé com a marca carimbada e personagens desenhados morando nas letras | não | ~20,7k · 4 passos |
| [Halftone Wordmark Footer](https://profitize.com.br/build/componentes/halftone-wordmark-footer) | Rodapé | Rodapé com a marca em retícula que se abre em volta do mouse | sim | ~7,2k · 4 passos |
| [Sticker Slap Footer](https://profitize.com.br/build/componentes/sticker-slap-footer) | Rodapé | Rodapé com a marca escrita sozinha e adesivos que batem nela | não | ~16,2k · 4 passos |
| [Aurora](https://profitize.com.br/build/componentes/aurora) | Shader | Faixas de luz sob uma curva que cede ao cursor, sobre preto | não | ~2,2k · 4 passos |
| [Cromo](https://profitize.com.br/build/componentes/cromo) | Shader | Palavra em metal líquido com borda de aberração cromática | não | ~2,9k · 4 passos |
| [Fluxo](https://profitize.com.br/build/componentes/fluxo) | Shader | Tinta marmorizada líquida que gira com o cursor | não | ~1,6k · 4 passos |
| [Lente](https://profitize.com.br/build/componentes/lente) | Shader | Gota de vidro cai sobre a marca, refrata e some | não | ~12,6k · 4 passos |
| [Limalha](https://profitize.com.br/build/componentes/limalha) | Shader | Limalha de ferro desenhando campos magnéticos; o cursor é um ímã | não | ~3,1k · 4 passos |
| [Moldura](https://profitize.com.br/build/componentes/moldura) | Shader | Luz granulada que corre só pelas bordas e estica para o cursor | sim | ~1,7k · 4 passos |
| [Nebulosa](https://profitize.com.br/build/componentes/nebulosa) | Shader | Duas manchas de luz com grão que respiram nos cantos | sim | ~1k · 4 passos |
| [Pontilhado](https://profitize.com.br/build/componentes/pontilhado) | Shader | Esfera de luz em pontilhado de 1 bit com lupa que mostra o degradê | sim | ~2,6k · 4 passos |
| [Tipos](https://profitize.com.br/build/componentes/tipos) | Shader | Fumaça escrita em caracteres num monitor antigo | não | ~2,7k · 4 passos |
| [Topografia](https://profitize.com.br/build/componentes/topografia) | Shader | Mapa topográfico vivo; o cursor levanta um morro | sim | ~2,5k · 4 passos |
| [Dashboard Sidebar](https://profitize.com.br/build/componentes/dashboard-sidebar) | Sidebar | Barra lateral de painel com workspaces, subitens e busca por atalho | sim | ~14,3k · 4 passos |
### 1.5 Os 10 motions (vídeos feitos em código)
Todos são de tech, para lançamento de app, IA ou produto digital, e nenhum serve a segmento físico. Vale registrar o bundle: um prompt curto (de 1,8k a 2,7k tokens), CLAUDE.md, checklist de 9 a 11 passos e um zip de 9 a 30 MB. **Para cliente nosso não agregam**, com uma exceção, o "Sobrevoo": a câmera passa por cima da página deitada e os blocos descolam em 3D. Esse vídeo pode servir para apresentar ao cliente o site entregue.
| Motion (link) | Categoria | Bundle |
|---|---|---|
| [Esse é o Claude](https://profitize.com.br/build/motion/conhecaoclaude) | Lançamento de IA | ~2,1k tokens · CLAUDE.md · 9 passos · 17,9 MB |
| [Curva](https://profitize.com.br/build/motion/curva) | Lançamento de app | ~2,7k tokens · CLAUDE.md · 10 passos · 12,4 MB |
| [Dicta](https://profitize.com.br/build/motion/dicta) | Lançamento de app | ~2,4k tokens · CLAUDE.md · 9 passos · 12,9 MB |
| [Do Prompt ao Site](https://profitize.com.br/build/motion/do-prompt-ao-site) | Lançamento de IA | ~1,8k tokens · CLAUDE.md · 11 passos · 14,8 MB |
| [Estreia](https://profitize.com.br/build/motion/estreia) | Lançamento de feature | ~2,6k tokens · CLAUDE.md · 10 passos · 8,9 MB |
| [Patina](https://profitize.com.br/build/motion/patina) | Lançamento de produto | ~2,1k tokens · CLAUDE.md · 10 passos · 15,5 MB |
| [Plink](https://profitize.com.br/build/motion/plink) | Lançamento de app | ~2,2k tokens · CLAUDE.md · 10 passos · 11 MB |
| [Pronto](https://profitize.com.br/build/motion/pronto) | Lançamento de produto digital | ~2,1k tokens · CLAUDE.md · 10 passos · 30,3 MB |
| [Sobrevoo](https://profitize.com.br/build/motion/sobrevoo) | Vídeo de landing page | ~2,6k tokens · CLAUDE.md · 11 passos · 9,5 MB |
| [Tato](https://profitize.com.br/build/motion/tato) | Lançamento de produto | ~2,4k tokens · CLAUDE.md · 10 passos · 28 MB |
### 1.6 Design systems (9) e skills (9)
- Design systems (todos em `https://profitize.com.br/build/design-systems/estilo-<nome>`): apple, wise, cursor, duna, linear, notion, vercel, duolingo, anthropic. **A forma da página é o que interessa**, e não as marcas: (1) **"Fundos"**, com 3 a 4 fundos nomeados como material (na Duna: Linho, Papel e Osso), cada um com a sua cor de texto, de apoio e de acento, e a regra "cada seção do site usa um destes"; (2) "Acentos e detalhes", com o papel de cada cor ("o único botão cheio", "a única cor que diz preencha aqui"); (3) tipografia por papel, com a fonte paga trocada pela gratuita mais parecida e a troca anotada; (4) **Faça / Evite**; (5) **Movimento**, uma frase dizendo como cada coisa entra. Tudo isso vai num `DESIGN.md` para "copiar para a sua IA".
- Skills (`/build/skills/<nome>`): direcao-de-arte, seo-google, trafego-pago, anuncios-concorrencia, banco-de-dados, backend, jogos, apresentacoes, documentos. A de Direção de Arte vem num zip de 758 KB com SKILL.md (42 KB), README, assets, evals, `library/` (9 arquivos), `references/` (11) e `scripts/` (10). Promete escolher "composição, tipografia e paleta pelo tipo do negócio, com base em 247 sites" e revisar no navegador o que tem cara de IA (gradiente roxo, cards com emoji, texto vago). É a mesma ideia da nossa `direcao-de-arte.md`; não há nada a copiar, só confirma o caminho.

---

## 2. Tabela segmento → mecânica (as 92, por família)

#### Alimentação e bebida (13)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Akari](https://profitize.com.br/build/landing-pages/akari) | Cervejaria artesanal | Uma gota de água cai e se transforma na lata; rolando, novas gotas fazem nascer os outros sabores, e cada sabor ganha um cenário próprio (fogo, mar). | ~2,6k tokens · 11 passos · 31,4 MB | vídeo + capa; folha `raw/folhas/akari.jpg` |
| [Brasa](https://profitize.com.br/build/landing-pages/brasa) | Hamburgueria smash | A palavra do método desce como a espátula e achata o nome da casa na chapa, soltando faíscas; fotos em preto e branco com um vermelho só e dúvidas no tom do balcão. | ~4,9k tokens · 10 passos · 3,7 MB | vídeo + capa; folha `raw/folhas/brasa.jpg` |
| [Capiá](https://profitize.com.br/build/landing-pages/capia) | Hamburgueria com mascote | O cardápio sobe em painéis de papel rasgado; cada categoria tem uma cor cheia e os ingredientes do lanche escolhido flutuam em volta e trocam a cada item. | ~5,1k tokens · 11 passos · 6,7 MB | vídeo + capa; folha `raw/folhas/capia.jpg` |
| [Cherry](https://profitize.com.br/build/landing-pages/cherry) | Confeitaria sob encomenda | Título com letras que se trocam sozinhas sobre doces recortados e colagem em preto e branco; a caixa de docinhos se monta por toque, com contador de casas e total. | ~7,3k tokens · 11 passos · 5,2 MB | vídeo + capa; folha `raw/folhas/cherry.jpg` |
| [Fermento](https://profitize.com.br/build/landing-pages/fermento) | Pizzaria napolitana | Uma única pizza real percorre o site inteiro: se divide em fatias, troca de sabor sob o nome gigante, entra no forno e termina fechada na caixa de entrega. | ~5,3k tokens · 11 passos · 11,5 MB | vídeo + capa; folha `raw/folhas/fermento.jpg` |
| [Pomo](https://profitize.com.br/build/landing-pages/pomo) | Sucos integrais | Um arco de garrafas gira com a rolagem, com texto curvo atrás; o clique leva a mesma garrafa para a página do sabor; tabela de safra mostra quando cada fruta existe. | ~5k tokens · 11 passos · 5,2 MB | vídeo + capa; folha `raw/folhas/pomo.jpg` |
| [Purpa](https://profitize.com.br/build/landing-pages/purpa) | Açaiteria | O nome gigante se enche de açaí, o copo salta para a frente e o símbolo cresce até cobrir a tela; close do açaí na colher; tamanhos e preços dispostos como uma régua. | ~5,9k tokens · 11 passos · 3,9 MB | vídeo + capa; folha `raw/folhas/purpa.jpg` |
| [Scoopie](https://profitize.com.br/build/landing-pages/scoopie) | Sorveteria artesanal | O pote de sorvete em 3D acompanha a descida girando; o rótulo se solta e vira a faixa que apresenta os sabores, cada sabor num painel de cor cheia com fotos de gente tomando. | ~4,6k tokens · 11 passos · 8,7 MB | vídeo + capa; folha `raw/folhas/scoopie.jpg` |
| [Shari](https://profitize.com.br/build/landing-pages/shari) | Restaurante japonês (grátis) | Barca de sushi sobre o nome gigante; o dia do balcão contado por horários (do arroz que descansa ao último pedido da noite); salão em panorama que corre de lado. | ~5,6k tokens · 11 passos · 4,7 MB | vídeo + capa; folha `raw/folhas/shari.jpg` |
| [Sumiço](https://profitize.com.br/build/landing-pages/sumico) | Chá gelado em lata | A lata em 3D posa diante de um cartaz na mata; escolher o sabor por um adesivo troca o rótulo; o chá caindo no copo em vídeo; assinatura mensal. | ~5,2k tokens · 11 passos · 9,4 MB | vídeo + capa; folha `raw/folhas/sumico.jpg` |
| [Taboa](https://profitize.com.br/build/landing-pages/taboa) | Cachaça de alambique | A garrafa fica parada no centro e a rolagem troca, junto, o fundo, a cor do líquido, o rótulo e as lascas de madeira que flutuam em volta, de uma madeira para a outra. | ~3,7k tokens · 11 passos · 1,4 MB | vídeo + capa; folha `raw/folhas/taboa.jpg` |
| [Torra](https://profitize.com.br/build/landing-pages/torra) | Cafeteria com torra própria | Um vídeo do tamanho de uma palavra, encaixado no título, cresce até a tela cheia e vira um filme em capítulos (extração, torra, origem); depois cardápio por foto redonda e loja com moagem e peso. | ~6,1k tokens · 15 passos · 26,5 MB | vídeo + capa; folha `raw/folhas/torra.jpg` |
| [Uvra](https://profitize.com.br/build/landing-pages/uvra) | Vinícola | O site inteiro é um filme em estilo pintura a óleo: entra num quadro de galeria, acompanha a uva da videira até a taça e volta para a galeria. | ~4,4k tokens · 10 passos · 33 MB | vídeo + capa; folha `raw/folhas/uvra.jpg` |

#### Indústria e produto fabricado (3)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Dowel](https://profitize.com.br/build/landing-pages/dowel) | Marcenaria sob medida | A poltrona em 3D gira no arrasto, voa da abertura até o configurador e muda de medida, madeira e tecido; termina em pedido de orçamento. | ~7k tokens · 11 passos · 13,4 MB | vídeo + capa; folha `raw/folhas/dowel.jpg` |
| [Gaivota](https://profitize.com.br/build/landing-pages/gaivota) | Drone dobrável (eletrônico) | O drone decola de uma duna conforme a rolagem e a tela do controle remoto sobe por cima da paisagem. | ~5,7k tokens · 11 passos · 37,4 MB | vídeo + capa; folha `raw/folhas/gaivota.jpg` |
| [Tecla](https://profitize.com.br/build/landing-pages/tecla) | Teclado mecânico (produto fabricado) | O produto em 3D feito em código se separa em camadas de fabricação na rolagem, as teclas afundam quando se digita e a ficha técnica corre em letra mono; termina em compra. | ~4,6k tokens · 11 passos · 2 MB | vídeo + capa; folha `raw/folhas/tecla.jpg` |

#### Distribuição, logística e frota (2)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Ping](https://profitize.com.br/build/landing-pages/ping) | Rastreamento veicular e frotas | Uma nuvem de milhares de pontos se reorganiza em satélite, planeta, carro e caminhão e se desfaz num redemoinho; faixa com todos os tipos de veículo atendidos. | ~5,6k tokens · 11 passos · 4,3 MB | vídeo + capa; folha `raw/folhas/ping.jpg` |
| [Saltmere](https://profitize.com.br/build/landing-pages/saltmere) | Agenciamento de cargas | Um avião passa rente à câmera e revela o nome sobre o mar em movimento; o cursor desfaz as letras como espuma; cada rota vira um capítulo em tela cheia com o nome da cidade enorme e a ficha da operação no pé. | ~5,7k tokens · 11 passos · 7,3 MB | vídeo + capa; folha `raw/folhas/saltmere.jpg` |

#### Agro, energia e serviço regional (2)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Alto](https://profitize.com.br/build/landing-pages/alto) | Internet rural via satélite | Um satélite em 3D atravessa o título e desce com a página até uma casa no campo; a consulta de cobertura por CEP já está na primeira tela. | ~7,8k tokens · 11 passos · 7,3 MB | vídeo + capa; folha `raw/folhas/alto.jpg` |
| [Zênite](https://profitize.com.br/build/landing-pages/zenite) | Energia solar (grátis) | Uma casa com painéis sobre um torrão de terra flutua no céu, com nuvens que seguem o cursor; o simulador da conta já está na primeira tela. | ~4,9k tokens · 11 passos · 2,4 MB | vídeo + capa; folha `raw/folhas/zenite.jpg` |

#### Serviços profissionais (4)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Cláusula](https://profitize.com.br/build/landing-pages/clausula) | Advocacia empresarial | Preto e branco com grão de filme; um contrato é corrigido em vermelho conforme a rolagem até ser assinado; os setores atendidos aparecem numa lista tipográfica gigante. | ~4,8k tokens · 11 passos · 3,2 MB | vídeo + capa; folha `raw/folhas/clausula.jpg` |
| [Nóbrega](https://profitize.com.br/build/landing-pages/nobrega) | Advocacia criminal | O advogado surge de dentro da estátua da Justiça, que se desfoca para baixo; atendimento em três passos; áreas de atuação como lista de títulos. | ~5,7k tokens · 11 passos · 2 MB | vídeo + capa; folha `raw/folhas/nobrega.jpg` |
| [Nook](https://profitize.com.br/build/landing-pages/nook) | Escritório de arquitetura | Maquetes 3D vivas sobre ondas de cor; um arco fixo na tela troca céu, planta e croqui com a rolagem; diário de obra com fotos de canteiro e materiais. | ~5,4k tokens · 11 passos · 10,8 MB | vídeo + capa; folha `raw/folhas/nook.jpg` |
| [Taveira & Sodré](https://profitize.com.br/build/landing-pages/taveira-sodre) | Escritório de advocacia | A fachada do prédio em tela cheia percorre as áreas num carrossel, e cada seção sobe por cima da anterior. | ~5,6k tokens · 11 passos · 4,4 MB | vídeo + capa; folha `raw/folhas/taveira-sodre.jpg` |

#### Saúde e bem-estar (8)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Alvio](https://profitize.com.br/build/landing-pages/alvio) | Clínica odontológica | O implante em 3D acompanha a página, se desmonta peça por peça, cada peça apresenta um tratamento, e no fim vira vidro. | ~4,1k tokens · 11 passos · 1,8 MB | vídeo + capa; folha `raw/folhas/alvio.jpg` |
| [Colina](https://profitize.com.br/build/landing-pages/colina) | Psicologia online | Uma paisagem em camadas se monta e, rolando, vídeos de sessão sobem de trás do morro e viram a tela do app. | ~3,8k tokens · 11 passos · 6,9 MB | vídeo + capa; folha `raw/folhas/colina.jpg` |
| [Grau](https://profitize.com.br/build/landing-pages/grau) | Ótica | A página nasce desfocada e só a lente dos óculos deixa nítido; as armações trocam; o prazo é contado acompanhando o óculos do primeiro ao sétimo dia. | ~5,7k tokens · 11 passos · 10,1 MB | vídeo + capa; folha `raw/folhas/grau.jpg` |
| [Kilo](https://profitize.com.br/build/landing-pages/kilo) | Academia | Uma peça 3D de borracha preta é a letra O do título e muda de forma a cada seção (anilha, halter...). | ~4,5k tokens · 11 passos · 2,6 MB | vídeo + capa; folha `raw/folhas/kilo.jpg` |
| [mypet](https://profitize.com.br/build/landing-pages/mypet) | Clínica veterinária | Cena desenhada à mão em loop; um fio guia percorre os serviços durante a rolagem. | ~7,2k tokens · 11 passos · 5,4 MB | vídeo + capa; folha `raw/folhas/mypet.jpg` |
| [Pelu](https://profitize.com.br/build/landing-pages/pelu) | Pet shop com veterinário | Cada serviço é um brinquedo 3D numa fileira; o hover espalha a cor do serviço num círculo a partir do cursor. | ~4k tokens · 11 passos · 6,3 MB | vídeo + capa; folha `raw/folhas/pelu.jpg` |
| [Dra. Lia Prudente](https://profitize.com.br/build/landing-pages/prudente) | Dentista (site pessoal) | Cada tratamento troca a foto grande da abertura; as frases aparecem linha a linha como se fossem lidas; números do consultório. | ~6,2k tokens · 11 passos · 2,9 MB | vídeo + capa; folha `raw/folhas/prudente.jpg` |
| [Tona](https://profitize.com.br/build/landing-pages/tona) | Clínica de estética | O nome gigante passa por trás da modelo; as fotos chegam cobertas por um vidro fosco que escorre e revela. | ~6,8k tokens · 11 passos · 5 MB | vídeo + capa; folha `raw/folhas/tona.jpg` |

#### Beleza e cuidado pessoal (5)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Drip](https://profitize.com.br/build/landing-pages/drip) | Esmalteria | Oito cartas de unhas cruzam a página em leque, escada e pilha e cada uma pousa no seu serviço. | ~6,6k tokens · 11 passos · 3,9 MB | vídeo + capa; folha `raw/folhas/drip.jpg` |
| [Nanquim](https://profitize.com.br/build/landing-pages/nanquim) | Estúdio de tatuagem | Rolando, uma flor de traço fino é tatuada sobre a foto de um antebraço (shader). | ~6,9k tokens · 11 passos · 6 MB | vídeo + capa; folha `raw/folhas/nanquim.jpg` |
| [Pente Fino](https://profitize.com.br/build/landing-pages/pente-fino) | Barbearia | A cadeira em 3D sob um foco some na névoa; cada corte é numerado e a ferramenta dele aparece; barbeiros apresentados como espelhos; vale-presente. | ~3,8k tokens · 11 passos · 3,9 MB | vídeo + capa; folha `raw/folhas/pente-fino.jpg` |
| [Shade Hair](https://profitize.com.br/build/landing-pages/shade) | Salão de beleza | Retrato editorial com a logo acetinada no meio; antes e depois arrastável da coloração; pedido de horário. | ~6,5k tokens · 11 passos · 4,2 MB | vídeo + capa; folha `raw/folhas/shade.jpg` |
| [Traço](https://profitize.com.br/build/landing-pages/traco) | Estúdio de tatuagem fina | Rolando, um beija-flor se tatua traço a traço num antebraço que passa diante do nome gigante. | ~5,6k tokens · 11 passos · 283,4 KB | vídeo + capa; folha `raw/folhas/traco.jpg` |

#### Construção e imóvel (6)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Arbo](https://profitize.com.br/build/landing-pages/arbo) | Lançamento vertical | A torre à noite: passar o mouse nos andares mostra a disponibilidade e clicar abre a maquete 3D mobiliada daquele apartamento. | ~3,2k tokens · 11 passos · 23 MB | vídeo + capa; folha `raw/folhas/arbo.jpg` |
| [Clareira](https://profitize.com.br/build/landing-pages/clareira) | Condomínio de casas na mata | Um voo de drone preso à rolagem entra na casa-modelo, passa cômodo a cômodo e sai pela piscina. | ~4,2k tokens · 11 passos · 40,4 MB | vídeo + capa; folha `raw/folhas/clareira.jpg` |
| [Maison](https://profitize.com.br/build/landing-pages/maison) | Imobiliária de casas | Um voo de drone atravessa a casa e sai por uma janela em arco recortada na própria página. | ~5,1k tokens · 11 passos · 40 MB | vídeo + capa; folha `raw/folhas/maison.jpg` |
| [Prumo](https://profitize.com.br/build/landing-pages/prumo) | Construtora de alto padrão | Cinco planos de drone presos à rolagem: o projeto em linhas sobre o terreno real, a obra, o acabamento e a entrega, com a legenda continuando de cena em cena. | ~5k tokens · 11 passos · 32,4 MB | vídeo + capa; folha `raw/folhas/prumo.jpg` |
| [Solua](https://profitize.com.br/build/landing-pages/solua) | Lançamento à beira-mar | A página nasce de um círculo que sobe e mergulha; cada título entra letra a letra. | ~4,4k tokens · 11 passos · 11,9 MB | vídeo + capa; folha `raw/folhas/solua.jpg` |
| [Vistal](https://profitize.com.br/build/landing-pages/vistal) | Imobiliária de alto padrão | Os corretores montam a abertura e a casa ganha cor na hora azul, com o nome atrás do telhado. | ~3,2k tokens · 10 passos · 4,3 MB | vídeo + capa; folha `raw/folhas/vistal.jpg` |

#### Varejo e moda (4)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [argila](https://profitize.com.br/build/landing-pages/argila) | Loja de streetwear | Díptico de fotos na capa, catálogo com o modelo recortado e troca de página por quadrados. | ~5,2k tokens · 11 passos · 4,7 MB | vídeo + capa; folha `raw/folhas/argila.jpg` |
| [Nix](https://profitize.com.br/build/landing-pages/nix) | Loja de roupa de frio | A jaqueta troca de cor numa rajada de neve; cada peça abre a própria página com sacola e checkout; contagem para o próximo lançamento. | ~6,4k tokens · 11 passos · 9,6 MB | vídeo + capa; folha `raw/folhas/nix.jpg` |
| [Prega](https://profitize.com.br/build/landing-pages/prega) | Loja de streetwear | Provador com oito looks em fila, arara 3D em que as peças giram e uma lente de vidro que troca a foto. | ~4,1k tokens · 11 passos · 11,8 MB | vídeo + capa; folha `raw/folhas/prega.jpg` |
| [Vulto](https://profitize.com.br/build/landing-pages/vulto) | Streetwear bordado à mão | O moletom em 3D gira com a rolagem até o bordado das costas e abre uma loja de verdade. | ~7,3k tokens · 11 passos · 13,5 MB | vídeo + capa; folha `raw/folhas/vulto.jpg` |

#### Luxo (relógio, perfume, joia) (5)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Breu](https://profitize.com.br/build/landing-pages/breu) | Perfumaria noturna | Um jardim escuro desce com a rolagem e um fio de luz percorre uma raiz acendendo as notas do perfume. | ~4,1k tokens · 11 passos · 5,8 MB | vídeo + capa; folha `raw/folhas/breu.jpg` |
| [Corda](https://profitize.com.br/build/landing-pages/corda) | Relógio automático | Filme preso à rolagem atravessa o vidro até o mecanismo e abre o relógio em peças, num site todo preto. | ~6,3k tokens · 11 passos · 38,1 MB | vídeo + capa; folha `raw/folhas/corda.jpg` |
| [Sereno](https://profitize.com.br/build/landing-pages/sereno) | Perfume autoral | O vídeo do frasco avança com a rolagem e narra uma madrugada em três atos, com o horário de cada ato. | ~3,3k tokens · 11 passos · 25,5 MB | vídeo + capa; folha `raw/folhas/sereno.jpg` |
| [Skeleton](https://profitize.com.br/build/landing-pages/skeleton) | Relojoaria de luxo | O relógio cai girando e para na abertura; rolando, a câmera entra no movimento e o relógio mergulha na água. | ~3,2k tokens · 11 passos · 33,8 MB | vídeo + capa; folha `raw/folhas/skeleton.jpg` |
| [Veio](https://profitize.com.br/build/landing-pages/veio) | Joalheria de prata | Filme de uma mão com anéis encolhe e vira o primeiro produto da loja; a origem do material e as três etapas da bancada. | ~4,7k tokens · 11 passos · 5,5 MB | vídeo + capa; folha `raw/folhas/veio.jpg` |

#### Automotivo (5)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Classe G](https://profitize.com.br/build/landing-pages/classe-g) | Utilitário de luxo | O vídeo abre como uma íris dentro do farol e os closes de estúdio acompanham a rolagem. | ~3,4k tokens · 16 passos · 18,4 MB | vídeo + capa; folha `raw/folhas/classe-g.jpg` |
| [M4 Competition](https://profitize.com.br/build/landing-pages/m4-competition) | Esportivo | O carro gira com a rolagem num palco preto diante de uma palavra gigante que troca do nome do modelo para os números de desempenho. | ~6,8k tokens · 15 passos · 18 MB | vídeo + capa; folha `raw/folhas/m4-competition.jpg` |
| [ORBO](https://profitize.com.br/build/landing-pages/orbo) | Estética automotiva | O carro em 3D visto de cima chega sujo, sai limpo e vira desenho técnico com cada serviço aceso no ponto do carro; mural de carros entregues. | ~4,4k tokens · 11 passos · 2,6 MB | vídeo + capa; folha `raw/folhas/orbo.jpg` |
| [Rastro](https://profitize.com.br/build/landing-pages/rastro) | Test-drive noturno | Vídeo em retícula da descida da serra preso à rolagem, com uma mira que acompanha o carro. | ~3,8k tokens · 18 passos · 35,9 MB | vídeo + capa; folha `raw/folhas/rastro.jpg` |
| [Sulko](https://profitize.com.br/build/landing-pages/sulko) | Lançamento de SUV | Voo de drone num cânion preso à rolagem que termina com o carro parado no ar e o nome atrás. | ~4,8k tokens · 11 passos · 46,2 MB | vídeo + capa; folha `raw/folhas/sulko.jpg` |

#### Educação e cultura (5)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Bounce](https://profitize.com.br/build/landing-pages/bounce) | Escola de dança | Um bailarino em 3D cai de costas no centro, gira no arrasto e deixa rastro pixelado; as turmas giram em volta. | ~6,6k tokens · 11 passos · 4,6 MB | vídeo + capa; folha `raw/folhas/bounce.jpg` |
| [Kite](https://profitize.com.br/build/landing-pages/kite) | Escola | Lousa em que o mouse escreve a giz, objetos de massinha em 3D, caderno que se desdobra; mural de bilhetes das famílias. | ~5,8k tokens · 11 passos · 2,6 MB | vídeo + capa; folha `raw/folhas/kite.jpg` |
| [Luneta](https://profitize.com.br/build/landing-pages/luneta) | Observatório astronômico | O mouse espalha uma tinta que revela o céu noturno; um eclipse leva a página do dia para a noite. | ~5,5k tokens · 11 passos · 6,3 MB | vídeo + capa; folha `raw/folhas/luneta.jpg` |
| [Malu Maré](https://profitize.com.br/build/landing-pages/malu-mare) | Artista musical | Globo espelhado em 3D num céu de nuvens; a abertura encolhe até o retrato da cantora. | ~5,3k tokens · 11 passos · 4,6 MB | vídeo + capa; folha `raw/folhas/malu-mare.jpg` |
| [Voca](https://profitize.com.br/build/landing-pages/voca) | Faculdade | Abertura com montagem de oito takes em tom de película; a lista de cursos sobe por cima como uma folha. | ~4,1k tokens · 11 passos · 10,9 MB | vídeo + capa; folha `raw/folhas/voca.jpg` |

#### Turismo e hospedagem (3)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Alísio](https://profitize.com.br/build/landing-pages/alisio) | Agência de viagens | As persianas de três janelas de avião sobem e a câmera atravessa a do meio, descendo até o destino. | ~5,6k tokens · 11 passos · 9,9 MB | vídeo + capa; folha `raw/folhas/alisio.jpg` |
| [Aroeira](https://profitize.com.br/build/landing-pages/aroeira) | Casa de temporada | Plano contínuo preso à rolagem sai da sala, passa sobre a piscina e sobe até a mata. | ~3k tokens · 11 passos · 36 MB | vídeo + capa; folha `raw/folhas/aroeira.jpg` |
| [Proa](https://profitize.com.br/build/landing-pages/proa) | Charter de iate | Um dia a bordo em quatro planos de drone, com um relógio que gira da manhã à noite. | ~4,9k tokens · 11 passos · 39 MB | vídeo + capa; folha `raw/folhas/proa.jpg` |

#### Tech, SaaS e fintech (16)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Bilda](https://profitize.com.br/build/landing-pages/bilda) | Software house | O vídeo da abertura encolhe e vira a camada do meio de uma pilha de placas em 3D. | ~4,3k tokens · 11 passos · 28,8 MB | vídeo + capa; folha `raw/folhas/bilda.jpg` |
| [Ceru](https://profitize.com.br/build/landing-pages/ceru) | Plataforma de IA | Paisagem em vídeo convertida em pixel art por shader, com a conversa no céu. | ~4,4k tokens · 11 passos · 5,8 MB | vídeo + capa; folha `raw/folhas/ceru.jpg` |
| [Kairo](https://profitize.com.br/build/landing-pages/kairo) | Portfólio de dev | Um enxame de cursores monta a página ao vivo na frente de quem vê. | ~3,6k tokens · 11 passos · 3,5 MB | vídeo + capa; folha `raw/folhas/kairo.jpg` |
| [Lastro](https://profitize.com.br/build/landing-pages/lastro) | Banco digital PJ | Cartão de titânio em 3D inclina com o cursor e, na rolagem, vira e encaixa na tela do app. | ~2,2k tokens · 11 passos · 1,6 MB | vídeo + capa; folha `raw/folhas/lastro.jpg` |
| [Lavri](https://profitize.com.br/build/landing-pages/lavri) | Software financeiro | Uma pedra bruta vira cromo sob o cursor e é lapidada por um fio de luz na rolagem. | ~4k tokens · 11 passos · 2,1 MB | vídeo + capa; folha `raw/folhas/lavri.jpg` |
| [Linno](https://profitize.com.br/build/landing-pages/linno) | Portfólio de dev (variante do Kromo) | O código em tela cheia corta para dentro de um visor espelhado que reflete as telas. | ~5,2k tokens · 11 passos · 7,7 MB | vídeo + capa; folha `raw/folhas/linno.jpg` |
| [Mosaik](https://profitize.com.br/build/landing-pages/mosaik) | SaaS | A marca em metal escovado 3D gira com a rolagem e vaza para a seção seguinte. | ~3,7k tokens · 11 passos · 6,5 MB | vídeo + capa; folha `raw/folhas/mosaik.jpg` |
| [Norte](https://profitize.com.br/build/landing-pages/norte) | Hospedagem de sites (grátis) | Globo 3D grafite gira sob a palavra gigante e um ponto aceso dele pousa no campo de busca de domínio. | ~7,6k tokens · 10 passos · 4,3 MB | vídeo + capa; folha `raw/folhas/norte.jpg` |
| [Nota](https://profitize.com.br/build/landing-pages/nota) | App financeiro para MEI | Papéis em 3D giram sobre azul-cobalto e, rolando, voam e se empilham em volta de um celular. | ~2,7k tokens · 11 passos · 3 MB | vídeo + capa; folha `raw/folhas/nota.jpg` |
| [Nubo](https://profitize.com.br/build/landing-pages/nubo) | Software house | Um balão de pensamento recorta o céu com um avião de papel e cresce até a tela inteira. | ~3,4k tokens · 10 passos · 3,9 MB | vídeo + capa; folha `raw/folhas/nubo.jpg` |
| [Ollo](https://profitize.com.br/build/landing-pages/ollo) | Assistente de IA | Busto de pontos em 3D vira para o cursor e se penteia com o mouse; a câmera entra pelo olho. | ~5,2k tokens · 11 passos · 6,1 MB | vídeo + capa; folha `raw/folhas/ollo.jpg` |
| [Pátio](https://profitize.com.br/build/landing-pages/patio) | App de condomínio | Cartões de foto andam em passos junto com o app em vidro, sobre uma foto aérea parada. | ~8,9k tokens · 11 passos · 9 MB | vídeo + capa; folha `raw/folhas/patio.jpg` |
| [Prado](https://profitize.com.br/build/landing-pages/prado) | Gestão financeira para pequenas empresas | O painel ao vivo surge de trás das colinas e a página desce até um rodapé de vidro. | ~6,1k tokens · 11 passos · 4,3 MB | vídeo + capa; folha `raw/folhas/prado.jpg` |
| [Sello](https://profitize.com.br/build/landing-pages/sello) | Corretora de cripto | Águia de cromo em 3D atravessa a página e as moedas giram em anel em volta do nome. | ~4,8k tokens · 11 passos · 2 MB | vídeo + capa; folha `raw/folhas/sello.jpg` |
| [Trami](https://profitize.com.br/build/landing-pages/trami) | SaaS de automação | O painel do produto nasce de trás da floresta ao pôr do sol, com o fluxo rodando. | ~3,8k tokens · 11 passos · 5,6 MB | vídeo + capa; folha `raw/folhas/trami.jpg` |
| [Trilha](https://profitize.com.br/build/landing-pages/trilha) | SaaS de carreira | Narrativa como descida de montanha, com uma trilha a caneta que se desenha na rolagem. | ~4,3k tokens · 11 passos · 6,9 MB | vídeo + capa; folha `raw/folhas/trilha.jpg` |

#### Agência, portfólio e criativo (11)

| Item (link) | Segmento | Mecânica, com as nossas palavras | Bundle: prompt · checklist · zip | Prévia |
|---|---|---|---|---|
| [Aster](https://profitize.com.br/build/landing-pages/aster) | Estúdio de design | O cartaz de um projeto entra de lado, cobre a tela e encolhe até virar uma letra da palavra-título. | ~5,1k tokens · 11 passos · 3,3 MB | vídeo + capa; folha `raw/folhas/aster.jpg` |
| [Blip Studios](https://profitize.com.br/build/landing-pages/blip) | Criação de sites | TV retrô renderizada gira com o mouse; uma mancha líquida troca as cores do cenário. | ~6,1k tokens · 11 passos · 5,2 MB | vídeo + capa; folha `raw/folhas/blip.jpg` |
| [Kenji](https://profitize.com.br/build/landing-pages/bunshin) | Designer de personagens | O boneco de feltro do autor segue o cursor com os olhos, pisca e cochila. | ~6,4k tokens · 10 passos · 4,2 MB | vídeo + capa; folha `raw/folhas/bunshin.jpg` |
| [Hook Studios](https://profitize.com.br/build/landing-pages/hook) | Agência de marketing | Sala em 3D com o nome nas paredes; a rolagem entra até a parede do fundo virar a página. | ~5,1k tokens · 11 passos · 6,6 MB | vídeo + capa; folha `raw/folhas/hook.jpg` |
| [Kromo](https://profitize.com.br/build/landing-pages/kromo) | Fotógrafo (2 versões: Kromo e Linno) | A abertura sai de dentro da lente, onde passam as fotos; as seções sobem em diagonal. | ~4,5k tokens · 11 passos · 9,6 MB | vídeo + capa; folha `raw/folhas/kromo.jpg` |
| [Lusco](https://profitize.com.br/build/landing-pages/lusco) | Produtora audiovisual | Montagem do set em preto e branco fica atrás da página e aparece por recortes em cada seção. | ~3,6k tokens · 11 passos · 3,8 MB | vídeo + capa; folha `raw/folhas/lusco.jpg` |
| [Magma](https://profitize.com.br/build/landing-pages/magma) | Web designer | Poço 3D de projetos visto de cima; a câmera mergulha até o autor numa pedra de lava. | ~6,2k tokens · 11 passos · 13,1 MB | vídeo + capa; folha `raw/folhas/magma.jpg` |
| [Margem](https://profitize.com.br/build/landing-pages/margem) | Estúdio criativo (grátis) | A rolagem atravessa um túnel de trabalhos e cada projeto sai da parede e vira a abertura do case. | ~5,4k tokens · 11 passos · 3,6 MB | vídeo + capa; folha `raw/folhas/margem.jpg` |
| [Mia](https://profitize.com.br/build/landing-pages/mia) | Estúdio de anúncios UGC | Uma criadora gerada por IA entra andando e acena em 3D, vira nuvem de pontos e os pontos formam o nome cromado. | ~5,1k tokens · 11 passos · 2,4 MB | vídeo + capa; folha `raw/folhas/mia.jpg` |
| [Sinal](https://profitize.com.br/build/landing-pages/sinal) | Estúdio criativo de IA | Esfera WebGL de 1 bit explode em pontos que formam o título e escorrem pela página. | ~5,1k tokens · 11 passos · 2 MB | vídeo + capa; folha `raw/folhas/sinal.jpg` |
| [Sopro](https://profitize.com.br/build/landing-pages/sopro) | Estúdio criativo | O mouse pinta uma tinta com massa que revela o nome em letras infladas. | ~3,5k tokens · 11 passos · 3,8 MB | vídeo + capa; folha `raw/folhas/sopro.jpg` |
---

## 3. Comparação com `cena-por-segmento.md` e `biblioteca-de-gestos.md`

### 3.1 Segmentos que a skill ainda NÃO cobre, e o que a Profitize faz para eles (ideia reescrita)
| Segmento que falta nas duas tabelas | Item | Gesto ou cena da Profitize, com as nossas palavras | Serve para cliente do Lab? |
|---|---|---|---|
| **Indústria / fabricante de produto** (nenhuma linha "indústria" na biblioteca de gestos) | Tecla, Alvio, Corda | A peça se desmonta em camadas na rolagem, e cada camada se acende com o nome do material e a especificação. Termina na compra ou na ficha técnica. | **Sim, muito.** É o gesto mais natural para fabricante: "mostre por dentro o que você fabrica". |
| Marcenaria / móveis sob medida | Dowel | O móvel em 3D gira no arrasto e voa até um configurador de medida, madeira e tecido; o resultado vira orçamento. | Sim (indústria moveleira, esquadria, estofado). |
| **Agenciamento de carga / comércio exterior / logística de rota** | Saltmere | A operação é contada por destino: cada praça é um capítulo em tela cheia com o nome da cidade gigante e, no pé, a ficha da rota (modal, origem→destino, prazo, tipo de carga). | **Sim**: distribuidora, transportadora, trading, cooperativa com rota. |
| Rastreamento / frota | Ping | Uma nuvem de pontos vira satélite, planeta e veículos; uma faixa corrida lista cada tipo de veículo atendido. | Médio: o efeito de partículas é genérico de tech; a faixa de "tipos atendidos" serve. |
| Provedor regional / energia solar / serviço que depende do endereço | Alto, Zênite | O primeiro passo útil já está na abertura, de 2 a 3 campos ("seu CEP", "tipo de imóvel" ou "valor da conta") que respondem "chega até mim?" ou "quanto economizo?". | **Sim**: distribuidora (região de entrega), gás, água, internet, energia, assistência técnica. |
| Ótica | Grau | A página nasce desfocada e só a lente deixa nítido; o prazo é contado acompanhando o óculos do dia 1 ao dia 7. | Sim (já citado em `padrao-internacional.md`, mas não está nas tabelas de segmento). |
| Estética automotiva / oficina de serviço | Orbo | O carro chega sujo, sai limpo e vira desenho técnico com cada serviço aceso no ponto onde é feito. | Sim (oficina, funilaria, lava-car, assistência técnica de máquinas). |
| Tatuagem | Nanquim, Traço | O desenho se tatua traço a traço sobre a foto de pele real, conforme a rolagem. | Nicho; a lógica "o ofício acontece sob a rolagem sobre a superfície real" serve para gráfica, gravação e bordado. |
| Esmalteria / manicure | Drip | Cartas com as unhas cruzam a página em formações e cada uma pousa no seu serviço. | Baixo. |
| Arquitetura | Nook | Uma janela fixa em arco troca céu, planta e croqui; diário de obra com fotos de canteiro e de material. | Sim (arquitetura, engenharia, paisagismo). |
| Bebida destilada / alambique | Taboa | A garrafa fica parada e o mundo em volta troca por variante (fundo, líquido, rótulo e matéria-prima flutuando). | **Sim** (cachaçaria, laticínio, café, qualquer linha com variantes). |
| Sucos / hortifruti / produtor | Pomo | A garrafa leva à página do sabor; uma tabela de safra diz o mês de cada fruta. | **Sim** (agro e distribuidor de hortifruti). |
| Vinícola | Uvra | O site é um filme pintado que entra num quadro e segue a uva até a taça. | Baixo (pintura a óleo gerada é arriscado; pode virar "visual de IA"). |
| Chá / bebida em lata | Sumiço | A lata posa diante de um cartaz e o sabor é escolhido por adesivo, que troca o rótulo; o líquido caindo em vídeo. | Sim (indústria de bebida). |
| Açaí | Purpa | O nome se enche do produto, o copo salta e o símbolo cobre a tela; close da matéria na colher. | Sim (alimentação). |
| Confeitaria por encomenda | Cherry | A caixa se monta por toque, com contador e total. | Já coberto pelo "montar o prato". |
| Restaurante japonês | Shari | O dia do balcão contado em horários; o salão em panorama lateral. | O "dia em horários" já está em turismo; vale para restaurante, padaria e fábrica com turno. |
| Psicologia online | Colina | Uma paisagem calma em camadas; as sessões sobem de trás do morro. | Já coberto. |
| Escola de dança / faculdade | Bounce, Voca | Um corpo em 3D que cai e gira; uma montagem de takes de película com os cursos subindo por cima. | Médio. |
| App de condomínio / SaaS | Pátio, Trami, Prado | O painel do produto nasce de trás de uma paisagem. | Já coberto. |
| Música / artista | Malu Maré | Um globo espelhado no céu; a abertura encolhe até o retrato. | Fora do público. |
| Observatório / ciência | Luneta | O mouse pinta uma tinta que revela a noite; um eclipse leva a página do dia para a noite. | Fora do público; o "revelar com o cursor" é genérico. |

### 3.2 Segmentos que a skill cobre e a Profitize NÃO
Distribuidora de mix (pedido por caixa), atacado, fábrica de alimentos B2B, indústria pesada, agro de produção (grão, gado), construção pesada, farmácia, contabilidade, estádio e time. **Para esses casos a skill já tem um gesto melhor do que qualquer coisa da biblioteca.** A biblioteca não serve de régua aqui; serve o método das 5 perguntas.

### 3.3 Onde a Profitize confirma a skill (não precisa mudar)
- Pizzaria, café, ótica e fintech: a composição de vitrine já está em `padrao-internacional.md`.
- Advocacia em preto e branco com grão e o símbolo forte (Nóbrega, Cláusula), o implante peça por peça (Alvio), a torre com a maquete (Arbo), o voo de drone (Clareira, Maison, Prumo) e a janela de avião (Alísio): tudo isso já está em `cena-por-segmento.md`.

---

## 4. Tabela de achados

| Link | Segmento | Mecânica | O detalhe que faz parecer caro | Como fazer | Agrega ou não entra |
|---|---|---|---|---|---|
| /landing-pages/torra (`03-torra-folha.jpg`) | Café | Um vídeo do tamanho de uma palavra cresce até virar um filme em capítulos | O filme é **matéria em close** (a crema caindo, o grão girando na fumaça) em tela cheia, com legenda de processo e número real ("doze minutos a 210 °C" é o exemplo deles) | Nim/Higgsfield: vídeo de 4 a 6 s em macro → quadros no canvas (receita 2) | **Agrega** (é a lacuna 2 da Fioretto) |
| /landing-pages/purpa (`04-purpa-folha.jpg`) | Açaí | O nome se enche do produto e o close da colher cobre a tela | O close da textura (o brilho, a colher afundando) ocupa a tela inteira entre duas seções | Nim: macro da colher no sorvete ou na calda, preso à rolagem | **Agrega** |
| /landing-pages/sumico (`08-sumico-folha.jpg`) | Bebida em lata | O líquido cai da lata no copo, num quadro grande | O líquido em movimento é filmado, nunca desenhado | Nim: vídeo do derrame → quadros | Agrega |
| /landing-pages/sereno (`raw/folhas/sereno.jpg`) | Perfume | Um vídeo do frasco narra três atos com horário | Gota e condensação reais; ingrediente isolado sobre preto, em close, em cada ato | Nim: closes por ingrediente com a mesma luz | Agrega (indústria de cosmético) |
| /landing-pages/taboa (`06-taboa-folha.jpg`) | Cachaça | A garrafa fica parada e o mundo troca por variante | Fundo, cor do líquido, rótulo e lascas da madeira mudam **juntos**: a variante muda o material, não só a cor | Foto do produto real + matéria-prima gerada por variante, com a mesma luz | **Agrega** (é a lacuna 3) |
| /landing-pages/akari (`07-akari-folha.jpg`) | Cervejaria | Uma gota vira a lata; cada sabor ganha um cenário | Cada variante tem o seu ambiente (fogo, mar) atrás da mesma lata | Fundos gerados por variante | Agrega |
| /landing-pages/tecla (`10-tecla-folha.jpg`) | Produto fabricado | O produto se desmonta em camadas na rolagem | A ficha técnica em letra mono ao lado de cada camada; "feito em lotes" como prova de fábrica | Fotos das camadas com a mesma luz → quadros; ou glTF real do cliente | **Agrega** (linha "indústria" nova) |
| /landing-pages/dowel (`11-dowel-folha.jpg`) | Marcenaria | Configurador 3D de medida, madeira e tecido | O móvel voa do topo até o configurador, sem trocar de tela | Já existe na skill (indústria: escolher a especificação) | Já coberto |
| /landing-pages/saltmere (`12-saltmere-folha.jpg`) | Logística | Cada rota é um capítulo em tela cheia | O nome da cidade gigante e a ficha da operação no pé, em letra pequena; a equipe em preto e branco com uma frase de trajetória | Foto ou vídeo real da operação; ficha só com dado do cliente | **Agrega** (distribuição e logística) |
| /landing-pages/alto (`14-alto-folha.jpg`) | Internet rural | Consulta de cobertura por CEP na abertura | A primeira tela já é útil, sem cadastro | Formulário de 2 a 3 campos com a regra real (receitas 14 e 15) | **Agrega** (distribuidora regional) |
| /landing-pages/pomo (`09-pomo-folha.jpg`) | Sucos | Tabela de safra mês a mês | A sazonalidade vira prova de que o produto é de verdade | Tabela com dados do produtor | Agrega (agro) |
| /landing-pages/prumo (`23-prumo-folha.jpg`) | Construtora | O projeto em linhas brancas sobre a foto do terreno real, depois a obra e a casa | O traço técnico sobre o lugar real; a legenda continua de cena em cena com reticências | Nim: 4 a 5 estados do mesmo enquadramento + traço SVG por cima | **Agrega** (construção e indústria) |
| /landing-pages/orbo (`29-orbo-folha.jpg`) | Estética automotiva | O carro vira desenho técnico com cada serviço aceso | A troca de foto → desenho técnico mostra o serviço "por dentro" | Foto real + traço técnico (SVG do contorno) com pontos clicáveis | Agrega (oficina, assistência técnica) |
| /landing-pages/pente-fino (`28-pente-fino-folha.jpg`) | Barbearia | Os serviços numa lista numerada (#0 a #6), e a ferramenta aparece no hover | Índice tipográfico grande no lugar da grade de cards; preço alinhado como cardápio | HTML + uma foto recortada por serviço | **Agrega** (serviços e linhas de produto) |
| /landing-pages/clausula (`16-clausula-folha.jpg`) | Advocacia | Os setores atendidos em lista gigante com a foto passando por trás | Cada linha ocupa a largura da tela; o hover revela a foto do setor | HTML + fotos reais | Agrega (junto com a anterior) |
| /landing-pages/grau (`21-grau-folha.jpg`) | Ótica | O prazo contado acompanhando a peça, dia 1 → dia 7 | O prazo deixa de ser texto e vira um caminho que se percorre | Rolagem com marcos de dia | Agrega (indústria sob encomenda: "do pedido à entrega") |
| /landing-pages/nook (`18-nook-folha.jpg`) | Arquitetura | Janela em arco fixa que troca o conteúdo; diário de obra | Fotos de canteiro e de material como prova | Fotos reais do cliente | Agrega pouco (o diário só funciona com material real) |
| /landing-pages/brasa (`05-brasa-folha.jpg`) | Hamburgueria | A palavra vira a ferramenta (espátula) e esmaga o nome | Fotos em preto e branco com um vermelho só; "na chapa · hora · temperatura" como faixa | Tipografia + GSAP | Agrega pouco (o gesto é de nicho) |
| /landing-pages/kite (`30-kite-folha.jpg`) | Escola | Lousa em que o mouse escreve a giz | Objetos de massinha em 3D e mural de bilhetes das famílias | — | Já coberto ("lousa, caderno") |
| /landing-pages/mypet (`22-mypet-folha.jpg`) | Veterinária | Cena desenhada à mão em loop | — | — | **Não entra**: é ilustração no lugar de foto (regra da casa) |
| /landing-pages/ping, /sinal, /mia, /ollo | Tech | Nuvem de pontos que se transforma | — | — | **Não entra**: efeito genérico de tech, não conta o negócio |
| /landing-pages/uvra | Vinícola | Filme em estilo pintura a óleo | — | — | Não entra para nós: o visual gerado que imita pintura tende a parecer IA |
| /build/mcp | — | Pegar **só uma seção** com tudo de que ela precisa | A seção autossuficiente (o HTML, o js e o css dela, e os arquivos) | Estrutura de pastas por seção | Agrega na entrega, não na nota visual |
| /build/design-systems/estilo-duna | — | `DESIGN.md` com fundos nomeados como material | Cada seção escolhe um dos 3 a 4 fundos nomeados; acento com papel único | Bloco "Materiais" no CLAUDE.md do projeto | **Agrega** (torna a lacuna 3 sistemática) |
| Motions (10) | Tech | Vídeos de lançamento feitos em código | — | — | Não entra (só tech), exceto a ideia do "Sobrevoo" para apresentar a entrega |

---

## 5. O que é novo para a skill (10 lições)

1. **A matéria filmada é um capítulo em tela cheia, não um efeito por cima.** Entre duas seções de produto, um close macro da matéria em movimento (calda escorrendo, colher afundando, líquido caindo, grão girando no vapor) ocupa a tela inteira, preso à rolagem, com uma legenda curta de processo e um número real do cliente.
   - Prova: `03-torra-folha.jpg` (a crema e a torra, quadros 2 e 3), `04-purpa-folha.jpg` (a colher no açaí, quadros 2 e 3), `08-sumico-folha.jpg` (o chá caindo no copo, quadro 5) e `raw/folhas/sereno.jpg` (a gota no frasco).
   - Onde entra: `fazer-desejar.md` ("Matéria viva") e `receitas-tecnicas.md` (a receita 10 hoje só prevê efeito transparente por cima; falta a receita "capítulo de matéria": um vídeo de 4 a 6 s gerado no Nim em macro, de fundo cheio e não transparente, fatiado em quadros, com a seção presa por 150 a 250 vh).
   - Nota: **8→9** (é exatamente a lacuna 2 da Fioretto).
2. **Na troca de variante, a peça fica parada e o mundo em volta troca de material.** Ao rolar pelos sabores ou linhas, o produto real continua no lugar e o fundo, a cor do líquido, o rótulo e a matéria-prima daquela variante, flutuando em volta, mudam juntos (lascas de madeira, fruta, grão). É o contrário da "uma tela por produto" que a skill já tem, em que a peça troca.
   - Prova: `06-taboa-folha.jpg` (quadros 1 a 3: amburana → bálsamo → carvalho) e `07-akari-folha.jpg` (quadros 5 e 6: um cenário por sabor).
   - Onde entra: `padrao-internacional.md`, composição de vitrine (item 4), e `checklist-qualidade.md`, "Composição de vitrine".
   - Nota: **8→9**, e 9→10 combinada com a lição 1 (é a lacuna 3: a Fioretto com o copo parado e o fundo virando pistache moído, cacau ou morango, com pedaços reais).
3. **O orçamento da pasta depende da mecânica: site com filme pede de 25 a 45 MB.** Dos 16 itens com 20 MB ou mais, 15 são de filme preso à rolagem e o outro é de maquete 3D pesada (Arbo). Quase todos os de 3D leve e de código ficam entre 0,3 e 7 MB. O "5 a 7 MB" da skill obriga, sem querer, a cortar a matéria filmada.
   - Prova: a seção 0 deste relatório (Sulko 46 MB, Clareira 40 MB, Torra 26,5 MB, Akari 31 MB, Sereno 25,5 MB).
   - Onde entra: `cena-por-segmento.md` ("Pasta de arquivos pronta…"), com duas faixas: "3D ou código, até 7 MB" e "filme, de 25 a 45 MB, com quadros para computador e para celular, carregando por capítulo". O limite de 3 MB da primeira tela em `checklist-qualidade.md` continua valendo: o filme carrega depois.
   - Nota: **8→9** (é o que permite as lições 1 e 2).
4. **`DESIGN.md` com "fundos nomeados como material" torna a troca de material sistemática.** O design system da Profitize define de 3 a 4 fundos com nome de material, cada um com a sua cor de texto, de apoio e de acento, e a regra "cada seção usa um destes". Depois vêm o papel de cada cor de acento, a tipografia por papel, Faça/Evite e Movimento.
   - Prova: https://profitize.com.br/build/design-systems/estilo-duna (texto em `raw/pg/ds-estilo-duna.txt`).
   - Onde entra: `direcao-de-arte.md` (plano) e o CLAUDE.md que a skill gera por projeto. Na Fioretto, seria uma tabela "Materiais": creme de casquinha, vidro da vitrine, calda escura, papel do pote, cada um com o seu par de texto e acento e a seção onde entra.
   - Nota: **8→9** (resolve a lacuna 3 em todo projeto, não só quando o modelo lembra).
5. **Indústria ganha a sua linha de gesto: a peça se abre nas camadas de fabricação.** Rolar separa o produto nas camadas reais (carcaça, placa, mecanismo, acabamento); cada camada acende com o material, a norma ou a tolerância do cliente, em letra mono, e o fim leva a "pedir ficha técnica" ou "orçamento".
   - Prova: `10-tecla-folha.jpg` (quadros 1 a 3) e `19-alvio-folha.jpg` (o implante peça por peça).
   - Onde entra: `biblioteca-de-gestos.md` (falta a linha "Indústria / fabricante") e `cena-por-segmento.md`.
   - Nota: **8→9** para clientes industriais.
6. **Logística e distribuição contadas por destino.** Cada praça, rota ou região atendida vira um capítulo em tela cheia, com o nome da cidade em tipografia gigante e uma ficha da operação pequena no pé (modal, origem → destino, prazo, tipo de carga), só com dado real. A equipe aparece em preto e branco, com uma frase de trajetória de cada um.
   - Prova: `12-saltmere-folha.jpg` (quadros 4 a 7).
   - Onde entra: `cena-por-segmento.md` (nova linha "Distribuição e logística", que hoje só existe como simulador em `biblioteca-de-gestos.md`).
   - Nota: **8→9**.
7. **Quando o serviço depende do endereço, a primeira tela já responde "chega até mim?".** São 2 a 3 campos (CEP, tipo de imóvel ou volume, linha de produto) com resposta imediata e sem cadastro: região atendida, dia de entrega, representante. É o simulador da skill, só que puxado para a dobra de abertura.
   - Prova: `14-alto-folha.jpg` (quadros 1 e 7) e `15-zenite-capa.jpg` ("simular minha conta").
   - Onde entra: `padrao-internacional.md` §1 e `checklist-qualidade.md` ("A primeira tela tem…").
   - Nota: **8→9** para distribuidora, gás, energia e assistência técnica.
8. **Os serviços como índice tipográfico numerado, no lugar de grade de cards.** Cada serviço ou linha de produto é uma linha da largura da tela (número, nome grande, preço ou prazo alinhado à direita); no hover, a foto do serviço passa por trás da linha ou a ferramenta aparece ao lado. No celular, cada linha vira uma faixa tocável.
   - Prova: `28-pente-fino-folha.jpg` (quadro 2) e `16-clausula-folha.jpg` (quadros 6 e 7).
   - Onde entra: `direcao-de-arte.md`. A skill proíbe a grade de cards iguais, mas não oferece esta alternativa.
   - Nota: **8→9** para serviços profissionais e catálogos B2B.
9. **A foto real vira desenho técnico (e volta) para mostrar o serviço por dentro.** O projeto aparece em traço branco sobre a foto do terreno real antes da obra, ou o carro vira planta técnica com cada serviço aceso no ponto onde é feito. A legenda continua de uma cena para a outra ("Do desenho… ao acabamento… à chave.").
   - Prova: `23-prumo-folha.jpg` (quadros 1 a 4) e `29-orbo-folha.jpg` (quadros 3 e 4).
   - Onde entra: `cena-por-segmento.md` (construção e oficina) e `receitas-tecnicas.md` (traço SVG por cima de quadros da mesma câmera).
   - Nota: **8→9**.
10. **Prova pelo calendário do ofício.** Uma tabela de safra (qual produto existe em qual mês) para quem planta, e o prazo contado acompanhando a peça ("dia 1 → dia 7") para quem fabrica sob encomenda. O tempo real do ofício vale mais que um selo.
    - Prova: `09-pomo-folha.jpg` (quadro 8) e `21-grau-folha.jpg` (quadros 6 e 7).
    - Onde entra: `padrao-internacional.md` §2 (a linha "Hospitalidade" tem "próxima torra", mas faltam agro e indústria sob encomenda).
    - Nota: **8→9** para agro, hortifruti e indústria sob encomenda.

O que **não** sobe a nota e por isso fica de fora das lições: a nuvem de pontos (Ping, Sinal, Mia, Ollo), o mascote desenhado (mypet, Kenji), o filme em pintura a óleo (Uvra), os motions de tech e os 61 componentes. Dos componentes, o único útil para nós é a ideia do "Delivery Order Button", o botão que narra o envio do pedido, mas é detalhe de acabamento e já está coberto por "Estados que ninguém pede".

---

## 6. O "bundle" e o que ele ensina sobre como a skill deve entregar as peças

**Estrutura vista (landing page):**
- **Prompt** de 2,2k a 8,9k tokens (média de 5k). Pelas aulas, ele faz perguntas na primeira resposta ("colar o prompt e responder às perguntas da IA").
- **CLAUDE.md na raiz**, que a página Sobre chama de "o guia que mantém a IA no estilo quando você pede mudanças". Em alguns itens o nome é "CLAUDE.md ou skill do projeto".
- **Checklist de ajuste** de 10 a 18 passos, dizendo o que trocar para virar o site do cliente: logo, textos, contatos, cores e fotos.
- **Zip de arquivos** de 0,3 a 46 MB, com imagens, fontes e vídeos.
- **Licença comercial.**
- O componente leva só o prompt e um checklist de 4 passos, sem CLAUDE.md; quando tem arquivo, ele vem listado um a um e com o peso de cada um. O motion leva CLAUDE.md, um checklist de 9 a 11 passos e o zip.
- O MCP entrega **seções autossuficientes** ("só o hero, só o rodapé, com tudo de que a seção precisa para funcionar sozinha") e **pergunta antes de construir**: "preço, telefone, avaliação e depoimento nunca são inventados", com o campo marcado como "[preencher]".

**O que isso ensina para a skill** (ela já tem os 4 itens; o novo é o seguinte):
1. **O peso da pasta segue a mecânica**, e não um número fixo (lição 3). A skill deve escrever no plano: "mecânica de filme → orçamento de 25 a 45 MB, quadros para computador e celular, carregando por capítulo".
2. **O tamanho do checklist mostra quantas peças filmadas há para trocar.** Na Profitize, o checklist cresce de 11 para 15–18 passos quando há filme. Na entrega ao Lucas, cada peça gerada (vídeo, quadros, recorte) deve ter uma linha própria: "ilustrativa, trocar pela real", com o arquivo e o pedido à empresa. Isso torna visível o que ainda separa a entrega do 10.
3. **O CLAUDE.md do projeto deve ter o formato do DESIGN.md**: fundos nomeados como material, papel de cada cor, tipografia por papel, Faça/Evite e Movimento (lição 4). Hoje a skill pede "as regras do site", sem forma definida.
4. **Cada seção-assinatura numa pasta própria e autossuficiente** (`secoes/<nome>/` com o html, o js, o css e os arquivos dela). Assim o Lucas troca ou reaproveita uma seção de um cliente para o outro sem quebrar o resto. Agrega na manutenção, não na nota.
5. **Listar cada arquivo com o tamanho**, como o "Campo" faz: a mesma foto em 1536 e 1024 px. Ajuda a conferir o peso da primeira tela.
6. **A prévia é um vídeo curto do site rodando**, e não um print. As 92 prévias são MP4 de 8 a 60 s com a mecânica em ação. Para a aprovação do Lucas, um vídeo de 20 s rolando a página mostra o gesto melhor que os prints; basta gravar com o Playwright (`record_video_dir`).

---

## 7. Como cada segmento se comunica (o que a biblioteca mostra, por família)

| Família | Tom | Material e fundo | Tipografia | Cor | Tipo de prova |
|---|---|---|---|---|---|
| **Alimentação e bebida** | apetite e balcão, frase curta e falada ("pede que a gente assa") | a matéria do produto em close (massa, crema, açaí, gota), papel kraft e caixa de entrega, uma cor cheia por categoria | grotesca muito pesada e gigante com uma itálica serifada para o nome do sabor; a mono pequena só nas etiquetas | uma cor dona por marca (vermelho, roxo, rosa) e a cor da matéria | processo com número ("48 h", "12 min a 210 °C"), horário real, preço por tamanho, cardápio inteiro |
| **Indústria e produto fabricado** | precisão, poucas palavras | fundo preto ou cinza de estúdio, metal, a peça desmontada | grotesca larga em caixa alta e a ficha técnica em mono | quase monocromática, com um acento | especificação por camada, "feito em lotes", ficha técnica, preço direto |
| **Distribuição, logística e frota** | operação real, sotaque de cais e estrada | foto e vídeo documental (mar, porto, guindaste, estrada), equipe em preto e branco | grotesca condensada e gasta, gigante, com o nome da praça | escura, azul-petróleo, luz de fim de tarde | rota, prazo, modal, tipo de carga; pessoas com trajetória |
| **Agro, energia e serviço regional** | concreto e útil ("onde a fibra não chega") | branco limpo ou céu com o lugar real (casa no campo) | grotesca suíça grande | branco, azul-marinho, a cor do céu | cobertura por CEP, planos com preço, etapas de instalação numeradas, suporte com horário |
| **Serviços profissionais** | autoridade calma | preto e branco com grão, escritório real à noite, papel do contrato | grotesca condensada para as áreas e serifada clássica para o nome e a frase | preto, branco e um vermelho de correção | passos do atendimento, áreas em lista, OAB e ano de fundação, sócios com foto |
| **Saúde e bem-estar** | cuidado e "primeiro eu escuto" | claro, vidro fosco, foto editorial da pessoa real | fina e grande, ou serifada itálica para a palavra de afeto | branco, azul-gelo ou verde-petróleo | o profissional com registro, prazo do tratamento, perguntas de quem tem medo |
| **Beleza e cuidado pessoal** | íntimo e de bairro | foto P&B de estúdio, névoa, cadeira sob foco | grotesca gigante com uma script ou uma fina | preto e branco com um acento | cardápio numerado com preço e tempo, profissionais por nome, avaliação real |
| **Construção e imóvel** | "me ver lá" | foto aérea e noturna, hora azul, maquete 3D, traço técnico sobre o terreno | serifada elegante com grotesca leve | escura com a luz quente das janelas | metragem, andar, entrega, plantas, visita ao decorado |
| **Varejo e moda** | loja de verdade | foto de campo (neve, rua), produto recortado | grotesca pesada em caixa alta | uma cor por peça | página de produto com tamanho, preço e sacola; diário de campo; contagem para o próximo lançamento |
| **Luxo** | silêncio e ritual | preto absoluto, vidro, gota, close de mecanismo | grotesca larga em caixa alta ou serifada fina | preto e âmbar | atos com horário, "quatro peças, nenhuma de plástico", origem do material |
| **Automotivo** | potência ou cuidado técnico | palco preto, cânion, estrada; desenho técnico | grotesca extra-larga | preto ou azul elétrico | números de desempenho, serviço no ponto do carro, mural de carros entregues |
| **Educação** | pertencer, voltar amanhã | lousa, papel quadriculado, massinha | grotesca redonda e colorida | várias cores primárias | turmas e horários, mural das famílias, visita agendada |

---

## 8. Os 30 prints salvos (segmentos reais de empresas brasileiras)
`/tmp/claude-0/s/445550524274/scratchpad/varredura/biblioteca/`, cada um com `-folha.jpg` (8 quadros do vídeo de prévia, 1932 px de largura, JPG 70) e `-capa.jpg` (a capa oficial):

| # | Item | Família | # | Item | Família |
|---|---|---|---|---|---|
| 01 | scoopie | alimentação | 16 | clausula | serviços profissionais |
| 02 | fermento | alimentação | 17 | nobrega | serviços profissionais |
| 03 | torra | alimentação | 18 | nook | serviços (arquitetura) |
| 04 | purpa | alimentação | 19 | alvio | saúde |
| 05 | brasa | alimentação | 20 | prudente | saúde |
| 06 | taboa | indústria de bebida | 21 | grau | saúde (ótica) |
| 07 | akari | indústria de bebida | 22 | mypet | saúde (vet) |
| 08 | sumico | indústria de bebida | 23 | prumo | construção |
| 09 | pomo | agro / sucos | 24 | arbo | construção |
| 10 | tecla | indústria | 25 | clareira | construção |
| 11 | dowel | indústria (móveis) | 26 | nix | varejo |
| 12 | saltmere | logística | 27 | veio | varejo (joia) |
| 13 | ping | frota | 28 | pente-fino | serviços locais |
| 14 | alto | agro / serviço regional | 29 | orbo | automotivo |
| 15 | zenite | energia | 30 | kite | educação |

As outras 62 landing pages também têm folha em `raw/folhas/`.
