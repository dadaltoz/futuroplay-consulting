# WS Naturais · 11 ideias cinematográficas (aguardando a aprovação do Lucas)

Feito em 18/12/2026 com o módulo `direcao-cinematografica.md` (skill 2.4.0). Nada daqui entra no site sem aprovação.

O que fica como está: o herói com o pacote aberto, a janela com os nomes, a tigela, a fileira, as cores de cada aba e o resto do site.

Regras de todas as ideias:
- Só ingrediente que está no rótulo.
- Rótulo real composto por cima de tudo o que for gerado.
- Toda peça gerada sai marcada "imagem ilustrativa".
- Com movimento reduzido, aparece o quadro final parado.

Custos do Nim, conferidos no catálogo em 18/12 (Seedance 2):
- 75 créditos por segundo em 1080p;
- 160 créditos por segundo em 4K;
- o Seedance 2 Fast custa 25 créditos por segundo, em 720p.

O saldo hoje é de 3 créditos.

---

## 1. O derrame vira filme (herói 2.0)
- **Conceito:** o derrame que já existe, com acabamento de comercial.
- **O que a pessoa vê:** os pedaços caem em três profundidades:
  - os de perto, maiores e levemente desfocados;
  - os de longe, menores e mais escuros.

  Os pedaços rápidos esticam na direção da queda. Cada pedaço faz uma sombra na letra que escurece quando ele chega perto. Ao pousar, sobe uma poeirinha de aveia. O pacote inclina um pouco na direção do mouse, e uma faixa de luz atravessa o plástico.
- **Ativação:** ao abrir; um toque sacode; o mouse inclina.
- **Movimento:** queda com peso diferente por peça, quique curto e assentamento.
- **ChatGPT e Nim:** nada. Usa os recortes reais da janela da embalagem.
- **Implementação:** canvas atual (`derrame.js`):
  - 3 camadas;
  - desfoque por velocidade;
  - sombra de contato;
  - partículas;
  - inclinação com `transform` 3D e uma camada de brilho com a máscara do pacote.
- **Impacto:** a primeira tela deixa de parecer animação e passa a parecer filmagem em câmera lenta.
- **Complexidade:** média · 0 crédito.

## 2. A próxima granola derrama a anterior (fileira)
- **Conceito:** trocar de sabor é derramar o sabor.
- **O que a pessoa vê:** ao rolar de um sabor para o outro, o pacote que sai tomba de lado e os ingredientes do sabor novo atravessam a tela antes do pacote novo pousar. Exemplos, só do rótulo de cada um:
  - a Cacau traz os pedaços dela;
  - a Coco traz o coco.
- **Ativação:** a rolagem, nos dois sentidos.
- **Movimento:** um arco de pedaços que cruza a tela e some atrás do pacote novo.
- **ChatGPT e Nim:**
  - os recortes saem da janela real de cada embalagem;
  - onde a janela for pequena demais, um prompt do ChatGPT pede os ingredientes daquele rótulo, soltos sobre fundo liso, com a luz da foto.
- **Implementação:** o mesmo motor de física do herói, ligado ao progresso da fileira.
- **Impacto:** a escolha vira o momento mais divertido do site, e cada sabor "mostra o que tem dentro".
- **Complexidade:** alta · 0 crédito (ou fotos do ChatGPT).

## 3. A cor que enche como iogurte
- **Conceito:** o fundo não troca, ele é servido.
- **O que a pessoa vê:** na troca de sabor, a cor da embalagem nova sobe pela tela como um líquido. A borda ondula e tem um brilho de superfície, a onda balança e assenta.
- **Ativação:** a troca de sabor na fileira (combina com a ideia 2).
- **ChatGPT e Nim:** nada.
- **Implementação:** máscara em canvas com onda amortecida e uma faixa de brilho.
- **Impacto:** a troca de cor, que hoje é um corte, vira o gesto da marca.
- **Complexidade:** média · 0 crédito.

