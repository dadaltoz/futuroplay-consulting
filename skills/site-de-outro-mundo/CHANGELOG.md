# Histórico do Pixel (site-de-outro-mundo)

## 2.4.0 · 18/12/2026 (pedido do Lucas: "Dê vida ao produto", por acréscimo)
- references/direcao-cinematografica.md (novo módulo): o efeito nasce do produto (5 perguntas), registro grandioso, delicado ou silêncio, método para inventar o efeito de um segmento nunca atendido, ficha de plano de cada cena (quadros, câmera, lente, luz, física, profundidade, ritmo, peso, alternativas), papéis de ChatGPT, Nim, código e Pixel com o catálogo e o preço do Nim conferidos em 18/12, modelo de prompt visual e de vídeo, continuidade entre quadros, fidelidade absoluta ao produto real, tabela de técnicas com peso e alternativa, padrão de qualidade da cena, otimização e aprendizados de Fioretto, Camocim, Marbrasa e WS.
- references/biblioteca-cinematografica.md (novo): referências internacionais abertas (prêmios, marcas, estúdios, experimentos com IA) e como foram construídas; só o que foi aberto.
- SKILL.md: bloco "Direção cinematográfica: dê vida ao produto" e o módulo na tabela de leitura das etapas 5, 6, 7, 8 e 9.
- Nada foi apagado.

## 2.3.4 · 18/12/2026 (pedidos do Lucas, por acréscimo)
- references/efeitos-realistas.md (novo): um efeito-assinatura novo por segmento, tirado da matéria do produto (cair, escorrer, deslizar, surgir, reluzir), com a tabela matéria → verbo, o checklist do realismo (profundidade, desfoque de movimento, sombra de contato, peso, luz, partículas, fim parado), a rota código → ChatGPT → Nim → 4K e as mecânicas que viraram padrão a partir do derrame da WS.
- SKILL.md: os dois pedidos no bloco da WS ("efeitos realistas, um novo por segmento" e "bastante colorido sem ficar infantil, repetitivo ou enjoativo") e o arquivo novo na tabela de leitura das etapas 7 e 8.
- scripts/legibilidade.py: cria a subpasta do recorte das abas em subpastas (antes quebrava em `produtos/...`).
- Nada foi apagado.

## 2.3.3 · 18/12/2026 (pedido do Lucas, por acréscimo)
- SKILL.md: bloco "Pedidos do Lucas no site da WS Naturais". A primeira tela é a mais forte do site, com o produto real fazendo o gesto mais divertido dele (a granola derrama do pacote), um brinquedo de toque com física de verdade, pedaços recortados da foto real e conferidos a 200%, títulos curtos brincalhões sem inventar número ou promessa, estado final parado com movimento reduzido, e todo pedido do Lucas gravado na skill e no projeto no mesmo dia.
- Nada foi apagado.

## 2.3.2 · 18/12/2026 (pedido do Lucas, por acréscimo)
- references/protocolo-de-excelencia.md (novo): o "Protocolo de excelência absoluta" que o Lucas mandou, para valer em todo cliente sem ele reenviar. A régua de cada decisão, a tolerância mínima ao genérico, as cinco revisões em ciclo com a ferramenta de cada uma, as 10 perguntas da validação antes de entregar e o modelo do `revisoes.md`.
- SKILL.md: bloco "Protocolo de excelência" logo no começo; a tabela de leitura manda ler o protocolo no começo de todo projeto, na etapa 9 e na 10; a etapa 9 termina com as cinco revisões em ciclo (estratégica, visual no navegador, técnica, crítica, experiência do cliente) e a validação; a etapa 10 entrega o `revisoes.md`.
- references/checklist-qualidade.md: item do protocolo.
- Nada foi apagado: as ferramentas que já existiam (conferir, legibilidade, lado a lado, olho fresco, índice, fidelidade) viraram o "como fazer" de cada revisão.

