# Efeitos realistas, premium e internacionais (pedido do Lucas, 18/12/2026)

Palavras dele, depois de ver o herói da WS Naturais (o pacote aberto derramando granola na palavra GRANOLA): "o site está perfeito, bem premium mesmo... nas próximas vezes a gente trabalhar um jeito de surgir efeitos mais realísticos, premium, internacionais. Para cada segmento vai ter um novo efeito: algo caindo, algo deslizando ou surgindo. Depende muito do produto. A gente trabalhar mais questão de efeito 4K junto com o ChatGPT e o Nim, essa conexão... um bom ponto de partida foi esse, abrimos o pacote e derramamos as granolas, mas upar isso, ser melhor, aprimorar."

Vale para TODA empresa. Ler nas etapas 5 (conceitos), 7 (imagens) e 8 (construção).

## 1. A regra
- **Cada site tem um efeito-assinatura novo, tirado da matéria do produto.** A matéria decide o verbo: o que cai, o que escorre, o que desliza, o que surge, o que se abre. Nunca o mesmo efeito do site anterior com outra foto.
- **O efeito tem de parecer filmado, não programado.** Se o print a 200% ou o vídeo da prévia parecer animação de código (peça chapada, queda em linha reta, sem sombra), ele volta.
- **Sempre mais alto que o último.** O `roteiro.md` traz a linha "efeito-assinatura: o que ele melhora em relação ao último site" (consulte `registro-de-projetos.md`). O ponto de partida é o derrame da WS; daqui para cima.
- **Sobre o produto real.** A matéria que se mexe sai da foto real do cliente (recorte) ou de uma imagem gerada A PARTIR da foto real, conferida contra a embalagem e marcada "imagem ilustrativa". O rótulo nunca é redesenhado pela IA.

## 2. A matéria decide o efeito
| Matéria | Verbo | Como fica realista |
|---|---|---|
| Grãos, pedaços, castanhas, cereais | derramar, quicar, assentar | física com peso por peça, 3 camadas de profundidade, sombra de contato, poeira fina ao pousar |
| Flocos, folhas, chips finos, pétalas | flutuar, planar | queda lenta em zigue-zague, giro em 3 eixos (a peça afina quando vira de lado) |
| Pó, açúcar, farinha, areia, café moído | escorrer, formar monte | milhares de grãos pequenos que escorrem como ampulheta e formam monte com ângulo de repouso |
| Líquido (bebida, iogurte, calda, óleo, perfume) | escorrer, respingar, encher | filme do Nim preso à rolagem; na troca de cor, a tela "enche" com uma onda com brilho de superfície |
| Gelo, lata, vidro gelado | suar, embaçar | gotas que nascem e escorrem com a rolagem; vapor frio |
| Quente (café, pizza, lanche) | fumegar, derreter | vapor em camadas sobre a foto, queijo esticando em filme do Nim |
| Tecido, roupa, papel | dobrar, deslizar | a peça entra deslizando com dobra; a próxima cobre a anterior como uma cortina do material |
| Metal, joia, eletrônico, carro | reluzir | o reflexo da luz acompanha o mouse ou a inclinação do celular sobre a foto real |
| Pedra, madeira | cortar, polir | o fio corta e a faixa de brilho pole (receita da Marbrasa) |
| Cosmético, creme | espalhar | a textura se espalha em espiral a partir do toque |

## 3. O que faz parecer de verdade (checklist do efeito)
1. **Profundidade:** pelo menos 3 camadas. As peças de perto são maiores, mais rápidas e um pouco desfocadas; as de longe, menores, lentas e mais escuras.
2. **Desfoque de movimento** proporcional à velocidade (a peça rápida estica na direção da queda).
3. **Sombra de contato** onde a peça pousa (letra, mesa, tigela), que encolhe e escurece quando ela chega perto.
4. **Luz coerente:** a sombra e o brilho vêm do mesmo lado da luz da foto real.
5. **Peso diferente por peça:** a castanha cai mais pesada que o floco; nada cai igual.
6. **Rotação com volume:** a peça gira e muda de lado; recorte chapado girando em 2D denuncia o código.
7. **Partículas de apoio:** poeira, migalha, gota ou vapor, em dose pequena.
8. **Fim parado e bonito:** tudo assenta e fica parado (nada em loop). Com movimento reduzido, a cena já aparece assentada.
9. **60 quadros por segundo no celular médio,** primeira tela em até 3 s no 4G; o efeito começa depois do produto já visível.
10. **Teste do 200% e do vídeo:** print ampliado e gravação de 10 s olhados antes de mostrar.

## 4. A conexão ChatGPT + Nim + código (em 4K)
Escolha a rota pelo que a matéria pede, nesta ordem:
1. **Código sobre recorte real** (zero crédito): grãos, pedaços, flocos, pó, reflexo, corte. Recorte da foto real em 4K; física em canvas.
2. **ChatGPT para as peças e os quadros:** quando o recorte da foto real não basta. O Pixel escreve o prompt completo, em inglês, e manda ao Lucas:
   - peças soltas sobre fundo liso (para recortar), com a mesma luz da foto do produto;
   - quadro inicial e quadro final da cena (o mesmo enquadramento), quando o efeito vai virar filme.
3. **Nim para a matéria em movimento** (líquido, vapor, respingo, queijo, tecido): vídeo de 5 a 8 s entre o quadro inicial e o final, câmera parada, fundo na cor da seção, sem texto na imagem. Propor o custo antes; nunca rodar sem o Lucas aprovar os créditos.
4. **Acabamento em 4K:** foto pelo `ampliar.py` (ou SeedVR2); vídeo pelo ampliador de vídeo do Nim quando houver crédito; depois `fatiar_video.sh` e a rolagem controla o quadro.
5. **Conferência:** forma, cor medida e rótulo contra a foto real. Se a forma mudou, refaz; se só a cor fugiu, corrige a cor com máscara. Marca "imagem ilustrativa".

## 5. Ideias que viraram padrão (mecânicas, por produto)
- **Pacote que derrama** (WS Naturais): o pacote aberto (foto do ChatGPT sobre a embalagem real) tomba e a matéria real pousa na palavra gigante. Próximo nível: profundidade, desfoque de movimento, sombra de contato, migalhas e o pacote inclinando com o mouse.
- **Cada produto com a sua matéria:** na página de cada produto, a primeira tela derrama a matéria DAQUELE produto, com a física dela (o floco plana, a chia quica miúda, o açúcar escorre como areia).
- **A cor que enche:** na troca de variante, a nova cor sobe pela tela como líquido, com a borda ondulada e um brilho de superfície, em vez de trocar de uma vez.
- **Produto que pega a luz:** na vitrine, a embalagem inclina em 3D e um reflexo atravessa conforme o mouse (no celular, com a inclinação do aparelho, só depois do toque de permissão).
- **Filme preso à rolagem:** a matéria cai na tigela (ou no copo, na xícara) e a rolagem é o relógio do filme.
