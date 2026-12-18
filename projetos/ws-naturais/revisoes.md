# Revisões · WS Naturais

Protocolo de excelência (skill 2.3.2+): cinco revisões em ciclo, até não sobrar P0, P1 nem P2.

## Ciclo 1 · 18/12/2026
Base: commit 207a598 (pacote "sem crédito": ideias 1, 2+3, 7, 9 e 10). Correções no commit 645e1db e seguintes.

| Revisão | Achado | Gravidade | Evidência | Correção | Conferido em |
|---|---|---|---|---|---|
| 1 Estratégica | Objetivo (revenda) presente em todas as abas, mas a receita e a notícia terminavam sem caminho até o produto | P2 | receita/computador-05, noticia/computador-05 | Receita fecha com "Esta receita leva" + pacote + "Quero revender" + "Ver a ficha"; notícia fecha com "Ver os produtos" | prints `c2/h-rec-cel.png` (scratchpad) e nova conferência |
| 1 Estratégica | Faltam "onde encontrar" e as condições de revenda | P2 (empresa) | descoberta.md, objeções | Não se inventa: vira pedido à empresa | pendência |
| 2 Visual | Legibilidade: data da notícia em destaque a 1,77:1 (cor em oklch lida errado) | P1 | conferencia/legibilidade | Cor em hex `#C5CED9` | legibilidade: 0 trechos |
| 2 Visual | Abertura das abas internas repetida (palavra + parágrafo + metade vazia em pastel) | P2 | produtos/receitas/noticias/a-ws/contato computador-01 | Abertura com peça: palavra de ponta a ponta medida (`data-encher`) e a peça real da aba (leque de pacotes, foto da receita, Aninha em Nazaré, caminhão, surfistas) | prints cab-pc2/cab3 |
| 2 Visual | Zoom da janela e da fábrica borrado | P2 | inicio/computador-03, a-ws/celular-01 | Zoom 1,7×/1,6× (era 2,4×/1,9×) e 1,35×/1,45× na fábrica; fim do `will-change`, que fazia o Chrome ampliar uma camada pequena | prints |
| 2 Visual | No celular, o pacote do herói cobria o miolo de GRANOLA (sobrava "G…A") | P2 | inicio/celular-01 | No celular a palavra desce para o pé do pacote, com tamanho medido para caber entre as margens; a granola continua pousando nela | `c2/r.jpg`, `c2/h.jpg` |
| 2 Visual | Cartões arredondados iguais (receita, destaque, Raízes, formulário) | P2 | contato/computador-04, receita/computador-01 | Fotos-chave com o feijão da marca (gotas do site antigo); formulário vira faixa de ponta a ponta | prints |
| 2 Visual | Manuscrita em 4 lugares do Início | P3 | inicio/computador-01, -03, -06 | Slogan e "alternativas saudáveis" em letra de texto; ficam a variante e o "Sacode o pacote!" (dica do gesto, decisão no contrato) | — |
| 2 Visual | Títulos longos em caixa-alta pareciam enchimento | P2 | inicio/computador-03, a-ws/computador-04 | Texto da empresa mantido (fidelidade), em caixa normal; caixa-alta só nos títulos curtos | prints |
| 3 Técnica | Topo sem fundo sobre o conteúdo bloqueava o clique e perdia contraste | P1 | revisor, celular | Topo ganha o fundo do trecho por baixo depois de 24 px de rolagem (`.rolado`, `--fundo-topo`) | prints |
| 3 Técnica | Na ficha, no celular, o botão ficava escondido sob a barra de baixo | P1 | produtos-granola-tradicional/celular-01 | Ficha na gramática do herói (nome de ponta a ponta, pacote menor por cima, texto e botão embaixo); botão visível a 390 × 844; a 320 × 640 a própria barra leva "Quero revender" com o produto escolhido (`?produto=`) | `c2/f-cel.jpg`, `c2/g-cel.jpg` |
| 3 Técnica | Granola da fileira e do herói caindo sobre texto e botões | P2 | inicio/computador-04, -05 | Fileira: 5+5 pedaços a força 0,45 (era 7+7 a 0,95); herói: fora da palavra e do pacote não há chão, o pedaço cai para fora da tela; texto do herói acima da granola (z-index) | vídeo e prints |
| 3 Técnica | Busca por "sem açúcar" não achava a Zero Adição | P2 | revisor de cliente | Busca por expressão ("sem açúcar", "sem glúten"…) e sinônimos dos selos | conferido no navegador |
| 3 Técnica | Etiquetas da janela se sobrepunham a 320 px | P2 | celular-320 | Desvio de colisão entre etiquetas e com o contador (troca de lado ou não mostra) | conferência |
| 4 Crítica (olho fresco) | A mesma ação com seis nomes | P2 | nav, ficha, barra, formulário | Um nome só: "Quero revender" (barra, topo, ficha, receita); formulário: "Quero revender pelo WhatsApp" | `grep` no HTML |
| 4 Crítica | Ficha derramava de novo em toda visita | P3 | revisor/vt.jpg | Derrama na primeira visita a cada ficha na sessão; ao voltar, a matéria já está pousada | — |
| 4 Crítica | Sem JavaScript, o logo azul sumia no azul-marinho do Início | P2 | inicio/sem-javascript-02 | Sem JS, o Início já abre com o logo claro | conferência sem JS |
| 4 Crítica | Teste às cegas perdido nas 3 folhas | P2 | lado-a-lado/ | Correções acima; teste refeito no ciclo 2 | ciclo 2 |
| 5 Experiência do cliente | WhatsApp aponta para o número fixo (552733735705) | P1 (empresa) | revisor de cliente, contatos.js | Mantido o número que o site antigo usa; pedido à empresa do número de WhatsApp comercial | pendência |
| 5 Fidelidade | Nota da tabela "2.000 kcal" sem origem | alta | revisao-de-fidelidade.md | Volta o texto antigo: "*Percentual de valores diários fornecidos pela porção." | refeito |
| 5 Fidelidade | "Receitas com", linha dos 800 g, produtos das receitas (Bolinho → Zero Açúcar, Sorvete → Granola + Coco, aveia em flocos finos, óleo de coco sem marca) | média | revisao-de-fidelidade.md | Trocados pelo texto e pelo produto que o site antigo diz | refeito |

