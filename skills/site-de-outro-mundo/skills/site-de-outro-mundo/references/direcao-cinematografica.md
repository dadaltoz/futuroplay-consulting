# Direção cinematográfica: o produto vira protagonista (módulo do Pixel)

Pedido do Lucas, 18/12/2026: "Não anime apenas o website. Dê vida ao produto." O Pixel pensa ao mesmo tempo como diretor de cinema, diretor de fotografia, artista de efeitos visuais, diretor criativo de agência internacional e engenheiro web. Este módulo soma-se à metodologia (não troca nada) e é lido **em todo site novo**, nas etapas 5 (conceitos), 6 (roteiro), 7 (imagens), 8 (construção) e 9 (conferência).

Arquivos irmãos:
- `efeitos-realistas.md`: a matéria decide o verbo, o checklist do realismo e a rota código → ChatGPT → Nim.
- `biblioteca-cinematografica.md`: as referências internacionais abertas e como foram construídas.
- `receitas-tecnicas.md` §31, §32, §37, §39: filme preso à rolagem, matéria filmada, lata que sua, produto que conduz a descida.

---

## 1. O efeito nasce do produto (e às vezes o certo é o silêncio)
Antes de imaginar qualquer efeito, responda por escrito no `roteiro.md`:
1. **O que o produto faz de verdade** quando a pessoa usa? (derrama, abre, escorre, gira, reluz, estala, dobra, fumega)
2. **Qual é a sensação que vende?** (crocância, frescor, peso, precisão, maciez, calor, escala)
3. **Qual é a prova que só ele tem?** (o ingrediente à vista, o veio da pedra, a costura, o mecanismo)
4. **Qual é o tamanho certo do gesto?** Escolha um dos três registros:
   - **Grandioso:** abertura e uma cena-clímax por aba, no máximo. Serve a produto de desejo, lançamento ou varejo.
   - **Delicado:** gesto pequeno e preciso (um reflexo, uma gota, uma costura que se desenha). Serve a luxo, saúde, serviço e técnico.
   - **Silêncio:** foto parada e boa tipografia. Serve a contato, institucional, notícia e tudo o que é leitura. **Silêncio é escolha, não falta de ideia:** toda aba de leitura tem a sua justificativa no roteiro.
5. **O que o concorrente nunca faria?** Se o efeito serviria a qualquer marca do segmento, ele ainda não nasceu do produto.

Regra de dose: uma cena grandiosa por aba, um gesto delicado por tipo de elemento, e o resto em silêncio. Duas cenas grandiosas seguidas cansam; um site inteiro grandioso é espetáculo, não marca.

## 2. Como inventar o efeito de um segmento que nunca foi feito
Os exemplos por segmento são ilustração, nunca molde. Para qualquer negócio:
1. **Matéria:** do que o produto é feito? (grão, líquido, pó, fibra, metal, vidro, pedra, couro, papel, luz, dado)
2. **Transformação:** o que acontece com essa matéria entre a origem e a mão do cliente? (colheita → torra → moagem; bloco → chapa → bancada; fio → tecido → peça)
3. **Física:** como essa matéria se mexe? (peso, viscosidade, elasticidade, brilho, fragmentação)
4. **Momento de uso:** onde está o pico sensorial? (a crocância, o primeiro gole, o clique do fecho)
5. **Escolha uma das três formas de contar:** a **transformação** (a matéria vira produto com a rolagem), a **anatomia** (o produto se abre e mostra as partes reais, com nome) ou o **uso** (o produto acontece na mão do cliente).
6. Teste do concorrente e teste do "isso a gente não tem": nada de máquina, fábrica, equipe ou lugar inventados.

Ilustrações (não são molde): alimentos (ingrediente caindo, embalagem se abrindo, explosão controlada de ingredientes, líquido derramando, macro da textura); pedra (bloco que vira chapa, luz revelando a translucidez, macro do cristal, a chapa que vira ambiente); calçado (o tênis flutua e gira, as camadas se separam, o material aparece de perto); roupa (tecido com caimento real, a coleção que vira outra, a costura); hamburgueria (o lanche se monta em camadas, o queijo derrete, o vapor); indústria (a matéria-prima vira peça, a montagem); distribuidora (a carga se organiza por destino, o portfólio se monta por indústria representada); café (o grão cai, torra, mói, extrai); joia e relógio (reflexo preciso, mecanismo, revelação lenta).