## 2.3.1 · 18/12/2026 (pedido do Lucas, por acréscimo)
- scripts/legibilidade.py (novo): mede o contraste de cada letra contra os pixels reais atrás dela (prints com e sem texto), em todas as abas, no computador e no celular, e salva o relatório com os recortes. A meta é zero.
- SKILL.md, etapa 9: a legibilidade da letra passa a ser revisada SEMPRE, a cada mudança de cor, fundo ou foto e antes de mostrar ao Lucas.
- references/checklist-qualidade.md: item "toda letra legível sobre o fundo real".
- scripts/ampliar.py (novo): amplia foto com IA aqui mesmo, sem crédito (Real-ESRGAN x4plus em ONNX, em pedaços, reduzida até a largura final). Usado nas 2 fotos da Cintilante da Marbrasa (1.672 → 3.344 px, cor média igual). SKILL.md, etapa 7: foto do ChatGPT também é ampliada antes de entrar no site.
- Achado na Marbrasa que originou o script: o texto de apoio cinza sumia no arco das pedras e o botão "Polir a chapa inteira" ficava preto sobre a chapa escura.

## 2.3.0 · 17/12/2026 (pedidos do Lucas, por acréscimo)
- SKILL.md, regra 9 "o produto conduz a descida", da gravação de quatro sites que o Lucas mandou ("era dessa maneira"):
  - o produto real atravessa a página em estados (inteiro, aberto com legenda, montado ou embalado, fileira para escolher);
  - a variante repinta a página;
  - o fim é a escolha.
- SKILL.md, regra 10 "cada empresa é uma empresa": o roteiro traz a tabela "Escolhas para esta empresa", com o que foi escolhido do cardápio, por que serve e o que foi descartado.
- SKILL.md, regra 8: aponta para o cardápio ampliado. A tabela de leitura das etapas 5 e 6 inclui o arquivo novo.
- references/formas-de-descer-e-detalhes.md (novo):
  - 11 formas de descer a mais, tiradas de 95 sites da Profitize em vídeo;
  - regras de vontade de comprar;
  - verbos de toque;
  - as peças de cada estado do produto que conduz;
  - botões e formulários (escolher antes de se expor, os 4 estados do envio);
  - teclado e celular;
  - doses contra o enjoo confirmadas em 776 itens (Profitize: 61 componentes e 10 motions; Integra: 604 itens testados ao vivo).
- references/receitas-tecnicas.md: receita 39, o produto viaja pela página e muda de estado (camadas recortadas com GSAP, filme da receita 38 ou fileira em arco).
- references/checklist-qualidade.md: itens "o produto conduz a descida" e "escolhas para esta empresa".
- pesquisa-diaria/2026-12-17-gravacao-do-lucas/, pesquisa-diaria/2026-12-17-profitize-por-segmento/ (grupos A a E) e pesquisa-diaria/2026-12-17-integra/ (grupos 1 a 6): os relatórios de onde tudo saiu.
- A pesquisa diária passa a visitar todo dia a Profitize Build e o Integra (frente G).

## 2.2.0 · 17/12/2026 (pedidos do Lucas, por acréscimo)
- SKILL.md: a seção nova "Regras do Pixel para TODA empresa", logo depois das leis, junta as 7 regras que valiam como lição de um cliente:
  - cada aba surpreende mais;
  - a IA só sobre o produto real, para dar vontade de comprar;
  - conferir a cor medida e corrigir com máscara;
  - nunca inventar estrutura;
  - os mínimos detalhes com o verbo do ofício e a dose contra o enjoo;
  - diferencial antes do código;
  - revisão de fidelidade.
- Etapa 9: a revisão de fidelidade passa a ser obrigatória (pré-triagem mais agente novo, com `revisao-de-fidelidade.md`).
- Regra 8, as formas de descer: cardápio de 7 formas (preso com a matéria mudando, câmera recua, desliza de lado, camadas, cortina do material, contagem do dado real, respiro) com a regra de alternância.
- `scripts/fidelidade.py` (novo): lista as frases e os números do site novo sem origem no site antigo.
- Checklist: 4 itens novos.
- Etapa 2: o inventário anota as tags de medição (Meta Pixel, Analytics, Tag Manager) e o aviso de cookies do site antigo, para não se perderem na publicação. Lição da aba Tools da Profitize Build; na Marbrasa, havia um Meta Pixel e o aviso da CookieYes.
- Pesquisa diária: frente nova "vontade de comprar e detalhes que chamam atenção", partindo dos exemplos salvos.

