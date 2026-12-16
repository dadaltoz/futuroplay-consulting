# Interface premium: a régua que vem antes de qualquer efeito

O Lucas, em 16/12/2026: "por mais que tenha isso tudo, é essencial e primordial que tenha uma interface premium como você viu nos exemplos". As 36 receitas são ferramentas. **O que se julga primeiro é a página parada.** Se o print, sem nenhuma animação, não parece caro, nenhum efeito salva o site.

## A régua está na pasta `references/regua/`
São 10 prints das demos que o Lucas escolheu como "premium assim" (profitize.com.br, seção Projetos): pizzaria, café, ótica e financeiro, no computador e no celular. **Abra e olhe esses prints antes de desenhar a primeira tela e de novo antes de mostrar o site.** Leve deles o nível e as regras abaixo, nunca o layout, o texto ou as fotos.

## O que os prints da régua têm em comum (as regras)
1. **Poucos elementos por tela.** A primeira tela tem 5 a 7 coisas, não mais: o logo, um menu pequeno, uma palavra ou frase de exibição, uma peça real, duas notas curtas e um botão. Tudo o que sobra vai para a tela seguinte.
2. **Dois tamanhos de letra, com um abismo entre eles.** A exibição é enorme (encosta nas bordas) e todo o resto é pequeno, do tamanho do texto corrido (14 a 16 px). Não existem os tamanhos do meio que fazem a página parecer apostila: subtítulo médio, título de cartão, rótulo grande.
3. **O menu é sussurro.** Links pequenos, em texto comum, sem barra pesada, sem fundo, sem sombra. Às vezes só o logo e o horário de hoje.
4. **Nada de caixa.** Sem cartão, sem moldura, sem borda em volta de texto, sem fundo cinza atrás de bloco. O texto pousa direto no fundo; a foto vai até a borda ou fica recortada sobre o fundo.
5. **Respiro de verdade.** As notas pequenas moram nos cantos, longe do centro. As margens laterais são largas e iguais em toda a página. O vazio é parte do desenho, não espaço a preencher.
6. **Um botão só por tela, pequeno e escuro**, em forma de pílula, com o verbo do pedido ("Fazer pedido", "Agendar exame"), muitas vezes com um círculo de seta ao lado. Ele pousa em cima do produto ou perto do polegar, nunca numa faixa de "chamada para ação".
7. **Fotografia com uma luz só.** Todas as imagens parecem da mesma sessão: o mesmo fundo, a mesma luz, a mesma temperatura de cor. A peça real é grande e nítida.
8. **Cor contida.** O fundo é a matéria (creme da farinha, preto do balcão, céu); a cor forte da marca aparece em um lugar grande (a palavra) e em quase nenhum outro.
9. **O texto pequeno é fato, não frase.** "Massa de 48 horas e forno a lenha a 450 °C", "Óculos prontos em até 7 dias". Nada de parágrafo de apresentação na primeira tela. Só com os fatos reais do cliente.
10. **No celular a composição continua.** A palavra segue de borda a borda, a peça vaza nas laterais e o botão fica perto do polegar. Não é a versão do computador empilhada em coluna.

## O que denuncia a interface barata (reprova mesmo com efeito bonito)
- Três ou mais tamanhos de título na mesma tela.
- Cartões com sombra e cantos arredondados em grade.
- Menu em barra cheia com botão colorido grande.
- Ícone ao lado de cada item, selo, emoji.
- Texto centralizado em bloco largo, parágrafo na primeira tela.
- Margens que mudam de seção para seção; elementos encostados sem respiro.
- Fotos de luzes e fundos diferentes lado a lado.
- Botão em toda seção ("Saiba mais", "Fale conosco").

## O teste lado a lado (obrigatório antes de mostrar ao Lucas)
```bash
python "$PASTA_DA_SKILL"/scripts/lado_a_lado.py projetos/<empresa>/conferencia projetos/<empresa>/lado-a-lado
```
O script monta uma folha por tela (primeira tela no computador, primeira tela no celular, tela de produto) com o nosso print ao lado dos prints da régua, no mesmo tamanho. Depois:
1. **Julgue a tela parada.** O print da primeira tela já é a interface sem truque: nenhum efeito aparece nele.
2. Mande as folhas ao revisor de olho fresco **sem dizer qual é o nosso**, com uma pergunta: "qual destas telas parece ter custado mais caro? Ponha em ordem e diga por quê, em uma frase por tela".
3. Se o nosso ficar atrás de qualquer referência, ele **não vai para o Lucas**. Corrija pelas 10 regras acima (quase sempre: tirar elementos, matar os tamanhos do meio, tirar caixas, aumentar o respiro) e repita. No máximo três rodadas; se não passar, mostre ao Lucas dizendo onde ainda perde e por quê.