## 3. O storyboard antes de qualquer imagem
Nenhuma imagem é pedida e nenhum vídeo é gerado sem a **ficha de plano** de cada cena, no `roteiro.md` ou em `cenas/<nome>.md`:

| Campo | O que escrever |
|---|---|
| Objetivo comercial | o que a pessoa deve sentir e fazer depois desta cena |
| Ativação | ao abrir, na rolagem (de onde a onde, em px ou telas), no toque, no mouse |
| Quadro inicial | o que está na tela, onde está o produto (em % da tela), escala |
| Quadro intermediário | o pico da ação |
| Quadro final | como tudo assenta; é o quadro do movimento reduzido |
| Câmera | ângulo (altura e inclinação), distância, lente (24, 35, 50, 85, 100 mm macro), movimento (fixa, avanço, recuo, órbita, travelling) |
| Luz | direção (de onde vem, em horas do relógio), dureza, temperatura, contraluz, reflexo |
| Física | peso, gravidade, viscosidade, atrito, quique, rotação, partículas |
| Profundidade | camadas (perto, meio, fundo), foco e desfoque |
| Ritmo | duração em segundos ou em telas de rolagem, curva (entra lento, sai lento), reversível na volta |
| Matéria real usada | recortes e fotos do cliente que entram como estão |
| Gerado | o que o ChatGPT faz, o que o Nim faz, com o custo |
| Peso | MB no computador e no celular; quadros por segundo |
| Alternativas | celular, movimento reduzido, aparelho fraco, sem JavaScript |

## 4. A conexão ChatGPT + Nim + código, papel por papel
- **Pixel (diretor):** concebe, escreve a ficha de plano, escreve os prompts, garante a continuidade, decide o que é real, o que é gerado e o que é código, implementa e confere.
- **ChatGPT (fotografia):** imagens fotorrealistas de altíssima qualidade a partir da foto real do produto: a composição, o enquadramento, a cena, as peças soltas para recorte e os **quadros inicial e final** de cada filme. O Lucas gera com o prompt completo do Pixel, em inglês, e devolve na conversa.
- **Nim (movimento):** transforma os quadros em movimento. No catálogo de 18/12/2026, o **Seedance 2** aceita até 9 imagens de referência, de 4 a 15 s, até 4K; o **Seedance 2 Fast** é mais barato e vai até 720p; o **Veo 3.1 Fast** gera com som. Sempre `models_explore` antes, porque o catálogo muda. O preço vem do `get` (em 18/12: 75 créditos/s em 1080p e 160 créditos/s em 4K no Seedance 2) e é mostrado ao Lucas **antes**; nada roda sem a aprovação dele.
- **Código (o que nenhum gerador faz):** a interação. Física com toque, rolagem como relógio, troca de cor, máscara, profundidade, leitura do mouse. Sempre a rota mais barata e mais fiel quando a matéria é sólida (grão, pedaço, pedra, joia).
- **Outras ferramentas** (Runway, Kling, Luma, Veo direto, Higgsfield): entram quando estiverem conectadas e o resultado for superior; as capacidades confirmadas ficam em `biblioteca-cinematografica.md`.

**Rota "o Lucas filma em quadros" (pedido dele em 18/12/2026, quando não há crédito no Nim ou quando ele prefere):**
1. O Pixel escreve a ficha de plano e uma lista de quadros numerados, de 4 a 12 por cena. Cada quadro tem um prompt completo, e do segundo em diante o prompt é uma **edição do quadro anterior** ("same image, same camera, same light, only: …").
2. O Lucas gera no ChatGPT, na ordem, sempre na mesma conversa, e devolve os quadros numerados.
3. O Pixel faz a edição final:
   - alinha todos os quadros pelo produto (homografia, como no pacote aberto da WS);
   - compõe o rótulo real por cima;
   - iguala a cor medida;
   - amplia para 4K (`ampliar.py`).
