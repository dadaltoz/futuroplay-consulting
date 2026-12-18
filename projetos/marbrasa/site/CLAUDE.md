# Marbrasa · proposta de site (Real Forte Lab) · DESIGN.md

Proposta, não é o site oficial. Não publicar no domínio da Marbrasa sem a aprovação dela.

## Como rodar
- `npm install` e depois `npm run dev` (desenvolvimento) ou `npm run build` e `npm run preview` (versão final em `dist/`).
- Seis abas, uma página cada: `index.html`, `pedras.html`, `pedreiras.html`, `marmoraria.html`, `a-marbrasa.html`, `contato.html`.
- Cabeçalho e rodapé ficam em `src/comum/partes.js` e são colados em cada página na hora do build (`vite.config.js`).
- As páginas e as imagens foram geradas a partir do raio-x do site atual pelos scripts em `ferramentas/` (`assets*.py` gera os WebP em 3 larguras; `paginas.py` escreve 4 das abas). Os scripts usam caminhos absolutos desta máquina: ajuste o topo deles se rodar em outra.
- Dados: `src/dados/pedras.json` (27 pedras, fichas copiadas do site atual), `obras.json`, `imagens-*.json`.

## Materiais
A própria pedra. Preto São Gabriel e Branco Clássico viram os fundos; a cor viva vem só das fotos das chapas (Forest Wave, Gaya, Crema). Canto vivo (raio 0), como chapa cortada.

## Cores por papel (`src/estilo/tokens.css`)
| Nome | Hex | Papel |
|---|---|---|
| Preto São Gabriel | #0F0F12 | fundo do Início, das faixas escuras e do rodapé |
| Branco Clássico | #ECEBEE | fundo das abas e texto sobre escuro |
| Grafite | #141416 | texto sobre claro |
| Etiqueta | #4F4F56 | dado secundário sobre claro |
| Gaya | #7E9697 | só estado ativo (aba atual, filtro escolhido) |
| Papel da ficha | #F7F7F8 | fundo das faixas brancas (`--papel-da-ficha`) |

## Tipografia por papel
- Marcellus: títulos e nomes de pedra (letra lapidar, parente da gravação em pedra).
- Hanken Grotesk: texto e fichas, com números tabulares.

## Faça
- A pedra sempre maior que o texto. Dado de ficha no lugar de adjetivo.
- Toda pedra nova entra em `pedras.json` com ficha copiada da empresa; sem ficha, "a confirmar".
- O simulador "Onde vai a pedra?" só lê o campo "Utilização recomendada" da ficha. Quem muda essa regra é a área técnica/comercial da Marbrasa.

## Evite
- Cor pintada que não vem de pedra, degradê, cartão com sombra, canto arredondado.
- "Sofisticação", "exuberância", "obra de arte" e adjetivo sem dado.
- Pedra gerada por IA no lugar de foto real.
- IA criando máquina, tear, fábrica, pedreira ou lugar que a Marbrasa não tem. A IA só aplica a chapa REAL numa cena (ex.: a cozinha), conferida contra a foto da chapa, inclusive a cor, e marcada "imagem ilustrativa".
- Sombra de cartão no toque; efeito em loop.

## Movimento
- Início, nível 3: `src/secoes/tear/` (as 17 barras do símbolo descem como lâminas do tear e deixam o símbolo polido na chapa; a pessoa pole o resto com o mouse ou o dedo). `?ajuste` no endereço abre o painel de ritmo.
- Início, depois do tear: `src/secoes/aplicada/` (a mesma chapa Forest Wave começa de perto e recua até virar a ilha da cozinha; palco preso por CSS sticky, sem empurrar a página).
- Início, abertura: `src/secoes/bloco/`, montada por `ferramentas/bloco.py` com as 2 fotos do bloco (`cenas-ia/`). Se trocar a foto, ajuste as medidas no topo do script (face, chapa da frente, legendas) e rode de novo. O bloco de Forest Wave inteiro, o fio corta em código, o bloco aberto em chapas assenta e a chapa da frente cresce até virar a chapa do tear. Palco sticky.
- Início, o fim: `src/secoes/escolher/` (o arco das 27 chapas reais; a do centro pinta a página com a cor medida dela, de `cores.json`, gerado por `ferramentas/escolher.py`). No celular, uma fileira de lado, sem prender.
- Pedras, entre o catálogo e as fichas: `src/secoes/luz/` (a mesma bancada de Cintilante, apagada e acesa por trás; a rolagem acende a luz; o botão "Ver os translúcidos" liga o filtro). Palco sticky.
- Marmoraria, antes de "Envie seu projeto": `src/secoes/escada/` (a escada de Crema Avore se monta de baixo para cima, uma faixa da foto por degrau; as quinas medidas na foto ficam em `QUINAS`, no topo do JS). Palco sticky.
- Fotos das cenas: `ferramentas/cenas.py nome` gera os WebP (nunca maiores que o original).
- Guardada, fora do Início: `src/secoes/serraria/` (as famílias cortadas e polidas na rolagem), trocável.
- Toques (todas as abas): `src/estilo/toque.css` e `src/comum/toque.js`. Três verbos do ofício e nenhum outro: o botão é POLIDO (brilho atravessa uma vez), a seta é CORTADA (o fio desenha o sublinhado), a chapa BRILHA onde o mouse passa. Desligados com movimento reduzido e no dedo.
- Celular: barra do polegar fixa embaixo (Abas · Falar com vendas), em `src/comum/partes.js` e `src/estilo/topo.css`.
- Abas, nível 1: surgir ao entrar, troca de lugar das chapas no filtro, vitrine das obras.
- Movimento reduzido: a chapa já abre com o símbolo polido, sem queda nem brilho; nada some sem JavaScript.

## Seções-assinatura (trocáveis sem quebrar o resto)
- `src/secoes/bloco/` · `src/secoes/tear/tear.js` · `src/secoes/aplicada/` · `src/secoes/escolher/` · `src/secoes/luz/` · `src/secoes/escada/` · `src/secoes/serraria/` (guardada) · `src/estilo/toque.css` · `src/pedras.js` (filtro, simulador, janela da ficha) · `src/abas.js` (obras).