## 2.1.0 · 17/12/2026 · pedido do Lucas: nível constante, cena criada em toda empresa, diferencial
- `SKILL.md`, seção nova "Lições do teste da Marbrasa e pedidos do Lucas", por acréscimo e a pedido direto do Lucas:
  - o nível não cai depois da primeira tela;
  - em toda empresa, o Nim e o ChatGPT criam só em cima do produto real (o produto num cenário que dá vontade de comprar), nunca máquina, fábrica ou estrutura inventada;
  - o diferencial contra os concorrentes vem antes do código.
- `references/checklist-qualidade.md`: três itens novos para essas regras.
- A pesquisa diária ganhou a frente E: diferencial contra os concorrentes, com ideias ousadas por segmento todo dia.
- Exemplo de referência: a serraria da Marbrasa (`projetos/marbrasa/site/src/secoes/serraria/`).

## 2.0.1 · 17/12/2026 · correções achadas no primeiro site feito com a 2.0 (Marbrasa)
- `scripts/testar_links.py`: num site com várias páginas, os links entre abas (`/pedras.html#gaya`) eram marcados como problema sem serem abertos. Agora o script abre o endereço e confere se o destino existe.
- `scripts/antes_depois.py`: `--abas` aceita páginas (`pedras.html`), não só `#aba`.
- `testes/comparacao.md` e `testes/veredito-cego.md`: o juiz cego deu 8,6 à 2.0 e 7,4 à 1.x; distinção entre os sites 7/10 contra 4/10.
- Proposta nova esperando o Lucas: `propostas/2026-12-17-variar-o-esqueleto.md`.
- `scripts/conferir.py`: só reconhecia o botão de ação pelo texto ("pedir", "WhatsApp"...). "Falar com vendas" apontando para o WhatsApp passava como "nenhum botão na primeira tela". Agora vale também o endereço do link (WhatsApp, `tel:`, `mailto:`) e as palavras "falar", "fale com" e "vendas".
- `scripts/testar_links.py` e `scripts/indice_de_qualidade.py`: link que a rede da sessão bloqueou era contado como quebrado. Agora sai como "não testável daqui", não conta como quebrado e tira 1 ponto (ninguém confirmou que responde).
- `references/registro-de-projetos.md`: linha da Marbrasa (nota do Lucas em branco).

## 2.0.0 · 17/12/2026 · "Pixel mundial", por acréscimo
Nada foi apagado: as quatro leis, a lei zero, as 38 receitas, as lições da Real Forte, da Fioretto e da varredura, os scripts e o fluxo do painel continuam. Entrou por cima:
- **Descoberta do negócio** (`descoberta-do-negocio.md`): 12 perguntas com fonte, o modelo de negócio (B2B industrial, distribuição, serviço, local, D2C, luxo, marketplace, drop, institucional) e o site antigo como fonte de oportunidades.
- **DNA digital** (`dna-digital.md`): uma tabela de decisões com o porquê e o que cada uma proíbe, mais o nível de movimento de 0 a 3.
- **Direção criativa com três caminhos e matriz** (`direcao-criativa.md`): "o de sempre" nomeado e recusado, cartão de 9 linhas, 7 critérios com peso e contrato de direção.
- **Arquitetura da informação por modelo de negócio** (`arquitetura-da-informacao.md`), com a página única como exceção justificada.
- **Biblioteca criativa** (`biblioteca-criativa/`): 18 linguagens com contexto, porquê, contraindicação e exemplos com data, e os sites feitos com IA (comprovados e não confirmados).
- **Anti-genérico** (`anti-generico.md`), **arquitetura técnica** (`arquitetura-tecnica.md`) e **registro de projetos** contra repetição.
- **Índice de Qualidade Pixel** (`pixel-quality-index.md` e `scripts/indice_de_qualidade.py`): de 0 a 100, mínimo 90, nota zero sem evidência.
- **Evolução com aprovação** (`evolucao-da-skill.md`): o que muda sozinho e o que vira proposta.
- Testes com 10 empresas fictícias de setores diferentes em `testes/`.

## 1.x · 15 a 17/12/2026
Lei zero e régua da interface premium, receitas 1 a 38, ousadia por segmento, conferir.py, lado a lado, revisor de olho fresco, missão do painel.
