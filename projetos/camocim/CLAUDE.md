# Fazenda Camocim · DESIGN.md do site-proposta

## Onde mexer
- Textos: `site/conteudo/textos.mjs`, tudo tirado do site atual. Nada inventado.
- Loja (28 itens, preços de 16/12/2026): `site/conteudo/loja.json`.
- Páginas: `site/gerar.mjs` gera os 7 `.html`.
- Estilo: `site/src/comum.css` (base, topo, rodapé) e `site/src/paginas.css` (uma seção por bloco).
- Movimento: `site/src/comum.js` (base), `inicio.js` (olho do jacu e cafés um por tela), `cafes.js` (ficha e loja), `visitas.js` (conta e WhatsApp), `casa.js`, `jacu.js`, `fazenda.js`.
- Imagens: `site/public/img` + `medidas.json`. O `srcset` nunca passa do tamanho do arquivo.
- Comandos, na pasta `site`:
  ```
  npm run build
  ```
  ```
  npm run preview
  ```

## Materiais
Foto real da fazenda em tela cheia; embalagem real recortada sobre cor lisa; papel cor de terreiro; noite preta; mata verde-escura. Nunca 3 seções seguidas com o mesmo fundo.

## Cores por papel
| Nome | Hex | Papel |
|---|---|---|
| Cereja | #EE373F | o ponto maduro: aba atual, círculo do botão, a palavra "Jacu". Pouco. |
| Noite | #0B0B0A | fundo do Jacu, rodapé, botão escuro |
| Terreiro | #EEE7DB | cabeçalhos das abas claras, papel |
| Mata | #14201A | biodinamismo, conta da visita, Casa do Café |
| Papel | #F7F3EC | fundo de leitura |
| Cor de cada café | `fundo`/`tinta`/`palavra` em textos.mjs | tela de cada café, tirada da própria embalagem |

## Tipografia por papel
- Bodoni Moda: a palavra gigante, medida pela tinta para ir de margem a margem, e os títulos. Itálico uma vez por aba.
- Montserrat (a fonte do site atual): texto, notas e botões.
- Dois tamanhos só: o enorme e o de leitura.

## Faça
- Logo oficial em PNG, nunca redesenhado. Os 7 pontos do logo são as 7 abas.
- Um botão-pílula por tela, com verbo e o nome do que a pessoa leva.
- Notas pequenas nos cantos, sempre com fato do site atual.
- Regra de negócio sem dono fica em branco, com quem declara: "[a fazenda declara]".

## Evite
- Caixa, cartão e sombra de cartão. Emoji. Rótulo em caixa-alta em cima de título.
- Parágrafo com mais de 40 palavras (o `gerar.mjs` quebra no fim da frase).
- Foto esticada além do arquivo. Rótulo de embalagem redesenhado por IA.

## Movimento
Curvas da casa: `entra` (.16,1,.3,1) e `troca` (.76,0,.24,1). Rolagem macia só com mouse. Abertura com o logo uma vez por sessão (1,4 s, um clique pula). Com movimento reduzido, a história continua sem animação. Sem JavaScript, tudo aparece empilhado. Com `?ajuste` no endereço, abre o painel de ritmo.
