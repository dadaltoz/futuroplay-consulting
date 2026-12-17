# Anti-genérico: o que denuncia site feito por IA

Leia na direção criativa (antes do primeiro rascunho) e na conferência. Este arquivo **junta** o que a skill já dizia em `direcao-de-arte.md` ("Sinais de página gerada por IA") e em `interface-premium.md` ("O que denuncia a interface barata"), mais o que a pesquisa de 17/12/2026 achou. As duas listas antigas continuam valendo: aqui elas ganham a contagem automática e a regra da exceção.

## A regra da exceção
Nenhum destes padrões é proibido por si. **É proibido usar sem motivo.** Se o negócio pede um deles (a marca já é roxa, o produto é vidro e o vidro fosco é a matéria dele), escreva no livro de decisões do contrato (`direcao-criativa.md`, passo 8) a linha `decisão | fonte | papel | por quê` e ponha o nome do sinal em `sinais_justificados` na ficha do revisor. O índice de qualidade deixa de contar esse sinal. Use o nome exatamente como aparece no `pqi.md` (por exemplo `vidro fosco`, `degradê roxo/azul`, `grades de cartões iguais`).

## Os padrões visuais
| # | Padrão | Quem conta | Saída típica |
|---|---|---|---|
| 1 | Primeira tela centralizada com título vago e dois botões | revisor | composição assimétrica pela forma da página do ofício |
| 2 | Degradê roxo-azul ou índigo (o padrão do Tailwind) | `indice_de_qualidade.py` | as cores medidas da marca e um acento que pertence à matéria |
| 3 | Vidro fosco (`backdrop-filter`) em cartões | script | fundos nomeados como material (`direcao-de-arte.md`) |
| 4 | Grade de 3 ou mais cartões iguais, mesmo raio e mesma sombra | script | cada seção com uma forma diferente, ligada ao ofício |
| 5 | Um raio de canto dominante em tudo (16 px) | script | raio escolhido pela matéria: zero no metal, pílula só no botão |
| 6 | Texto em degradê | script | cor sólida da marca |
| 7 | Rótulo em caixa-alta acima de cada título | script e `conferir.py` | só onde o ofício tem rótulo real (lote, norma) |
| 8 | Emoji e ícones pequenos ao lado de cada item | script | fato escrito, sem enfeite |
| 9 | Fonte do padrão de gerador (Inter, Playfair, Fraunces, Instrument Serif, Space Mono…) sem a marca usar | script e `conferir.py` | fonte pela voz do mundo do cliente |
| 10 | Sequência fixa: herói, benefícios, depoimentos, preço, chamada | revisor | o mapa sai do modelo de negócio (`arquitetura-da-informacao.md`) |
| 11 | Ilustração 3D genérica, blob, produto flutuando sobre degradê | revisor | foto real do cliente ou peça gerada com a luz da sessão |
| 12 | Foto de banco de imagem | revisor | material do cliente; sem ele, tipografia |
| 13 | "Surge e sobe" em toda seção, quique e elástico em tudo | revisor | um momento orquestrado e movimento que responde ao gesto |
| 14 | Menu "logo à esquerda, links no meio, botão à direita" em todo projeto | revisor e `registro-de-projetos.md` | menu escolhido pela direção (`direcao-de-arte.md`) |
| 15 | Muitas cores sem papel | script (cores distintas) | 4 a 6 cores com nome e papel |

## Os padrões de texto (segunda geração)
A primeira geração (palavras vazias como "soluções", "excelência") já está no `checklist-qualidade.md`. A IA aprendeu a evitar essas e caiu em outras:
- **Título "X. Y."**: duas frases curtas com ponto ("Feito à mão. Pensado para você."). O script conta.
- **"Não é X, é Y" / "não X, mas Y"** usado como fórmula. O script conta.
- **A voz da casa:** "Na [marca], acreditamos que…". O revisor marca.
- **A metáfora repetida até cansar:** a mesma imagem em todo título. O revisor marca.
- **Palavras de virtude:** autêntico, único, incrível, de outro nível, experiência. Troque pelo fato que prova.
- **Depoimento ou número de enfeite:** proibido de qualquer jeito (lei 3).

## Os padrões técnicos
- Botão com `href="#"` ou formulário sem destino: o índice zera a ação.
- Falta de título, descrição e imagem de compartilhamento (OpenGraph).
- Página que só existe com JavaScript: o `conferir.py` mede o texto sem JS.

## Por que a IA cai nisso
O primeiro resultado do modelo é a média do que ele já viu. Quem aceita o primeiro resultado entrega a média (caso Frigade em `biblioteca-criativa/sites-feitos-com-ia.md`). O remédio é atrito: nomear "o de sempre" antes de desenhar, recusar, e só então escolher (`direcao-criativa.md`, passo 1).