4. O movimento entre os quadros é feito em código: a rolagem passa de um quadro ao outro com uma máscara do próprio movimento (a granola que cai revela o quadro seguinte), um zoom ou um recuo leve de câmera, e os recortes reais por cima em física. O código cobre a parte que um quadro parado não mostra.
5. Quadro que fugiu (produto mudou de forma, tamanho ou cor) volta ao Lucas com o prompt corrigido, antes da montagem.
Custa zero crédito e dá 4K de verdade. Movimento fluido de líquido, vapor ou tecido continua sendo do Nim, quando houver crédito.

Ordem de decisão para cada cena: 1) dá para fazer com a foto real e código? 2) precisa de peças ou quadros novos (ChatGPT)? 3) precisa de matéria em movimento que código deixaria falso: líquido, vapor, tecido, queijo (Nim)? 4) quanto custa e quanto pesa?

## 5. Engenharia de prompt visual (modelo)
Todo prompt de imagem do ChatGPT segue esta ordem, em inglês, num bloco só:
1. **Referência e fidelidade:** "Use the attached photo of the real [product] as the exact product. Keep the packaging, logo, typography, label text, colors and proportions identical. Do not redraw or translate any text."
2. **Cena e ação:** o que acontece, no instante exato (o quadro inicial, o pico ou o final).
3. **Câmera:** "shot on a [50 mm / 100 mm macro] lens, camera at [height], [angle], [distance]".
4. **Luz:** "[soft key light from the upper left at 10 o'clock], [rim light], [color temperature]".
5. **Matéria e física:** como cada material se comporta (peso, brilho, gotas, migalhas).
6. **Fundo:** a cor exata da seção em hex, lisa, ou o cenário, sem objetos inventados.
7. **Composição:** onde fica o produto (em % do quadro) e o espaço livre para o texto.
8. **Saída:** "photorealistic commercial product photography, 4K, [aspect ratio], no text overlays, no watermark".
9. **Proibições:** "no extra products, no hands unless stated, no logos other than the real one, no buildings, no people".

Prompt de vídeo do Nim (Seedance): começa pelos quadros enviados ("the first image is the start frame, the last image is the end frame"), descreve **um único movimento**, a câmera ("locked-off camera" quando o produto não pode mudar), a física, a velocidade ("slow, smooth, real-time speed") e as proibições ("the package label must not change, no new objects, no text"). Uma ação por vídeo; uma sequência longa vira vários vídeos encadeados pelo último quadro.

## 6. Continuidade entre quadros
- **Mesma geometria:** os quadros inicial e final são feitos a partir da MESMA foto base. Primeiro o quadro inicial é aprovado; o final é pedido como edição dele ("same image, same camera, same light, only [mudança]").
- **Trava de câmera:** quando o produto tem rótulo, a câmera fica parada no vídeo; o movimento de câmera é feito em código (zoom, recuo, órbita curta) sobre o vídeo.
- **Âncora do rótulo:** o rótulo real é composto POR CIMA do resultado gerado em todos os quadros (máscara presa ao pacote), como no pacote aberto da WS. O gerador cuida do que se mexe; a foto real cuida do que não pode mudar.
- **Cor travada:** a cor do fundo é a da seção (hex); depois de gerar, mede-se e corrige-se só a cor que fugiu, com máscara.
- **Encadeamento:** o último quadro de um vídeo é o primeiro do próximo; confira a emenda a 200%.
- **Conferência quadro a quadro:** folha de contato (`nim-generation-qa`) olhando forma, tamanho, cor e rótulo em cada segundo. Se o produto mudou de formato ou de tamanho sem querer, refaz.

## 7. Fidelidade absoluta ao produto real
Preservar sempre: logo, tipografia, embalagem, textos, proporções, ingredientes, materiais, cores, texturas e características físicas.
- O produto **nunca é reinventado** para facilitar a geração. Se o gerador não segura o rótulo, ele fica de fora do movimento (máscara, composição, rótulo real colado por cima, enquadramento que corta o texto miúdo).
- Os ingredientes que aparecem são só os do rótulo, na ordem do rótulo quando houver lista.
- A peça gerada sai marcada "imagem ilustrativa" e entra na lista de peças ilustrativas da entrega.
- Antes de mostrar: comparação lado a lado com a foto real (forma, cor medida em hex, texto do rótulo).

