# REALFORT SQUAD — Prompt completo + artefato de referência para o Claude Code

> **Claude Code, leia isto inteiro antes de escrever qualquer linha.**
> Este pacote tem duas coisas:
> 1. **O prompt**: tudo o que o Lucas quer, nos mínimos detalhes.
> 2. **O artefato pronto**: `referencia/painel_atual.html`, que já faz tudo isso e já foi aprovado visualmente.
>
> **Você não começa do zero. Você parte do artefato.** O código-fonte dele está em `src/modelo.html` e também, inteiro, no Anexo C deste documento.

---

## 0. Por que este documento existe

O Lucas já tentou pedir esta interface com um prompt solto. A IA levou muito tempo e o resultado ficou **totalmente errado**: ela tentou **desenhar os robôs e o escritório em código** (CSS, Canvas, 3D). Isso nunca fica igual à foto.

Aqui, o painel ficou **igual à foto em poucos minutos** porque o método foi outro:

> **A cena 3D é a própria imagem. A interface é código posicionado por cima, nas coordenadas exatas da foto. A animação é feita com pedaços da própria foto que se mexem poucos pixels, mais rostos de LED desenhados em SVG por cima dos visores.**

Se você seguir este método e o código do Anexo C, o resultado fica certo. Se inventar outro caminho, fica errado. **Não invente outro caminho.**

---

## 1. O que o Lucas quer, em uma frase

Um painel com cara de produto da Apple (vidro, macOS/visionOS), o **"Realfort Squad"**, mostrando o escritório do time de IA da Real Forte Consultoria. Ele é **idêntico** a `referencia/foto_original.png` e é **VIVO**:
- os robôs **digitam**;
- **têm expressões**;
- **ouvem música**;
- **olham uns para os outros**;
- quando a pessoa aperta o **microfone**, **todos param e olham para ela**.

### Os dois requisitos que não podem faltar nunca

1. **ELES DIGITAM.** Todo robô com teclado, laptop ou tablet trabalha o tempo todo, de forma visível:
   - as mãos batem nas teclas em rajadas;
   - a tela acende com linhas de texto aparecendo, com cursor piscando;
   - a Pixel desenha no tablet, e os traços coloridos aparecem na tela;
   - o Fix aperta parafuso com a chave inglesa;
   - o Sherlock investiga com a lupa;
   - o Report segura e ajeita o relatório.

   Quem olha o painel por 3 segundos vê gente trabalhando.
2. **ELES TÊM EXPRESSÕES.** Cada robô tem um rosto de LED no visor que:
   - pisca;
   - muda o olhar de lugar;
   - fica feliz, focado, curtindo a música, pensando, surpreso, desconfiado, comemorando, cansado ou dormindo;
   - reage a tudo o que acontece: recebeu tarefa, terminou relatório, mouse passou por cima, microfone apertado, ficou muito tempo parado.

   A expressão nunca congela: no mínimo uma piscada a cada 2–6 s e uma troca de olhar a cada 2–7 s.

**Estado atual:** tudo isso **já está implementado** no artefato de referência. Abra `referencia/painel_atual.html` no Chrome e veja por 30 segundos antes de mexer em qualquer coisa.

---

## 2. O método (a regra de ouro)

| Camada (de baixo para cima) | O que é | Arquivo ou código |
|---|---|---|
| 0. Fundo | a foto sem a interface pintada e com os **visores vazios** | `assets/cena_sem_olhos.jpg` |
| 1. Cabeças | 8 recortes da própria foto (cabeça + chapéu/boné/capacete + fones + óculos), com borda suave; giram em volta do pescoço | `PECAS.*_cabeca` |
| 1b. Rosto de LED | olhos e boca em SVG **dentro do grupo da cabeça** (o rosto acompanha a cabeça) | `ROSTOS`, `formaOlho`, `formaBoca` |
| 1c. Anéis dos fones | LED colorido pulsando na batida da música, também dentro da cabeça | `ATIVIDADE.*.fones` |
| 2. Mãos e objetos | recortes que se mexem: mãos que digitam, caneta, lupa, chave inglesa, papel | `PECAS.*_mao`, `_caneta`, `_lupa`, `_chave`, `_papel` |
| 3. Efeitos | texto nas telas, barras dos gráficos, traços no tablet, varredura dos hologramas, brilho no globo, reflexo na lupa, vapor do café, faíscas, notas musicais, "z" do cochilo, "…" do pensando, fio de luz do Atlas | `TELAS`, `barras`, `tracos`, `holo`, `vapor`, `notas`… |
| 4. Brilhos das mesas | luz laranja radial sobre a mesa ativa | `.brilho` |
| 5. Etiquetas | vidros com nome e função de cada agente + card do Report | `#etiquetas`, `#report` |
| 6. HUD | barra do Mac + relógio real, marca + cliente, pílula do Atlas, botões, "Pergunte ao Atlas" | fora do `.mundo` |
| 7. Painéis | gaveta lateral, busca (⌘K), menu do cliente, ajustes | fora do `.mundo` |

**Coordenadas:**
- **Tudo é em pixels da foto original (1586 × 992).**
- **No CSS:** a unidade é `--u = 100cqw / 1586`, e toda medida se escreve como `calc(var(--u) * N)`. O palco tem sempre a proporção 1586:992 e ocupa o maior tamanho possível da janela.
- **No SVG:** `<svg id="vivos" viewBox="0 0 1586 992">`. As coordenadas do SVG **são** as coordenadas da foto, então não se converte nada.

**Movimento da cena:**
- As camadas 0 a 5 ficam dentro de `.mundo`, que tem `scale(1.025)` e acompanha o mouse em até 1,1% (paralaxe).
- O HUD e os painéis ficam fora de `.mundo` e não se mexem.
- A barra de menu do Mac é uma **faixa separada** (`assets/menu.jpg`), para não andar com a paralaxe.

**Por que a animação não "rasga" a foto:**
- Cada peça recortada é a **mesma imagem, no mesmo lugar**. Na posição neutra ela é idêntica ao fundo.
- Como ela se mexe poucos pixels (cabeça até ~2°, mão até 1,6 px) e tem borda esfumaçada em elipse, ninguém percebe emenda.
- **Nunca aumente as amplitudes** além da tabela da seção 6.

---

## 3. O que vem no pacote

```
realfort-squad/
├── PROMPT_CLAUDE_CODE.md          ← este documento (o prompt)
├── referencia/
│   ├── foto_original.png          ← a imagem-alvo. O painel parado tem que parecer EXATAMENTE isto.
│   ├── painel_atual.html          ← O ARTEFATO PRONTO (abre direto no navegador, sem internet)
│   └── prints/                    ← prints do artefato em cada estado
│       ├── 01_painel_vivo.jpg
│       ├── 02_microfone_todos_olham.jpg
│       ├── 03_atlas_passa_tarefa_pixel.jpg
│       ├── 04_gaveta_agente.jpg
│       ├── 05_time_de_ia.jpg
│       ├── 06_busca.jpg
│       ├── 07_digitando_e_desenhando_sequencia.jpg   (3 quadros seguidos: Builder digitando, Pixel desenhando)
│       ├── 08_rostos_trabalhando_close.jpg
│       └── 09_rostos_trabalhando_close_2.jpg
├── src/
│   └── modelo.html                ← CÓDIGO-FONTE do artefato (as imagens entram por marcadores)
├── assets/
│   ├── cena_limpa.png/.jpg        ← foto sem a interface pintada (rostos originais ainda lá; use para comparar)
│   ├── cena_sem_olhos.png/.jpg    ← fundo oficial: sem interface e com visores vazios
│   ├── menu.jpg                   ← faixa da barra de menu do Mac
│   ├── logo_r.png                 ← o "R" laranja
│   ├── rostos/cab_*.jpg           ← avatares redondos dos 8 agentes
│   └── pecas/*.png                ← as 18 peças recortadas que se mexem (PNG com transparência)
├── dados/
│   ├── layout.json                ← coordenadas do HUD, das etiquetas, das mesas, dos pescoços e dos objetos
│   ├── rostos.json                ← olhos e boca de cada robô (medidos à mão com zoom 4×)
│   └── pecas.json                 ← caixa, pivô e PNG (base64) de cada peça
└── ferramentas/
    ├── limpar.py                  ← PASSO 1: tira a interface pintada da foto; recorta logo, menu e avatares
    ├── apagar_rostos.py           ← PASSO 2: apaga olhos e boca pintados (visor vazio)
    ├── rostos_dados.py            ← medidas dos rostos (usadas pelo passo 2)
    ├── pecas.py                   ← PASSO 3: recorta as peças que se mexem
    ├── montar.py                  ← PASSO 4: gera dist/index.html (um arquivo só, tudo embutido)
    └── prints.js                  ← tira os prints de conferência (Node + Playwright)
```

### Para reconstruir do zero (na raiz do pacote)

```
python3 ferramentas/limpar.py && python3 ferramentas/apagar_rostos.py && python3 ferramentas/pecas.py && python3 ferramentas/montar.py
node ferramentas/prints.js
```

- O resultado `dist/index.html` sai **idêntico, byte a byte,** ao `referencia/painel_atual.html`. Esse foi o teste usado.
- Dependências: Python 3 com `opencv-python` e `numpy`; Node com `playwright` (só para os prints).

### Para mudar o painel

1. Edite `src/modelo.html` (e, se for o caso, uma ferramenta).
2. Rode `montar.py` e depois `prints.js`.
3. Compare os prints com os anteriores.

---

## 4. Inventário da interface (HUD e etiquetas) — NÃO mudar posição nem estilo

| Elemento | Posição em px da foto (x, y, largura × altura) | Comportamento |
|---|---|---|
| Barra de menu do Mac | 0, 0, 1586×35 | faixa fixa; o relógio da direita é real ("Dom. 29 de nov.  00:27") e atualiza a cada 15 s |
| Marca + cliente | 28, 58, 478×58, raio 29 | logo R + "Realfort Squad" + seletor "Elson's Distribuidora ⌄", que abre um menu de vidro escuro (+ Novo cliente) |
| Pílula do Atlas | 623, 50, 355×76, raio 38 | vidro escuro com halo laranja; avatar + "Atlas" + 11 barras de onda (as 4 do meio laranja) + microfone |
| Setores | 1126, 58, 137×56 | gaveta com Marketing, Merchandising, Vendas, Logística e RH; o escolhido vira subtítulo do Report |
| Time de IA | 1271, 58, 154×56 | gaveta com a grade dos 8 agentes |
| Busca | 1434, 58, 56×56 | paleta central; também abre com ⌘K ou Ctrl+K |
| Ajustes | 1500, 58, 56×56 | chaves: Movimento da cena, Animações, Brilho nas mesas |
| Pergunte ao Atlas | 483, 890, 619×64, raio 32 | Enter manda o pedido; o Atlas escolhe o agente pelas palavras |
| Balão de resposta | 523, 790, largura 540 | aparece acima da barra com avatar, nome e texto |

| Agente | Função | Etiqueta (x, y, l, a) | Mesa (cx, cy, r) |
|---|---|---|---|
| Atlas | Coordenação | pintada na mesa (não é botão) | 805, 380, 150 |
| Builder | Construção | 358, 168, 149, 50 | 560, 270, 110 |
| Data | Análise de dados | 1095, 166, 165, 50 | 1045, 275, 110 |
| Pixel | Criação visual | 65, 334, 157, 50 | 300, 395, 115 |
| Sherlock | Investigação | 1382, 315, 146, 50 | 1300, 410, 120 |
| Scout | Pesquisa | 131, 567, 137, 50 | 330, 625, 120 |
| Fix | Execução | 1366, 567, 142, 50 | 1290, 630, 120 |
| Report | Relatórios | card 893, 610, 225, 136 | 765, 670, 120 |

### Estilo (não mude)

- **Vidro claro:** gradiente de branco 20% para 8%, `backdrop-filter: blur(22u) saturate(170%)`, borda de 1,2u em branco 30%, sombra `0 10u 30u rgba(20,10,5,.28)` e um fio de luz interno no topo.
- **Vidro escuro:** de `rgba(28,24,22,.86)` para `rgba(12,10,10,.92)`, blur 24u.
- **Laranja da marca:** `#ff7a1a`.
- **Fonte:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", "Segoe UI", system-ui`.
- **Formas:** pílulas totalmente arredondadas; cards com raio 20u; gaveta com raio 28u.

### Interações da interface

- **Hover** em etiqueta ou robô: a mesa acende.
- **Clique:** abre a gaveta com avatar, nome, função, status, "O que faz", "Agora", "Fila" e "Mandar tarefa".
- **Pergunte ao Atlas:** o Atlas roteia o pedido pelas palavras da lista `palavras` de cada agente, mostra a resposta no balão e a mesa do agente acende.
- **Card do Report:** anda de verdade até 100% e mostra "Relatório pronto" com um check verde.

---

## 5. Os robôs: o que cada um faz (✅ = pronto no artefato)

| Agente | Trabalho visível (loop) | Digita? | Música (cor do LED · BPM · % do tempo) | Expressões típicas | Olha para |
|---|---|---|---|---|---|
| **Atlas** | ✅ duas mãos batendo no teclado; ✅ texto subindo no holograma direito; ✅ varredura de luz nos dois hologramas | ✅ sim | ✅ #ff8a2a · 96 · 35% | feliz, foco, curtindo | laptop, hologramas, e quem recebeu tarefa |
| **Builder** | ✅ mão digitando; ✅ linhas de código aparecendo na tela do monitor, com cursor | ✅ sim | — (abafador) | foco, feliz | laptop, monitor |
| **Data** | ✅ mão digitando; ✅ barras dos dois monitores subindo e descendo; ✅ às vezes uma barra "pula" e ele fica surpreso | ✅ sim | ✅ #5aa8ff · 104 · 35% | foco, surpreso, curtindo | monitor esq. ↔ monitor dir. |
| **Pixel** | ✅ caneta riscando; ✅ traços coloridos (rosa, ciano, amarelo, verde, branco) aparecendo no tablet | ✅ desenha | ✅ #d65cff · 92 · **80%** | curtindo, feliz | tablet |
| **Sherlock** | ✅ lupa sobe, desce e balança; ✅ reflexo correndo na lente; ✅ mão no teclado com luz | ✅ sim | — | **desconfiado** (um olho apertado), feliz | lupa, teclado, mural |
| **Scout** | ✅ mão ajustando o binóculo; ✅ brilho passando pelo globo (sensação de giro) | ✅ (anotando) | ✅ #cfcfcf · 88 · 25% | feliz, curtindo | globo, binóculo |
| **Fix** | ✅ chave inglesa em catraca (vai devagar, volta rápido, 4 vezes e pausa); ✅ faíscas no fim do aperto | ✅ (consertando) | ✅ #c8ff3c · 110 · 40% | foco, feliz | chave, bancada |
| **Report** | ✅ segura e ajeita o papel; ✅ vapor saindo da caneca de café | ✅ (lendo e revisando) | ✅ #6fc3ff · 100 · 30% | foco, comemorando | papel, card do Report |

