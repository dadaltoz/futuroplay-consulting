# Varredura aitmpl.com ("Claude Code Templates") · 15/12/2026

Fonte: https://www.aitmpl.com. Para enumerar o catálogo inteiro sem clicar item por item, usei a API pública: `llms.txt`, `openapi.json`, `/api/v1/catalog.json`, `version.json`, `changes.json` e `trending-data.json`. Depois li o conteúdo completo de cada item relevante pelo endpoint `/component-content/{tipo}/{categoria}/{nome}.json`. Esse endpoint traz o SKILL.md e todos os arquivos do item, inclusive os dos plugins. Tirei os prints com o Playwright a 1440 px e deviceScaleFactor 1, em JPG de qualidade 70, na pasta `varredura/aitmpl/`.

## Resumo em uma linha
O catálogo cresceu de 931 para 1010 skills. O que está em alta é o que já temos (frontend-design, o 1º, já está na skill). A fonte nova que mais ensina é uma skill brasileira de landing page (`greatpages-landing-page`). Dela saem regras **contáveis** para dois dos três buracos da Fioretto: a troca de material entre seções e o acabamento da matéria filmada.

---

## 1. Inventário do que abri

### 1.1 Endpoints e páginas do site (todos responderam 200)
| O quê | Link | Print / arquivo |
|---|---|---|
| llms.txt (contagens e como usar a API) | https://www.aitmpl.com/llms.txt | raw/llms.txt |
| llms-full.txt (2142 itens, um por linha) | https://www.aitmpl.com/llms-full.txt | raw/llms-full.txt |
| OpenAPI 3.1 (10 rotas GET) | https://www.aitmpl.com/openapi.json | raw/openapi.json |
| Catálogo v1 completo (2142 itens, 3,2 MB) | https://www.aitmpl.com/api/v1/catalog.json | raw/catalog.json |
| Versão (gerado em 15/12/2026 03:15 UTC) | https://www.aitmpl.com/api/v1/version.json | raw/api_v1_version.json |
| Mudanças (19 itens desde 02/12) | https://www.aitmpl.com/api/v1/changes.json | raw/api_v1_changes.json |
| Contagens (inclui plugins 11, templates 14, sandbox 11) | https://www.aitmpl.com/counts.json | raw/counts.json |
| Em alta (dados) | https://www.aitmpl.com/trending-data.json | raw/trending-data.json |
| Plugins (JSON) e templates | /components/plugins.json, /components/templates.json | raw/plugins.json, raw/templates.json |
| Sitemap (2153 páginas de item, 28 posts, 15 empresas, 39 marketplaces) | https://www.aitmpl.com/sitemap.xml | raw/sitemap.xml |
| Início (computador e celular) | https://www.aitmpl.com/ | 01-home.jpg, 01-home-cel.jpg |
| Em alta | https://www.aitmpl.com/trending | 02-trending.jpg |
| Ranking | https://www.aitmpl.com/leaderboard | 03-leaderboard.jpg |
| Empresas (14) | https://www.aitmpl.com/companies | 04-companies.jpg |
| Blog (35 artigos) | https://www.aitmpl.com/blog | 05-blog.jpg |
| Plugins e marketplaces (38) | https://www.aitmpl.com/plugins | 06-plugins.jpg |
| Mods (54) | https://www.aitmpl.com/mods | 07-mods.jpg |
| Skills (1010) | https://www.aitmpl.com/skills | 08-skills.jpg |
| API do catálogo | https://www.aitmpl.com/developers/catalog-api | 09-catalog-api.jpg |
| Anthropic (30 itens oficiais) e Google (64 oficiais, inclui Stitch) | /companies/anthropic, /companies/google | 30-…, 31-… |
| Destaque ClaudeKit | https://www.aitmpl.com/featured/claudekit | 32-featured-claudekit.jpg |
| Como os itens são escaneados (NVIDIA SkillSpector, 64 padrões) | https://www.aitmpl.com/security | 33-security.jpg |
| Loops (18) | https://www.aitmpl.com/loops | 34-loops.jpg |
| Páginas de item com print | ui-ux-pro-max, frontend-design, live-preview, gallery, stitch-design, stitch-build, stitch-utilities, design-os-studio, web-design-reviewer, ui-design-system, seo-optimizer, ai-search-check, ai-overview-visibility, premium-web-design, greatpages-landing-page, show-me, click-everything, ffmpeg-skill, seo-aeo-geo, scroll-experience | 10- a 29-*.jpg |

**O que não abriu e por quê:**
- **Login (clerk.aitmpl.com), Google Tag Manager, Facebook, ícones (cdn.simpleicons.org) e neon.tech:** a rede bloqueia esses hosts. Na página faltam só os ícones e o login. Nada do conteúdo depende deles.
- **API do GitHub para o repositório `google-labs-code/stitch-skills`:** respondeu 403, porque o acesso não está liberado nesta sessão. O raw desse repositório deu 404 nos caminhos. Resolvi lendo os mesmos arquivos pelo `component-content` do aitmpl: os 84 arquivos dos três plugins Stitch vieram inteiros.
- **Blog:** li os títulos dos 35 artigos. Nenhum trata de design, frontend, imagem ou SEO de site de cliente. São sobre hooks, Supabase, Sentry, Neon, testes, statusline e HeyGen (avatar falso em vídeo, fora da casa). Abri só o "Performance Budget Guard", que é do Next.js.

### 1.2 O catálogo por tipo (site hoje × índice antigo do repositório)
| Tipo | Hoje | Observação |
|---|---|---|
| Skills | 1010 | O índice antigo tinha 931. **Entraram 93 e saíram 14** (os documentos docx/pdf/pptx/xlsx, os 7 de n8n, design-to-code, gmod, app-builder/templates). |
| Agentes | 424 | |
| Comandos | 288 | só 1 de design: `web-design-reviewer` |
| MCPs | 193 | |
| Settings | 90 | |
| Hooks | 65 | |
| Loops | 18 | tipo novo |
| Mods | 54 | tipo novo (plugins de interface com "function hooks") |
| Plugins | 11 no catálogo + 38 marketplaces | inclui os 3 do Google Stitch |

