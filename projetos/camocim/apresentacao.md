# Fazenda Camocim · proposta do Real Forte Lab

## Em cinco linhas
1. A Camocim é uma fazenda de café orgânico e biodinâmico em Pedra Azul (ES), a 1.200 m, famosa pelo Jacu Bird Coffee: o café cujos grãos são escolhidos pelo jacu, uma ave da Mata Atlântica.
2. O gesto do site é o **olho do jacu**. A pessoa rola e a lavoura perde a cor; só a cereja madura continua vermelha. É exatamente o que a fazenda vende: escolha.
3. Depois do gesto vem a vitrine: um café por tela, com o nome gigante, a embalagem real e o botão "Comprar <café>" que leva à loja oficial.
4. São 7 abas, uma para cada ponto do logo (o ponto vermelho é a aba em que a pessoa está). Tem a ficha de prova, que acha o café pela xícara e diz "não tem cápsula" quando não tem, e uma visita que se monta na tela e já sai pronta no WhatsApp.
5. Vende mais porque nenhum concorrente da região mostra o critério de escolha. Aqui a pessoa entende em 3 segundos por que o Jacu custa o que custa.

## Como ver
- Na pasta `projetos/camocim/site`, rode os dois comandos abaixo e abra http://localhost:4173.
  ```
  npm install
  npm run build && npm run preview
  ```
- Prévia em vídeo: `conferencia/video/previa-computador.mp4` e `conferencia/video/previa-celular.mp4`.
- Painel de ajuste do movimento: acrescente `?ajuste` ao endereço.
- **Sem link público.** A página imita uma empresa real. Ela traz a faixa "Demonstração do Real Forte Lab · não é o site oficial" e a marcação `noindex`. Quem decide se ganha um endereço é o Lucas.

## Abas
| Aba | O que tem | Botão principal |
|---|---|---|
| Início | filme da serra · olho do jacu · vitrine do Jacu · 5 cafés um por tela · cerejas caindo · terreiro · 1962 · convite | Comprar café / Montar minha visita |
| Cafés | ficha de prova (preparo × gosto) · a história de cada café · os 28 itens da loja com busca e filtro | Comprar <café> |
| Jacu | origem · mesa · 27 países · formatos e preços · Jacu Bird Wildlife Foundation | Comprar o Jacu |
| Fazenda | linha do tempo 1962–2008 · qualidade · biodinamismo · ROC · 3 depoimentos reais · selos e prêmios · relatório | Agendar visita |
| Casa do Café | texto e cardápio em PDF · galeria · horário de hoje · eventos | Chamar a cafeteria |
| Visitas | montar a visita (tipo, pessoas, dia, horário) com a conta inteira · contatos | Mandar no WhatsApp |
| Diário | 8 artigos e matérias (abrem no site atual) · relatório de impacto | Ler o relatório |

## Conferência
- `conferir.py` nas 7 abas: **0 erros** e **recusas contáveis zeradas** em todas (computador, celular, tablet, tela grande, 320 px, movimento reduzido e sem JavaScript).
- LCP abaixo de 0,3 s e CLS abaixo de 0,01 em todas as telas medidas.
- Os relatórios ficam em `conferencia/<aba>/relatorio.json`.

## Pedidos à empresa
1. Logo em vetor (SVG ou PDF). Hoje o site usa o PNG do site atual.
2. Fotos das embalagens em alta. As da loja têm 500 × 630; no site novo elas foram ampliadas por IA.
3. Confirmar os horários: a página Contato e a página Casa do Café dizem coisas diferentes.
4. Confirmar o número comercial (21) 98882-0929.
5. Confirmar se as visitas continuam a R$ 90 (Técnica) e R$ 180 (com Harmonização).
6. **Máximo de pessoas por grupo de visita: quem declara é a equipe de visitação.** O campo está em branco, marcado "[a fazenda declara]".
7. Conferir dois preços estranhos na loja: Cáscara 100 g a R$ 435,00 e Café Montanha 250 g a R$ 63,00, contra Montanha Jutta a R$ 26,00.
8. Versão em inglês dos textos. O Jacu vende 80% para fora.
9. Quem confirma as combinações da ficha de prova (gosto → café): o laboratório de prova da Camocim.

## Peças ilustrativas (trocar pelo original quando a fazenda mandar)
| Arquivo | O que é | Pedido |
|---|---|---|
| `site/public/img/produtos/*` (jacu-lata, camocim, casa-sloper, moka, icatu, microlote, jacu-100g, cascara, mel, geleia) | embalagens da loja ampliadas 4× por IA (SeedVR2) e recortadas | fotos das embalagens em alta, fundo branco |
| `jacu-lata` | a letra miúda do selo ROC saiu embaralhada na ampliação (já era ilegível no original) | foto da lata em alta |
| `site/public/img/fotos/` olho-cor, jacu-mata, terreiro, colheita-balde, maos-cereja, casa-salao, expresso, henrique-lavoura, pedra-azul, casa-lagoa, cafe-amarelo, jacu-papel | fotos do site atual ampliadas 2× por IA, até 3.840 px | os arquivos originais das fotos |
| `olho-jacu` | a foto do galho com cor só na cereja madura: calculada em código (máscara por cor), não gerada | — |
| `site/public/img/fotos/cerejas-caindo-*` | cerejas caindo no terreiro suspenso: **gerada por IA** (ChatGPT, a partir do prompt do Pixel) e ampliada 2× no Nim; marcada "Imagem ilustrativa" no próprio site | uma foto real da secagem, com a cereja caindo no terreiro |
| `pedra-azul`, `jacu-papel` | cortadas para tirar a faixa "GALERIA" que vinha queimada na foto do site atual | os originais sem a faixa |

**Créditos do Nim:** 87 gastos (de 151 para 64), todos em ampliação. Só uma imagem é gerada por IA (as cerejas caindo), e ela vem marcada como ilustrativa.

## O que ainda falta para o 10
- A embalagem fotografada de verdade, em alta (pedido 2).
- Matéria filmada: o café caindo no terreiro e o vapor do coado, para virar um capítulo entre os cafés.
- Os textos em inglês.
