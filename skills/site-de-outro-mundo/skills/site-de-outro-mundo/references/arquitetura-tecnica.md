# Arquitetura técnica: escolher a ferramenta pelo projeto

Leia depois do DNA digital e antes de criar a pasta do site. O padrão da casa continua sendo o projeto Vite com várias páginas (receita 0 de `receitas-tecnicas.md`): ele serve à maioria dos clientes e todas as 38 receitas foram escritas para ele. Este arquivo acrescenta **quando sair do padrão** e as regras que valem em qualquer escolha.

## A pilha, por necessidade
| O projeto precisa de | Escolha | Por quê | Custo de manutenção |
|---|---|---|---|
| Vitrine de até ~30 páginas, com uma experiência-assinatura | **Vite com várias páginas** (padrão) | HTML estático, rápido, sem servidor, todas as receitas prontas | baixo |
| Muito conteúdo que cresce (blog, catálogo de centenas de itens, notícias) | **Astro** com conteúdo em arquivos (Markdown ou JSON) | gera HTML estático por página, bom para busca; as receitas de GSAP funcionam dentro das "ilhas" | baixo |
| Área logada, carrinho de verdade, pedido que grava, painel | **Next.js** (ou o framework que a empresa já usa) | rotas no servidor e integração com sistema | alto: só com quem vá manter |
| A empresa já tem plataforma (Shopify, WordPress, Nuvemshop, Wix) | **o tema na plataforma dela** | a equipe dela continua editando sozinha | o da plataforma |
| Uma página de campanha ou drop | Vite de uma página (exceção justificada no DNA) | ver `arquitetura-da-informacao.md` | baixo |

Regra de decisão: **a pilha mais simples que entrega a experiência do DNA e que alguém da empresa consegue manter.** Escreva a escolha e o porquê no DNA (linha "Técnica"). Nunca escolha Next.js por costume.

## Movimento, por intensidade
O nível de movimento sai do DNA (0 a 3, em `dna-digital.md`).
| Nível | Ferramenta | Receitas |
|---|---|---|
| 0 parado | só CSS (transição de cor e foco) | 13, 16 |
| 1 discreto | CSS com `animation-timeline: view()` onde o navegador suporta, e GSAP como reserva | 8, 12, 27 |
| 2 presente | GSAP com ScrollTrigger e Lenis; View Transitions entre as abas | 1, 18 a 30 |
| 3 assinatura | GSAP mais quadros no canvas, vídeo preso à rolagem ou Three.js | 2, 3, 31, 32, 36, 37, 38 |

- **Motion (antiga Framer Motion)** só se o projeto já for React (Next.js): não traga React para um site Vite só por ela.
- **Three.js e WebGL** só quando a peça 3D é o gesto do negócio. Carregue quando aparecer (receita 36) e tenha reserva em imagem.
- **Movimento reduzido** mantém a história com cortes secos (receita 29). Em qualquer nível.

## Orçamento de peso e de tempo
Já está em `SKILL.md` (lições da varredura) e vale sempre:
- primeira tela em até 3 MB e em até 3 s no 4G;
- página inteira até 7 MB com código ou 3D leve, e de 25 a 45 MB com filme preso à rolagem;
- LCP no celular abaixo de 2,5 s e CLS abaixo de 0,1 (o índice de qualidade mede).

## Imagens
- AVIF ou WebP com `srcset` e `sizes`, largura e altura escritas (o script conta as imagens sem tamanho).
- A imagem da primeira tela com `fetchpriority="high"`; as outras com `loading="lazy"`.
- Nunca maior que o original (lei 4).

## Tokens vindos do DNA
As decisões do DNA viram variáveis CSS num arquivo só (`src/estilo/tokens.css`): cores com nome do material, fontes por papel, raio, curvas e tempos da casa (receita 27). Nenhum componente usa cor, raio ou tempo fora dos tokens. É a "constituição de design" que deu certo no Harry Design Studio (`biblioteca-criativa/sites-feitos-com-ia.md`).

## Redesign: nada muda em silêncio
Quando o site novo for substituir o antigo (só depois da aprovação da empresa), confira e liste na entrega:
1. Cada endereço antigo tem destino: o mesmo endereço ou um redirecionamento 301. A lista sai do raio-x. (A Hopsworks perdeu 80% do tráfego por pular isto.)
2. Título e descrição das páginas que já aparecem no Google mantidos ou melhorados, nunca apagados.
3. Os nomes dos campos dos formulários, se algum sistema da empresa lê esses formulários.
4. O código de medição (Analytics, Pixel do Meta, Tag Manager) da empresa, que só ela fornece.
5. A imagem de compartilhamento (OpenGraph) e o ícone.
6. A página de erro 404 com o caminho de volta.
A lista vai para a entrega como pendência. **Na prévia nada disso é ligado.**

## Integração simulada é rotulada
- Formulário sem destino real é marcado na prévia como "demonstração: o envio ainda não está ligado" e conta zero no índice de qualidade.
- Nunca diga ao Lucas que um envio, pagamento ou cálculo funciona sem ter testado de verdade. Escreva o que foi testado e o que é simulado.
- WhatsApp e telefone com os números do raio-x funcionam de verdade; teste com `testar_links.py`.

## SEO e busca
Siga `seo-e-publicacao.md`. Site que precisa de busca orgânica gera HTML no servidor ou estático, nunca só no navegador (o caso Tailor). O `conferir.py` mede o texto sem JavaScript.
