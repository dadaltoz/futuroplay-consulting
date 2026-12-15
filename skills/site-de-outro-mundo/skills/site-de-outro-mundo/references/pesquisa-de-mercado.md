# Pesquisa de mercado e referências

Objetivo: entender o negócio melhor que o próprio site dele e achar a ideia que deixa os concorrentes para trás.
Use a busca e a leitura de páginas da web (WebSearch e WebFetch). Faça várias buscas de uma vez.

## 1. O que a empresa vende e quer com o site
Responda com fatos do raio-x e do briefing. O que for dedução, marque como **hipótese**.
- **Oferta principal:** o carro-chefe (o produto ou serviço que mais aparece, que abre o site, que tem mais fotos).
- **Para quem:** consumidor final, lojista ou revendedor, empresa (B2B), investidor, candidato a vaga…
- **Proposta:** o que ela promete que os outros não prometem (preço, qualidade, tradição, rapidez, tecnologia, atendimento).
- **Objetivo do site** (escolha um principal):
  - vender online;
  - gerar pedido ou orçamento;
  - virar vitrine para lojistas e representantes;
  - fortalecer a marca;
  - atrair talentos;
  - captar investidor.
- **Ação final:** o botão em que tudo deve terminar (WhatsApp, "peça orçamento", "seja um revendedor", "compre"…).

O objetivo muda o site inteiro. Uma marca de alimento que vende pelo varejo não precisa de carrinho: precisa de desejo, de "onde encontrar" e de "seja revendedor".

## 2. O segmento
- Como esse mercado é chamado (em português e em inglês) e quais são os subsegmentos.
- O que o cliente desse segmento valoriza na hora de escolher.
- Rituais, momentos de uso e palavras do ofício: essas palavras viram gesto e texto.

Buscas úteis (adapte):
- `<segmento> tendências 2026`, `<segmento> o que o consumidor valoriza`
- `<segmento em inglês> consumer trends`, `<segmento em inglês> buying journey`

**As dúvidas que travam a compra.** Liste de 3 a 5 dúvidas do segmento que fazem a pessoa desistir: prazo, entrega na região, pedido mínimo, forma de pagamento, atendimento. No site elas são respondidas perto do botão, só com o que a empresa diz; o que ela não diz nasce em branco, com o nome de quem declara. Para achar as palavras que o cliente usa, leia avaliações públicas, sem citar nenhuma como depoimento.

## 3. Concorrentes da região (a barra a superar)
- Busque `<segmento> <cidade>` e `<segmento> <estado>`, e também os concorrentes que a própria empresa cita.
- Escolha de 3 a 5 e passe cada um no raio-x leve, só para os prints:
```bash
python "$PASTA_DA_SKILL"/scripts/raio_x.py <link-do-concorrente> projetos/<empresa>/concorrentes/<nome> --so-prints
```
- Para cada um, anote: o que faz bem, o que faz mal e o que **nenhum** deles faz. Esse buraco é a oportunidade.

## 4. Referências internacionais (onde está o nível 5 estrelas)
Busque dois tipos:

**a) Os líderes mundiais do segmento.** As maiores marcas do mesmo ramo lá fora. Ex.: marca de alimentos → grandes marcas de snacks, geleias e massas da Europa, dos EUA e do Japão.
- `best <segmento em inglês> brand websites`, `<marca líder> website`

**b) Sites premiados do segmento.**
- `awwwards <segmento em inglês> site of the day`
- `awwwards inspiration <categoria>`: as categorias do Awwwards incluem Food & Drink, Real Estate, Architecture, Fashion, Sports e Business & Corporate.
- `<segmento em inglês> interactive website 3D`, `<segmento em inglês> scrollytelling`
- `fwa <segmento>`, `css design awards <segmento>`, `godly website <segmento>`

Abra as páginas que a busca trouxer e anote **a mecânica**, não a aparência:
- o que a pessoa faz no site;
- o que acontece;
- por que aquilo vende.

## 5. Saída: `pesquisa.md`
```
## O negócio
Oferta principal · Para quem · Proposta · Objetivo do site · Ação final (com fonte ou "hipótese")

## O segmento
O que o cliente valoriza · Momentos de uso · Palavras do ofício

## Concorrentes da região
| Concorrente | Site | O que faz bem | O que faz mal |
Oportunidade: o que nenhum deles faz.

## Referências internacionais
| Marca ou site | Link | A mecânica genial | Como adaptar para <empresa> |

## A ideia que deixa todo mundo para trás
Uma frase.
```

## Regras
- **Inspirar, nunca copiar.** Leve a mecânica (o tipo de gesto) e nunca o layout, o texto, as imagens ou a identidade de outra marca.
- **Cite o link de cada referência** em `pesquisa.md`, para o Lucas conferir.
- **Os três conceitos (etapa de conceitos) dizem qual referência os inspirou** e o que muda para ficar com a cara da empresa.
- Não invente dado de concorrente: só o que está no site dele ou numa fonte citada.