## 4. A vista explodida da Tradicional
- **Conceito:** a anatomia do produto, como no lançamento de um aparelho.
- **O que a pessoa vê:** no fim da janela:
  1. a frente do pacote se afasta para a frente;
  2. o bloco de granola sai flutuando;
  3. o bloco se separa nos ingredientes, que se alinham na ordem do rótulo, cada um com o nome.

  Rolando para cima, tudo volta para dentro.
- **Ativação:** a rolagem, presa por uma tela e meia.
- **Movimento:** separação em profundidade, com câmera recuando.
- **ChatGPT:**
  - o interior do pacote aberto sem a frente, a partir da foto real;
  - cada ingrediente do rótulo isolado em 4K sobre fundo liso #ECECEC, com a mesma luz (prompt pronto se aprovar).
- **Nim:** não precisa.
- **Implementação:** camadas em canvas com profundidade e desfoque; o rótulo real fica em cima.
- **Impacto:** é a prova ("veja o que tem dentro") com cara de campanha internacional.
- **Complexidade:** alta · 0 crédito, com fotos do ChatGPT.

## 5. O mergulho macro com troca de foco
- **Conceito:** a câmera entra na granola como uma lente macro de 100 mm.
- **O que a pessoa vê:** na janela, o zoom continua até a textura. O foco passa de um ingrediente a outro: a castanha nítida e o resto desfocado, depois a amêndoa. O nome acende no ingrediente em foco.
- **Ativação:** a rolagem.
- **ChatGPT:** uma foto macro 4K da Granola Tradicional, feita a partir da janela real (mesmos ingredientes e cor medida).
- **Nim (opcional):** um movimento lento de 5 s de câmera macro: 375 créditos em 1080p ou 800 em 4K.
- **Implementação:** a foto em 3 a 4 camadas recortadas, com desfoque que muda com a rolagem.
- **Impacto:** crocância e qualidade "de perto", sem uma palavra.
- **Complexidade:** média · 0 a 800 créditos.

## 6. A tigela que se completa
- **Conceito:** o café da manhã acontece na rolagem.
- **O que a pessoa vê:** a granola que cai na tigela vai assentando e o iogurte sobe por baixo. A rolagem controla o filme nos dois sentidos.
- **ChatGPT:** o quadro final (a mesma tigela, mesma câmera e mesma luz, com iogurte e a granola assentada), feito como edição da foto atual.
- **Nim:** 6 s entre o quadro atual e o final, com a câmera parada:
  - 450 créditos em 1080p;
  - 960 créditos em 4K.
- **Implementação:**
  - sequência de quadros em canvas presa à rolagem;
  - celular com metade dos quadros em 720 px;
  - carga do grosso para o fino.
- **Impacto:** a vontade de comer bate aqui, logo antes da escolha do sabor.
- **Complexidade:** média · 450 a 960 créditos.

## 7. Cada produto com a sua matéria (as 31 fichas)
- **Conceito:** cada página de produto abre com a física daquela matéria.
- **O que a pessoa vê:**
  - a chia quica miúda, em centenas de sementes;
  - o floco de aveia plana como folha;
  - o açúcar mascavo escorre como areia e forma um monte;
  - o chips de coco gira e cai devagar;
  - a castanha cai pesada.
- **Ativação:** ao abrir a ficha; um toque solta mais.
- **ChatGPT:**
  - os recortes saem da janela real de cada embalagem;
  - para as matérias miúdas (pó, semente), uma foto de textura do ChatGPT por produto, conferida contra a janela.
- **Implementação:** o motor do herói com quatro comportamentos: pesado, plana, quica miúdo e escorre.
- **Impacto:** 31 páginas que ninguém esquece, e o site inteiro sobe de nível, não só o Início.
- **Complexidade:** alta · 0 crédito (fotos do ChatGPT onde faltar).

