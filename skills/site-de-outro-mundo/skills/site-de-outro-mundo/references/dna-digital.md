# DNA digital da marca (`dna.md`)

Leia na etapa 2. O DNA é o documento que manda em todas as decisões do site. Ele nasce de `descoberta.md` e de `marca.md` e é escrito **antes** dos caminhos criativos. Os três caminhos variam dentro do que o DNA permite; o caminho escolhido completa as linhas que ficaram abertas (marcadas "decide o caminho").

## A regra da justificativa
Toda linha do DNA tem três colunas: **a decisão**, **por quê** (ligado ao negócio, à marca ou ao público, com a fonte de `descoberta.md`) e **o que ela proíbe**. Justificativas que não valem:
- "está na moda", "é premium", "fica moderno", "ganhou prêmio";
- "o concorrente faz" (só vale se a decisão for justamente fazer diferente);
- qualquer coisa que serviria para outra empresa sem mudar uma palavra (o teste da troca de logo, aplicado ao texto).

## O modelo (copie para `projetos/<empresa>/dna.md`)
```markdown
# DNA digital: <empresa> · <data> · versão <n>
Fontes: descoberta.md, marca.md, pesquisa.md

| Campo | Decisão | Por quê (fonte) | Proíbe |
|---|---|---|---|
| Personalidade da marca | 3 adjetivos da própria empresa + 1 que ela NÃO é | | |
| Posicionamento digital | uma frase: para quem, o quê, diferente de quem | | |
| Público prioritário | quem decide + quem usa o site (se diferentes) | | |
| Modelo de negócio | B2B industrial / distribuição / serviço / B2C local / D2C / luxo / marketplace / lançamento / institucional (e o segundo, se híbrido) | | |
| Objetivo comercial | a ação medível e onde ela acontece (botão, formulário, WhatsApp, carrinho) | | |
| Direção artística | as 1 ou 2 linguagens da biblioteca-criativa que combinam, e a regra da mistura | | |
| Linguagem visual | o "documento do ofício" e a matéria que a página imita | | |
| Estratégia tipográfica | famílias e papéis, a voz do mundo do cliente | | |
| Paleta cromática | cores com nome e papel (fundo, texto, marca, acento da matéria) | | |
| Estilo fotográfico | o conceito único de foto, a luz, o que fotografar de verdade | | |
| Sistema de composição | grade, margens, densidade por tipo de página, alinhamento | | |
| Tom de comunicação | 3 frases-modelo no tom certo + 3 palavras proibidas | | |
| Experiência de navegação | arquitetura (de arquitetura-da-informacao.md), menu, número de abas e por quê | | |
| Estratégia de conversão | onde aparece a ação, a prova perto dela, as objeções respondidas | | |
| Nível de movimento | 0 a 3 (abaixo) e o único momento orquestrado | | |
| Diferencial da experiência digital | o que este site faz que nenhum concorrente faz (simulador, ousadia, documento) | | |

## Perguntas em aberto para a empresa
- ...
```

## Nível de movimento (decide no DNA, não no código)
| Nível | O que é | Combina com | Não combina com |
|---|---|---|---|
| 0 · parado | só transições de estado (abrir, confirmar) | institucional público, jurídico tradicional, saúde com público idoso | marca de consumo jovem |
| 1 · contido | uma entrada de abertura, troca de página suave, foto que reage ao gesto | consultoria, advocacia, contabilidade, B2B industrial, distribuição | lançamento de produto |
| 2 · narrativo | um capítulo preso à rolagem (filme, maquete, processo) e microinterações | indústria com processo visual, café, alimento, arquitetura, hotel | sistema que a pessoa usa todo dia |
| 3 · espetáculo | o site é a experiência (3D, matéria mudando de estado, som opcional) | lançamento, drop, luxo, bebida, perfume, campanha | qualquer site em que a pessoa precisa achar uma informação rápido |

A ousadia (`ousadia-por-segmento.md`) obedece ao nível: no nível 1 ela é tipográfica ou editorial (um índice que vira documento, um retrato que se monta), não um vídeo de 40 MB. O movimento reduzido sempre conta a mesma história com imagens paradas.

## Como o DNA é usado depois
- **Caminhos criativos** (`direcao-criativa.md`): cada caminho diz quais campos do DNA ele interpreta de outro jeito. Um caminho que contradiz uma linha "proíbe" está fora.
- **Construção:** os tokens de cor, tipo e espaçamento do código saem do DNA (receita de tokens em `arquitetura-tecnica.md`).
- **Auditoria** (`pixel-quality-index.md`): os blocos "Identidade" e "Adequação ao segmento" são julgados contra o DNA, linha por linha.
- **Versão:** se a empresa responder uma pergunta que muda uma decisão, crie a versão n+1 e anote o que mudou. Nunca reescreva em silêncio.
