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
| Etiqueta | #5C5C63 | dado secundário sobre claro |
| Gaya | #7E9697 | só estado ativo (aba atual, filtro escolhido) |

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

## Movimento
- Início, nível 3: `src/secoes/tear/` (as 17 barras do símbolo descem como lâminas do tear e deixam o símbolo polido na chapa; a pessoa pole o resto com o mouse ou o dedo). `?ajuste` no endereço abre o painel de ritmo.
- Abas, nível 1: surgir ao entrar, troca de lugar das chapas no filtro, vitrine das obras.
- Movimento reduzido: a chapa já abre com o símbolo polido, sem queda nem brilho; nada some sem JavaScript.

## Seções-assinatura (trocáveis sem quebrar o resto)
- `src/secoes/tear/tear.js` · `src/pedras.js` (filtro, simulador, janela da ficha) · `src/abas.js` (obras).