## Ciclo 2 · 18/12/2026
Revisor de olho fresco (segunda e última rodada permitida): veredito "corrigir", **0 P0, 0 P1**, 7 P2. Os sete foram corrigidos e conferidos no navegador (prints `k1.jpg`, `k2.jpg`, `k3.jpg` no scratchpad da sessão).

| Revisão | Achado | Gravidade | Evidência | Correção | Conferido em |
|---|---|---|---|---|---|
| 4 Crítica | Ficha repetia GRANOLA (palavra gigante + h1) | P2 | produtos-granola-tradicional/computador-01, celular-01 | O título embaixo mostra só a variante (o nome segue no h1 para leitor de tela); no celular a palavra desce para o pé do pacote, como no Início | k1, k3 |
| 4 Crítica | "Descubra mais" com fotos de três sessões; "Amêndoas" mostrava amendoim e cranberry | P2 | inicio/computador-06, celular-05 | As seis linhas viram um conceito só: o pacote real da linha sobre a cor medida dele, no feijão | k1, k3 |
| 4 Crítica | A WS no celular: uma tela inteira de telhado azulado sem texto | P2 | a-ws/celular-02 | No celular a foto aérea aparece inteira, sem prender, com o texto e o endereço logo abaixo | k3 |
| 4 Crítica | Metade da tela vazia no computador (receita, notícia, "Sobre") | P2 | receita/computador-02, noticia/computador-02, ficha computador-03 | Receita em duas colunas (ingredientes, preparo); notícia com a foto presa à esquerda e o texto à direita; "Sobre" fecha com o verso ou o pacote no feijão | k2 |
| 4 Crítica | Teste do enjoo: 10 toques empilhavam pedaços que nunca saíam | P2 | revisor2/p07-10toques | Herói guarda no máximo 44 pedaços; os mais antigos se apagam | código (`derrame.js`) |
| 4 Crítica | Olhos semicerrados no computador: a pílula do menu era o ponto mais claro | P2 | inicio/computador-01 | Sobre o azul-marinho o menu fica em contorno; o botão do herói é o ponto mais claro | k1 |
| 4 Crítica | Missão, visão e valores com ícones de modelo pronto | P2 | a-ws/celular-04 | Ícones fora; a palavra grande é a peça | k3 |
| 4 Crítica | Cursiva duas vezes na receita; exemplo do campo cortado | P3 | receita/celular-03, contato/celular-02 | "Esta receita leva" em letra de texto; exemplo "mercado, empório…" | — |
| 4 Crítica | Teste às cegas: o nosso vence em "serve só para aquele negócio" nas três folhas, mas a referência mais limpa (um produto, um botão) parece mais cara | P2 (régua) | lado-a-lado/ | Menu em contorno e pilha menor atacam os motivos citados (elementos demais na tela); a régua não foi refeita porque o revisor só tem duas rodadas | pendência registrada |
| 5 Cliente | Pessoa com pressa: 2 toques da primeira tela ao WhatsApp com a frase pronta; consumidor chega à ficha em 2 toques | ok | revisor2/acao-sheet, caminho | — | — |
| 2 Visual | Legibilidade depois das trocas de cor e fundo | — | conferencia/legibilidade | ver resultado abaixo | ciclo 2 |

P3 que ficam para depois:
- foto cobre o acento de NOTÍCIAS no celular;
- exemplo do contato e frase "Sua opinião é muito importante para nós" (texto do site antigo);
- chip "Sem glúten" de linha e de selo;
- lasca do feijão no canto;
- curva da seção sobre "Ver as 9 granolas" em tela grande;
- topo transparente sem JavaScript;
- caixa do contador "10 g";
- receita "Cestinhas" com foto do pacote (o site antigo não tem foto dela);
- abertura creme antes do herói azul;
- aviso "Transition was aborted" ao navegar rápido;
- nome "Abas" no botão do menu.

## Validação antes da entrega
(preenchida no fim do ciclo)

## Pendências que dependem da empresa
- Número de WhatsApp comercial (o site antigo usa o fixo 552733735705).
- Onde encontrar os produtos (pontos de venda) e as condições de revenda (pedido mínimo, regiões): quem declara é o comercial da WS.
- Endereço: 414 no rodapé e no mapa, 384 na política de privacidade. Qual vale?
- Ouvidoria: só e-mail no site antigo; confirmar canal.
- Governança: link do Código de Conduta não existe no site antigo.
- Dados do site antigo com erro aparente: Linhaça Marrom "(kg)"; B2 ou B5 na Aveia em Flocos Finos; porção do Farelo de Aveia; Chips de Coco Cacau e Canela com "contém aveia" e selo Sem Glúten; Granola + Coco sem alérgicos.
- Logo em vetor (o site antigo só tem PNG).
- Tags do site antigo (GTM-5N2B22SX) e aviso de cookies: entram só na publicação oficial.
- Fotos marcadas "imagem ilustrativa" (lista em `apresentacao.md`) devem ser trocadas por fotos da empresa.
- Links das redes (Instagram, Facebook, LinkedIn, YouTube) não puderam ser testados daqui: a rede do ambiente bloqueia.