## 8. A porção na medida do rótulo
- **Conceito:** o dado do rótulo vira cena.
- **O que a pessoa vê:** a granola enche uma xícara até 2/5, o contador anda até 40 g e o texto diz "a porção, como no rótulo".
- **Ativação:** a rolagem, ao lado da tabela nutricional.
- **Duas rotas:**
  - em código, com os recortes e uma xícara fotografada pelo ChatGPT: 0 crédito;
  - em filme do Nim de 5 s: 375 créditos em 1080p.
- **Impacto:** a ficha técnica deixa de ser tabela e vira prova.
- **Complexidade:** média.

## 9. A vitrine que pega a luz
- **Conceito:** o pacote na prateleira de uma loja de luxo.
- **O que a pessoa vê:** ao passar o mouse, o pacote inclina em 3D. Um reflexo atravessa o plástico, a janela do pacote "respira" (a granola de dentro se aproxima um pouco) e a sombra de contato acompanha.
- **Ativação:**
  - no computador, o mouse;
  - no celular, o toque, uma vez.
- **ChatGPT e Nim:** nada.
- **Implementação:** camada de brilho com a máscara de cada pacote, a janela recortada em camada própria e a sombra.
- **Impacto:** a aba Produtos ganha acabamento de e-commerce internacional.
- **Complexidade:** baixa a média · 0 crédito.

## 10. O pacote vira a página
- **Conceito:** sem corte entre a vitrine e a ficha.
- **O que a pessoa vê:** ao clicar num pacote, ele cresce e voa até a posição dele na ficha enquanto a página nova aparece em volta. O "voltar" faz o caminho inverso.
- **ChatGPT e Nim:** nada.
- **Implementação:** View Transitions entre páginas, com o mesmo nome de transição no pacote. Navegador sem suporte troca normal.
- **Impacto:** o site passa a parecer um aplicativo de marca.
- **Complexidade:** média · 0 crédito.

## 11. A receita que se monta
- **Conceito:** a receita como um comercial de 8 segundos.
- **O que a pessoa vê:** na receita "Açaí Proteico com Granola Zero Açúcar WS", o copo se monta em camadas na rolagem: o açaí, depois a granola caindo por cima.
- **ChatGPT:** os quadros inicial e final, a partir da foto real da receita no site antigo (mesma composição).
- **Nim:** 8 s entre os dois quadros:
  - 600 créditos em 1080p;
  - 1.280 créditos em 4K.
- **Implementação:** sequência de quadros presa à rolagem no topo da receita.
- **Impacto:** a aba Receitas, hoje a mais parada, ganha o seu momento.
- **Complexidade:** média.

---

## Silêncio planejado
Notícias e Contato continuam sem efeito. São abas de leitura e de ação, e o silêncio ali é o que faz as cenas das outras abas pesarem.

## Rota do Lucas: as cenas em quadros do ChatGPT (18/12)
O Lucas gera as cenas no ChatGPT, quadro a quadro, e o Pixel faz a edição final em 4K. Os passos:
1. Alinhar os quadros pelo produto.
2. Compor o rótulo real por cima.
3. Igualar a cor.
4. Ampliar com `ampliar.py`.
5. Ligar os quadros na rolagem com máscara do próprio movimento e os recortes reais em física por cima.

Com isso, as ideias 4, 5, 6, 8 e 11 saem **sem crédito do Nim**. Cada cena leva de 4 a 12 quadros, e os prompts vão numerados depois da aprovação. O que só o Nim faz bem (o iogurte subindo fluido) pode entrar depois, se houver recarga.

## Pacotes sugeridos
- **Já, sem crédito:** 1, 2, 3, 7, 9 e 10.
- **Com as fotos do ChatGPT (prompts prontos ao aprovar):** 4 e 5.
- **Com os quadros do ChatGPT (rota do Lucas):** 6, 8 e 11 também, a 0 crédito.
- **Se um dia houver crédito do Nim, para o movimento fluido:** 6, 8 e 11.
  - Em 1080p, os três juntos custam 450 + 375 + 600 = 1.425 créditos.
  - Em 4K, custam 960 + 800 + 1.280 = 3.040 créditos.
  - O saldo hoje é de 3 créditos: precisaria de recarga.