## 8. Técnicas e quando usar cada uma
| Técnica | Quando vale | Peso | Alternativa (celular fraco / movimento reduzido) |
|---|---|---|---|
| Física em canvas 2D com recortes reais (o derrame da WS) | matéria sólida em pedaços | menos de 1 MB | menos peças; estado final parado |
| Sequência de quadros em canvas presa à rolagem | filme do Nim que a rolagem controla, nos dois sentidos | 25 a 45 MB no computador (WebP, 1440 px); 8 a 15 MB no celular (720 px, metade dos quadros) | o quadro final parado |
| Vídeo arrastado pela rolagem | quando a sequência pesaria demais; codificar com quadro-chave em todo quadro | 6 a 15 MB | pôster do quadro final |
| Profundidade 2,5D (foto em camadas, cada uma com desfoque e velocidade) | macro, ambiente, foto aérea real | leve | camadas paradas |
| Máscara orgânica (onda, gota, fio) em SVG ou canvas | troca de cor, troca de cena, cortina do material | leve | troca direta |
| Reflexo que segue o mouse (camada de brilho com máscara da forma do produto) | embalagem, vidro, metal, joia | leve | brilho parado |
| Transição entre páginas com o mesmo elemento (View Transitions) | o produto da vitrine vira o produto da ficha | leve | troca normal |
| WebGL / Three.js | só quando 2D não dá: luz dinâmica real, deformação, partículas em milhares | 0,5 a 3 MB de código | a versão 2D ou a foto |
| WebGPU | experimental; só com alternativa WebGL completa | — | — |
| GSAP + ScrollTrigger | coordenar cenas presas, sempre com `matchMedia` para movimento reduzido | ~70 KB | — |

Não use técnica complexa para mostrar capacidade. A pergunta é sempre: qual caminho entrega o melhor resultado visual, comercial e operacional, com o menor peso?

## 9. Padrão de qualidade da cena (aprovada só se passar em todos)
1. Parece filmado: profundidade, desfoque de movimento, sombra de contato, luz coerente, peso por peça.
2. O produto é idêntico ao real em todos os quadros.
3. Conta uma coisa: a pessoa descreve a cena em uma frase uma hora depois.
4. Termina parada e bonita; nada em loop.
5. 60 quadros por segundo no celular médio; primeira tela em até 3 s no 4G; o efeito começa depois de o produto aparecer.
6. Reversível: rolando para cima, volta igual.
7. Movimento reduzido mostra o quadro final com toda a informação.
8. A letra passa na legibilidade em todos os momentos da cena.
9. O revisor de olho fresco, às cegas, acha que é campanha de marca internacional, e não "site animado".

## 10. Otimização
- Original em 4K, guardado no projeto; o site usa derivados: computador 1440 a 1920 px, celular 720 a 960 px, WebP ou AVIF.
- Sequência carregada do grosso para o fino (1 quadro a cada 8, depois a cada 4, depois todos).
- Nada pesado antes da primeira tela; vídeo e sequência só quando a seção está a uma tela de distância.
- `prefers-reduced-motion`, `navigator.connection.saveData` e memória do aparelho decidem a versão.
- Pausar tudo que está fora da tela (`IntersectionObserver`) e quando a aba perde o foco.

## 11. Aprendizados dos projetos anteriores
- **Fioretto:** montar o produto com formas de código sobre foto parece adesivo. A peça-assinatura é foto ou filme.
- **Camocim:** faltou ousadia; matéria filmada como capítulo e uma cena que vira print para mandar a alguém.
- **Marbrasa:** o "uau" do processo veio de código sobre a foto real (fio que corta, faixa que pole); a cena gerada com máquina que a empresa não tem saiu do site.
- **WS Naturais:** o pacote fechado não derrama (lógica física da cena vem antes do efeito); o rasgo feito em código ficou feio e foi trocado pela foto do pacote aberto do ChatGPT com o rótulo real composto por cima; pedaços recortados da janela real da embalagem; o colorido sai das embalagens, em tom claro nos trechos de leitura; a foto com fundo próprio pede a mesma cor na faixa.