**Detalhes do trabalho (todos ✅):**
- **Digitação:** rajadas de 1,5–6 s com pausas de 0,6–3 s, a 7–11 teclas por segundo. Cada tecla desce a mão 1,6 px em 45 ms e sobe em 70 ms. Em 75% das vezes a mão alterna. No início da rajada há 45% de chance de o rosto ir para "foco".
- **Telas:** cada tecla cresce a linha atual em 1,5–3,5 px. Quando a linha enche, desce para a próxima; quando a tela enche, rola para cima. O cursor pisca a 1 Hz, e a tela ganha um brilho que acompanha a digitação.
- **Música:** liga e desliga sozinha (15–40 s ligada, 6–25 s desligada). A cabeça balança ±1,8° na batida e desce 0,9 px no tempo forte. O anel do fone pulsa. Notas musicais desenhadas (nunca emoji) saem do fone a cada 0,8–1,6 s e sobem 48 px girando.
- **Respiração:** todos, sempre, ±0,45° e ±0,5 px, cada um na sua fase.
- **Conversa entre vizinhos:** a cada 9 s pode acontecer de um par se olhar por 1,6 s, felizes. Os pares são Builder–Atlas, Data–Sherlock, Pixel–Scout, Fix–Report e Atlas–Report.
- **Pensando:** a cada 13 s um agente sorteado para de digitar por 2,6 s, olha para cima e aparecem "…" piscando acima dele.
- **Cochilo:** 90 s sem mexer o mouse nem o teclado → 2 ou 3 agentes (nunca o Atlas) dormem, com olhos "—", cabeça caída e "z" subindo. Ao mexer o mouse, acordam "surpresos" e depois ficam felizes.

---

## 6. Peças recortadas (`ferramentas/pecas.py` → `dados/pecas.json`)

Cada peça é um retângulo da foto com **alfa em elipse esfumaçada** (borda = 8% do menor lado; desfoque de 0,6 × a borda), recortado do **fundo sem olhos**, com um **pivô** (ponto de giro).

| Peça | Caixa (x0, y0, x1, y1) | Pivô | Movimento máximo |
|---|---|---|---|
| atlas_cabeca | 718, 270, 892, 404 | 805, 400 | ±2,3° · ±1,6 px · escala 1,02 (microfone) |
| builder_cabeca | 498, 174, 617, 287 | 562, 284 | idem |
| data_cabeca | 993, 192, 1102, 287 | 1045, 285 | idem |
| pixel_cabeca | 226, 310, 347, 414 | 300, 411 | idem |
| sherlock_cabeca | 1244, 298, 1380, 412 | 1300, 410 | idem |
| scout_cabeca | 254, 513, 400, 620 | 338, 617 | idem |
| fix_cabeca | 1226, 520, 1367, 630 | 1290, 628 | idem |
| report_cabeca | 698, 572, 830, 678 | 765, 676 | idem |
| atlas_mao_dir / atlas_mao_esq | 804, 428, 852, 470 / 718, 400, 774, 442 | 840, 440 / 760, 410 | 1,6 px por tecla + 0,6° |
| builder_mao | 542, 292, 582, 324 | 570, 300 | idem |
| data_mao | 1050, 286, 1082, 320 | 1066, 292 | idem |
| sherlock_mao | 1264, 436, 1302, 464 | 1290, 444 | idem |
| scout_mao | 322, 626, 364, 664 | 330, 640 | idem |
| pixel_caneta | 283, 398, 327, 447 | 300, 440 | trajetória 2,2 × 1,6 px |
| sherlock_lupa | 1194, 344, 1254, 430 | 1238, 418 | ±2,8 px vertical, ±2,5° |
| fix_chave | 1214, 602, 1264, 682 | 1246, 658 | ±12° (catraca) |
| report_papel | 733, 648, 868, 742 | 800, 735 | ±0,9° · ±0,6 px |

### Para criar uma peça nova

1. Ache a caixa com zoom: gere um recorte 4× com grade de 10 px, como foi feito para medir os rostos.
2. Adicione a peça em `PECAS` no `ferramentas/pecas.py`.
3. Rode `pecas.py` e depois `montar.py`.
4. No `src/modelo.html`, crie a peça com `peca("nome", cMaos)` e anime em `quadro()` mudando `.rot`, `.dx`, `.dy` e `.esc`, chamando `posar()` em seguida.
5. **Teste da emenda:** na posição neutra o print tem que ser igual ao de antes. Mexendo, não pode aparecer duplicado na borda. Se aparecer, diminua a amplitude ou aumente a caixa.

---

## 7. Rostos de LED — expressões (✅ pronto)

- **Onde ficam:** os olhos e a boca originais foram apagados do fundo (`apagar_rostos.py`). Cada robô ganhou olho esquerdo, olho direito e boca em SVG, nas medidas de `dados/rostos.json`.
- **Estrutura:** `g.olhar > g(posição) > g.pisca > path.halo + path`.
  - O **halo** é o brilho do LED: um traço 3,2× mais largo com 28% de opacidade. Não use filtro SVG, porque pesa muito quando a cabeça se mexe.
  - Cor do olho `#7fd3ff` (halo `#49b8ff`); cor da boca `#e98a4a` (halo `#ff9a50`).
- **Toda troca de expressão acontece dentro de uma piscada** (`scaleY .08` em 160 ms). O desenho troca no meio da piscada, então nunca há salto.
- **Olhar:** o grupo `g.olhar` recebe `translate()` com transição de 450 ms. O alcance é `max(2,2; 0,28 × largura do olho)`.
  - "Para você": dx = 0 e dy = −0,55 × alcance (a câmera está no alto).
  - Para um ponto (x, y) da foto: vetor normalizado vezes o alcance; o eixo y usa 80%.

### Catálogo de expressões (função `formaOlho` / `formaBoca`)

`w = largura/2`, `h = altura/2`.

| Expressão | Olho | Boca | Quando |
|---|---|---|---|
| feliz | arco "∩" alto (o da foto) | sorriso | padrão |
| foco | arco "∩" mais baixo (olho apertado) | reta | digitando em rajada |
| curtindo | "∪" (olhos fechados sorrindo) | sorriso largo | música |
| atento | oval **cheia** | sorriso largo | **microfone** (olhando para você) |
| surpreso | oval vazada grande | "o" | barra do Data pulou, acordou do cochilo |
| comemorando | "∩" 25% maior + pulinho de 2,2 px | sorriso largo | recebeu tarefa, relatório pronto |
| desconfiado | esquerdo em "foco", direito em "feliz" | sorriso | Sherlock (40% das vezes) |
| pensando | oval pequena cheia lá em cima | reta | modo "pensando" + "…" |
| cansado | "∪" | reta | raro (8%) entre rajadas |
| dormindo | linha "—" baixa | "o" pequeno | cochilo + "z" |

**Piscar:** cada robô tem seu intervalo, sorteado entre 2,2 e 6,4 s (3–7 s quando está ouvindo você). Em 15% das vezes, pisca duas vezes. Não pisca em "dormindo", "surpreso" nem "curtindo".

---

## 8. COREOGRAFIA DO MICROFONE — "todos olham para mim" (✅ pronto · é a cena mais importante)

Vale para os dois microfones: o da pílula do Atlas e o da barra "Pergunte ao Atlas". Veja o print `02_microfone_todos_olham.jpg`.

### Ao apertar

1. A pílula do Atlas fica "ouvindo": botão laranja com halo e ondas animando. O balão mostra "Pode falar. Estou ouvindo…".
2. **Onda a partir do Atlas:** cada robô começa com atraso = distância (em px da foto) entre o rosto dele e o do Atlas × 0,35 ms. O mais distante começa em cerca de 200 ms.
3. Cada robô, quando chega a vez dele:
   - **para tudo**: a rajada e a música acabam, e as notas que já estão no ar terminam o voo;
   - **pisca e troca para "atento"**;
   - **olha para você**;
   - a **cabeça vai para a pose de atenção**: rotação perto de 0°, sobe 1,6 px e escala 1,02, com suavização 0,16 por quadro (dá um leve passar do ponto).
4. As mesas ficam com brilho fraco (`.brilho.fraco`, 45%).
5. **Enquanto ouve:** continuam piscando (mais devagar) e a cabeça inclina ±1,1° bem devagar, como quem escuta. Ninguém volta a trabalhar e nenhum sorteio muda olhar ou expressão.

### Ao soltar (clique de novo)

1. Onda inversa (metade do atraso): a expressão vira "feliz", como quem diz "entendido".
2. Depois de 900 ms, cada um volta a olhar a própria mesa; depois de 0,9–1,6 s, volta a digitar.

**Movimento reduzido** (`prefers-reduced-motion` ou a chave "Animações" desligada): fica só a troca de expressão e o olhar.

---

## 9. Outras coreografias (✅ prontas)

- **Atlas passa tarefa** (Enter no "Pergunte ao Atlas"):
  1. 0 ms: o Atlas olha para o agente com cara de "foco".
  2. 0–600 ms: um **fio de luz laranja** curvo sai da mesa do Atlas e chega à mesa do agente.
  3. 450 ms: o agente olha para o Atlas, **comemora** com um pulinho e a etiqueta acende.
  4. 2,2 s: ele volta para a mesa em "foco" e digita **forte por 8 s** (30% mais rápido).
- **Relatório pronto:** o Report olha para você e comemora com um pulinho. O Atlas e o Fix olham para ele por 1,2 s.
- **Mouse sobre a mesa:** aquele robô olha para o cursor e fica feliz. Quando o mouse sai, ele volta à rotina.
- **Cochilo:** seção 5.

---

## 10. Desempenho e acessibilidade

- **Um único `requestAnimationFrame`** (`quadro()`) move tudo. Os relógios da rotina são timestamps comparados no próprio laço.
- **O DOM só é tocado se o valor mudou:**
  - `posar()` guarda o último transform;
  - `attr()` guarda o último valor de cada atributo.
- **Nada de filtro SVG em coisa que se mexe todo quadro.** O brilho do LED é um traço largo e transparente. O único filtro (`#luz`) fica no fio do Atlas, que aparece 1 vez por tarefa.
- **Aba escondida:** o laço não desenha.
- **Medição:**
  - no Chrome sem placa de vídeo (headless), o painel roda a ~30–40 fps;
  - num notebook normal com aceleração, a meta é **60 fps**. Confira no painel Performance do DevTools por 30 s.
  - Se cair, a ordem de corte é: notas musicais → vapor → varredura dos hologramas. **Nunca corte rosto nem digitação.**
- **Acessibilidade:**
  - `prefers-reduced-motion` e a chave "Animações" desligam paralaxe, balanço, digitação e efeitos; ficam piscadas e expressões;
  - botões com `aria-label`;
  - Esc fecha tudo.

---

## 11. Regras de código (do Lucas — obrigatórias)

1. **Arquivo único** `dist/index.html`, gerado por `ferramentas/montar.py`. Abre sem internet, sem biblioteca externa e sem fonte remota.
2. **Comentários e nomes em português**, legíveis: `olharPara`, `expressao`, `rajadaAte`, `posar`, `quadro`. Nada de truque obscuro.
3. **Dados no topo**, um item por linha, cada um comentado: `AGENTES`, `ROSTOS`, `ATIVIDADE`, `TELAS`, `PECAS`. Mudar cor, BPM, posição ou palavras do roteamento é editar uma linha.
4. **Sem login, cadastro, banco de dados ou servidor.** O estado é em memória (recarregou, zera a fila).
5. **Não mexa** na posição do HUD, das etiquetas, dos rostos ou das peças sem comparar com `foto_original.png` sobreposta a 50%.

---

## 12. O que NÃO fazer (foi isso que deu errado antes)

- ❌ Redesenhar os robôs, o escritório ou a cena em CSS, Canvas, Three.js ou SVG. **A cena é a foto.**
- ❌ "Melhorar" o visual: trocar cores, fonte, layout, estilo cartoon, neon, gradientes roxos.
- ❌ Animação grande: cabeça girando mais de 4°, mão andando mais de 3 px, objeto "voando". Rasga a foto.
- ❌ Tudo sincronizado (todos piscando juntos, digitando no mesmo ritmo), fora a coreografia do microfone.
- ❌ Emoji para notas, "z", "…" ou confete. É tudo SVG desenhado.
- ❌ Robô parado mais de 8 s sem nem piscar.
- ❌ Filtro SVG pesado em elemento que se mexe todo quadro.
- ❌ Quebrar qualquer item das seções 4, 8 e 9.

---

## 13. O que você (Claude Code) deve fazer agora

**Se o Lucas te deu uma tarefa específica junto com este pacote** (por exemplo, "coloque isto no meu projeto", "transforme em app de desktop", "troque o cliente", "adicione um agente"): faça a tarefa **partindo de `src/modelo.html`** e respeitando todas as seções acima. Ao terminar, rode o montar e os prints e confira os critérios da seção 15.

**Se ele só te mandou o pacote**, a tarefa padrão é **polir** o que já está pronto, nesta ordem:
1. Rode o pipeline (seção 3) e confirme que `dist/index.html` sai igual a `referencia/painel_atual.html`.
2. Abra no Chrome com aceleração e meça os fps (seção 10).
3. **Ajuste fino dos rostos:**
   - compare cada olho com `assets/cena_limpa.png` (que ainda tem os olhos originais) com zoom 4×; erro máximo de 1 px;
   - no Atlas e na Pixel ainda sobra um resto fraco da boca original: amplie a máscara da boca em `apagar_rostos.py`, só dentro do visor.
4. **Telas que faltam:**
   - "texto" na tela do monitor do Sherlock e do laptop do Data, se forem visíveis (confira com zoom; o laptop do Data está de costas);
   - nos laptops de costas, use só um reflexo de luz na mesa à frente, no ritmo das teclas.
5. **Report:** virar a página a cada 12–20 s (`scaleX` 1 → −1 no eixo da borda esquerda, em 600 ms) e um gole de café: a mão leva a caneca para perto do rosto, o que exige recortar a mão e a caneca juntas, e aparece um vapor maior.
6. **Scout:** girar o globo de verdade, com `clipPath` circular e a faixa de continentes recortada, duplicada e andando na horizontal (1 volta a cada 14 s).
7. **Voz opcional:** se o navegador tiver `SpeechRecognition`, preencha a barra "Pergunte ao Atlas" com o que for falado e envie ao soltar o microfone. Se não tiver, mantenha só o visual.
8. **Easter egg:** 3 cliques rápidos no mesmo robô → olhos de coração por 1,5 s.

---

## 14. Como conferir se ficou igual (método)

1. **Parado:** print a 1586×992 com `deviceScaleFactor: 2`, comparado com `referencia/foto_original.png` sobreposta a 50% (num editor de imagem ou com OpenCV `addWeighted`). Etiquetas, botões e robôs têm que coincidir.
2. **Vivo:** grave 10 s (Playwright `recordVideo`). Em qualquer trecho de 3 s, conte quantos robôs mexem as mãos ou as telas: **no mínimo 5**.
3. **Microfone:** grave do clique até 1,5 s depois. Todos têm que estar olhando para a câmera, com olhos cheios, em **até 0,7 s**.
4. **Console:** zero erros. **Largura:** sem rolagem lateral em 1280, 1440, 1586 e 1920.

---