Instalações: 1,8 milhão no total e 182 mil instaladores únicos. **O Brasil é o 2º país (5,7%)**, atrás só dos EUA.

### 1.3 Em alta (semana até 15/12) e novos relevantes
**Skills em alta (instaladores em 7 dias):**
1. frontend-design (550);
2. ui-ux-pro-max (396);
3. senior-frontend (306);
4. code-reviewer;
5. senior-backend;
6. frontend-developer;
7. senior-architect;
8. ui-design-system (154);
9. ui-ux-designer;
10. seo-optimizer (110).

**Outros tipos em alta:**
- comando `web-design-reviewer`, o 6º dos comandos;
- mod `live-preview`, o 2º dos mods;
- plugins `stitch-design` e `stitch-build`, os dois primeiros dos plugins.

**Novos desde o índice antigo que importam para sites:**
- `marketing/ai-search-check`;
- `marketing/ai-overview-visibility`;
- `web-development/greatpages-landing-page` (em português);
- `development/show-me`;
- `development/click-everything`;
- `video/ffmpeg-skill`;
- `creative-design/illos-library`.

Os outros 86 novos são de SAP, GoVisit, git, memória, óculos inteligentes e scraping.

### 1.4 Tudo o que li por inteiro (87 itens) e a decisão
Legenda:
- **a**: incorporar a ideia na skill;
- **b**: recomendar ao Lucas instalar como skill complementar;
- **c**: ignorar.

A coluna "scan" é a nota do SkillSpector da NVIDIA, que o próprio site mostra.

