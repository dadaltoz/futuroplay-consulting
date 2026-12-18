# Aprendizados · WS Naturais (18/12/2026)

## Pedidos do Lucas nesta conversa (valem para os próximos sites, sem ele repetir)
| Pedido, nas palavras dele | O que virou |
|---|---|
| "faça o melhor site de todos... não esquece de verificar quando terminar" | Passo a passo inteiro da skill e o Protocolo de excelência (5 revisões em ciclo, `revisoes.md`, 10 perguntas). |
| "me mande as fotos que eu mando no ChatGPT e você melhora a qualidade" | `pedido-de-fotos.md` com prompts completos; as 4 fotos que ele devolveu foram conferidas contra a embalagem e ampliadas para 3.072 a 3.840 px com `ampliar.py`. |
| "Minha recomendação: incorpore esse protocolo permanentemente" | Skill 2.3.2: `references/protocolo-de-excelencia.md`. |
| "seja mais ousado nas animações... as granolas caindo da sacola... seja divertido atacando o cliente e suas estratégias de marketing" | Herói: a granola sai do pacote e pousa na palavra GRANOLA; um toque sacode o pacote e derrama mais. Tom brincalhão só nos títulos curtos e gestos. |
| "a tela principal é o lugar onde a pessoa vai abrir primeiro, tem que ser o lugar onde chama mais a atenção" | Skill 2.3.3: a primeira tela é a mais forte do site, em todo cliente. |
| "que tudo o que conversamos esteja gravado para eu não precisar pedir das próximas vezes" | Este arquivo, o `CLAUDE.md` do projeto e a skill 2.3.3, com commit e push. |
| "verifica também se o site está bastante colorido sem ficar criança e repetitivo e enjoativo" | Medição da cor dominante de cada trecho: o site era quase só azul e creme fora da fileira. Cada aba ganhou a cor de uma embalagem (tom clarinho na abertura, faixa escura no comparador, tom do pacote nas receitas da ficha). Regra gravada na skill e no `CLAUDE.md`. |

## O que funcionou
- Pedaços que se mexem recortados da foto real da embalagem (rembg `isnet-general-use`, maior região, erosão de 1 px, borda com desfoque de 0,8 px). Caju, castanha-do-Pará, amêndoa, flocos de milho e aveia passaram; a amêndoa cortada pela borda da janela não passou e ficou fora.
- Foto do ChatGPT conferida ingrediente por ingrediente: o "mix na mão" misturava uva-passa (Mix de Amêndoas) com cranberry (Mix com Cranberry), então entrou só como imagem da linha, nunca na ficha de um produto.
- Porção conferida no rótulo real (40 g, 2/5 de xícara de chá), não no texto antigo do site.

## O que deu errado e a correção
- A fileira começava no sabor errado porque escolhia o item mais perto do centro; passou a centralizar pelo progresso da rolagem.
- Etiquetas da janela se amontoavam no celular; zoom maior (2,4×), etiqueta menor e lado trocado automaticamente.
- Vídeo institucional com tarja preta; recortado para 1440 × 540.
- A regra de largura (`html { overflow-x: clip }`) entrou antes dos `@import` do CSS e o navegador ignorou as letras e as cores: a legibilidade acusou 162 trechos. Regra movida para depois das importações.
- A tigela em cor de cacau deixou emenda suja com o fundo azul da foto; voltou para o azul da foto.

## Conferência final, ciclo 1 (18/12/2026)
- **Página interna não pode ser a primeira tela empobrecida.** As cinco aberturas internas eram iguais (palavra + parágrafo + metade vazia). Virou "abertura com peça": palavra medida de ponta a ponta (`data-encher`) e a peça real da aba.
- **A ficha repete a gramática do herói.** Nome de ponta a ponta, pacote por cima e texto embaixo. No celular, o pacote é baixo o bastante para o botão aparecer acima da barra.
- **`will-change: transform` em foto com zoom deixa a foto borrada no Chrome.** A camada é rasterizada pequena e esticada. Zoom menor e sem `will-change`.
- **Física com chão em toda a largura faz a granola pousar sobre texto e botão.** Agora só há chão na palavra e no pacote; o resto cai para fora da tela.
- **Uma ação, um nome:** "Quero revender" em todo lugar. A barra de baixo da ficha leva o produto escolhido (`?produto=`).
- **Cor de texto em `oklch`/`color-mix` engana o `legibilidade.py`.** Texto sempre em hex.
- **Script de print roda no scratchpad,** nunca dentro de `site/`: dez `cab-*.png` foram parar na pasta do site e tiveram de ser apagados.