## 15. Critérios de aceite (checklist do Lucas)

- [ ] Parado, parece **exatamente** a foto `foto_original.png`.
- [ ] Em 3 s dá para ver pelo menos **5 robôs digitando ou trabalhando** (mãos, telas, caneta, chave, lupa).
- [ ] Os 8 **piscam** em momentos diferentes e **trocam de expressão** sozinhos.
- [ ] **Builder:** linhas de código aparecendo no monitor, com cursor.
- [ ] **Pixel:** traços coloridos aparecendo no tablet, com a caneta mexendo.
- [ ] **Data:** barras dos gráficos subindo e descendo.
- [ ] Pelo menos 2 robôs **curtindo música** na maior parte do tempo (cabeça no ritmo, anel do fone pulsando, notas subindo).
- [ ] **Microfone:** todos param e **olham para a câmera**, em onda a partir do Atlas, em até 0,7 s. Soltando, voltam ao trabalho em até 1,5 s.
- [ ] **"quero uma arte para o post"** no Pergunte ao Atlas: o Atlas olha para a Pixel, o fio de luz vai até ela, ela comemora e desenha mais rápido.
- [ ] **Mouse sobre um robô:** ele olha para o mouse.
- [ ] **90 s sem mexer:** alguém cochila; mexendo, acorda assustado.
- [ ] Com **Animações desligada:** só piscadas e expressões.
- [ ] Zero erros no console; 60 fps em máquina normal.

---

## Anexo A — `dados/rostos.json` (resumo)

| Agente | Olho esq. (cx, cy, l, a) | Olho dir. | Boca |
|---|---|---|---|
| atlas | 784, 346, 24, 14 | 828, 346, 24, 14 | 804, 364, 18, 7 |
| builder | 560, 240, 13, 10 | 586, 238, 13, 10 | 573, 252, 10, 5 |
| data | 1024, 245, 14, 13 | 1052, 246, 14, 13 | 1037, 259, 10, 5 |
| pixel | 295, 376, 13, 10 | 322, 371, 13, 10 | 309, 385, 10, 5 |
| sherlock | 1277, 369, 13, 11 | 1304, 378, 13, 11 | 1286, 386, 11, 5 |
| scout | 334, 585, 14, 11 | 360, 579, 13, 11 | 348, 594, 10, 5 |
| fix | 1261, 586, 12, 11 | 1289, 593, 13, 11 | 1275, 602, 11, 5 |
| report | 761, 638, 12, 12 | 796, 635, 12, 12 | 778, 654, 10, 5 |

## Anexo B — Prompt curto (para colar no Claude Code junto com a pasta)

```
Abra a pasta realfort-squad e leia PROMPT_CLAUDE_CODE.md inteiro antes de qualquer coisa.
O painel já está pronto em referencia/painel_atual.html (fonte em src/modelo.html): parta dele, não recomece.
Método obrigatório: a cena é a foto; a interface é código por cima nas coordenadas da foto (1586x992);
a animação usa pedaços da própria foto que se mexem poucos pixels + rostos de LED em SVG.
Os robôs têm que DIGITAR e ter EXPRESSÕES o tempo todo, ouvir música, e todos olham para mim quando aperto o microfone.
Tarefa: [escreva aqui o que você quer agora — ou deixe "siga a seção 13"].
Ao terminar: rode ferramentas/montar.py e ferramentas/prints.js e confira a seção 15.
```

## Anexo C — O ARTEFATO: código-fonte completo de `src/modelo.html`

O painel inteiro, exatamente como está. As imagens entram pelos marcadores `__CENA__`, `__MENU__`, `__LOGO__`, `__AV_atlas__`, `__AVATARES__` e `__PECAS__`, que o `ferramentas/montar.py` substitui. A versão montada, com tudo embutido, é `referencia/painel_atual.html`.

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Realfort Squad</title>
<style>
/* ============================================================
   REALFORT SQUAD — painel
   Como esta página é montada:
   1) a cena 3D é uma imagem (o escritório com os robôs), sem nenhum botão desenhado;
   2) toda a interface (vidro, botões, etiquetas, barra do Atlas) é código, posicionada
      em cima da imagem usando as coordenadas em pixels da foto original (1586 x 992).
   A unidade --u vale "1 pixel da foto" no tamanho atual da tela, então tudo escala junto.
   ============================================================ */
:root { color-scheme: dark; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; background: #0d0b0a; overflow: hidden; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "Segoe UI", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; color: #fff;
  display: grid; place-items: center;
}
button, input { font: inherit; color: inherit; }
button { background: none; border: 0; cursor: pointer; }

/* Palco: sempre na proporção da foto, o maior possível na janela */
.palco {
  position: relative; width: min(100vw, calc(100vh * 1586 / 992)); aspect-ratio: 1586 / 992;
  container-type: inline-size; overflow: hidden; border-radius: calc(100cqw / 1586 * 0);
}
.palco * { --u: calc(100cqw / 1586); }
.palco { --u: calc(100cqw / 1586); }