| Item | Instalações | Scan | Decisão e motivo |
|---|---|---|---|
| [skills/creative-design/frontend-design](https://www.aitmpl.com/component/skills/creative-design/frontend-design) | 56999 | LOW 13 | c · já está em direcao-de-arte.md; texto atual igual ao adaptado. Ver lição 9 (contradição interna) |
| [skills/creative-design/ui-ux-pro-max](https://www.aitmpl.com/component/skills/creative-design/ui-ux-pro-max) | 33338 | CRITICAL 100 | c · scan CRÍTICO 100; manda instalar Python com sudo; recomenda glassmorphism/liquid glass para luxo, hotel e imóvel. Só a coluna 'must_have' por segmento serve (seção de segmentos) |
| [skills/creative-design/ui-design-system](https://www.aitmpl.com/component/skills/creative-design/ui-design-system) | 18816 | MEDIUM 25 | c · gerador de tokens em Python; tokens já saem de marca.md |
| [skills/creative-design/premium-web-design](https://www.aitmpl.com/component/skills/creative-design/premium-web-design) | 1665 | MEDIUM 24 | a · lições 4, 5 e 12 (harmonia de fundo, teste literal, menu). Não instalar: usa Spline da comunidade, Unsplash, Google Fonts e unpkg por link |
| [skills/creative-design/scroll-experience](https://www.aitmpl.com/component/skills/creative-design/scroll-experience) | 2545 | LOW 0 | c · básico; receitas 1 e 2 já são mais completas |
| [skills/creative-design/3d-web-experience](https://www.aitmpl.com/component/skills/creative-design/3d-web-experience) | 5260 | LOW 0 | c · básico; receita 3 já cobre gltf-transform e reserva |
| [skills/creative-design/web-design-guidelines](https://www.aitmpl.com/component/skills/creative-design/web-design-guidelines) | 2528 | LOW 0 | c · já citado na etapa 9 do SKILL.md (baixa as regras da Vercel a cada uso) |
| [skills/creative-design/accessibility-auditor](https://www.aitmpl.com/component/skills/creative-design/accessibility-auditor) | 996 | LOW 0 | c · checklist técnico já cobre contraste, foco, alvo, zoom |
| [skills/creative-design/theme-factory](https://www.aitmpl.com/component/skills/creative-design/theme-factory) | 4048 | MEDIUM 37 | c · 10 temas prontos: contrário de 'feito para aquele negócio' |
| [skills/creative-design/mobile-design](https://www.aitmpl.com/component/skills/creative-design/mobile-design) | 11254 | CRITICAL 96 | c · apps nativos (React Native, Flutter); scan CRÍTICO 96 |
| [skills/creative-design/interactive-portfolio](https://www.aitmpl.com/component/skills/creative-design/interactive-portfolio) | 785 | LOW 0 | c · portfólio pessoal; nada novo |
| [skills/creative-design/illos-library](https://www.aitmpl.com/component/skills/creative-design/illos-library) | 59 | LOW 12 | c · ilustração SVG animada de banco: proibido (produto/cena desenhada) |
| [skills/creative-design/canvas-design](https://www.aitmpl.com/component/skills/creative-design/canvas-design) | 11723 | LOW 6 | c · pôster estático; o cartão de compartilhar já está em padrao-internacional |
| [skills/creative-design/imagegen](https://www.aitmpl.com/component/skills/creative-design/imagegen) | 440 | CRITICAL 100 | c · pede chave da OpenAI; scan CRÍTICO. Usamos Nim |
| [skills/creative-design/luma-imagegen](https://www.aitmpl.com/component/skills/creative-design/luma-imagegen) | 120 | HIGH 56 | c · pede chave da Luma; scan ALTO. Usamos Nim |
| [skills/creative-design/ux-researcher-designer](https://www.aitmpl.com/component/skills/creative-design/ux-researcher-designer) | 4283 | LOW 0 | c · personas e pesquisa; fora do fluxo |
| [skills/creative-design/tailwind-patterns](https://www.aitmpl.com/component/skills/creative-design/tailwind-patterns) | 3006 | LOW 0 | c · usamos CSS próprio |
| [skills/creative-design/algorithmic-art](https://www.aitmpl.com/component/skills/creative-design/algorithmic-art) | 1573 | MEDIUM 43 | c · arte generativa p5.js; efeito sem negócio |
| [skills/marketing/ai-search-check](https://www.aitmpl.com/component/skills/marketing/ai-search-check) | 13 | LOW 0 | b · recomendar (só texto, sem script, sem chave). E lição F1 |
| [skills/marketing/ai-overview-visibility](https://www.aitmpl.com/component/skills/marketing/ai-overview-visibility) | 0 | LOW 0 | c · versão pesada da anterior (20 perguntas, 2 aprovações); só se o Lab vender SEO |
| [skills/business-marketing/seo-optimizer](https://www.aitmpl.com/component/skills/business-marketing/seo-optimizer) | 12828 | MEDIUM 26 | c · em alta, mas genérico; seo-e-publicacao.md já cobre title, schema, OG |
| [skills/business-marketing/seo-audit](https://www.aitmpl.com/component/skills/business-marketing/seo-audit) | 2003 | LOW 0 | c · auditoria de site existente; nada novo |
| [skills/business-marketing/schema-markup](https://www.aitmpl.com/component/skills/business-marketing/schema-markup) | 550 | LOW 16 | c · já temos @graph; FAQPage ver F1 |
| [skills/business-marketing/copywriting](https://www.aitmpl.com/component/skills/business-marketing/copywriting) | 4269 | LOW 0 | c · já absorvido (verbo + coisa, três varreduras) |
| [skills/business-marketing/copy-editing](https://www.aitmpl.com/component/skills/business-marketing/copy-editing) | 404 | LOW 0 | c · as 'Seven Sweeps' já viraram as três varreduras do checklist |
| [skills/business-marketing/page-cro](https://www.aitmpl.com/component/skills/business-marketing/page-cro) | 574 | LOW 0 | c · coberto por 'um botão principal por aba' |
| [skills/business-marketing/form-cro](https://www.aitmpl.com/component/skills/business-marketing/form-cro) | 224 | LOW 7 | c · coberto pela receita 14 |
| [skills/business-marketing/marketing-psychology](https://www.aitmpl.com/component/skills/business-marketing/marketing-psychology) | 1961 | LOW 0 | c · traz escassez e âncora de preço, que a casa proíbe |
| [skills/business-marketing/seo-fundamentals](https://www.aitmpl.com/component/skills/business-marketing/seo-fundamentals) | 1035 | LOW 0 | c · genérico |
| [skills/business-marketing/seoagent](https://www.aitmpl.com/component/skills/business-marketing/seoagent) | 114 | LOW 0 | c · fluxo de SEO contínuo; fora do escopo de prévia |
| [skills/business-marketing/programmatic-seo](https://www.aitmpl.com/component/skills/business-marketing/programmatic-seo) | 802 | LOW 0 | c · páginas em massa; fora do escopo |
| [skills/business-marketing/content-creator](https://www.aitmpl.com/component/skills/business-marketing/content-creator) | 4618 | LOW 7 | c · conteúdo de blog |
| [skills/business-marketing/free-tool-strategy](https://www.aitmpl.com/component/skills/business-marketing/free-tool-strategy) | 251 | LOW 0 | c · é o 'simulador do ofício', já com teste da utilidade |
| [skills/business-marketing/viral-generator-builder](https://www.aitmpl.com/component/skills/business-marketing/viral-generator-builder) | 281 | LOW 0 | c · gerador de frase de efeito = 'quiz' proibido |
| [skills/utilities/geo-fundamentals](https://www.aitmpl.com/component/skills/utilities/geo-fundamentals) | 204 | LOW 0 | a · pouco: robôs de IA no robots.txt (F1) |
| [skills/development/senior-frontend](https://www.aitmpl.com/component/skills/development/senior-frontend) | 33847 | LOW 0 | c · estados de tela já estão na receita 16 |
| [skills/development/core-web-vitals](https://www.aitmpl.com/component/skills/development/core-web-vitals) | 454 | MEDIUM 37 | c · conferir.py já mede LCP e CLS |
| [skills/development/accessibility](https://www.aitmpl.com/component/skills/development/accessibility) | 381 | MEDIUM 37 | c · coberto |
| [skills/development/seo](https://www.aitmpl.com/component/skills/development/seo) | 593 | MEDIUM 30 | c · coberto |
| [skills/development/show-me](https://www.aitmpl.com/component/skills/development/show-me) | 15 | MEDIUM 45 | b · recomendar: página de revisão com nota presa no ponto do print e versões lado a lado |
| [skills/development/click-everything](https://www.aitmpl.com/component/skills/development/click-everything) | 9 | LOW 7 | a · pouco: fazer o simulador gerar o resultado e ler a mensagem (F3) |
| [skills/development/test-like-a-user](https://www.aitmpl.com/component/skills/development/test-like-a-user) | 9 | MEDIUM 29 | c · testes de integração de app |
| [skills/development/playwright](https://www.aitmpl.com/component/skills/development/playwright) | 534 | MEDIUM 28 | c · já usamos Playwright direto |
| [skills/web-development/web-performance-optimization](https://www.aitmpl.com/component/skills/web-development/web-performance-optimization) | 4025 | MEDIUM 37 | c · coberto pela receita 9 |
| [skills/web-development/roier-seo](https://www.aitmpl.com/component/skills/web-development/roier-seo) | 594 | MEDIUM 29 | c · Lighthouse/PageSpeed; já na etapa 9 |
| [skills/web-development/greatpages-landing-page](https://www.aitmpl.com/component/skills/web-development/greatpages-landing-page) | 0 | LOW 7 | a · a melhor fonte nova: lições 1, 2, 3, 7, 8, 9 e 10. Não instalar: publica no GreatPages por MCP com login, página única, sem JS |
| [skills/web-development/astro](https://www.aitmpl.com/component/skills/web-development/astro) | 202 | MEDIUM 29 | c · outra pilha |
| [skills/web-development/tailwind-design-system](https://www.aitmpl.com/component/skills/web-development/tailwind-design-system) | 698 | MEDIUM 37 | c · usamos CSS próprio |
| [skills/video/ffmpeg-skill](https://www.aitmpl.com/component/skills/video/ffmpeg-skill) | 239 | CRITICAL 100 | a · só a ideia do loop sem emenda (lição 6). Não instalar: 76 arquivos Python, scan CRÍTICO 100 |
| [skills/video/remotion](https://www.aitmpl.com/component/skills/video/remotion) | 1259 | HIGH 68 | c · vídeo feito em React, não filmado |
| [skills/video/motion-canvas](https://www.aitmpl.com/component/skills/video/motion-canvas) | 460 | LOW 0 | c · idem |
| [skills/creative-design/remotion-best-practices](https://www.aitmpl.com/component/skills/creative-design/remotion-best-practices) | 649 | HIGH 68 | c · idem |
| [skills/media/image-enhancer](https://www.aitmpl.com/component/skills/media/image-enhancer) | 1142 | LOW 0 | c · o Nim já amplia imagem |
| [skills/scientific/generate-image](https://www.aitmpl.com/component/skills/scientific/generate-image) | 1130 | MEDIUM 47 | c · pede chave do OpenRouter |
| [agents/development-team/ui-ux-designer](https://www.aitmpl.com/component/agents/development-team/ui-ux-designer) | 28819 | MEDIUM 29 | c · em alta; crítico genérico com dados da NN/g |
| [agents/development-team/ui-designer](https://www.aitmpl.com/component/agents/development-team/ui-designer) | 2261 | LOW 0 | c · genérico |
| [agents/development-team/frontend-developer](https://www.aitmpl.com/component/agents/development-team/frontend-developer) | 43220 | LOW 0 | c · em alta; React/Vue genérico |
| [agents/ui-analysis/screenshot-ui-analyzer](https://www.aitmpl.com/component/agents/ui-analysis/screenshot-ui-analyzer) | 1153 | LOW 0 | c · extrai funcionalidades de print; não julga acabamento |
| [agents/web-tools/search-ai-optimization-expert](https://www.aitmpl.com/component/agents/web-tools/search-ai-optimization-expert) | 762 | LOW 9 | a · pouco: FAQ sem resultado rico desde 7/5/2026, llms.txt opcional (F1) |
| [agents/web-tools/seo-analyzer](https://www.aitmpl.com/component/agents/web-tools/seo-analyzer) | 4780 | LOW 0 | c · genérico |
| [agents/web-tools/web-accessibility-checker](https://www.aitmpl.com/component/agents/web-tools/web-accessibility-checker) | 1569 | LOW 0 | c · coberto |
| [agents/performance-testing/web-vitals-optimizer](https://www.aitmpl.com/component/agents/performance-testing/web-vitals-optimizer) | 1302 | LOW 0 | c · coberto |
| [agents/business-marketing/seo-specialist](https://www.aitmpl.com/component/agents/business-marketing/seo-specialist) | 2130 | LOW 9 | c · genérico |
| [agents/business-marketing/content-marketer](https://www.aitmpl.com/component/agents/business-marketing/content-marketer) | 4414 | LOW 9 | c · fora do escopo |
| [agents/ffmpeg-clip-team/video-editor](https://www.aitmpl.com/component/agents/ffmpeg-clip-team/video-editor) | 1485 | LOW 0 | c · genérico |
| [agents/accessibility/accessibility-tester](https://www.aitmpl.com/component/agents/accessibility/accessibility-tester) | 440 | MEDIUM 21 | c · coberto |
| [commands/design/web-design-reviewer](https://www.aitmpl.com/component/commands/design/web-design-reviewer) | 732 | LOW 7 | c · em alta; mesmo fluxo do conferir.py + correção, mais fraco que o nosso |
| [commands/testing/setup-visual-testing](https://www.aitmpl.com/component/commands/testing/setup-visual-testing) | 346 | LOW 0 | c · regressão visual de app |
| [commands/performance/performance-audit](https://www.aitmpl.com/component/commands/performance/performance-audit) | 754 | LOW 0 | c · coberto |
| [mods/ui/live-preview](https://www.aitmpl.com/component/mods/ui/live-preview) | 138 | HIGH 56 | c · imagem só aparece em kitty, Ghostty ou iTerm2; no Claude Desktop e na nuvem mostra só o caminho; roda Chrome a cada turno (scan ALTO) |
| [mods/ui/gallery](https://www.aitmpl.com/component/mods/ui/gallery) | 20 | MEDIUM 39 | c · navegador do próprio catálogo; nada para os sites |
| [mcps/devtools/design-os-studio](https://www.aitmpl.com/component/mcps/devtools/design-os-studio) | 16 | LOW 0 | c · binário nativo de um desenvolvedor só, licença PolyForm, edita .fig; não usamos Figma |
| [mcps/marketing/seo-aeo-geo](https://www.aitmpl.com/component/mcps/marketing/seo-aeo-geo) | 38 | LOW 0 | c · manda a URL a servidor de terceiro. A checagem vira a lição F1 |
| [mcps/marketing/pageree](https://www.aitmpl.com/component/mcps/marketing/pageree) | 29 | LOW 0 | c · publica landing page com login próprio |
| [mcps/marketing/bull-estate](https://www.aitmpl.com/component/mcps/marketing/bull-estate) | 11 | LOW 0 | c · estúdio de vídeo imobiliário com conta própria |
| [mcps/devtools/imagesorcery](https://www.aitmpl.com/component/mcps/devtools/imagesorcery) | 399 | LOW 8 | c · pacote pip com auto-aprovação de ferramentas; rembg já resolve |
| [mcps/integration/kling-ai-global-plugin](https://www.aitmpl.com/component/mcps/integration/kling-ai-global-plugin) | 16 | LOW 0 | c · OAuth e créditos de outra conta; o Nim cobre |
| [mcps/devtools/chrome-devtools](https://www.aitmpl.com/component/mcps/devtools/chrome-devtools) | 4411 | LOW 0 | c · Playwright já cobre |
| [mcps/browser_automation/playwright-mcp-server](https://www.aitmpl.com/component/mcps/browser_automation/playwright-mcp-server) | 6649 | LOW 0 | c · Playwright já cobre |
| [plugins/design/stitch-design](https://www.aitmpl.com/component/plugins/design/stitch-design) | 34 | -  | c · exige conta Google Stitch e o MCP dele; gera telas no Stitch |
| [plugins/design/stitch-build](https://www.aitmpl.com/component/plugins/design/stitch-build) | 33 | -  | c · React/shadcn/Remotion a partir do Stitch |
| [plugins/design/stitch-utilities](https://www.aitmpl.com/component/plugins/design/stitch-utilities) | 13 | -  | c · o 'taste-design' é a Taste Skill já absorvida; DESIGN.md/SITE.md equivalem ao roteiro.md + comum.css |
| [hooks/performance/performance-budget-guard](https://www.aitmpl.com/component/hooks/performance/performance-budget-guard) | 439 | LOW 0 | c · só Next.js e 'stat -f' do macOS |
| [loops/engineering/adversarial-review-loop](https://www.aitmpl.com/component/loops/engineering/adversarial-review-loop) | 39 | LOW 0 | c · precisa do Gemini CLI; o revisor de olho fresco já faz o papel |
| [loops/engineering/builder-reviewer-loop](https://www.aitmpl.com/component/loops/engineering/builder-reviewer-loop) | 35 | LOW 0 | c · idem |
| [loops/evaluation/devils-advocate-loop](https://www.aitmpl.com/component/loops/evaluation/devils-advocate-loop) | 28 | LOW 0 | c · idem |
| [loops/engineering/perf-budget-loop](https://www.aitmpl.com/component/loops/engineering/perf-budget-loop) | 25 | LOW 0 | c · coberto pelo conferir.py |

---

## 2. Tabela de achados
Os "segmentos" aqui são os tipos de negócio de que cada skill fala. O aitmpl é um catálogo, não uma galeria de sites.

| Link | Segmento | Mecânica | O detalhe que faz parecer caro | Como fazer | Agrega ou não entra |
|---|---|---|---|---|---|
| [greatpages · design.md "Riqueza mínima"](https://www.aitmpl.com/component/skills/web-development/greatpages-landing-page) (24-greatpages.jpg) | qualquer | Conta, em vez de sentir, se a página está "seca": no máximo 2 seções vizinhas com o mesmo fundo e a mesma densidade; 1 campo de tela inteira; o grafismo-assinatura aparece 3 vezes. | A página muda de matéria a cada passo, e não só a cor de um cartão. | Código: o `conferir.py` lê o fundo computado de cada `section` e avisa quando há 3 iguais seguidas. | **Agrega**: ataca o item "troca de material" que faltou na Fioretto. |
| greatpages · direcao.md "casa cultural" | qualquer | Lista 7 sistemas visuais que o público conhece de cor e escolhe o 3º ou o 4º, não o 1º. Os 7 têm de cobrir pelo menos 3 famílias de material. | Os materiais saem do mundo do comprador: a embalagem que ele compra, a placa da rua, o uniforme, a notação técnica (tabela nutricional, planta, romaneio). | Texto no roteiro antes do código. | **Agrega**: dá a lista de materiais para a troca entre seções. |
| greatpages · "grafismo de assinatura" | qualquer | Um sinal do ofício (régua, moldura, carimbo, pesponto) aparece no hero e se repete 2 ou 3 vezes (divisor, moldura de foto, marcador). | Unidade entre seções de materiais diferentes. | Código (SVG inline ou CSS), tirado do ofício, nunca enfeite. | **Agrega**. |
| greatpages · critica.md "Recusas contáveis" | qualquer | Contar e zerar antes de mostrar: fontes da lista "padrão de gerador", rótulo acima de h1/h2, texto em gradiente, emoji como ícone, grade de 3+ cartões iguais, palavras acima do orçamento. | Tira o "cheiro de IA" antes do Lucas ver. | Código: grep no CSS e no DOM dentro do `conferir.py`. | **Agrega**. |
| greatpages · copy-e-secoes.md "Orçamento de palavras" | serviço, captura, institucional | Título até 12 palavras, parágrafo até 45 palavras, aba de serviço até 500 palavras. Se passar, o parágrafo vira número real, foto com legenda ou citação. | A página é vista, não lida. | Contagem no `conferir.py`. | **Agrega**. |
| greatpages · critica.md "três testes" | qualquer | Lembrança ("uma hora depois, o que você descreveria?") e olhos semicerrados ("borrado, o botão é o ponto mais forte da 1ª tela?"). | Memória de um detalhe concreto, não de um clima. | Pergunta a mais para o revisor de olho fresco. | **Agrega** (barato). |
| [premium-web-design · "Theme harmony"](https://www.aitmpl.com/component/skills/creative-design/premium-web-design) (23-premium-web-design.jpg) | produto, luxo, tech | Cena escura numa página clara "parece um buraco". Ou o fundo da cena é o fundo da seção, ou a cena vira uma janela emoldurada de propósito. | A matéria filmada parece parte da página, não um vídeo colado. | Nim: gerar a calda ou o respingo já sobre a cor da seção de destino. Ou: chroma-key (receita 10). | **Agrega**: ataca o item "matéria filmada". |
| premium-web-design · "topic-literal" | qualquer | Antes de usar uma cena: "a cena mostra X; o assunto do site é X". Metáfora é reprovada (fluido preto num restaurante). | Cada imagem em movimento é o produto, não um clima. | Frase no roteiro e no pedido ao Nim. | **Agrega**. |
| premium-web-design · "Nav-bar variety" | qualquer | A barra de 3 colunas (logo, centro, direita) vira assinatura de gerador. O menu também é escolha: barra lateral fixa, barra de comando embaixo, faixa de status com dado vivo, índice horizontal. | O menu, que aparece em todas as abas, já diz qual é o negócio. | Código. | **Agrega** (pequeno). |
| premium-web-design · Spline, Unsplash, Google Fonts, unpkg | luxo, tech | Cena 3D da comunidade por iframe. | | | **Não entra**: banco de imagens, 3D de terceiros e biblioteca por link são proibidos na casa. |
| [ffmpeg-skill · loop.py --boomerang](https://www.aitmpl.com/component/skills/video/ffmpeg-skill) (27-ffmpeg-skill.jpg) | produto, comida, bebida | Loop sem emenda: vaivém (o vídeo + o mesmo vídeo de trás para frente). | O vídeo de abertura não "pula" quando recomeça. | ffmpeg (receita testada abaixo). | **Agrega** a ideia. Não instalar: 76 arquivos Python, scan CRÍTICO. |
| [ui-ux-pro-max · ui-reasoning.csv](https://www.aitmpl.com/component/skills/creative-design/ui-ux-pro-max) (10-ui-ux-pro-max.jpg) | 100 tipos de negócio | Por segmento: "must_have" e "anti_patterns" (restaurante: horário desatualizado; clínica: agendamento e convênio; serviços em casa: contato de urgência e certificação). | O que o comprador procura primeiro está na frente. | Texto. | **Agrega** só a coluna "must_have", e só com dado real. O resto (glassmorphism, liquid glass para luxo e hotel, ouro #FFD700) não entra. |
| [ai-search-check](https://www.aitmpl.com/component/skills/marketing/ai-search-check) (21-ai-search-check.jpg) | negócio local | Pergunta ao ChatGPT, ao Perplexity e ao Gemini o que o comprador perguntaria e conta quem é citado. | | Instalar (b). | **Agrega na venda**, não na nota visual. |
| [seo-aeo-geo MCP](https://www.aitmpl.com/component/mcps/marketing/seo-aeo-geo) (28-seo-aeo-geo.jpg) | qualquer | Confere o robots.txt robô por robô (OAI-SearchBot, Claude-SearchBot, PerplexityBot) e o bloqueio de firewall ou CDN. | | Texto em seo-e-publicacao.md. | **Agrega** a regra. Não instalar: manda a URL a um terceiro. |
| [show-me](https://www.aitmpl.com/component/skills/development/show-me) (25-show-me.jpg) | qualquer | Página de revisão: o Lucas clica no ponto do print e escreve a nota; as versões v1, v2 e v3 ficam lado a lado. | Retorno preciso ("esta borda", não "o copinho"). | Instalar (b). | **Agrega no processo**. |
| [live-preview](https://www.aitmpl.com/component/mods/ui/live-preview) (12-live-preview.jpg) | — | Print do servidor de desenvolvimento a cada turno. | | | **Não entra**: só desenha em kitty, Ghostty e iTerm2; no Desktop e na nuvem mostra só o caminho do arquivo. |
| [stitch-design/build/utilities](https://www.aitmpl.com/component/plugins/design/stitch-design) (14-, 15-, 16-*.jpg) | apps e dashboards | O Google Stitch gera as telas; DESIGN.md e SITE.md passam de uma rodada para outra. | | | **Não entra**: exige conta e MCP do Stitch. O "taste-design" é a Taste Skill que já absorvemos. |
| [design-os-studio](https://www.aitmpl.com/component/mcps/devtools/design-os-studio) (17-design-os-studio.jpg) | — | Edita arquivos .fig no computador. | | | **Não entra**: binário nativo de um desenvolvedor só e não usamos Figma. |

---

## 3. O que é novo para a skill (11 lições)

**1. A troca de material entre seções vira regra que se conta: nunca 3 seções seguidas com o mesmo fundo.**
- **Prova:** greatpages, `references/design.md`, tabela "Riqueza mínima": "Seções vizinhas com o mesmo fundo e a mesma densidade: no máximo 2 seguidas". "Página seca é a que falha em três linhas desta tabela". Print 24-greatpages.jpg.
- **Onde entra:**
  - `checklist-qualidade.md` ("Composição de vitrine");
  - `conferir.py`: ler `getComputedStyle(section).backgroundColor/backgroundImage` de cada seção de primeiro nível e avisar "3 seções seguidas com o mesmo fundo".
- **Sobe a nota:** 8 para 9. É um dos três itens que faltaram na Fioretto, e hoje ele só é checado de olho.

**2. Os materiais saem da "casa cultural" do comprador. Liste 7, cubra 3 famílias e não pegue o primeiro.**
- **Prova:** greatpages, `references/direcao.md`, passo 3.
  - As fontes dos candidatos são: "a embalagem do produto que esse público compra, o guia impresso que lê, a placa da rua onde mora, o uniforme da profissão, o equipamento do ofício, a notação técnica da área (partitura, planta, tabela nutricional)".
  - A regra: "Se mais de três dos sete são da mesma família material… cave até cobrir três famílias". E: "o terceiro ou quarto [é] o mais lembrável".
- **Onde entra:**
  - `direcao-de-arte.md`, passada 1: um item "Materiais" ao lado de Cor e Tipo;
  - `cena-por-segmento.md`.
- **Exemplo da sorveteria:** vidro da vitrine, gelo, papel do copinho e a placa de sabores escrita à mão. São 3 famílias: vidro e gelo, papel, letra pintada.
- **Sobe a nota:** 8 para 9. Diz de onde vem a troca de material que o Lucas pediu.

**3. Um grafismo-assinatura do ofício costura as seções: aparece no hero e se repete 2 ou 3 vezes.**
- **Prova:** greatpages, `direcao.md` §4 "Grafismo de assinatura" ("um recorte de foto, uma grade visível, um traço de régua, uma moldura, um padrão derivado do ofício… use no hero e repita uma ou duas vezes") e a tabela "Riqueza mínima" ("Aparições do grafismo de assinatura: 3").
- **Onde entra:** `direcao-de-arte.md`.
- **Cuidado:** é sinal gráfico (carimbo, pesponto, régua), nunca o produto desenhado.
- **Sobe a nota:** 8 para 9. Com a lição 1, a troca de material para de parecer "vários sites colados".

**4. A matéria filmada tem de nascer no fundo da seção onde ela vai pousar; se não puder, vira uma janela emoldurada de propósito.**
- **Prova:** premium-web-design, seção "Theme harmony": "Dark scene on a light site — usually fails (looks like a hole punched into the page). Only acceptable with a deliberate framed-viewport treatment". Também: "Write down… the scene's native backdrop color and the site's ground color". Print 23-premium-web-design.jpg.
- **Onde entra:**
  - `fazer-desejar.md` ("Acabamento premium"): no pedido ao Nim, o fundo do vídeo é o hex da seção de destino;
  - `receitas-tecnicas.md` receita 10: escrever no roteiro "fundo do vídeo #… · fundo da seção #…".
- **Sobe a nota:** 9 para 10. É o que faz a calda e o respingo parecerem da página, e não um vídeo colado.

**5. O teste literal antes de gerar ou usar qualquer cena: "a cena mostra X; o assunto do site é X".**
- **Prova:** premium-web-design, "The cardinal rule: topic-literal, not topic-metaphorical": "A fluid scene is fine for an ink maker… but not for a restaurant". "If those two X's are not the same noun, reject the scene".
- **Onde entra:** `fazer-desejar.md` (Higgsfield/Nim, antes de cada pedido) e o checklist "Acabamento premium".
- **Sobe a nota:** 8 para 9. Corta o vídeo "bonito, mas de outro negócio".

**6. Loop sem emenda no vídeo de abertura e na matéria em movimento.**
- **Prova:** ffmpeg-skill, `loop.py --boomerang` ("frames 0..N-1 then N-2..1… so neither turnaround frame is shown twice"). Print 27-ffmpeg-skill.jpg.
- **Onde entra:** `receitas-tecnicas.md`, como receita nova ou dentro da 10.
- **Testei aqui os dois comandos:**
```bash
# vaivém: só para matéria simétrica (vapor, névoa, giro lento, brilho). Nunca para calda ou queda: a gravidade ao contrário denuncia.
ffmpeg -i in.mp4 -filter_complex "[0:v]reverse[r];[0:v][r]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -an loop.mp4
# emenda cruzada: para calda, respingo e água (D = duração em s). O último quadro vira o primeiro.
ffmpeg -i in.mp4 -filter_complex "[0:v]split[a][b];[a]trim=1:D,setpts=PTS-STARTPTS[corpo];[b]trim=0:1,setpts=PTS-STARTPTS[inicio];[corpo][inicio]xfade=transition=fade:duration=1:offset=D-2,format=yuv420p[v]" -map "[v]" -an loop.mp4
```
- **Resultado do teste:** num vídeo de 5 s, o primeiro quadro e o último da emenda diferem só 1,7 de 255 em média, ou seja, não há salto visível.
- **Sobe a nota:** 9 para 10. O loop que "pula" a cada 6 s é o que mais entrega vídeo gerado.

**7. "Recusas contáveis" no `conferir.py`: zerar antes de mostrar ao Lucas.**
- **Prova:** greatpages, `references/critica.md`, tabela "Recusas contáveis": fontes da lista padrão de gerador, eyebrow acima de `<h1>`/`<h2>`, grade de 3+ cartões iguais, numeração sem ordem, emoji como ícone, `background-clip: text`, `<img>` sem medida, palavras acima do orçamento. Todas com máximo 0.
- **Onde entra:**
  - `checklist-qualidade.md` (bloco "Técnica");
  - `conferir.py`, que hoje só conta alt, medida, 44 px e zoom.
- **O que somar ao `conferir.py`:**
  - elemento curto em caixa-alta logo antes de h1/h2;
  - `background-clip:text`;
  - emoji em `a`/`button`;
  - `font-family` computado contra a lista;
  - `innerText` contado em palavras por aba.
- **Sobe a nota:** 8 para 9. Os sinais de IA já estão escritos em `direcao-de-arte.md`, mas nada os conta.

**8. Orçamento de palavras: título até 12 palavras, parágrafo até 45, aba de serviço até cerca de 500. O que passa vira material.**
- **Prova:** greatpages, `copy-e-secoes.md`, "Orçamento de palavras": "Quando uma seção passa do orçamento, não corte adjetivos: troque o parágrafo por um número grande, uma foto com legenda de uma linha, uma lista de três itens, uma citação em display".
- **Onde entra:** `direcao-de-arte.md`, "Texto dentro do design".
- **Regra da casa:** o "número grande" só se for número real do cliente.
- **Sobe a nota:** 8 para 9. Página com texto demais é lida como gerada, e a regra empurra cada seção para foto e matéria.

**9. Há uma contradição na nossa tipografia; resolvê-la é escolher a fonte pela "voz" do mundo do cliente.**
- **O problema:**
  - `padrao-internacional.md` §2.5 e `direcao-de-arte.md` ("Par de contraste") mandam: "serifada itálica só para a palavra que canta + mono pequena nas etiquetas", e citam Playfair, Newsreader e Geist.
  - O mesmo `direcao-de-arte.md` lista como sinais de IA: "uma palavra só do título em itálico" e "fonte mono para rótulos pequenos".
- **Prova:**
  - frontend-design, os itens 5 e "Avoid these default typographic treatments";
  - greatpages, que lista Playfair Display, Newsreader, Instrument Serif, Fraunces, Space Mono e IBM Plex como "defaults de gerador" e dá a tabela de vozes (cartaz condensado, grotesca industrial, egípcia de embalagem, jornal e livro…);
  - premium-web-design, "Avoid the editorial-luxury default": creme, serifada, mono de metadado, um acento latão.
- **Onde entra:** `direcao-de-arte.md` (Tipografia) e `padrao-internacional.md` §2.5.
- **Como resolver:**
  - a palavra itálica aparece **uma vez por aba** (na abertura ou na tela de produto), nunca em todo título;
  - a mono, só onde o ofício tem dado técnico real;
  - as famílias são escolhidas pela voz do mundo do cliente, sem lista fixa de nomes.
- **Sobe a nota:** 8 para 9. Hoje a skill empurra justamente para o "default editorial-luxo".

**10. O revisor de olho fresco ganha duas perguntas: lembrança e olhos semicerrados.**
- **Prova:** greatpages, `critica.md`, "Os três testes":
  - Lembrança: "Fechou a aba. Uma hora depois, o que descreveria? Se a resposta honesta é um clima ('era clean'), a direção não comprometeu".
  - Olhos semicerrados: "Com a tela borrada… o CTA é o ponto mais chamativo da primeira tela?".
- **Onde entra:** `SKILL.md`, etapa 9 (critérios do revisor às cegas) e `checklist-qualidade.md`.
- **Sobe a nota:** 8 para 9. A nota do revisor passa a medir memória, que é o que o Lucas chama de "outro mundo".

**11. O menu também é decisão de direção de arte, porque aparece em todas as abas.**
- **Prova:** premium-web-design, "Nav-bar variety — a silent failure mode": "The easiest default is a `grid-template-columns: auto 1fr auto` top bar… After three sites, it starts to read as a signature". Vem com a lista de alternativas: barra lateral fixa, barra de comando embaixo, faixa de status com dado vivo, índice horizontal, sem menu na abertura.
- **Onde entra:** `direcao-de-arte.md`, passada 1, no item "Layout".
- **Sobe a nota:** 8 para 9, mas pouco. Vale porque nossos sites têm várias abas e o menu é a peça mais vista.

### Fora da régua visual (não sobem a nota, mas evitam erro ou ajudam a vender)
- **F1. Ser citado por IA na versão final.** Entra em `seo-e-publicacao.md`.
  - No `robots.txt`, não bloquear OAI-SearchBot, Claude-SearchBot e PerplexityBot.
  - Conferir se o firewall ou a CDN não bloqueia esses robôs por padrão.
  - A 1ª ou a 2ª frase de cada aba responde à pergunta do comprador, só com fato real.
  - FAQPage não dá mais resultado rico no Google desde 7/5/2026: o FAQ vale pela página.
  - `llms.txt` é opcional; nenhum provedor grande o usa hoje.
  - Fontes: seo-aeo-geo, ai-search-check e search-ai-optimization-expert.
- **F2. O que o comprador procura primeiro, por segmento** (ui-ux-pro-max `ui-reasoning.csv`). Vai na seção 4 abaixo.
- **F3. Na conferência, fazer o simulador produzir o resultado e ler o texto montado.** É o texto que vai para o WhatsApp e para o cartão de 1080 × 1350. Fonte: click-everything, "routes are not output". Entra em `checklist-qualidade.md`.

---

## 4. Como cada segmento se comunica
O aitmpl não tem galeria de sites. O que ele ensina sobre segmentos vem de duas fontes:
- a tabela de 100 tipos de negócio do ui-ux-pro-max: eu peguei só as colunas "o que não pode faltar" e "o que derruba", e descartei os estilos sugeridos (vidro, ouro #FFD700), que a casa proíbe;
- as "vozes" tipográficas e as estratégias de cor da greatpages.

| Família | Tom | Material (da casa cultural) | Tipografia (voz) | Cor | Prova que o comprador procura primeiro |
|---|---|---|---|---|---|
| Alimentação (restaurante, padaria, café, sorvete) | apetite, calor | embalagem do próprio produto, papel do pedido, placa do cardápio, vitrine | egípcia de embalagem ou cartaz condensado | comprometida: a cor da marca ocupa 30–60% | cardápio completo e **horário de hoje** (horário velho é o erro nº 1 da tabela) |
| Saúde (clínica, odonto, vet) | alívio, calma | ficha, régua de medida, luz de consultório | humanista legível | contida, com um campo cheio na abertura | agendamento, convênios, registro (CRM, CRO, CRMV), antes e depois real |
| Serviços em casa e locais (reforma, limpeza, mecânica) | resolver já | uniforme, equipamento do ofício, nota de serviço | grotesca industrial | marca + um laranja de ação só no botão | contato de urgência visível, certificação, preço só se for declarado |
| Indústria e distribuição | precisão, volume | romaneio, palete, etiqueta de caixa, ficha técnica | grotesca firme; mono só para dado técnico real | escura ou clara pela cena do galpão | especificação real, cobertura e entrega, nada de número inventado |
| Serviços profissionais (advocacia, contabilidade) | autoridade | papel timbrado, pasta, carimbo | jornal e livro (serifada de texto) | contida (marinho, carvão) | credencial (OAB, CRC), áreas, processo em passos |
| Imobiliário e construção | se ver morando | planta, maquete, concreto, hora azul | sinalização geométrica | da obra e do lugar | portfólio de obras reais, planta, localização |
| Hotelaria e turismo | estar lá | janela, chave, mapa do lugar | humanista de guia de viagem | do lugar | reserva direta, fotos reais do quarto |
| Beleza e varejo | desejo, me ver usando | embalagem, provador, sacola | display com personalidade | encharcada ou comprometida | produto real em cada seção, retirada e entrega |

---

## 5. Recomendações ao Lucas (b: instalar como complementar)
1. **`marketing/ai-search-check`** (`npx claude-code-templates@latest --skill marketing/ai-search-check`).
   - **Por quê:** antes de vender o site, mostra se o ChatGPT, o Perplexity e o Gemini citam o cliente para as 10 a 15 perguntas do comprador. Repetido depois da entrega, mede o ganho.
   - **Rigor:** é honesto por regra. Ele separa "não checado" de "ausente" e conta "4 de 11", nunca uma porcentagem.
   - **Segurança:** são 2 arquivos de texto, sem script, sem chave; scan BAIXO 0; licença MIT (humanai-news).
2. **`development/show-me`** (`--skill development/show-me`).
   - **Por quê:** publica os prints de cada aba numa página de revisão (artefato do Claude). O Lucas clica no ponto exato e escreve a nota, e as rodadas v1, v2 e v3 ficam lado a lado.
   - **Ganho:** troca "o copinho está tosco" por uma nota presa no pixel, e o Pixel responde embaixo de cada nota.
   - **Segurança:** é texto mais um `index.html`, sem instalar pacote; scan MÉDIO 45, por texto e não por código; MIT (off-grid-ai).
   - **Ressalva:** o template puxa a fonte Geist do Google Fonts. Isso vale só para a página de revisão, nunca para o site do cliente.

**Não recomendo instalar, mesmo estando em alta:**
- **ui-ux-pro-max:** scan CRÍTICO 100, pede `sudo apt install python3` e empurra glassmorphism;
- **mobile-design:** CRÍTICO 96, e é para apps;
- **ffmpeg-skill:** CRÍTICO 100, 76 scripts;
- **imagegen, luma-imagegen e generate-image:** pedem chave de API;
- **live-preview:** não desenha no Desktop nem na nuvem;
- **plugins Stitch, Kling, Pageree e GreatPages:** pedem login em outra plataforma;
- **design-os-studio:** binário nativo de um desenvolvedor só;
- **seo-aeo-geo:** manda a URL a um terceiro.
