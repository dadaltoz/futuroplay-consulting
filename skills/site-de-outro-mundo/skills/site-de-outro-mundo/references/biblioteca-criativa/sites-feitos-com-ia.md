# Sites feitos com IA: o que já foi provado

Análise de 17/12/2026, só por texto (busca na web e repositórios públicos). **Nenhum destes sites foi aberto no navegador nesta data**, porque os endereços estavam bloqueados na rede. O relatório completo, com todas as fontes, está em `pesquisa-diaria/2026-12-17-pixel-mundial/sites-feitos-com-ia.md`.

## Graus de certeza
- **comprovado:** o autor ou a empresa diz qual ferramenta usou e descreve o processo.
- **parcial:** a IA fez uma parte (migração, um efeito, um protótipo).
- **não confirmado:** falta prova primária. Não cite ao cliente como "feito com IA".

## Os que interessam como referência de design
| Site | Ferramenta | Certeza | Segmento | O que se leva | Fonte |
|---|---|---|---|---|---|
| Harry Design Studio | Cursor, com uma "constituição de design" que proibia cor ou medida fora dos tokens | comprovado (menção honrosa no Awwwards em 19/12/2025) | design de produto | **regra escrita antes do código, que a IA não pode furar.** É o que o DNA digital e o contrato fazem aqui | Codrops, 23/12/2025 |
| 6G Studio | Claude Code com Figma e Blender por linha de comando | comprovado | estúdio gráfico | o autor nunca abriu editor de código; o diferencial veio da direção, não da ferramenta | Codrops, 04/12/2026 |
| Maxima Therapy | Claude Code fez o efeito de ondulação de água; o resto foi feito à mão | parcial | saúde e terapia | lúdico num setor sóbrio, sem perder a calma | Codrops, 06/04/2026 |
| Fern (buildwithfern.com) | Claude Code | comprovado | ferramenta para devs | o hero foi refeito do zero 4 vezes; o código virou a fonte da verdade | post da Fern |
| Cursor (cursor.com) | design de estúdio, código migrado por agente | parcial | ferramenta para devs | o estúdio dá a direção de arte e o agente mantém | portfólio da basement.studio |
| ryOS (os.ryo.lu) | Cursor | comprovado | experimental | o oposto do padrão: área de trabalho clássica inteira na web | README do repositório |

## Os que ensinam pelo erro
| Site | O que aconteceu | Regra que vira aqui |
|---|---|---|
| Frigade | a primeira cópia feita pelo Claude Code saiu "SaaS genérico" e precisou de várias rodadas | o primeiro resultado da IA é o "de sempre". Por isso a direção criativa nomeia o óbvio antes e o recusa (`direcao-criativa.md`) |
| Hopsworks | migrou mais de 1.000 páginas com Claude Code e **perdeu 80% do tráfego** | redesign nunca muda em silêncio: endereço antigo com redirecionamento 301, título e descrição mantidos (`arquitetura-tecnica.md`) |
| Tailor | saiu do Lovable por limitação de SEO | site que precisa de busca orgânica gera HTML no servidor ou estático, nunca só no navegador |

## Empresas que refizeram o site com Claude Code (design sóbrio, autoria forte)
Sentry, ZenML, Vellum, StackOne, Prefect, Rangle, Very Good Ventures, Yuma AI, Nimbalyst. Servem para provar que a ferramenta aguenta site grande (2 mil páginas), não como régua visual. StackOne põe quatro revisores automáticos em cada mudança e uma skill de diretrizes de design: é o mesmo princípio do revisor de olho fresco.

## Ferramentas sem caso de empresa comprovado (17/12/2026)
Google Antigravity, Windsurf e Codex: só demos oficiais ou portfólios pessoais. Lovable e v0: muitos sites, mas a autoria vem de detecção técnica ou é autodeclarada, e a maioria tem cara de modelo pronto.

## A conclusão para o Pixel
A ferramenta não decide o resultado. Os sites de IA que ganharam prêmio têm três coisas em comum: **uma regra de design escrita antes do código**, **alguém que recusou a primeira versão** e **um detalhe que só aquele autor teria** (o jogo escondido, o som sintetizado, a área de trabalho clássica). É o que a descoberta, o DNA, a direção criativa e o índice de qualidade fazem nesta skill.

## Para abrir quando a rede deixar
tympanus.net (estudos de caso), webdesignawards.io/technology/claude-code e /cursor-ai (sites indicados que declararam a ferramenta), lovable.dev/projects/featured, bolt.new/gallery. Depois de abrir, mude a coluna "Certeza" e acrescente "aberto em <data>".