/* Mundo = cena + etiquetas presas aos robôs. Mexe de leve com o mouse (profundidade). */
.mundo { position: absolute; inset: 0; transform: scale(1.025); transition: transform .9s cubic-bezier(.2,.8,.2,1); will-change: transform; }
.rostos { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.rostos .olhar { transition: transform .45s cubic-bezier(.3,.7,.2,1); }
.rostos .olho { fill: none; stroke: #7fd3ff; stroke-linecap: round; }
.rostos .olho.cheio { fill: #8fdcff; }
.rostos .halo { opacity: .28; stroke: #49b8ff; }
.rostos .boca.halo { opacity: .2; stroke: #ff9a50; }
.rostos .boca { fill: none; stroke: #e98a4a; stroke-linecap: round; opacity: .75; }
.rostos .boca.cheio { fill: #e98a4a; }
.rostos .pisca { transform-box: fill-box; transform-origin: center; }
.rostos .pisca.on { animation: pisca .16s ease-in-out; }
@keyframes pisca { 50% { transform: scaleY(.08); } }
.rostos image { image-rendering: auto; }
.rostos .somaluz { mix-blend-mode: screen; }
.rostos .zz { fill: #d7efff; font-weight: 700; font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; }
.rostos .tela { mix-blend-mode: screen; }
.cena { position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; -webkit-user-drag: none; }

/* ---------- vidro (o "material" da Apple) ---------- */
.vidro {
  background: linear-gradient(180deg, rgba(255,255,255,.20), rgba(255,255,255,.08));
  -webkit-backdrop-filter: blur(calc(var(--u) * 22)) saturate(170%); backdrop-filter: blur(calc(var(--u) * 22)) saturate(170%);
  border: calc(var(--u) * 1.2) solid rgba(255,255,255,.30);
  box-shadow: 0 calc(var(--u) * 10) calc(var(--u) * 30) rgba(20,10,5,.28), inset 0 calc(var(--u) * 1) 0 rgba(255,255,255,.35);
}
.vidro-escuro {
  background: linear-gradient(180deg, rgba(28,24,22,.86), rgba(12,10,10,.92));
  -webkit-backdrop-filter: blur(calc(var(--u) * 24)) saturate(160%); backdrop-filter: blur(calc(var(--u) * 24)) saturate(160%);
  border: calc(var(--u) * 1.2) solid rgba(255,255,255,.12);
  box-shadow: 0 calc(var(--u) * 12) calc(var(--u) * 34) rgba(0,0,0,.45);
}
.abs { position: absolute; }

/* ---------- barra de menu (relógio de verdade por cima da foto) ---------- */
.barra-menu { left: 0; top: 0; width: 100%; height: calc(var(--u) * 35); display: block; pointer-events: none; }
.relogio { left: calc(var(--u) * 1388); top: calc(var(--u) * 4); width: calc(var(--u) * 178); height: calc(var(--u) * 26);
  display: flex; align-items: center; justify-content: flex-end; font-size: calc(var(--u) * 15.5); font-weight: 500; letter-spacing: .01em;
  color: rgba(255,255,255,.95); text-shadow: 0 0 calc(var(--u)*2) rgba(0,0,0,.25); white-space: nowrap; gap: calc(var(--u) * 14); }

/* ---------- topo: marca + cliente ---------- */
.marca { left: calc(var(--u) * 28); top: calc(var(--u) * 58); width: calc(var(--u) * 478); height: calc(var(--u) * 58);
  border-radius: calc(var(--u) * 29); display: flex; align-items: center; padding: 0 calc(var(--u) * 8) 0 calc(var(--u) * 22); gap: calc(var(--u) * 12); }
.marca img { width: calc(var(--u) * 40); height: calc(var(--u) * 40); border-radius: 50%; }
.marca b { font-size: calc(var(--u) * 20); font-weight: 600; letter-spacing: -.01em; margin-right: auto; white-space: nowrap; }
.cliente { height: calc(var(--u) * 46); width: calc(var(--u) * 234); border-radius: calc(var(--u) * 23); display: flex; align-items: center;
  justify-content: space-between; padding: 0 calc(var(--u) * 16) 0 calc(var(--u) * 19); font-size: calc(var(--u) * 17);
  background: rgba(255,255,255,.12); border: calc(var(--u) * 1) solid rgba(255,255,255,.18); transition: background .2s; }
.cliente:hover { background: rgba(255,255,255,.2); }
.cliente svg { width: calc(var(--u) * 18); transition: transform .25s; }
.cliente[aria-expanded="true"] svg { transform: rotate(180deg); }

/* ---------- Atlas (pílula central) ---------- */
.atlas { left: calc(var(--u) * 623); top: calc(var(--u) * 50); width: calc(var(--u) * 355); height: calc(var(--u) * 76);
  border-radius: calc(var(--u) * 38); display: flex; align-items: center; padding: 0 calc(var(--u) * 12) 0 calc(var(--u) * 14); gap: calc(var(--u) * 14);
  box-shadow: 0 0 0 calc(var(--u) * 1.5) rgba(255,140,50,.55), 0 0 calc(var(--u) * 26) rgba(255,120,30,.45), 0 calc(var(--u)*12) calc(var(--u)*30) rgba(0,0,0,.4); }
.atlas .rosto { width: calc(var(--u) * 58); height: calc(var(--u) * 58); border-radius: 50%; object-fit: cover; }
.atlas b { font-size: calc(var(--u) * 24); font-weight: 600; letter-spacing: -.01em; }
.onda { display: flex; align-items: center; gap: calc(var(--u) * 3.4); height: calc(var(--u) * 34); margin-left: auto; }
.onda i { display: block; width: calc(var(--u) * 3.4); border-radius: 9px; background: rgba(255,255,255,.45); height: 30%;
  transition: height .18s; }
.onda i.q { background: linear-gradient(180deg, #ffb25c, #ff7a1a); }
.atlas.falando .onda i, .atlas.ouvindo .onda i { animation: onda 0.9s ease-in-out infinite; }
@keyframes onda { 0%,100% { transform: scaleY(.55); } 50% { transform: scaleY(1.15); } }
.mic { width: calc(var(--u) * 54); height: calc(var(--u) * 54); border-radius: 50%; display: grid; place-items: center;
  background: rgba(255,255,255,.08); border: calc(var(--u) * 1) solid rgba(255,255,255,.12); transition: background .2s, box-shadow .2s; }
.mic svg { width: calc(var(--u) * 24); }
.mic:hover { background: rgba(255,255,255,.16); }
.atlas.ouvindo .mic { background: #ff7a1a; box-shadow: 0 0 0 calc(var(--u)*6) rgba(255,122,26,.25); }

/* ---------- botões da direita ---------- */
.botao { top: calc(var(--u) * 58); height: calc(var(--u) * 56); border-radius: calc(var(--u) * 28); display: flex; align-items: center; justify-content: center;
  gap: calc(var(--u) * 10); font-size: calc(var(--u) * 17.5); font-weight: 500; transition: background .2s, transform .2s; white-space: nowrap; }
.botao:hover { background: linear-gradient(180deg, rgba(255,255,255,.3), rgba(255,255,255,.14)); }
.botao:active { transform: scale(.97); }
.botao svg { width: calc(var(--u) * 23); }
.b-setores { left: calc(var(--u) * 1126); width: calc(var(--u) * 137); }
.b-time { left: calc(var(--u) * 1271); width: calc(var(--u) * 154); }
.b-busca { left: calc(var(--u) * 1434); width: calc(var(--u) * 56); }
.b-ajustes { left: calc(var(--u) * 1500); width: calc(var(--u) * 56); }

/* ---------- etiquetas dos agentes ---------- */
.etq { height: calc(var(--u) * 50); border-radius: calc(var(--u) * 25); display: flex; align-items: center; gap: calc(var(--u) * 12);
  padding: 0 calc(var(--u) * 18) 0 calc(var(--u) * 16); text-align: left; transition: transform .25s, box-shadow .25s, background .25s; }
.etq svg { width: calc(var(--u) * 28); height: calc(var(--u) * 28); flex: none; }
.etq b { display: block; font-size: calc(var(--u) * 17); font-weight: 600; line-height: 1.1; }
.etq small { display: block; font-size: calc(var(--u) * 12.5); opacity: .85; line-height: 1.25; white-space: nowrap; }
.etq:hover, .etq.aceso { transform: translateY(calc(var(--u) * -2)); background: linear-gradient(180deg, rgba(255,255,255,.32), rgba(255,255,255,.14)); }
.etq.aceso { box-shadow: 0 0 0 calc(var(--u)*1.5) rgba(255,160,80,.7), 0 0 calc(var(--u)*24) rgba(255,130,40,.55); }

/* brilho em cima da mesa do agente (hover, clique ou quando o Atlas passa a tarefa) */
.brilho { position: absolute; border-radius: 50%; pointer-events: none; opacity: 0; transition: opacity .35s;
  background: radial-gradient(closest-side, rgba(255,170,90,.38), rgba(255,140,50,.14) 60%, transparent);
  mix-blend-mode: screen; }
.brilho.on { opacity: 1; animation: pulsa 1.8s ease-in-out infinite; }
.brilho.fraco { opacity: .45; }
@keyframes pulsa { 50% { transform: scale(1.06); } }
.alvo { position: absolute; border-radius: 50%; cursor: pointer; }

/* ---------- card do Report ---------- */
.report { left: calc(var(--u) * 893); top: calc(var(--u) * 610); width: calc(var(--u) * 225); height: calc(var(--u) * 136);
  border-radius: calc(var(--u) * 20); padding: calc(var(--u) * 14) calc(var(--u) * 18); text-align: left; transition: transform .25s; }
.report:hover { transform: translateY(calc(var(--u) * -2)); }
.report b { font-size: calc(var(--u) * 17); font-weight: 600; }
.report .linha { display: flex; gap: calc(var(--u) * 12); align-items: flex-start; margin-top: calc(var(--u) * 16); }
.report .linha div { min-width: 0; }
.report .t1 { font-size: calc(var(--u) * 15); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.report .t2 { font-size: calc(var(--u) * 12.5); opacity: .85; margin-top: calc(var(--u) * 4); white-space: nowrap; }
.giro { width: calc(var(--u) * 26); height: calc(var(--u) * 26); flex: none; margin-top: calc(var(--u) * 2); animation: gira 1.1s linear infinite; }
.report.pronto .giro { animation: none; }
@keyframes gira { to { transform: rotate(360deg); } }
.barra { display: flex; align-items: center; gap: calc(var(--u) * 10); margin-top: calc(var(--u) * 14); font-size: calc(var(--u) * 13); }
.barra span { flex: 1; height: calc(var(--u) * 7); border-radius: 9px; background: rgba(255,255,255,.18); overflow: hidden; }
.barra span i { display: block; height: 100%; width: 72%; border-radius: 9px; background: linear-gradient(90deg, #dfe8ff, #fff);
  box-shadow: 0 0 calc(var(--u)*8) rgba(190,210,255,.9); transition: width .6s ease; }

/* ---------- Pergunte ao Atlas ---------- */
.pergunte { left: calc(var(--u) * 483); top: calc(var(--u) * 890); width: calc(var(--u) * 619); height: calc(var(--u) * 64);
  border-radius: calc(var(--u) * 32); display: flex; align-items: center; padding: 0 calc(var(--u) * 8) 0 calc(var(--u) * 26); gap: calc(var(--u) * 14); }
.pergunte > svg { width: calc(var(--u) * 26); flex: none; }
.pergunte input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; font-size: calc(var(--u) * 19.5); }
.pergunte input::placeholder { color: rgba(255,255,255,.88); }
.pergunte .mic { width: calc(var(--u) * 46); height: calc(var(--u) * 46); background: rgba(255,255,255,.18); }
.pergunte:focus-within { box-shadow: 0 0 0 calc(var(--u)*2) rgba(255,160,80,.6), 0 calc(var(--u)*10) calc(var(--u)*30) rgba(20,10,5,.3); }

/* resposta do Atlas (balão acima da barra) */
.resposta { left: calc(var(--u) * 523); top: calc(var(--u) * 790); width: calc(var(--u) * 540); min-height: calc(var(--u) * 84);
  border-radius: calc(var(--u) * 22); padding: calc(var(--u) * 14) calc(var(--u) * 18); display: flex; gap: calc(var(--u) * 14); align-items: center;
  opacity: 0; transform: translateY(calc(var(--u) * 14)) scale(.98); pointer-events: none; transition: opacity .35s, transform .45s cubic-bezier(.2,.9,.2,1.1); }
.resposta.on { opacity: 1; transform: none; pointer-events: auto; }
.resposta img { width: calc(var(--u) * 50); height: calc(var(--u) * 50); border-radius: 50%; object-fit: cover; flex: none; }
.resposta small { display: block; font-size: calc(var(--u) * 12.5); opacity: .7; margin-bottom: calc(var(--u) * 3); }
.resposta p { font-size: calc(var(--u) * 16); line-height: 1.35; }
.resposta p b { color: #ffc48a; font-weight: 600; }

/* ---------- painéis (gaveta da direita, popovers, paleta de busca) ---------- */
.veu { position: absolute; inset: 0; background: rgba(10,6,4,.18); opacity: 0; pointer-events: none; transition: opacity .3s; }
.veu.on { opacity: 1; pointer-events: auto; }
.gaveta { right: calc(var(--u) * 28); top: calc(var(--u) * 132); max-height: calc(var(--u) * 830); width: calc(var(--u) * 400);
  border-radius: calc(var(--u) * 28); padding: calc(var(--u) * 24); overflow: auto; transform: translateX(calc(var(--u) * 440)); opacity: 0;
  transition: transform .5s cubic-bezier(.2,.9,.2,1), opacity .3s; scrollbar-width: none; }
.gaveta.on { transform: none; opacity: 1; }
.gaveta .fechar { position: absolute; right: calc(var(--u) * 16); top: calc(var(--u) * 16); width: calc(var(--u) * 34); height: calc(var(--u) * 34);
  border-radius: 50%; background: rgba(255,255,255,.14); display: grid; place-items: center; }
.gaveta .fechar svg { width: calc(var(--u) * 14); }
.cab { display: flex; align-items: center; gap: calc(var(--u) * 16); margin-bottom: calc(var(--u) * 20); }
.cab img { width: calc(var(--u) * 76); height: calc(var(--u) * 76); border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 calc(var(--u)*2) rgba(255,255,255,.35); }
.cab h2 { font-size: calc(var(--u) * 26); font-weight: 650; letter-spacing: -.02em; }
.cab p { font-size: calc(var(--u) * 14); opacity: .8; }
.status { display: inline-flex; align-items: center; gap: calc(var(--u) * 7); margin-top: calc(var(--u) * 6); font-size: calc(var(--u) * 12.5);
  padding: calc(var(--u) * 4) calc(var(--u) * 10); border-radius: 99px; background: rgba(255,255,255,.12); }
.status i { width: calc(var(--u) * 8); height: calc(var(--u) * 8); border-radius: 50%; background: #5fe08a; box-shadow: 0 0 calc(var(--u)*6) #5fe08a; }
.status.ocupado i { background: #ffb04a; box-shadow: 0 0 calc(var(--u)*6) #ffb04a; }
.bloco { background: rgba(255,255,255,.08); border: calc(var(--u)*1) solid rgba(255,255,255,.10); border-radius: calc(var(--u) * 18);
  padding: calc(var(--u) * 14) calc(var(--u) * 16); margin-top: calc(var(--u) * 12); }
.bloco h3 { font-size: calc(var(--u) * 12); font-weight: 600; text-transform: uppercase; letter-spacing: .06em; opacity: .6; margin-bottom: calc(var(--u) * 8); }
.bloco p, .bloco li { font-size: calc(var(--u) * 15); line-height: 1.4; }
.bloco ul { list-style: none; display: grid; gap: calc(var(--u) * 8); }
.bloco li { display: flex; gap: calc(var(--u) * 10); align-items: baseline; }
.bloco li::before { content: ""; width: calc(var(--u) * 6); height: calc(var(--u) * 6); border-radius: 50%; background: #ff9a3c; flex: none; transform: translateY(calc(var(--u) * -2)); }
.vazio { opacity: .6; font-size: calc(var(--u) * 14); }
.mandar { display: flex; gap: calc(var(--u) * 8); margin-top: calc(var(--u) * 10); }
.mandar input { flex: 1; min-width: 0; height: calc(var(--u) * 44); border-radius: calc(var(--u) * 22); border: calc(var(--u)*1) solid rgba(255,255,255,.2);
  background: rgba(0,0,0,.18); padding: 0 calc(var(--u) * 16); font-size: calc(var(--u) * 15); outline: 0; }
.mandar input:focus { border-color: rgba(255,160,80,.8); }
.mandar button { height: calc(var(--u) * 44); padding: 0 calc(var(--u) * 18); border-radius: calc(var(--u) * 22); background: #ff7a1a; font-weight: 600;
  font-size: calc(var(--u) * 15); }
.grade { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--u) * 10); }
.grade button { display: flex; align-items: center; gap: calc(var(--u) * 10); padding: calc(var(--u) * 10); border-radius: calc(var(--u) * 16);
  background: rgba(255,255,255,.08); border: calc(var(--u)*1) solid rgba(255,255,255,.1); text-align: left; transition: background .2s; }
.grade button:hover { background: rgba(255,255,255,.18); }
.grade img { width: calc(var(--u) * 44); height: calc(var(--u) * 44); border-radius: 50%; object-fit: cover; }
.grade b { display: block; font-size: calc(var(--u) * 15); font-weight: 600; }
.grade small { font-size: calc(var(--u) * 12); opacity: .75; }
.lista button { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: calc(var(--u) * 13) calc(var(--u) * 16);
  border-radius: calc(var(--u) * 14); font-size: calc(var(--u) * 16); transition: background .2s; }
.lista button:hover { background: rgba(255,255,255,.12); }
.lista button[aria-pressed="true"] { background: rgba(255,122,26,.28); box-shadow: inset 0 0 0 calc(var(--u)*1) rgba(255,160,80,.6); }
.lista button svg { width: calc(var(--u) * 16); opacity: 0; }
.lista button[aria-pressed="true"] svg { opacity: 1; }

.menu-cliente { left: calc(var(--u) * 262); top: calc(var(--u) * 124); width: calc(var(--u) * 260); border-radius: calc(var(--u) * 18); padding: calc(var(--u) * 6);
  opacity: 0; transform: translateY(calc(var(--u) * -8)); pointer-events: none; transition: opacity .2s, transform .25s; }
.menu-cliente.on { opacity: 1; transform: none; pointer-events: auto; }
.menu-cliente .lista button { font-size: calc(var(--u) * 15); padding: calc(var(--u) * 10) calc(var(--u) * 14); }
.menu-cliente .novo { opacity: .7; }

.ajustes { right: calc(var(--u) * 30); top: calc(var(--u) * 124); width: calc(var(--u) * 290); border-radius: calc(var(--u) * 20); padding: calc(var(--u) * 10);
  opacity: 0; transform: translateY(calc(var(--u) * -8)); pointer-events: none; transition: opacity .2s, transform .25s; }
.ajustes.on { opacity: 1; transform: none; pointer-events: auto; }
.chave { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: calc(var(--u) * 12) calc(var(--u) * 12); font-size: calc(var(--u) * 15.5); }
.chave span { width: calc(var(--u) * 46); height: calc(var(--u) * 28); border-radius: 99px; background: rgba(255,255,255,.25); position: relative; transition: background .2s; }
.chave span::after { content: ""; position: absolute; top: calc(var(--u) * 3); left: calc(var(--u) * 3); width: calc(var(--u) * 22); height: calc(var(--u) * 22);
  border-radius: 50%; background: #fff; transition: transform .25s; box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.chave[aria-checked="true"] span { background: #34c759; }
.chave[aria-checked="true"] span::after { transform: translateX(calc(var(--u) * 18)); }

.paleta { left: 50%; top: calc(var(--u) * 190); width: calc(var(--u) * 560); margin-left: calc(var(--u) * -280); border-radius: calc(var(--u) * 24);
  padding: calc(var(--u) * 10); opacity: 0; transform: scale(.97); pointer-events: none; transition: opacity .2s, transform .25s; }
.paleta.on { opacity: 1; transform: none; pointer-events: auto; }
.paleta input { width: 100%; height: calc(var(--u) * 54); background: none; border: 0; outline: 0; font-size: calc(var(--u) * 20); padding: 0 calc(var(--u) * 14);
  border-bottom: calc(var(--u)*1) solid rgba(255,255,255,.14); }
.paleta .lista { max-height: calc(var(--u) * 360); overflow: auto; padding-top: calc(var(--u) * 6); }
.paleta .lista button { justify-content: flex-start; gap: calc(var(--u) * 12); }
.paleta .lista img { width: calc(var(--u) * 34); height: calc(var(--u) * 34); border-radius: 50%; object-fit: cover; }
.paleta .lista small { margin-left: auto; opacity: .6; font-size: calc(var(--u) * 13); }
kbd { font-family: inherit; font-size: .8em; opacity: .7; border: 1px solid rgba(255,255,255,.3); border-radius: 5px; padding: 0 .35em; }

.oculto { display: none !important; }
body.parado * { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) { .mundo { transition: none; } .onda i, .giro, .brilho.on { animation: none !important; } }
</style>
</head>
<body>
<div class="palco" id="palco">

  <!-- MUNDO: cena 3D + etiquetas presas a cada mesa -->
  <div class="mundo" id="mundo">
    <img class="cena" alt="Escritório do Realfort Squad com oito agentes de IA em suas mesas" src="__CENA__">
    <!-- VIDA: cabeças, mãos e objetos recortados da foto + rostos de LED + efeitos. Coordenadas = pixels da foto.
         Os visores da foto de fundo estão vazios; olhos e boca são desenhados aqui. -->
    <svg class="rostos" id="vivos" viewBox="0 0 1586 992" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="luz" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="led" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="b1"/>
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.7" result="b2"/>
          <feMerge><feMergeNode in="b1"/><feMergeNode in="b1"/><feMergeNode in="b2"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
    </svg>
    <div id="brilhos"></div>
    <div id="alvos"></div>
    <div id="etiquetas"></div>

    <button class="abs report vidro" id="report" data-agente="report" aria-label="Report, relatórios">
      <b>Report</b>
      <div class="linha">
        <svg class="giro" viewBox="0 0 24 24" aria-hidden="true" id="giro">
          <g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 2v4" opacity="1"/><path d="M19.07 4.93l-2.83 2.83" opacity=".9"/><path d="M22 12h-4" opacity=".8"/><path d="M19.07 19.07l-2.83-2.83" opacity=".65"/><path d="M12 22v-4" opacity=".5"/><path d="M4.93 19.07l2.83-2.83" opacity=".38"/><path d="M2 12h4" opacity=".28"/><path d="M4.93 4.93l2.83 2.83" opacity=".18"/></g>
        </svg>
        <div><div class="t1" id="repT1">Gerando relatório...</div><div class="t2" id="repT2">Marketing – Nov/26</div></div>
      </div>
      <div class="barra"><span><i id="repBarra"></i></span><em id="repPct" style="font-style:normal">72%</em></div>
    </button>
  </div>

  <!-- HUD: fica parado enquanto o mundo se mexe -->
  <!-- barra de menu do Mac: faixa fixa (não acompanha o movimento da cena) + relógio de verdade -->
  <img class="abs barra-menu" src="__MENU__" alt="">
  <div class="abs relogio" id="relogio" aria-live="off"></div>

  <div class="abs marca vidro">
    <img src="__LOGO__" alt="">
    <b>Realfort Squad</b>
    <button class="cliente" id="btCliente" aria-haspopup="true" aria-expanded="false">
      <span id="nomeCliente">Elson's Distribuidora</span>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7.5l5 5 5-5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>

  <div class="abs atlas vidro-escuro" id="atlas">
    <img class="rosto" src="__AV_atlas__" alt="">
    <b>Atlas</b>
    <div class="onda" id="onda" aria-hidden="true"></div>
    <button class="mic" id="micAtlas" aria-label="Falar com o Atlas">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" stroke="#fff" stroke-width="1.8"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
  </div>

  <button class="abs botao vidro b-setores" id="btSetores">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="3" stroke="#fff" stroke-width="1.7"/><circle cx="16.5" cy="8" r="3" stroke="#fff" stroke-width="1.7"/><path d="M2.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M13.5 14.6c.9-.2 1.9-.2 3-.2 2.7 0 4.9 1.6 5.5 4.6" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>
    Setores
  </button>
  <button class="abs botao vidro b-time" id="btTime">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="4" width="7" height="6" rx="2" stroke="#fff" stroke-width="1.7"/><circle cx="17" cy="7" r="2.8" stroke="#fff" stroke-width="1.7"/><path d="M3 20c.4-3.3 2.2-5.5 4-5.5s3.6 2.2 4 5.5M13 20c.4-3.3 2.2-5.5 4-5.5s3.6 2.2 4 5.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>
    Time de IA
  </button>
  <button class="abs botao vidro b-busca" id="btBusca" aria-label="Buscar (Ctrl ou ⌘ + K)">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="#fff" stroke-width="1.9"/><path d="M15.5 15.5L20 20" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></svg>
  </button>
  <button class="abs botao vidro b-ajustes" id="btAjustes" aria-label="Ajustes">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="1.7"/><path d="M12 2.8l1.6 2.3 2.7-.7.6 2.7 2.6 1-.9 2.6 1.9 2-1.9 2 .9 2.6-2.6 1-.6 2.7-2.7-.7L12 21.2l-1.6-2.3-2.7.7-.6-2.7-2.6-1 .9-2.6-1.9-2 1.9-2-.9-2.6 2.6-1 .6-2.7 2.7.7z" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
  </button>

  <div class="abs resposta vidro-escuro" id="resposta" role="status" aria-live="polite">
    <img id="respAv" src="__AV_atlas__" alt="">
    <div><small id="respQuem">Atlas · Coordenação</small><p id="respTxt"></p></div>
  </div>

  <form class="abs pergunte vidro" id="formPergunta" autocomplete="off">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2.5c.5 3.8 1.9 5.9 6 6.6-4.1.7-5.5 2.8-6 6.6-.5-3.8-1.9-5.9-6-6.6 4.1-.7 5.5-2.8 6-6.6z" fill="#fff"/><path d="M18.5 13c.3 2 .9 3 3 3.3-2.1.3-2.7 1.3-3 3.3-.3-2-.9-3-3-3.3 2.1-.3 2.7-1.3 3-3.3z" fill="#fff" opacity=".85"/></svg>
    <input id="pergunta" placeholder="Pergunte ao Atlas..." aria-label="Pergunte ao Atlas">
    <button type="button" class="mic" id="micPergunta" aria-label="Ditar">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" stroke="#fff" stroke-width="1.8"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
  </form>

  <!-- camadas de cima -->
  <div class="veu" id="veu"></div>
  <div class="abs menu-cliente vidro-escuro" id="menuCliente" role="menu">
    <div class="lista">
      <button aria-pressed="true" data-cliente="Elson's Distribuidora">Elson's Distribuidora <svg viewBox="0 0 20 20" fill="none"><path d="M4 10.5l4 4 8-9" stroke="#ff9a3c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="novo" data-cliente="">+ Novo cliente</button>
    </div>
  </div>
  <div class="abs ajustes vidro-escuro" id="painelAjustes">
    <button class="chave" role="switch" aria-checked="true" id="chMov">Movimento da cena <span></span></button>
    <button class="chave" role="switch" aria-checked="true" id="chAnim">Animações <span></span></button>
    <button class="chave" role="switch" aria-checked="true" id="chBrilho">Brilho nas mesas <span></span></button>
  </div>
  <div class="abs paleta vidro-escuro" id="paleta">
    <input id="busca" placeholder="Buscar agente ou setor…" aria-label="Buscar agente ou setor">
    <div class="lista" id="resBusca"></div>
  </div>
  <aside class="abs gaveta vidro-escuro" id="gaveta" aria-live="polite">
    <button class="fechar" id="fechar" aria-label="Fechar"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></button>
    <div id="conteudo"></div>
  </aside>
</div>

<script>
/* ============================================================
   DADOS DO TIME — aqui se muda nome, função e posição de cada agente.
   x, y, l, a = posição e tamanho da ETIQUETA em pixels da foto original.
   cx, cy, r  = centro e raio da MESA (brilho e área de clique sobre o robô).
   palavras   = o que, escrito na pergunta, faz o Atlas passar a tarefa para ele.
   ============================================================ */
var AGENTES = [
  { id: "atlas", nome: "Atlas", funcao: "Coordenação", cx: 805, cy: 380, r: 150, faz: "Recebe todo pedido, entende o que é e passa para o agente certo. Acompanha até a entrega.", palavras: [] },
  { id: "builder", nome: "Builder", funcao: "Construção", x: 358, y: 168, l: 149, a: 50, cx: 560, cy: 270, r: 110, icone: "martelo",
    faz: "Monta ferramentas, planilhas automáticas e apps para os setores.", palavras: ["constru", "app", "ferramenta", "planilha", "automat", "sistema", "tela"] },
  { id: "data", nome: "Data", funcao: "Análise de dados", x: 1095, y: 166, l: 165, a: 50, cx: 1045, cy: 275, r: 110, icone: "grafico",
    faz: "Lê as bases que os setores exportam e transforma em número, gráfico e indicador.", palavras: ["dado", "número", "numero", "gráfico", "grafico", "indicador", "venda", "base", "análise", "analise"] },
  { id: "pixel", nome: "Pixel", funcao: "Criação visual", x: 65, y: 334, l: 157, a: 50, cx: 300, cy: 395, r: 115, icone: "paleta",
    faz: "Cria artes, posts, apresentações e identidade visual.", palavras: ["arte", "design", "visual", "post", "logo", "imagem", "banner", "slide", "apresenta"] },
  { id: "sherlock", nome: "Sherlock", funcao: "Investigação", x: 1382, y: 315, l: 146, a: 50, cx: 1300, cy: 410, r: 120, icone: "lupa",
    faz: "Descobre a causa de um problema: por que caiu, onde trava, quem está fora do padrão.", palavras: ["investig", "por que", "porque", "causa", "motivo", "descobr", "caiu", "problema"] },
  { id: "scout", nome: "Scout", funcao: "Pesquisa", x: 131, y: 567, l: 137, a: 50, cx: 330, cy: 625, r: 120, icone: "bussola",
    faz: "Pesquisa mercado, concorrentes, fornecedores e referências fora da empresa.", palavras: ["pesquis", "mercado", "concorr", "referência", "referencia", "procura", "busca"] },
  { id: "fix", nome: "Fix", funcao: "Execução", x: 1366, y: 567, l: 142, a: 50, cx: 1290, cy: 630, r: 120, icone: "chave",
    faz: "Executa e corrige: ajusta o que quebrou e coloca no ar.", palavras: ["erro", "bug", "consert", "corrig", "quebr", "execut", "ajust", "arrum"] },
  { id: "report", nome: "Report", funcao: "Relatórios", cx: 765, cy: 670, r: 120,
    faz: "Junta o trabalho do time e entrega o relatório do setor no fim do período.", palavras: ["relatório", "relatorio", "resumo", "fechamento", "report"] }
];
var SETORES = ["Marketing", "Merchandising", "Vendas", "Logística", "RH"];
var AVATAR = { /* rostos recortados da própria cena */ __AVATARES__ };

var ICONES = {
  martelo: '<svg viewBox="0 0 28 28" fill="none"><path d="M5 23l9.5-9.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M12.5 7.5l4-3c1.5-1 3.6-.5 4.6.6l2.4 2.6-2.2 2-1.4-1.2-2 2 2.6 2.6-2.2 2.2-6-6z" fill="#fff"/></svg>',
  grafico: '<svg viewBox="0 0 28 28" fill="none"><path d="M4 4v20h20" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M9 19v-5M13 19V9M17 19v-7M21 19V6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  paleta: '<svg viewBox="0 0 28 28"><path d="M14 3.5C8 3.5 3.5 7.8 3.5 13.3c0 5.2 4.2 9.6 9.4 9.6 1.6 0 2.4-1 2.4-2.1 0-1.4-1.2-1.8-1.2-3 0-1.1.9-1.9 2.1-1.9h2.7c3.3 0 5.6-2.2 5.6-5.3C24.5 6.9 19.9 3.5 14 3.5z" fill="#b46ce8"/><circle cx="9" cy="12" r="1.9" fill="#ffd23f"/><circle cx="12.5" cy="8" r="1.9" fill="#4fd1ff"/><circle cx="17.5" cy="8.3" r="1.9" fill="#ff6fae"/><circle cx="20.3" cy="12.3" r="1.7" fill="#7cf29a"/></svg>',
  lupa: '<svg viewBox="0 0 28 28" fill="none"><circle cx="12" cy="12" r="7.5" stroke="#fff" stroke-width="2.4"/><path d="M17.6 17.6L24 24" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  bussola: '<svg viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10.5" stroke="#ffb34d" stroke-width="2.2"/><path d="M18.5 9.5l-2.7 6.3-6.3 2.7 2.7-6.3z" fill="#ffb34d"/></svg>',
  chave: '<svg viewBox="0 0 28 28" fill="none"><path d="M21.8 5.2a5.5 5.5 0 00-7 6.9L5 21.9a2 2 0 002.8 2.8l9.8-9.8a5.5 5.5 0 006.9-7l-3.3 3.3-2.9-.6-.6-2.9z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'
};

/* ---------- utilitários ---------- */
var $ = function (s) { return document.querySelector(s); };
var U = 1;   // 1 pixel da foto = U pixels na tela (recalculado no redimensionar)
function px(v) { return "calc(var(--u) * " + v + ")"; }
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function acha(id) { return AGENTES.filter(function (a) { return a.id === id; })[0]; }
var estado = { setor: "Marketing", fila: {}, aberto: null };   // tudo em memória: recarregou, zera

/* ---------- monta etiquetas, alvos e brilhos ---------- */
AGENTES.forEach(function (a) {
  var b = document.createElement("div"); b.className = "brilho"; b.id = "br_" + a.id;
  b.style.cssText = "left:" + px(a.cx - a.r) + ";top:" + px(a.cy - a.r * .8) + ";width:" + px(a.r * 2) + ";height:" + px(a.r * 1.6);
  $("#brilhos").appendChild(b);
  var t = document.createElement("div"); t.className = "alvo"; t.dataset.agente = a.id; t.title = a.nome + " — " + a.funcao;
  t.style.cssText = "left:" + px(a.cx - a.r * .62) + ";top:" + px(a.cy - a.r * .62) + ";width:" + px(a.r * 1.24) + ";height:" + px(a.r * 1.1);
  $("#alvos").appendChild(t);
  if (a.x == null) return;
  var e = document.createElement("button"); e.className = "abs etq vidro"; e.dataset.agente = a.id; e.id = "et_" + a.id;
  e.style.cssText = "left:" + px(a.x) + ";top:" + px(a.y) + ";width:" + px(a.l);
  e.innerHTML = ICONES[a.icone] + "<span><b>" + esc(a.nome) + "</b><small>" + esc(a.funcao) + "</small></span>";
  $("#etiquetas").appendChild(e);
});
// onda do Atlas: barras cinza nas pontas, laranja no meio
(function () {
  var alt = [26, 38, 50, 62, 80, 100, 88, 70, 54, 40, 30];
  $("#onda").innerHTML = alt.map(function (h, i) {
    return '<i class="' + (i >= 4 && i <= 7 ? "q" : "") + '" style="height:' + h + '%;animation-delay:' + (i * 0.07).toFixed(2) + 's"></i>';
  }).join("");
})();

/* ---------- hover e clique nos agentes ---------- */
function acender(id, on) {
  var b = $("#br_" + id); if (b) b.classList.toggle("on", on && $("#chBrilho").getAttribute("aria-checked") === "true");
  var e = $("#et_" + id); if (e) e.classList.toggle("aceso", on);
}
document.addEventListener("mouseover", function (ev) { var el = ev.target.closest("[data-agente]"); if (el && !estado.aberto) acender(el.dataset.agente, true); });
document.addEventListener("mouseout", function (ev) { var el = ev.target.closest("[data-agente]"); if (el && estado.aberto !== el.dataset.agente) acender(el.dataset.agente, false); });
document.addEventListener("click", function (ev) {
  var el = ev.target.closest("[data-agente]"); if (el) abrirAgente(el.dataset.agente);
});

/* ---------- gaveta ---------- */
function abrirGaveta(html) { $("#conteudo").innerHTML = html; $("#gaveta").classList.add("on"); $("#veu").classList.add("on"); }
function fecharTudo() {
  $("#gaveta").classList.remove("on"); $("#veu").classList.remove("on"); $("#paleta").classList.remove("on");
  $("#menuCliente").classList.remove("on"); $("#painelAjustes").classList.remove("on"); $("#btCliente").setAttribute("aria-expanded", "false");
  if (estado.aberto) acender(estado.aberto, false); estado.aberto = null;
}
$("#veu").addEventListener("click", fecharTudo); $("#fechar").addEventListener("click", fecharTudo);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") fecharTudo();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrirBusca(); }
});

function abrirAgente(id) {
  var a = acha(id); if (!a) return;
  if (estado.aberto) acender(estado.aberto, false);
  estado.aberto = id; acender(id, true);
  var fila = estado.fila[id] || [], ocupado = id === "report" ? !relatorio.pronto : fila.length > 0;
  var agora = id === "report" ? (relatorio.pronto ? "Relatório pronto · " + esc(estado.setor) + " – Nov/26" : "Gerando relatório · " + esc(estado.setor) + " – Nov/26 · " + Math.round(relatorio.pct) + "%")
            : fila.length ? esc(fila[0]) : "";
  abrirGaveta(
    '<div class="cab"><img src="' + AVATAR[id] + '" alt=""><div><h2>' + esc(a.nome) + '</h2><p>' + esc(a.funcao) + '</p>' +
      '<span class="status' + (ocupado ? " ocupado" : "") + '"><i></i>' + (ocupado ? "Trabalhando" : "Disponível") + '</span></div></div>' +
    '<div class="bloco"><h3>O que faz</h3><p>' + esc(a.faz) + '</p></div>' +
    '<div class="bloco"><h3>Agora</h3>' + (agora ? "<p>" + agora + "</p>" : '<p class="vazio">Nada em andamento. Mande uma tarefa abaixo.</p>') + '</div>' +
    '<div class="bloco"><h3>Fila</h3>' + (fila.length > 1 ? "<ul>" + fila.slice(1).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : '<p class="vazio">Fila vazia.</p>') + '</div>' +
    '<form class="mandar" id="formMandar"><input id="tarefa" placeholder="Mandar tarefa para ' + esc(a.nome) + '…" aria-label="Tarefa"><button>Mandar</button></form>'
  );
  $("#formMandar").addEventListener("submit", function (e) {
    e.preventDefault(); var t = $("#tarefa").value.trim(); if (!t) return;
    (estado.fila[id] = estado.fila[id] || []).push(t); abrirAgente(id);
  });
}

/* ---------- Setores, Time de IA, cliente, ajustes, busca ---------- */
$("#btSetores").addEventListener("click", function () {
  abrirGaveta('<div class="cab"><div><h2>Setores</h2><p>' + esc($("#nomeCliente").textContent) + '</p></div></div><div class="bloco lista">' +
    SETORES.map(function (s) { return '<button data-setor="' + esc(s) + '" aria-pressed="' + (s === estado.setor) + '">' + esc(s) +
      ' <svg viewBox="0 0 20 20" fill="none"><path d="M4 10.5l4 4 8-9" stroke="#ff9a3c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'; }).join("") + '</div>');
  document.querySelectorAll("[data-setor]").forEach(function (b) {
    b.addEventListener("click", function () { estado.setor = b.dataset.setor; $("#repT2").textContent = estado.setor + " – Nov/26"; $("#btSetores").click(); });
  });
});
$("#btTime").addEventListener("click", function () {
  abrirGaveta('<div class="cab"><div><h2>Time de IA</h2><p>' + AGENTES.length + ' agentes</p></div></div><div class="grade">' +
    AGENTES.map(function (a) { return '<button data-agente="' + a.id + '"><img src="' + AVATAR[a.id] + '" alt=""><span><b>' + esc(a.nome) + '</b><small>' + esc(a.funcao) + '</small></span></button>'; }).join("") + '</div>');
});
$("#btCliente").addEventListener("click", function (e) {
  e.stopPropagation(); var m = $("#menuCliente"), on = !m.classList.contains("on");
  fecharTudo(); m.classList.toggle("on", on); $("#btCliente").setAttribute("aria-expanded", String(on)); if (on) $("#veu").classList.add("on");
});
$("#menuCliente").addEventListener("click", function (e) {
  var b = e.target.closest("[data-cliente]"); if (!b) return;
  if (b.dataset.cliente) $("#nomeCliente").textContent = b.dataset.cliente;
  else falar("atlas", "Para incluir um cliente novo, me diga o nome e os setores dele aqui embaixo.");
  fecharTudo();
});
$("#btAjustes").addEventListener("click", function (e) {
  e.stopPropagation(); var p = $("#painelAjustes"), on = !p.classList.contains("on"); fecharTudo(); p.classList.toggle("on", on); if (on) $("#veu").classList.add("on");
});
document.querySelectorAll(".chave").forEach(function (c) {
  c.addEventListener("click", function () {
    var on = c.getAttribute("aria-checked") !== "true"; c.setAttribute("aria-checked", String(on));
    if (c.id === "chAnim") document.body.classList.toggle("parado", !on);
    if (c.id === "chMov" && !on) $("#mundo").style.transform = "scale(1.025)";
  });
});
function abrirBusca() { fecharTudo(); $("#paleta").classList.add("on"); $("#veu").classList.add("on"); $("#busca").value = ""; listarBusca(""); setTimeout(function () { $("#busca").focus(); }, 30); }
$("#btBusca").addEventListener("click", abrirBusca);
function semAcento(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function listarBusca(q) {
  q = semAcento(q);
  var itens = AGENTES.filter(function (a) { return semAcento(a.nome + " " + a.funcao).indexOf(q) >= 0; }).map(function (a) {
    return '<button data-ir="a:' + a.id + '"><img src="' + AVATAR[a.id] + '" alt="">' + esc(a.nome) + '<small>' + esc(a.funcao) + '</small></button>'; })
    .concat(SETORES.filter(function (s) { return semAcento(s).indexOf(q) >= 0; }).map(function (s) {
    return '<button data-ir="s:' + esc(s) + '">' + esc(s) + '<small>Setor</small></button>'; }));
  $("#resBusca").innerHTML = itens.join("") || '<p class="vazio" style="padding:12px 14px">Nada encontrado.</p>';
}
$("#busca").addEventListener("input", function () { listarBusca(this.value); });
$("#busca").addEventListener("keydown", function (e) { if (e.key === "Enter") { var b = $("#resBusca [data-ir]"); if (b) b.click(); } });
$("#resBusca").addEventListener("click", function (e) {
  var b = e.target.closest("[data-ir]"); if (!b) return; var v = b.dataset.ir;
  fecharTudo();
  if (v[0] === "a") abrirAgente(v.slice(2)); else { estado.setor = v.slice(2); $("#repT2").textContent = estado.setor + " – Nov/26"; $("#btSetores").click(); }
});

/* ---------- Atlas: recebe a pergunta e passa para o agente certo ---------- */
var timerFala;
function falar(id, html) {
  var a = acha(id);
  $("#respAv").src = AVATAR[id]; $("#respQuem").textContent = a.nome + " · " + a.funcao; $("#respTxt").innerHTML = html;
  $("#resposta").classList.add("on"); $("#atlas").classList.add("falando");
  clearTimeout(timerFala);
  timerFala = setTimeout(function () { $("#atlas").classList.remove("falando"); }, 2400);
  setTimeout(function () { if (Date.now() - ultimaFala > 7800) $("#resposta").classList.remove("on"); }, 8000);
  ultimaFala = Date.now();
}
var ultimaFala = 0;
function quemFaz(texto) {
  var t = texto.toLowerCase(), melhor = null, pontos = 0;
  AGENTES.forEach(function (a) {
    var p = a.palavras.filter(function (w) { return t.indexOf(w) >= 0; }).length;
    if (p > pontos) { pontos = p; melhor = a; }
  });
  return melhor;
}
$("#formPergunta").addEventListener("submit", function (e) {
  e.preventDefault(); var t = $("#pergunta").value.trim(); if (!t) return;
  $("#pergunta").value = "";
  var a = quemFaz(t);
  AGENTES.forEach(function (x) { acender(x.id, false); });
  if (!a) { falar("atlas", "Entendi. Vou organizar isso e distribuir para o time. Se quiser direto com alguém, toque no agente."); acender("atlas", true); setTimeout(function () { acender("atlas", false); }, 3000); return; }
  if (a.id === "report") novoRelatorio();
  else (estado.fila[a.id] = estado.fila[a.id] || []).push(t);
  atlasPassa(a.id);
  falar("atlas", "Entendi. Passei para <b>" + esc(a.nome) + "</b> (" + esc(a.funcao.toLowerCase()) + "). Acompanhe na mesa dele.");
  acender(a.id, true); setTimeout(function () { if (estado.aberto !== a.id) acender(a.id, false); }, 4200);
});
// microfone: só o visual de "ouvindo" (o navegador pede permissão se um dia ligarmos a voz de verdade)
function alternaOuvir() {
  var on = !$("#atlas").classList.contains("ouvindo"); $("#atlas").classList.toggle("ouvindo", on); todosOlham(on);
  if (on) falar("atlas", "Pode falar. Estou ouvindo…"); else $("#resposta").classList.remove("on");
}
$("#micAtlas").addEventListener("click", alternaOuvir); $("#micPergunta").addEventListener("click", function () { $("#pergunta").focus(); alternaOuvir(); });

/* ---------- Report: barra anda de verdade ---------- */
var relatorio = { pct: 72, pronto: false };
function pintarRelatorio() {
  $("#repBarra").style.width = relatorio.pct + "%"; $("#repPct").textContent = Math.round(relatorio.pct) + "%";
  $("#report").classList.toggle("pronto", relatorio.pronto);
  $("#repT1").textContent = relatorio.pronto ? "Relatório pronto" : "Gerando relatório...";
  $("#giro").innerHTML = relatorio.pronto
    ? '<circle cx="12" cy="12" r="10" fill="#34c759"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 2v4"/><path d="M19.07 4.93l-2.83 2.83" opacity=".9"/><path d="M22 12h-4" opacity=".8"/><path d="M19.07 19.07l-2.83-2.83" opacity=".65"/><path d="M12 22v-4" opacity=".5"/><path d="M4.93 19.07l2.83-2.83" opacity=".38"/><path d="M2 12h4" opacity=".28"/><path d="M4.93 4.93l2.83 2.83" opacity=".18"/></g>';
}
function novoRelatorio() { relatorio.pct = 3; relatorio.pronto = false; pintarRelatorio(); }
setInterval(function () {
  if (relatorio.pronto) return;
  relatorio.pct = Math.min(100, relatorio.pct + 0.9 + Math.random() * 1.4);
  if (relatorio.pct >= 100) { relatorio.pronto = true; reportComemora(); falar("report", "Relatório de <b>" + esc(estado.setor) + " – Nov/26</b> pronto. Toque no card para abrir."); }
  pintarRelatorio();
}, 700);
pintarRelatorio();

/* ============================================================
   VIDA — o escritório se mexe
   Tudo em pixels da foto (1586 x 992), dentro do <svg id="vivos" viewBox="0 0 1586 992">.
   Camadas: cabeças (com o rosto de LED) → mãos e objetos → efeitos (telas, notas, vapor, faíscas…).
   Um único laço (requestAnimationFrame) decide, a cada quadro, a pose de cada robô.
   Os recortes das peças (PECAS) vêm da própria foto, com borda suave; na posição neutra ficam idênticos à foto.
   ============================================================ */
var PECAS = __PECAS__;   // { nome: { x, y, l, a, pivo:[x,y], png } } — gerado por ferramentas/pecas.py

// Rosto de cada robô: centro, largura e altura do olho esquerdo (e), direito (d) e da boca (b), medidos com zoom.
// olhaPara = pontos da mesa para onde ele olha enquanto trabalha.
var ROSTOS = {
  atlas:    { e: [784, 346, 24, 14], d: [828, 346, 24, 14], b: [804, 364, 18, 7], olhaPara: [[805, 455], [690, 410], [925, 415]] },
  builder:  { e: [560, 240, 13, 10], d: [586, 238, 13, 10], b: [573, 252, 10, 5], olhaPara: [[600, 300], [650, 280]] },
  data:     { e: [1024, 245, 14, 13], d: [1052, 246, 14, 13], b: [1037, 259, 10, 5], olhaPara: [[960, 255], [1135, 260], [1020, 300]] },
  pixel:    { e: [295, 376, 13, 10], d: [322, 371, 13, 10], b: [309, 385, 10, 5], olhaPara: [[365, 415], [350, 430]] },
  sherlock: { e: [1277, 369, 13, 11], d: [1304, 378, 13, 11], b: [1286, 386, 11, 5], olhaPara: [[1222, 372], [1250, 450], [1430, 420]] },
  scout:    { e: [334, 585, 14, 11], d: [360, 579, 13, 11], b: [348, 594, 10, 5], olhaPara: [[424, 622], [370, 665]] },
  fix:      { e: [1261, 586, 12, 11], d: [1289, 593, 13, 11], b: [1275, 602, 11, 5], olhaPara: [[1236, 625], [1200, 680]] },
  report:   { e: [761, 638, 12, 12], d: [796, 635, 12, 12], b: [778, 654, 10, 5], olhaPara: [[815, 695], [800, 715]] }
};

// O que cada um faz. digita: peças que "batem" no teclado. fones: [x, y, raio] da concha do fone.
// musica: fração do tempo ouvindo música. bpm: andamento da música dele (cada um tem o seu).
var ATIVIDADE = {
  atlas:    { maos: ["atlas_mao_dir", "atlas_mao_esq"], fones: [[735, 356, 16], [879, 357, 16]], cor: "#ff8a2a", musica: .35, bpm: 96 },
  builder:  { maos: ["builder_mao"], fones: [], cor: "", musica: 0, bpm: 0 },
  data:     { maos: ["data_mao"], fones: [[1093, 246, 12]], cor: "#5aa8ff", musica: .35, bpm: 104 },
  pixel:    { maos: [], caneta: "pixel_caneta", fones: [[262, 398, 15]], cor: "#d65cff", musica: .8, bpm: 92 },
  sherlock: { maos: ["sherlock_mao"], lupa: "sherlock_lupa", fones: [], cor: "", musica: 0, bpm: 0 },
  scout:    { maos: ["scout_mao"], fones: [[290, 600, 11]], cor: "#cfcfcf", musica: .25, bpm: 88 },
  fix:      { maos: [], chave: "fix_chave", fones: [[1342, 612, 13]], cor: "#c8ff3c", musica: .4, bpm: 110 },
  report:   { maos: [], papel: "report_papel", fones: [[713, 652, 14]], cor: "#6fc3ff", musica: .3, bpm: 100 }
};
// Telas onde a digitação aparece (linhas de texto acendendo). poli = cantos da tela na foto.
var TELAS = {
  builder: { poli: "624,260 681,258 678,313 632,307", cor: "rgba(170,225,255,.75)", x0: 632, x1: 674, y0: 266, y1: 304, passo: 5 },
  atlas:   { poli: "901,373 952,383 950,457 899,451", cor: "rgba(160,230,255,.6)", x0: 904, x1: 946, y0: 384, y1: 448, passo: 6 },
  sherlock:{ poli: "1213,441 1283,443 1278,462 1206,459", cor: "rgba(255,236,190,.0)", x0: 0, x1: 0, y0: 0, y1: 0, passo: 0 } // só luz no teclado
};

var NS = "http://www.w3.org/2000/svg", VIVOS = $("#vivos");
function el(tag, at, pai) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
function sorteia(a, b) { return a + Math.random() * (b - a); }
var cCabecas = el("g", {}, VIVOS), cMaos = el("g", {}, VIVOS), cEfeitos = el("g", {}, VIVOS);

/* ---------- peças: cada uma vira <g> com a imagem recortada; o transform gira em volta do pivô ---------- */
function peca(nome, pai) {
  var P = PECAS[nome], g = el("g", {}, pai);
  el("image", { href: P.png, x: P.x, y: P.y, width: P.l, height: P.a }, g);
  return { g: g, P: P, rot: 0, dx: 0, dy: 0, esc: 1 };
}
function posar(p) {   // aplica rot (graus), dx, dy e escala em volta do pivô (só mexe no DOM se mudou)
  var px = p.P.pivo[0], py = p.P.pivo[1];
  var t = "translate(" + (px + p.dx).toFixed(1) + " " + (py + p.dy).toFixed(1) + ") rotate(" + p.rot.toFixed(1) + ") scale(" + p.esc.toFixed(3) + ") translate(" + (-px) + " " + (-py) + ")";
  if (t !== p.ultimo) { p.g.setAttribute("transform", t); p.ultimo = t; }
}
function attr(e, k, v) { if (e["_" + k] !== v) { e.setAttribute(k, v); e["_" + k] = v; } }   // idem para atributos

/* ---------- rosto de LED (olhos e boca) ---------- */
function formaOlho(expr, l, a, lado) {
  var w = l / 2, h = a / 2;
  if (expr === "desconfiado") expr = lado === "e" ? "foco" : "feliz";
  if (expr === "atento") return { d: "M0 " + (-h * 1.05) + "a" + w * .62 + " " + h * 1.05 + " 0 1 0 .01 0z", cheio: true };
  if (expr === "surpreso") return { d: "M0 " + (-h * 1.3) + "a" + w * .75 + " " + h * 1.3 + " 0 1 0 .01 0z", cheio: false };
  if (expr === "foco") return { d: "M" + (-w * .9) + " " + (h * .45) + "C" + (-w * .9) + " " + (-h * .75) + " " + (w * .9) + " " + (-h * .75) + " " + (w * .9) + " " + (h * .45), cheio: false };
  if (expr === "curtindo" || expr === "cansado") return { d: "M" + (-w) + " " + (-h * .2) + "Q0 " + (h * 1.1) + " " + w + " " + (-h * .2), cheio: false };   // olhos fechados "∪"
  if (expr === "dormindo") return { d: "M" + (-w) + " " + (h * .5) + "L" + w + " " + (h * .5), cheio: false };
  if (expr === "pensando") return { d: "M0 " + (-h * 1.4) + "a" + w * .45 + " " + h * .8 + " 0 1 0 .01 0z", cheio: true };
  var k = expr === "comemorando" ? 1.25 : 1;                       // feliz = o arco "∩" da foto
  return { d: "M" + (-w * k) + " " + (h * .75 * k) + "C" + (-w * k) + " " + (-h * 1.55 * k) + " " + (w * k) + " " + (-h * 1.55 * k) + " " + (w * k) + " " + (h * .75 * k), cheio: false };
}
function formaBoca(expr, l, a) {
  var w = l / 2;
  if (expr === "surpreso") return { d: "M0 " + (-a * .5) + "a" + w * .35 + " " + a * .55 + " 0 1 0 .01 0z", cheio: true };
  if (expr === "foco" || expr === "cansado" || expr === "pensando") return { d: "M" + (-w * .6) + " 0L" + (w * .6) + " 0", cheio: false };
  if (expr === "dormindo") return { d: "M" + (-w * .3) + " 0a" + w * .3 + " " + a * .3 + " 0 1 0 .01 0z", cheio: false };
  var k = expr === "comemorando" || expr === "atento" || expr === "curtindo" ? 1.3 : 1;
  return { d: "M" + (-w * k) + " " + (-a * .2) + "Q0 " + (a * .9 * k) + " " + (w * k) + " " + (-a * .2), cheio: false };
}

/* ---------- monta cada robô ---------- */
var robo = {};
Object.keys(ROSTOS).forEach(function (id) {
  var R = ROSTOS[id], A = ATIVIDADE[id];
  var cab = peca(id + "_cabeca", cCabecas);
  var face = el("g", {}, cab.g), olhar = el("g", { "class": "olhar" }, face);
  function parte(m, cls) {
    var pos = el("g", { transform: "translate(" + m[0] + " " + m[1] + ")" }, olhar);
    var pis = el("g", { "class": "pisca" }, pos);
    var larg = cls === "olho" ? Math.max(1.7, m[3] * .26) : Math.max(1.2, m[3] * .3);
    var halo = el("path", { "class": cls + " halo", "stroke-width": larg * 3.2 }, pis);      // brilho do LED (barato: sem filtro)
    var p = el("path", { "class": cls, "stroke-width": larg }, pis);
    return { p: p, halo: halo, pis: pis };
  }
  var r = robo[id] = {
    id: id, R: R, A: A, cab: cab, olhar: olhar, e: parte(R.e, "olho"), d: parte(R.d, "olho"), b: parte(R.b, "boca"),
    cx: (R.e[0] + R.d[0]) / 2, cy: (R.e[1] + R.d[1]) / 2, alcance: Math.max(2.2, R.e[2] * .28),
    expr: "", fase: Math.random() * 10,
    // relógios da rotina (timestamps em ms)
    proxOlhar: 0, proxPiscar: 0, proxRajada: 0, rajadaAte: 0, proxTecla: 0, maoDaVez: 0,
    musicaAte: 0, semMusicaAte: performance.now() + sorteia(2000, 9000), proxNota: 0, presoAte: 0, alvo: null,
    maos: (A.maos || []).map(function (n) { var m = peca(n, cMaos); m.batida = -1e9; return m; }),
    extra: {}
  };
  ["caneta", "lupa", "chave", "papel"].forEach(function (k) { if (A[k]) r.extra[k] = peca(A[k], cMaos); });
  // anéis de LED dos fones (pulsam na música)
  r.aneis = (A.fones || []).map(function (f) {
    var g = el("g", { opacity: 0 }, cab.g);
    el("circle", { cx: f[0], cy: f[1], r: f[2], fill: "none", stroke: A.cor, "stroke-width": 6, opacity: .25 }, g);
    el("circle", { cx: f[0], cy: f[1], r: f[2], fill: "none", stroke: A.cor, "stroke-width": 2 }, g);
    return g;
  });
  desenhar(id, "feliz");
});
function desenhar(id, expr) {
  var r = robo[id]; if (r.expr === expr) return; r.expr = expr;
  function aplica(parte, f) { [parte.p, parte.halo].forEach(function (x) { x.setAttribute("d", f.d); x.classList.toggle("cheio", f.cheio); }); }
  ["e", "d"].forEach(function (k) { var m = r.R[k]; aplica(r[k], formaOlho(expr, m[2], m[3], k)); });
  aplica(r.b, formaBoca(expr, r.R.b[2], r.R.b[3]));
}
function piscar(id, depois) {
  var r = robo[id];
  [r.e.pis, r.d.pis].forEach(function (p) { p.classList.remove("on"); void p.getBBox(); p.classList.add("on"); });
  if (depois) setTimeout(depois, 80);
}
// toda troca de expressão acontece dentro de uma piscada (sem salto)
function expressao(id, expr) { if (robo[id].expr !== expr) piscar(id, function () { desenhar(id, expr); }); }
// olhar para (x,y) da foto; null = para você (centro, um pouco para cima: a câmera está no alto)
function olharPara(id, x, y) {
  var r = robo[id], dx, dy;
  if (x == null) { dx = 0; dy = -r.alcance * .55; }
  else { dx = x - r.cx; dy = y - r.cy; var n = Math.hypot(dx, dy) || 1, k = Math.min(1, n / 60) * r.alcance / n; dx *= k; dy *= k * .8; }
  r.olhar.style.transform = "translate(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px)";
}

/* ---------- telas: linhas de texto que crescem a cada tecla ---------- */
var tela = {};
Object.keys(TELAS).forEach(function (id) {
  var T = TELAS[id], cp = el("clipPath", { id: "tela_" + id }, $("#vivos defs")); el("polygon", { points: T.poli }, cp);
  var g = el("g", { "clip-path": "url(#tela_" + id + ")", "class": "tela" }, cEfeitos);
  var luz = el("polygon", { points: T.poli, fill: id === "sherlock" ? "rgba(255,225,170,1)" : "rgba(120,200,255,1)", opacity: 0 }, g);
  var linhas = [];
  if (T.passo) for (var y = T.y0; y <= T.y1; y += T.passo) linhas.push(el("rect", { x: T.x0, y: y, width: 0, height: 1.3, rx: .6, fill: T.cor }, g));
  var cursor = T.passo ? el("rect", { x: T.x0, y: T.y0 - .6, width: 1.2, height: 2.6, fill: "#e8f6ff" }, g) : null;
  tela[id] = { T: T, luz: luz, linhas: linhas, atual: 0, meta: sorteia(.3, .95), cursor: cursor, brilho: 0 };
});
function teclou(id) {
  var t = tela[id]; if (!t) return;
  t.brilho = 1;
  if (!t.linhas.length) return;
  var L = t.linhas[t.atual], larg = +L.getAttribute("width") + sorteia(1.5, 3.5), max = (t.T.x1 - t.T.x0) * t.meta;
  if (larg >= max) {                                   // linha cheia: desce; tela cheia: rola para cima
    t.atual++; t.meta = sorteia(.3, .95);
    if (t.atual >= t.linhas.length) {
      for (var i = 0; i < t.linhas.length - 1; i++) t.linhas[i].setAttribute("width", t.linhas[i + 1].getAttribute("width"));
      t.atual = t.linhas.length - 1;
    }
    larg = 0;
  }
  t.linhas[t.atual].setAttribute("width", larg.toFixed(1));
  t.cursor.setAttribute("x", (t.T.x0 + larg + .8).toFixed(1)); t.cursor.setAttribute("y", +t.linhas[t.atual].getAttribute("y") - .6);
}

/* ---------- efeitos de mesa ---------- */
// Data: barras dos monitores sobem e descem (somam luz por cima das barras da foto)
var barras = [];
[[946, 278, 5], [956, 278, 5], [966, 278, 5], [976, 278, 5], [986, 278, 5], [1103, 286, 6], [1114, 286, 6], [1125, 286, 6], [1136, 286, 6], [1147, 286, 6]].forEach(function (b) {
  barras.push({ r: el("rect", { x: b[0], y: b[1] - 10, width: b[2] - 1.5, height: 10, rx: 1, fill: "#7cc4ff", "class": "somaluz" }, cEfeitos), base: b[1], alt: sorteia(8, 26), meta: sorteia(8, 26) });
});
// Atlas: varredura nos hologramas
var holo = [["624,360 690,355 690,450 628,455"], ["901,373 952,383 950,457 899,451"]].map(function (p, i) {
  var cp = el("clipPath", { id: "holo" + i }, $("#vivos defs")); el("polygon", { points: p[0] }, cp);
  var g = el("g", { "clip-path": "url(#holo" + i + ")" }, cEfeitos);
  return el("rect", { x: 600, y: 340, width: 380, height: 5, fill: "rgba(170,235,255,.55)", "class": "somaluz" }, g);
});
// Pixel: traços coloridos aparecendo no tablet
var cpTab = el("clipPath", { id: "tablet" }, $("#vivos defs")); el("polygon", { points: "352,379 410,384 395,445 318,442" }, cpTab);
var gTab = el("g", { "clip-path": "url(#tablet)" }, cEfeitos), tracos = [], CORES_PIXEL = ["#ff6fae", "#4fd1ff", "#ffd23f", "#7cf29a", "#ffffff"];
function novoTraco() {
  var x = sorteia(328, 392), y = sorteia(392, 432), d = "M" + x.toFixed(1) + " " + y.toFixed(1);
  for (var i = 0; i < 3; i++) d += " q" + sorteia(-12, 12).toFixed(1) + " " + sorteia(-10, 10).toFixed(1) + " " + sorteia(-14, 14).toFixed(1) + " " + sorteia(-8, 8).toFixed(1);
  var p = el("path", { d: d, fill: "none", stroke: CORES_PIXEL[Math.floor(Math.random() * 5)], "stroke-width": sorteia(1.6, 3.2), "stroke-linecap": "round", opacity: .9 }, gTab);
  var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
  tracos.push({ p: p, L: L, ini: performance.now(), dur: sorteia(700, 1400) });
  if (tracos.length > 9) { var v = tracos.shift(); v.p.remove(); }
}
// Scout: brilho passando no globo (sensação de giro)
var cpGlobo = el("clipPath", { id: "globo" }, $("#vivos defs")); el("circle", { cx: 424, cy: 622, r: 33 }, cpGlobo);
var faixaGlobo = el("rect", { x: 380, y: 585, width: 14, height: 80, fill: "rgba(255,235,200,.2)", "class": "somaluz", "clip-path": "url(#globo)" }, cEfeitos);
// Sherlock: reflexo na lente da lupa (anda junto com a lupa)
var reflexoLupa = el("ellipse", { cx: 1216, cy: 365, rx: 6, ry: 3.5, fill: "rgba(255,255,255,.45)", "class": "somaluz" }, robo.sherlock.extra.lupa.g);
// Report: vapor do café
var vapor = [0, 1, 2].map(function (i) { return el("path", { d: "", fill: "none", stroke: "rgba(255,255,255,.22)", "stroke-width": 2.6, "stroke-linecap": "round" }, cEfeitos); });
// Fix: faíscas
var faiscas = el("g", { opacity: 0 }, cEfeitos);
[[0, -7], [6, -4], [-5, -5], [7, 2], [-6, 3]].forEach(function (v) { el("path", { d: "M1233 616l" + v[0] + " " + v[1], stroke: "#ffe27a", "stroke-width": 1.4, "stroke-linecap": "round" }, faiscas); });
// notas musicais (desenhadas, nunca emoji)
var NOTA = "M0 0v-9.5l6 -1.8v8.3", notas = [];
function soltarNota(r) {
  var f = r.A.fones[Math.floor(Math.random() * r.A.fones.length)], g = el("g", { opacity: 0 }, cEfeitos);
  el("path", { d: NOTA, fill: "none", stroke: r.A.cor, "stroke-width": 1.3 }, g);
  el("ellipse", { cx: -1.6, cy: 0, rx: 2.2, ry: 1.6, fill: r.A.cor, transform: "rotate(-20 -1.6 0)" }, g);
  el("ellipse", { cx: 4.4, cy: -1.8, rx: 2.2, ry: 1.6, fill: r.A.cor, transform: "rotate(-20 4.4 -1.8)" }, g);
  notas.push({ g: g, x: f[0], y: f[1] - f[2], ini: performance.now(), dur: sorteia(1600, 2400), lado: Math.random() < .5 ? -1 : 1, giro: sorteia(-15, 15) });
}
// zz do cochilo e "..." do pensando
var balaoZ = {}, pontos = {};
Object.keys(robo).forEach(function (id) {
  var r = robo[id];
  balaoZ[id] = el("text", { x: r.cx + 18, y: r.cy - 22, "class": "zz", opacity: 0 }, cEfeitos); balaoZ[id].textContent = "z";
  pontos[id] = el("g", { opacity: 0 }, cEfeitos);
  [0, 1, 2].forEach(function (i) { el("circle", { cx: r.cx - 6 + i * 6, cy: r.cy - 34, r: 1.8, fill: "#fff" }, pontos[id]); });
});
// fio de luz do Atlas até quem recebeu tarefa
var fio = el("path", { d: "", fill: "none", stroke: "#ffb067", "stroke-width": 2.2, "stroke-linecap": "round", opacity: 0, filter: "url(#luz)", "class": "fio" }, cEfeitos);

/* ---------- estado geral ---------- */
var modo = "trabalho";            // "trabalho" | "ouvindo" (microfone apertado)
var ultimoMexer = performance.now(), cochilando = {};
var ptFoto = { x: -999, y: -999 };

/* ---------- o laço ---------- */
function curva(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
function quadro(agora) {
  if (document.hidden) { requestAnimationFrame(quadro); return; }
  var mov = $("#chAnim").getAttribute("aria-checked") === "true" && !reduzir;
  var s = agora / 1000;

  Object.keys(robo).forEach(function (id) {
    var r = robo[id], A = r.A, cab = r.cab, ouvindo = modo === "ouvindo", dorme = cochilando[id];

    // MÚSICA: liga e desliga sozinha (quem tem fone)
    if (A.musica && !ouvindo) {
      if (r.musicaAte < agora && r.semMusicaAte < agora) {
        if (Math.random() < A.musica) r.musicaAte = agora + sorteia(15000, 40000); else r.semMusicaAte = agora + sorteia(8000, 25000);
        if (r.musicaAte > agora) r.semMusicaAte = r.musicaAte + sorteia(6000, 20000);
      }
    }
    var musica = A.musica && r.musicaAte > agora && !ouvindo && !dorme && mov;
    var batida = musica ? (s * A.bpm / 60 + r.fase) : 0, pulso = musica ? Math.pow(Math.abs(Math.sin(batida * Math.PI)), 3) : 0;

    // DIGITAÇÃO: rajadas de 1,5–6 s, pausas de 0,6–3 s, 7–11 teclas por segundo
    var digitando = !ouvindo && !dorme && r.rajadaAte > agora;
    if (!ouvindo && !dorme && agora > r.proxRajada && r.rajadaAte < agora) {
      r.rajadaAte = agora + sorteia(1500, 6000); r.proxRajada = r.rajadaAte + sorteia(600, 3000);
      if (r.presoAte < agora && Math.random() < .45) expressao(id, "foco");
    }
    if (r.rajadaAte < agora && r.expr === "foco" && r.presoAte < agora && !ouvindo) expressao(id, id === "sherlock" ? "desconfiado" : musica ? "curtindo" : "feliz");
    if (digitando && mov && agora > r.proxTecla) {
      r.proxTecla = agora + sorteia(90, 145) / (r.forte > agora ? 1.3 : 1);
      if (r.maos.length) { r.maoDaVez = Math.random() < .75 ? (r.maoDaVez + 1) % r.maos.length : r.maoDaVez; r.maos[r.maoDaVez].batida = agora; }
      teclou(id);
    }

    // CABEÇA: respiração + balanço da música + atenção (microfone)
    var alvoRot = mov ? Math.sin(s * 1.6 + r.fase) * .45 : 0, alvoDy = mov ? Math.sin(s * 1.6 + r.fase) * .5 : 0, alvoEsc = 1;
    if (musica) { alvoRot += Math.sin(batida * Math.PI) * 1.8; alvoDy += pulso * .9; }
    if (digitando && mov) alvoDy += .35;                                     // cabeça um tico baixa, olhando o teclado
    if (dorme) { alvoRot = 3; alvoDy = 2.2; }
    if (ouvindo) { alvoRot = Math.sin(s * .9 + r.fase) * 1.1; alvoDy = -1.6; alvoEsc = 1.02; }
    if (r.pulinhoAte > agora) alvoDy -= 2.2 * Math.sin((1 - (r.pulinhoAte - agora) / 500) * Math.PI);
    var k = ouvindo ? .16 : .12;                                              // suavização (passa um pouco do ponto)
    cab.rot += (alvoRot - cab.rot) * k; cab.dy += (alvoDy - cab.dy) * k; cab.esc += (alvoEsc - cab.esc) * k;
    posar(cab);
    r.aneis.forEach(function (a) { attr(a, "opacity", ouvindo ? ".25" : musica ? (.3 + pulso * .6).toFixed(1) : "0"); });

    // MÃOS: cada tecla desce 1,6 px em 45 ms e volta em 70 ms
    r.maos.forEach(function (m) {
      var dt = agora - m.batida, d = dt < 45 ? dt / 45 : dt < 115 ? 1 - (dt - 45) / 70 : 0;
      m.dy = mov ? 1.6 * d : 0; m.rot = mov ? .6 * d : 0; posar(m);
    });
    var X = r.extra;
    if (X.caneta) {   // Pixel desenhando: a caneta faz pequenos traços
      var on = digitando && mov; X.caneta.dx = on ? Math.sin(s * 9) * 2.2 : X.caneta.dx * .9; X.caneta.dy = on ? Math.cos(s * 7) * 1.6 : X.caneta.dy * .9; posar(X.caneta);
    }
    if (X.lupa) {     // Sherlock: lupa sobe e desce, balança
      X.lupa.dy = mov && !ouvindo ? Math.sin(s * 1.3) * 2.8 : X.lupa.dy * .9; X.lupa.rot = mov && !ouvindo ? Math.sin(s * .8) * 2.5 : X.lupa.rot * .9; posar(X.lupa);
      reflexoLupa.setAttribute("cx", (1216 + Math.sin(s * 1.1) * 4).toFixed(1));
    }
    if (X.chave) {    // Fix: aperta parafuso (catraca: vai devagar, volta rápido), 4 voltas e pausa
      var ciclo = (s + r.fase) % 4.2, giro = 0;
      if (ciclo < 2.4 && !ouvindo && !dorme && mov) { var c = (ciclo % .6) / .6; giro = c < .75 ? -12 + 24 * (c / .75) : 12 - 24 * ((c - .75) / .25); }
      X.chave.rot += (giro - X.chave.rot) * .35; posar(X.chave);
      var fa = ciclo > 2.4 && ciclo < 2.75 && mov && !ouvindo; attr(faiscas, "opacity", fa ? (1 - (ciclo - 2.4) / .35).toFixed(1) : "0");
    }
    if (X.papel) {    // Report: segura e ajeita o papel
      X.papel.rot = mov ? Math.sin(s * .7 + 1) * .9 : 0; X.papel.dy = mov ? Math.sin(s * 1.4) * .6 : 0; posar(X.papel);
    }

    // NOTAS da música
    if (musica && agora > r.proxNota && r.A.fones.length) { soltarNota(r); r.proxNota = agora + sorteia(800, 1600); }

    // OLHAR e EXPRESSÃO da rotina
    if (!ouvindo && !dorme && r.alvo !== "cursor" && agora > r.proxOlhar && r.presoAte < agora) {
      var alvos = r.R.olhaPara, t = alvos[Math.floor(Math.random() * alvos.length)];
      olharPara(id, t[0], t[1]); r.proxOlhar = agora + sorteia(2000, 7000);
      if (!digitando) {
        var sorte = Math.random();
        expressao(id, id === "sherlock" && sorte < .4 ? "desconfiado" : musica && sorte < .6 ? "curtindo" : sorte < .08 ? "cansado" : "feliz");
      }
    }
    // PISCAR (cada um no seu tempo; 15% das vezes, piscada dupla)
    if (agora > r.proxPiscar) {
      if (["dormindo", "surpreso", "curtindo"].indexOf(r.expr) < 0) { piscar(id); if (Math.random() < .15) setTimeout(function () { piscar(id); }, 220); }
      r.proxPiscar = agora + (ouvindo ? sorteia(3000, 7000) : sorteia(2200, 6400));
    }
    // zz e ...
    var z = balaoZ[id];
    if (dorme) { z._opacity = null; var fz = (s * .6 + r.fase) % 1; z.setAttribute("opacity", (Math.sin(fz * Math.PI) * .9).toFixed(2)); z.setAttribute("y", (r.cy - 18 - fz * 18).toFixed(1)); z.setAttribute("font-size", (6 + fz * 6).toFixed(1)); }
    else attr(z, "opacity", "0");
    attr(pontos[id], "opacity", r.pensandoAte > agora ? (.4 + .5 * Math.abs(Math.sin(s * 4))).toFixed(1) : "0");
  });

  // telas: brilho que segue a digitação
  Object.keys(tela).forEach(function (id) {
    var t = tela[id]; t.brilho *= .9;
    attr(t.luz, "opacity", (t.brilho * (id === "sherlock" ? .22 : .12)).toFixed(2));
    if (t.cursor) attr(t.cursor, "opacity", Math.floor(s * 2) % 2 ? "0" : ".9");
  });
  // Data: barras
  barras.forEach(function (b, i) {
    if (Math.random() < .012 && mov) { b.meta = sorteia(6, 28); if (b.meta > 25 && Math.random() < .3 && modo !== "ouvindo") { robo.data.presoAte = agora + 900; expressao("data", "surpreso"); setTimeout(function () { expressao("data", "feliz"); }, 900); } }
    b.alt += (b.meta - b.alt) * .06; attr(b.r, "y", (b.base - b.alt).toFixed(1)); attr(b.r, "height", b.alt.toFixed(1));
    attr(b.r, "opacity", (.18 + .1 * Math.sin(s * 2 + i)).toFixed(2));
  });
  if (mov) {
    holo.forEach(function (h, i) { attr(h, "y", (340 + ((s * 26 + i * 40) % 130)).toFixed(0)); });
    attr(faixaGlobo, "x", (378 + ((s * 9) % 60)).toFixed(0));
  }
  // Pixel: um traço novo a cada ~0,9 s enquanto desenha
  if (mov && robo.pixel.rajadaAte > agora && modo !== "ouvindo" && Math.random() < .03) novoTraco();
  tracos.forEach(function (t) { var f = curva((agora - t.ini) / t.dur); t.p.style.strokeDashoffset = (t.L * (1 - f)).toFixed(1); t.p.setAttribute("opacity", (.9 - .07 * (tracos.length - tracos.indexOf(t))).toFixed(2)); });
  // vapor
  vapor.forEach(function (v, i) {
    var f = ((s / 3) + i / 3) % 1, x = 662 + (i - 1) * 6, y = 710 - f * 30, o = Math.sin(f * Math.PI) * (mov ? 1 : 0);
    v.setAttribute("d", "M" + x + " " + (y + 10) + " q" + (4 * Math.sin(s * 2 + i)).toFixed(1) + " -5 0 -10");
    v.setAttribute("opacity", (o * .9).toFixed(2));
  });
  // notas voando
  notas = notas.filter(function (n) {
    var f = (agora - n.ini) / n.dur; if (f >= 1) { n.g.remove(); return false; }
    var x = n.x + n.lado * (f * 18 + Math.sin(f * 6) * 3), y = n.y - f * 48;
    n.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (n.giro * f).toFixed(1) + ") scale(" + (.8 + f * .3).toFixed(2) + ")");
    n.g.setAttribute("opacity", (Math.sin(f * Math.PI) * .85).toFixed(2)); return true;
  });
  // cochilo: 90 s sem mexer, dois ou três dormem (nunca o Atlas)
  if (agora - ultimoMexer > 90000 && !Object.keys(cochilando).length && modo === "trabalho") {
    Object.keys(robo).filter(function (i) { return i !== "atlas"; }).sort(function () { return Math.random() - .5; }).slice(0, 2 + (Math.random() < .5 ? 1 : 0))
      .forEach(function (i) { cochilando[i] = true; expressao(i, "dormindo"); });
  }
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);

/* ---------- conversa entre vizinhos e "pensando" ---------- */
var VIZINHOS = [["builder", "atlas"], ["data", "sherlock"], ["pixel", "scout"], ["fix", "report"], ["atlas", "report"]];
setInterval(function () {
  if (modo !== "trabalho") return;
  var par = VIZINHOS[Math.floor(Math.random() * VIZINHOS.length)], agora = performance.now();
  if (par.some(function (i) { return cochilando[i] || robo[i].presoAte > agora; })) return;
  olharPara(par[0], robo[par[1]].cx, robo[par[1]].cy); olharPara(par[1], robo[par[0]].cx, robo[par[0]].cy);
  par.forEach(function (i) { robo[i].presoAte = agora + 1600; robo[i].proxOlhar = agora + 1600; expressao(i, "feliz"); });
}, 9000);
setInterval(function () {
  if (modo !== "trabalho") return;
  var ids = Object.keys(robo), id = ids[Math.floor(Math.random() * ids.length)], r = robo[id], agora = performance.now();
  if (cochilando[id] || r.presoAte > agora) return;
  r.pensandoAte = r.presoAte = agora + 2600; r.rajadaAte = 0; r.proxRajada = agora + 2600;
  expressao(id, "pensando"); olharPara(id, r.cx + 8, r.cy - 60);
}, 13000);

/* ---------- mouse: acorda quem cochila; o robô sob o mouse olha para ele ---------- */
$("#palco").addEventListener("mousemove", function (e) {
  ultimoMexer = performance.now();
  Object.keys(cochilando).forEach(function (i) { delete cochilando[i]; robo[i].presoAte = ultimoMexer + 500; desenhar(i, "surpreso"); setTimeout(function () { expressao(i, "feliz"); }, 450); });
  var m = $("#mundo").getBoundingClientRect();
  ptFoto.x = (e.clientX - m.left) / m.width * 1586; ptFoto.y = (e.clientY - m.top) / m.height * 992;
  if (modo !== "trabalho") return;
  AGENTES.forEach(function (a) {
    var r = robo[a.id], perto = Math.hypot(ptFoto.x - a.cx, ptFoto.y - a.cy) < a.r;
    if (perto) { r.alvo = "cursor"; olharPara(a.id, ptFoto.x, ptFoto.y); if (r.expr !== "comemorando") expressao(a.id, "feliz"); }
    else if (r.alvo === "cursor") { r.alvo = null; r.proxOlhar = 0; }
  });
});
document.addEventListener("keydown", function () { ultimoMexer = performance.now(); });

/* ---------- MICROFONE: todos param e olham para você, em onda a partir do Atlas ---------- */
function todosOlham(on) {
  modo = on ? "ouvindo" : "trabalho";
  var A = robo.atlas;
  Object.keys(cochilando).forEach(function (i) { delete cochilando[i]; });
  Object.keys(robo).forEach(function (id) {
    var r = robo[id], atraso = Math.hypot(r.cx - A.cx, r.cy - A.cy) * .35;
    setTimeout(function () {
      if (on) { r.alvo = null; r.rajadaAte = 0; r.musicaAte = 0; olharPara(id, null); expressao(id, "atento"); }
      else { expressao(id, "feliz"); olharPara(id, null); r.presoAte = r.proxOlhar = performance.now() + 900; r.proxRajada = performance.now() + sorteia(900, 1600); }
    }, on ? atraso : atraso * .5);
  });
  document.querySelectorAll(".brilho").forEach(function (b) { b.classList.toggle("fraco", on); });
}
/* ---------- Atlas passa tarefa: olha para quem recebe, fio de luz, o outro comemora e digita forte ---------- */
function atlasPassa(id) {
  var a = acha(id); if (!a || id === "atlas") return;
  var agora = performance.now(), R = robo[id], A = robo.atlas;
  A.presoAte = agora + 2600; olharPara("atlas", R.cx, R.cy); expressao("atlas", "foco");
  var x0 = 805, y0 = 430, x1 = a.cx, y1 = a.cy + 20, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 60;
  fio.setAttribute("d", "M" + x0 + " " + y0 + " Q" + mx + " " + my + " " + x1 + " " + y1);
  var L = fio.getTotalLength(); fio.style.strokeDasharray = L; fio.style.transition = "none"; fio.style.strokeDashoffset = L; fio.setAttribute("opacity", .9);
  void fio.getBoundingClientRect(); fio.style.transition = "stroke-dashoffset .6s cubic-bezier(.3,.7,.2,1), opacity .4s .9s"; fio.style.strokeDashoffset = 0;
  setTimeout(function () { fio.setAttribute("opacity", 0); }, 900);
  setTimeout(function () {
    R.presoAte = performance.now() + 2200; R.pulinhoAte = performance.now() + 500;
    olharPara(id, A.cx, A.cy); expressao(id, "comemorando");
    setTimeout(function () { R.forte = performance.now() + 8000; R.rajadaAte = performance.now() + 8000; R.proxOlhar = 0; expressao(id, "foco"); }, 2200);
  }, 450);
}
function reportComemora() {
  var r = robo.report, agora = performance.now();
  r.presoAte = agora + 3000; r.pulinhoAte = agora + 500; olharPara("report", null); expressao("report", "comemorando");
  ["atlas", "fix"].forEach(function (i) { robo[i].presoAte = agora + 1200; olharPara(i, r.cx, r.cy); });
}

/* ---------- relógio da barra de menu ---------- */
function pintarRelogio() {
  var d = new Date(), dia = ["Dom.", "Seg.", "Ter.", "Qua.", "Qui.", "Sex.", "Sáb."][d.getDay()];
  var mes = ["jan.", "fev.", "mar.", "abr.", "mai.", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."][d.getMonth()].replace(".", "");
  $("#relogio").innerHTML = "<span>" + dia + " " + d.getDate() + " de " + mes + ".</span><span>" + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0") + "</span>";
}
pintarRelogio(); setInterval(pintarRelogio, 15000);

/* ---------- profundidade: a cena acompanha o mouse de leve ---------- */
var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#palco").addEventListener("mousemove", function (e) {
  if (reduzir || $("#chMov").getAttribute("aria-checked") !== "true") return;
  var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  $("#mundo").style.transform = "scale(1.025) translate(" + (-x * 1.1).toFixed(3) + "%," + (-y * 1.1).toFixed(3) + "%)";
});
$("#palco").addEventListener("mouseleave", function () { $("#mundo").style.transform = "scale(1.025)"; });
</script>
</body>
</html>
```
