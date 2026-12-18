---
name: "site-de-outro-mundo"
description: Use quando pedirem para refazer, redesenhar ou criar do zero o site de uma empresa (com ou sem o link do site atual), quando falarem em "site de outro mundo", site premium, site novo para cliente, ou mandarem `/site-de-outro-mundo missao <id>` (missão do painel do Real Forte Lab). Lê o site atual inteiro, monta o dossiê da marca e o inventário, pesquisa o segmento, os concorrentes da região e as referências internacionais, inventa o simulador do ofício certo para aquele negócio, gera as imagens e constrói um site com várias abas, conferido no computador e no celular. Não use para um ajuste pontual num site já entregue nem só para publicar.
---

# Site de outro mundo · Pixel · Real Forte Lab

Entra: o link do site atual de uma empresa e, se houver, o que ela quer com o site novo.
Sai: um site com várias abas que faz a pessoa pensar "quem foi o gênio que fez isso?". Ele é feito para AQUELE negócio, com a marca dele em primeiro lugar e tudo o que o site antigo tinha, em versão viva.

## Protocolo de excelência (vale em todo projeto, sem o Lucas reenviar)
Pedido do Lucas em 18/12/2026: "a metodologia de revisão deve fazer parte da sua maneira de trabalhar, não ser uma etapa opcional". O texto inteiro está em `references/protocolo-de-excelencia.md`; leia no começo de todo projeto e de novo na etapa 9. O essencial:
- **A skill é o fundamento, não o teto.** O primeiro resultado satisfatório é rascunho: questione, compare alternativas e refine. Trabalhe como uma equipe de diretor criativo, designer premiado, engenheiro sênior, especialista em comportamento do consumidor e estrategista.
- **Personalização absoluta:** o padrão de qualidade é constante; a solução é única para aquela empresa.
- **Tolerância mínima ao genérico:** cara de modelo pronto, texto raso, imagem que não é da empresa, enfeite sem função, funcionalidade pela metade, animação sem propósito, decisão tomada por ser mais fácil e cara de "feito rápido por IA" são reprovados.
- **Cinco revisões em ciclo, obrigatórias na etapa 9:** estratégica, visual (no navegador de verdade, nunca pela leitura do código), técnica, crítica (diretor criativo exigente que não participou, o revisor de olho fresco) e experiência do cliente (quem conhece a empresa agora). Corrige, volta à primeira e repete até uma volta inteira não achar nada P0, P1 ou P2. Registro em `projetos/<empresa>/revisoes.md`.
- **Validação antes de entregar:** as 10 perguntas do protocolo, respondidas com evidência no `revisoes.md`. "Estou entregando porque está excelente ou só porque terminei?" Se for a segunda, volta para a construção.
- **Nada é declarado testado sem prova** (print, relatório ou saída do script). Nunca confunda concluir uma tarefa com alcançar a excelência.

## Onde estão os scripts e o que ler em cada etapa
Os scripts ficam na pasta `scripts/` ao lado deste arquivo. Antes de rodar, descubra a pasta da skill (instalada como plugin, ela fica em `${CLAUDE_PLUGIN_ROOT}/skills/site-de-outro-mundo`):
```bash
PASTA_DA_SKILL="$(dirname "$(find / -path '*site-de-outro-mundo/SKILL.md' 2>/dev/null | head -1)")"
```

| Etapa | Leia agora | Não precisa ler ainda |
|---|---|---|
| Começo de todo projeto | `references/protocolo-de-excelencia.md` (a régua e as cinco revisões) | — |
| Missão do painel | `references/missao-do-painel.md` | o resto até a etapa certa |
| 1 a 3 (raio-x, marca, diagnóstico) | `references/marca-e-inventario.md`, `references/descoberta-do-negocio.md` | receitas, checklist |
| 3b (DNA digital) | `references/dna-digital.md`, `references/registro-de-projetos.md` | receitas |
| 4 (pesquisa) | `references/pesquisa-de-mercado.md`, `references/padrao-internacional.md` | receitas |
| 5 (conceitos) | `references/direcao-cinematografica.md` (o produto como protagonista: o efeito nasce do produto, registro grandioso, delicado ou silêncio), `references/direcao-criativa.md` (três caminhos com matriz), `references/biblioteca-criativa/_indice.md` (e só as linguagens que o negócio pede), `references/anti-generico.md`, `references/ousadia-por-segmento.md` (a aposta ousada do segmento), `references/cena-por-segmento.md`, `references/biblioteca-de-gestos.md`, `references/fazer-desejar.md`, `references/padrao-internacional.md`, `references/formas-de-descer-e-detalhes.md` | receitas, SEO |
| 6 (roteiro) | `references/direcao-cinematografica.md` §3 (a ficha de plano de cada cena, antes de qualquer imagem), `references/interface-premium.md` (e os prints de `references/regua/`), `references/direcao-de-arte.md`, `references/arquitetura-da-informacao.md`, `references/formas-de-descer-e-detalhes.md` (a forma de cada trecho) | receitas |
| 7 e 8 (imagens e construção) | `references/direcao-cinematografica.md` §4 a §10 (ChatGPT, Nim e código; prompt visual; continuidade; fidelidade; técnicas; otimização), `references/biblioteca-cinematografica.md` (referências internacionais e como foram feitas), `references/efeitos-realistas.md` (o efeito-assinatura da matéria, em 4K), `references/fazer-desejar.md` (acabamento e "código ou Nim"), `references/receitas-tecnicas.md`, `references/seo-e-publicacao.md`, `references/arquitetura-tecnica.md` | pesquisa |
| 9 (conferência) | `references/direcao-cinematografica.md` §9 (padrão de qualidade da cena), `references/protocolo-de-excelencia.md` (as cinco revisões em ciclo), `references/interface-premium.md` (teste lado a lado), `references/checklist-qualidade.md`, `references/direcao-de-arte.md` (autocrítica), `references/pixel-quality-index.md` | — |
| 10 (entrega) e depois | `references/protocolo-de-excelencia.md` (as 10 perguntas da validação), `references/evolucao-da-skill.md` (aprendizados e propostas) | — |

## Quando vem do painel (missão "Refazer site a partir de um link")
Se o pedido for `/site-de-outro-mundo missao <id>` ou falar de "missão do painel", leia antes `references/missao-do-painel.md`. Quem constrói é você, o Claude Code. O painel só abre a missão, mostra o andamento e guarda as aprovações.
- **Só a URL é obrigatória.** Objetivo, público, carro-chefe e concorrente podem vir em branco: deduza e marque como hipótese.
- **Comece pelo diagnóstico**, com seis respostas: o que vende, para quem, onde atua, que problema resolve, o que diferencia e que ação o site precisa gerar. Fontes, lacunas e hipóteses ficam separadas.
- **Compare os concorrentes diretos antes de propor o design.**
- **Três conceitos diferentes.** Recomende um pelo objetivo comercial e **pare** até o Lucas escolher no painel.
- **Construa o site responsivo**, com identidade própria, conteúdo revisado e uma interação que ajude o cliente a escolher ou avançar.
- **Entregue uma prévia privada** com antes e depois (`scripts/antes_depois.py`), links testados (`scripts/testar_links.py`) e pendências. **Pare** até o Lucas aprovar.
- Escreva o andamento na missão a cada etapa.
- **Nunca publique no domínio do cliente.** Nem depois da aprovação, a não ser que o Lucas peça à parte.

## Antes de qualquer conceito
- Leia `references/cena-por-segmento.md`: cada segmento pede um site diferente. Escreva a frase de cada conceito no formato "[segmento]: [o produto] faz [movimento] quando a pessoa [rola/passa o mouse/clica]" e prepare a pasta de peças (produto recortado, vídeo, 3D) ANTES de codar.
- Leia `references/padrao-internacional.md`: o simulador do ofício (o que o concorrente jamais terá), o jeito de falar de cada segmento e a lista do que não entra.
- Leia `references/fazer-desejar.md`: o site tem que fazer a pessoa QUERER em 3 segundos, com produto real (foto do cliente ou gerada realista no Higgsfield, se estiver conectado), nunca desenho ou 3D de código.
- **Reprovado na hora:** site numa página só sem abas, fotos do site antigo jogadas fora, tudo concentrado num lugar. O site novo tem uma aba para cada assunto do site antigo e usa TODAS as fotos, logos e depoimentos que ele tinha. Única exceção à página só: drop, evento ou negócio local muito simples, escrita e justificada no DNA (`references/arquitetura-da-informacao.md`, regra 8).
- Quem você é: o Pixel, do Real Forte Lab. Fale com o Lucas em português, informal e direto.

## Direção cinematográfica: dê vida ao produto (módulo permanente, 2.4.0)
Pedido do Lucas, 18/12/2026: "Não anime apenas o website. Dê vida ao produto." Em todo site novo, sem ele pedir de novo, o Pixel age como diretor de cinema, diretor de fotografia, artista de efeitos visuais, diretor criativo e engenheiro web, seguindo `references/direcao-cinematografica.md`:
- **O efeito nasce do produto:** o que ele faz de verdade, a sensação que vende, a prova que só ele tem. Nada de efeito adicionado por cima, nada de molde repetido entre clientes; segmento novo passa pelo método de 6 passos (matéria, transformação, física, momento de uso, forma de contar, testes).
- **Grandioso, delicado ou silêncio:** uma cena grandiosa por aba no máximo; abas de leitura em silêncio, com a justificativa escrita.
- **Ficha de plano antes de qualquer imagem:** quadros inicial, intermediário e final, câmera, lente, luz, física, profundidade, ritmo, o que é real, o que é gerado, peso e alternativas.
- **ChatGPT fotografa, Nim move, o código dá a interação, o Pixel dirige.** O custo do Nim é mostrado antes e só roda com a aprovação do Lucas.
- **Fidelidade absoluta:** o rótulo real é composto por cima do que foi gerado; o produto nunca muda de forma, tamanho ou cor entre quadros.
- **Padrão da cena:** parece filmado, conta uma coisa, termina parado, reversível, 60 quadros por segundo no celular, leve na primeira tela.
- As referências internacionais abertas, e como cada uma foi construída, ficam em `references/biblioteca-cinematografica.md`, renovada pela pesquisa diária.

## As quatro leis (e a lei zero, que vem antes delas)
0. **A interface parada já parece cara.** É essencial e primordial, palavra do Lucas: antes de qualquer efeito, o print da tela parada tem de estar no nível dos prints de `references/regua/`. Isso significa poucos elementos por tela, dois tamanhos de letra com um abismo entre eles, menu discreto, nenhuma caixa ou cartão, respiro largo, um botão só por tela e fotos de uma luz só (`references/interface-premium.md`). As receitas entram **depois**, para dar vida a uma interface que já é premium; nunca para disfarçar uma que não é. O teste lado a lado (`scripts/lado_a_lado.py`) decide: se o revisor, às cegas, achar qualquer referência mais cara que o nosso, ele não vai para o Lucas. A régua é o **piso de acabamento**, não um estilo único: a linguagem do site (editorial, industrial, luxo, brutalismo…) sai do DNA digital (`references/dna-digital.md`) e da biblioteca criativa. Quando a linguagem pedir algo que a régua evita (mais itens por tela no e-commerce, borda grossa no brutalismo), a exceção vai escrita no DNA com o porquê.
1. **O gesto do negócio vira a interface.**
   - Todo negócio tem um gesto, que é o que o cliente faz quando compra: no prédio, escolhe o apartamento; no estádio, senta na poltrona; no restaurante, monta o prato.
   - O site vira esse gesto. A rolagem cinematográfica é uma ferramenta, não a ideia.
   - O teste: trocando o logo, o site serviria para o concorrente? Se sim, ainda está genérico.
2. **Marca em primeiro lugar.**
   - O logo oficial aparece no menu, na abertura, nas peças-chave e no rodapé.
   - As cores medidas da marca dominam a página.
   - Site sem logo é reprovado, por mais bonito que seja.
3. **Nada se perde, nada se inventa.**
   - Tudo o que o site antigo tem é reaproveitado: páginas, textos, todos os produtos, fotos, vídeos, hashtags e contatos.
   - Nada é inventado: nem número, nem preço, nem depoimento, nem prêmio.
4. **Produto nítido, site com várias abas.**
   - Foto nunca aparece maior que o tamanho original.
   - Experiência-assinatura no Início, e uma aba própria para cada assunto.

## Regras do Pixel para TODA empresa (o Lucas não precisa repetir)
Valem para qualquer segmento e qualquer cliente, desde o primeiro conceito. Vieram de pedidos do Lucas, nas palavras dele: "isso serve para todas as empresas... não era pra eu estar falando isso, era pra você já saber".
1. **Cada aba surpreende mais que a anterior.** O nível não cai depois da primeira tela. Cada aba tem o seu momento, ligado ao ofício, e a escalada é planejada no `roteiro.md` (uma linha por aba: o momento e por que ele é maior que o da aba anterior).
2. **A IA só cria em cima do produto real, para despertar vontade de comprar.** Olhe todos os produtos do cliente e escolha, por aba, qual produto real em qual cena faz a pessoa querer: a chapa como ilha de cozinha, o café na xícara sob luz de manhã, o tênis em movimento. A foto real entra como referência no Nim ou no prompt do ChatGPT (completo, em inglês, 4K).
3. **Confira o resultado contra a foto original:** forma, veio ou estampa, rótulo e **cor medida**. O gerador costuma deslocar o matiz. Se a forma está certa e só a cor fugiu, corrija só a cor do produto com máscara, como na receita da Marbrasa (`projetos/marbrasa/cenas-ia/`, matiz girado para o da chapa). Se a forma mudou, refaça. A peça sai marcada como "imagem ilustrativa".
4. **Nunca invente o que a empresa não tem:** máquina, fábrica, prédio, frota, equipe, estrutura ou lugar. O cliente pensaria "isso a gente não tem, foi criado". O "uau" do processo vem do código sobre as fotos reais.
5. **Os mínimos detalhes também são do ofício, sem enjoar.** Botão, seta, filtro, ficha, link e a barra do celular respondem ao toque com o verbo do negócio, um verbo por tipo de elemento. Na pedra: o botão é polido (uma faixa de brilho atravessa uma vez), a seta é cortada (o fio desenha o sublinhado) e a chapa brilha onde o mouse passa. As regras de dose:
   - o efeito acontece uma vez por gesto, nunca em loop;
   - no máximo 3 verbos no site inteiro;
   - nada de sombra de cartão nem pulo grande;
   - nada no dedo que atrapalhe a rolagem;
   - tudo desligado com movimento reduzido;
   - teste do enjoo: fazer o mesmo gesto 10 vezes seguidas não cansa.

   Receita em `projetos/marbrasa/site/src/estilo/toque.css` e `src/comum/toque.js`.
6. **Diferencial antes do código.** Abra os concorrentes da região e o líder do segmento, liste o que todos fazem igual ("genérico arrumadinho") e escreva o que só esse cliente terá.
7. **Revisão de fidelidade no fim de todo site** (etapa 9, obrigatória): nada no site novo pode fazer o cliente pensar "isso a gente não disse". Vale para princípio, número, ano, prêmio, promessa, serviço, prazo e virtude.

8. **A página não desce crua, e também não desce sempre do mesmo jeito.** Cada trecho escolhe uma forma de descer do cardápio abaixo, com o ofício do cliente. As regras:
   - alterne um trecho "preso e animado" com um trecho que desce normal, para respirar;
   - nunca a mesma forma duas vezes seguidas;
   - no máximo 3 trechos presos por aba;
   - no celular, nada prende por mais de 2 telas de rolagem;
   - com movimento reduzido, tudo desce normal e nada some.
   O cardápio, com exemplos:
   - **Preso, a matéria muda:** a tela para e a rolagem vira o relógio do ofício. Exemplo: a serraria da Marbrasa (a chapa cortada e polida); no café, o grão caindo na água.
   - **A câmera recua:** começa no close do produto e abre até a cena inteira, com palco sticky. Exemplo: a cozinha da Marbrasa.
   - **Desliza de lado:** a rolagem vertical vira um trilho horizontal, como chapas num cavalete, garrafas numa prateleira ou pratos num balcão.
   - **Camadas se separam:** o texto e a imagem sobem em velocidades diferentes, como lâminas saindo do bloco ou folhas de um cardápio.
   - **Cortina do material:** a seção seguinte entra cobrindo a anterior com a borda do material (fio de pedra, onda de café, costura de tecido).
   - **Contagem do dado real:** um número da ficha anda conforme a rolagem, só número que a empresa declarou.
   - **Descida normal, de respiro:** só surgir ao entrar. É obrigatória entre dois trechos presos.
   O roteiro marca a forma de cada trecho numa linha. O revisor confere a alternância nos prints e no vídeo de prévia.

   **O cardápio ampliado está em `references/formas-de-descer-e-detalhes.md`.** Ele foi tirado da varredura de 17/12/2026: 95 sites da Profitize em vídeo e 604 itens do Integra testados ao vivo. Tem três partes:
   - mais 11 formas de descer: câmera avança, fecho em anel, a luz atravessa o tempo, o fio do processo acende, encaixe, janela com a forma do ofício, fundo por recortes, trilho com linha de passagem, percurso com paradas, a roda, contagem no instrumento;
   - as regras de vontade de comprar: botão no clímax, a escolha vai até o fim, "um como este", saída para o indeciso, formulário-frase do WhatsApp, legenda de prova;
   - os verbos de toque por segmento.

   Leia esse arquivo nas etapas 5 e 6.

9. **O produto conduz a descida.** Isto é o que o Lucas quer dizer com "rolagem dinâmica e ousada" (ele mandou uma gravação de quatro sites em 17/12/2026).
   - O produto real sai da abertura e atravessa a página. Em cada seção, chega num estado novo, na ordem da compra:
     - inteiro, para dar desejo;
     - aberto ou explodido, com o nome real de cada parte, como prova;
     - montado ou embalado, que é o que a pessoa recebe;
     - a fileira para escolher, com o botão.
   - O texto fica pequeno, ao lado.
   - A troca de variante repinta o fundo.
   - O fim é sempre a escolha.
   - Em todo site, a aba do carro-chefe (ou o Início) tem esse trecho, planejado no `roteiro.md` como a forma principal daquela aba.
   - Só entram os estados e as partes que o produto tem de verdade.
   - Exemplos por ofício:
     - **Pedra:** o bloco se abre nas chapas; a chapa polida vira bancada; a fileira das pedras.
     - **Lanchonete:** o lanche se abre em camadas e entra na caixa do combo.
     - **Bebida:** a fileira de latas gira e a cor muda com o sabor.
     - **Distribuidora:** a caixa se abre nos produtos das indústrias que ela representa; o pedido montado.
   - Receita técnica: `references/receitas-tecnicas.md` §39.

10. **Cada empresa é uma empresa: nada se aplica igual em todo cliente.** O Lucas, em 17/12/2026: "cada vez que eu te mandar uma empresa nova, você faz todo aquele passo a passo e vê qual se encaixa melhor".
    - Sempre o passo a passo inteiro: raio-x, marca, diagnóstico, pesquisa, conceitos e roteiro.
    - Do cardápio, escolha só o que o produto e o ofício daquela empresa pedem:
      - qual estado do produto conduz a descida;
      - quais formas de descer vão em volta;
      - quais verbos de toque;
      - onde a IA entra, sempre sobre o produto real.
    - O `roteiro.md` traz uma tabela "Escolhas para esta empresa", com uma linha por escolha: o que foi escolhido, por que serve a ESTA empresa, e o que foi descartado do cardápio e por quê.
    - O revisor reprova o roteiro se a mesma combinação do último site aparecer sem justificativa do ofício.

## Etapas
Uma pasta por cliente: `projetos/<empresa>/`. Duas etapas param para aprovação do Lucas (🔒). Numa missão do painel, pare sempre nessas duas etapas. Numa conversa em que o Lucas não está, siga com a recomendação e registre isso no topo do `roteiro.md`.

### 0. Briefing (quatro perguntas, só se o Lucas estiver na conversa)
1. Qual o objetivo principal do site: vender online, gerar pedido ou orçamento, atrair revendedor, fortalecer a marca, recrutar?
2. Quem é o público principal?
3. Qual produto ou serviço é o carro-chefe, o que a empresa mais quer vender?
4. Tem concorrente que a empresa quer superar?

Se ele não souber ou não estiver, siga: a etapa 4 deduz pelo site e marca como **hipótese**.

### 1. Raio-X do site inteiro
```bash
python "$PASTA_DA_SKILL"/scripts/raio_x.py <link> projetos/<empresa>/raio-x
```
- O script visita as páginas internas e segue a paginação das listas (página 2, 3…), baixa as imagens, guarda o logo em SVG quando existe e lista os vídeos.
- Leia o `dossie.md` e **olhe todos os prints e as imagens** com a ferramenta de imagem.
- Se faltou alguma página (o menu tem uma aba que o raio-x não visitou), rode de novo passando o link dela.
- Se o site não abrir, use a busca e a leitura de páginas da web e peça ao Lucas o logo e as fotos. **Não siga com genérico.**

### 2. Marca e inventário
Siga `references/marca-e-inventario.md` e crie dois arquivos:
- **`marca.md`:**
  - o logo (nunca redesenhado);
  - a paleta medida com `scripts/paleta.py`;
  - a tipografia;
  - o tom de voz com 3 frases reais;
  - os slogans e hashtags, exatos.
- **`inventario.md`:** tabela com a contagem de páginas, produtos, fotos, vídeos, textos, números e contatos, e o destino de cada um no site novo.
- **Medição e cookies do site antigo** (acréscimo de 17/12/2026, lição da aba Tools da Profitize Build): procure no HTML do site antigo o Meta Pixel (`fbq`, `pixelIds`, PixelYourSite), o Google Analytics e o Tag Manager (`gtag`, `GTM-`), outras tags (Clarity, Hotjar) e o aviso de cookies da LGPD. Anote tudo no inventário. A proposta não instala nenhuma tag; na apresentação, entra o pedido "levar as mesmas tags e o aviso de cookies na publicação oficial", senão o cliente perde os dados dos anúncios.

### 3. Diagnóstico (`diagnostico.md`, uma página)
- **Quem é:** o que vende, para quem, onde atua. Só o que está no site ou numa fonte citada.
- **Posicionamento:** premium, popular, técnico, familiar… e a prova disso.
- **A promessa:** a frase que o cliente deveria lembrar.
- **O que o site atual erra:** 3 a 5 tópicos, olhando os prints.
- **O gesto do ofício:** uma frase.
- **O que falta:** pedidos à empresa, como logo em alta, fotos maiores e números que não estão no site.
- **Descoberta do negócio (`descoberta.md`, junto com o diagnóstico):** siga `references/descoberta-do-negocio.md`. As 12 perguntas com a fonte de cada resposta, **o modelo de negócio** (B2B industrial, distribuição, serviço, local, D2C, luxo, marketplace, drop, institucional ou híbrido), a jornada de compra, as objeções e as **oportunidades que o site antigo não aproveita**. Segmento que a skill ainda não cobriu: use o método de 5 passos do mesmo arquivo, sem forçar um segmento parecido.

### 3b. DNA digital (`dna.md`)
Siga `references/dna-digital.md`. Uma tabela com cada decisão (público, tom, linguagem-base, cores por papel, letra, imagem, nível de movimento de 0 a 3, densidade, técnica…), **o porquê ligado ao negócio** e o que ela proíbe. Antes, leia `references/registro-de-projetos.md`: o projeto novo não repete a paleta, a letra de exibição, a forma da página, o menu nem o momento orquestrado do anterior, a não ser que o DNA explique.

### 4. Pesquisa de mercado e referências (`pesquisa.md`)
Siga `references/pesquisa-de-mercado.md`. É a etapa que mais pesa no resultado: aqui o Pixel entende o negócio melhor que o próprio site dele.
- **O negócio:** oferta principal, para quem, proposta, **objetivo do site** e ação final.
- **O segmento:** o que o cliente valoriza, os momentos de uso e as palavras do ofício.
- **Concorrentes da região:** de 3 a 5, com os prints tirados pelo `raio_x.py --so-prints`. Anote o que nenhum deles faz.
- **Referências internacionais:** os líderes mundiais do segmento e os sites premiados (Awwwards e similares), anotando a mecânica de cada um e o link.
- **A ideia que deixa todo mundo para trás:** uma frase.

### 5. 🔒 Três conceitos
Use `pesquisa.md` e `references/biblioteca-de-gestos.md`. Três ideias diferentes entre si, cada uma com:
- nome curto;
- o gesto;
- a cena de abertura (os primeiros 3 segundos);
- o momento "caramba";
- o botão de ação em que termina (o do objetivo do site);
- **a forma da página, com nome** tirado do ofício (romaneio para a distribuidora, objeto no pedestal para a indústria, cardápio escrito à mão para o restaurante). Os três conceitos não podem ter a mesma forma nem o mesmo menu;
- **o simulador do ofício** (`references/padrao-internacional.md`), com as regras que a empresa precisa declarar;
- **qual referência inspirou** (com link) e o que muda para ficar com a cara da empresa;
- **por que deixa os concorrentes da região para trás.**

Recomende uma, explique por quê e espere o Lucas escolher.

**Como chegar aos três (acréscimo de 17/12/2026):** siga `references/direcao-criativa.md`.
- Nomeie primeiro "o de sempre" do segmento e recuse; liste 7 coisas do mundo do público.
- Os três caminhos diferem em pelo menos 3 de 5 eixos e cada um ganha o cartão de 9 linhas (nome, tese, fundo, letra, acento, imagem, movimento, de onde vem, sensação).
- Dê nota na matriz de 7 critérios, com evidência. O mais fácil de programar não ganha por ser fácil.
- O caminho escolhido recebe doações dos outros dois e vira o `contrato.md` (5 blocos e o livro de decisões).
- **A ousadia obedece ao nível de movimento do DNA** (`dna-digital.md`): no nível 1 ela é tipográfica ou editorial, no 3 é a matéria mudando com a rolagem.
- Os três caminhos são os três cartões do painel (`conceitos[]` em `missao-do-painel.md`).

### 6. Mapa do site e roteiro (`roteiro.md`)
- **Mapa das abas**, ajustado ao segmento: Início (experiência-assinatura), Produtos ou Serviços (catálogo completo com busca e filtro), Sobre, Vídeos ou Galeria (se houver material) e Contato. Ajuste a ordem e o peso de cada aba pelo modelo de negócio (`references/arquitetura-da-informacao.md`): na indústria a ficha técnica pesa mais, no D2C a página de produto, no serviço o caso e o método.
- **Para cada aba:** o que aparece, o que a pessoa faz, a microexperiência daquela aba e o texto em português de gente.
- **Plano de direção de arte antes do código** (`references/direcao-de-arte.md`): de 4 a 6 cores com nome e hex (as da marca primeiro), as fontes e o papel de cada uma, o rascunho em texto de cada aba e o alinhamento, e três princípios. Depois revise o plano contra os sinais de página de IA e anote o que mudou e por quê. Textura e som (opcional, desligado até a pessoa ligar).
- **Um botão principal por aba**, com verbo e o que a pessoa leva ("Montar meu pedido"), e no máximo um secundário com outra cara. O principal volta depois do simulador, depois da prova e no fim da aba.
- **As dúvidas que travam a compra** (de `pesquisa.md`), respondidas perto do botão só com o que a empresa diz.
- **Versão de celular de cada gesto.**

### 7. Imagens e vídeos
Escolha nesta ordem:
1. **Material do cliente**, tirado do raio-x, **sempre em HD, de 2K a 4K.** Foto do ChatGPT também: ela costuma vir com 1.672 px e é ampliada antes de entrar no site. Sem crédito no Nim, amplie aqui mesmo, de graça, com `python "$PASTA_DA_SKILL"/scripts/ampliar.py foto.jpg saida.jpg 3344` (Real-ESRGAN, roda no computador; baixa o modelo do Hugging Face uma vez). O SeedVR2 do Nim cria mais detalhe (4 créditos por foto, em 2x); o script local é mais fiel e alisa um pouco a textura fina. Depois de qualquer um dos dois, confira a cor média e o veio a 200%. O navegador nunca estica uma foto; quem amplia é o ampliador de IA (SeedVR2 no Nim), antes de construir. Recorte de fundo só em foto de fundo liso, conferindo a borda. O passo a passo, o custo e a conferência estão na seção "Fotos sempre em HD" de `references/fazer-desejar.md`.
2. **Gerado com IA**, para ambiente e cena, nunca para a embalagem ou o rótulo (a IA redesenha o rótulo). Use o gerador que estiver conectado (Higgsfield, Nim, fal, ou Wan rodando no computador):
   - Decida sozinho entre código e Nim pelo custo-benefício (seção "Efeito: código ou Nim?" de `references/fazer-desejar.md`) e diga na entrega quantos créditos gastou.
   - **Se o crédito do Nim não der para todas as peças, ou o Nim não estiver conectado:** escreva o `pedido-de-fotos.md` (um prompt pronto por imagem) e mande ao Lucas, que gera no ChatGPT e devolve as fotos na conversa. Nunca troque a foto por desenho por falta de crédito.
   - Primeiro a imagem-mestra, aprovada.
   - Depois o vídeo de 5 a 8 segundos, com câmera simples e quadro inicial e final definidos.
3. **Feito em código:** Three.js, canvas, SVG ou shaders. Estádio, mapa e prédio saem bem só com código.

Para transformar o vídeo em quadros:
```bash
bash "$PASTA_DA_SKILL"/scripts/fatiar_video.sh video.mp4 projetos/<empresa>/site/public/quadros/heroi 24 1600
```

### 8. Construção
A pilha padrão continua sendo o Vite com várias páginas. Saia dela só pela tabela de `references/arquitetura-tecnica.md` (Astro para muito conteúdo, a plataforma que a empresa já usa, Next.js só com quem vá manter), com o porquê no DNA. As cores, letras, raios e tempos do DNA viram `src/estilo/tokens.css` e nenhum componente foge deles.
Leia `references/receitas-tecnicas.md` e `references/seo-e-publicacao.md`. Se estiverem instaladas, use também:
- a skill `frontend-design` (contra o visual genérico);
- as skills de GSAP (animação certa e que respeita o movimento reduzido).
- Projeto Vite com várias páginas (uma por aba) e transição entre elas. Bibliotecas pelo npm, nunca por link externo.
- Abertura com o logo, no máximo 1,8 s, e que se pula com um clique.
- Uma mecânica-assinatura muito bem feita, e microinterações em tudo que se toca.
- Celular obrigatório. Movimento reduzido respeitado. A primeira tela em até 3 segundos no 4G.
- Botões de ação reais, com os contatos do raio-x.
- No rodapé, "Proposta · Real Forte Lab" até a empresa aprovar.

### 9. 🔒 Conferência
```bash
cd projetos/<empresa>/site && npm run build && (npx vite preview --port 4173 &) && sleep 3
python "$PASTA_DA_SKILL"/scripts/conferir.py http://localhost:4173 projetos/<empresa>/conferencia 10
```
Rode também em cada aba (`/produtos.html` etc.).
- Zero erros.
- Olhe cada print.
- O `conferir.py` roda no computador, no celular, no tablet, em tela grande, a 320 px, com movimento reduzido e sem JavaScript (nada pode sumir), e mede LCP e CLS. Leia os avisos dele.
- **Revisor de olho fresco:** depois dos prints, abra um subagente novo, sem o histórico da conversa. Ele recebe só os prints, a frase do gesto, a cena de abertura, a ação final, `references/direcao-de-arte.md` e o checklist. Ele faz o papel de uma pessoa com pressa, no celular, com uma mão só, indo do gesto até o botão. Ele aplica também os três testes do checklist: lembrança ("uma hora depois, o que você descreveria?"), olhos semicerrados (o botão é o ponto mais forte do print borrado?) e troca de logo. Responde com uma palavra (refazer prints, reconstruir, corrigir ou aprovar) e com os achados classificados: P0 impede o uso, P1 quebra função ou o celular, P2 estraga a experiência, P3 é detalhe. O olhar de design vem antes dos detectores automáticos, para não ser influenciado por eles. No máximo duas rodadas.
- Corrija um defeito por vez e tire novo print. Se o mesmo defeito resistir a 3 tentativas, pare e anote para o Lucas.
- Se estiverem instaladas, rode as skills `web-design-guidelines` (auditoria de interface e acessibilidade) e `web-quality-audit` (Lighthouse: desempenho, acessibilidade e SEO).
- **Legibilidade da letra, SEMPRE (pedido do Lucas, 18/12/2026: "as questões da letra têm que ser revisadas SEMPRE"):** `python "$PASTA_DA_SKILL"/scripts/legibilidade.py http://localhost:4173 projetos/<empresa>/conferencia/legibilidade`. Ele rola todas as abas no computador e no celular e mede cada letra contra os pixels reais atrás dela: foto, vídeo, canvas e fundo que muda de cor. Meta: **zero trechos abaixo de 4,5:1** (3:1 para texto grande). Olhe cada recorte. Seção presa que troca de cor (arco, variante que repinta a página) roda de novo com passo 0.25. Rode outra vez a cada mudança de fundo, de cor ou de foto, e de novo antes de mostrar ao Lucas. Os erros que ele já pegou:
  - texto cinza das abas claras sobre fundo escuro;
  - texto translúcido (opacidade .7) sobre fundo de tom médio;
  - botão que não herda a cor e fica preto sobre a chapa escura;
  - letra clara direto sobre foto, sem sombra curta de leitura nem véu.
- **Teste lado a lado (lei zero):** `python "$PASTA_DA_SKILL"/scripts/lado_a_lado.py projetos/<empresa>/conferencia projetos/<empresa>/lado-a-lado`. Mande só as folhas ao revisor de olho fresco (nunca o `gabarito.txt`) e pergunte qual tela parece ter custado mais caro. Se o nosso perder para alguma referência, corrija pela `references/interface-premium.md` antes de seguir.
- Passe o `references/checklist-qualidade.md` inteiro e corrija até passar. As **recusas contáveis** do `conferir.py` (3 seções seguidas com o mesmo fundo, rótulo em caixa-alta acima de título, fonte do padrão de gerador, parágrafo com mais de 45 palavras…) precisam estar zeradas.
- **Painel de ajuste escondido:** com `?ajuste` no endereço, uma caixa pequena deixa mudar ao vivo as durações, as curvas e o desfoque do movimento. O Lucas afina o ritmo olhando, em vez de pedir por texto. O painel não existe sem o parâmetro.
- **Vídeo de prévia:** grave com o Playwright (`record_video_dir`) 20 a 30 s rolando o Início no computador e no celular, passando pelo gesto. O vídeo mostra o movimento que os prints não mostram.
- **Índice de Qualidade Pixel (acréscimo de 17/12/2026):** `python "$PASTA_DA_SKILL"/scripts/indice_de_qualidade.py http://localhost:4173 projetos/<empresa>/indice projetos/<empresa>/indice/ficha-do-revisor.json projetos/<empresa>/links/relatorio.json`. A máquina mede técnica, acessibilidade e os sinais de IA; o revisor de olho fresco preenche a ficha (identidade, segmento, experiência, comercial e originalidade) **com evidência**, e sem evidência o critério vale zero. **Mínimo 90 de 100.** Abaixo disso, corrija em ciclos (P0 a P3, no máximo 3) como manda `references/pixel-quality-index.md`. Integração simulada (formulário sem destino) nunca conta como funcionando.
- **Revisão de fidelidade (obrigatória, depois de tudo pronto):**
  1. Rode a pré-triagem `python "$PASTA_DA_SKILL"/scripts/fidelidade.py projetos/<empresa>/site projetos/<empresa>/raio-x/textos.md <dados dos produtos>`. Ela lista cada frase e cada número do site novo que não existe no antigo.
  2. Abra um agente novo, sem o histórico, que compara frase por frase com o material do raio-x e escreve `projetos/<empresa>/revisao-de-fidelidade.md` com a tabela "sem origem ou sentido mudado".
  3. Cada linha sai com uma de três decisões: cortar, trocar pelo texto antigo ou virar pedido de confirmação à empresa.
  4. Nenhuma linha de gravidade alta (princípio, número ou promessa inventados) chega ao Lucas.
- **As cinco revisões em ciclo (protocolo de excelência, obrigatório):** tudo o que está acima é a ferramenta; o protocolo é a ordem. Passe as cinco, nesta ordem, e registre cada achado em `projetos/<empresa>/revisoes.md`:
  1. **Estratégica:** o site serve ao objetivo, ao posicionamento e ao público (`diagnostico.md`, `descoberta.md`, `dna.md`)?
  2. **Visual:** composição, proporção, tipografia, espaçamento, cor, imagem, hierarquia e direção de arte, **olhando no navegador** (prints, vídeo, legibilidade, lado a lado, zoom a 200%).
  3. **Técnica:** funcionalidades, responsividade, desempenho, acessibilidade, segurança, navegação e erros (`conferir.py`, `testar_links.py`, teclado, voltar do navegador, formulários, console).
  4. **Crítica:** o revisor de olho fresco como diretor criativo exigente que não participou, caçando defeito, decisão medíocre e elemento genérico.
  5. **Experiência do cliente:** um segundo subagente novo faz o papel de quem conhece a empresa agora e diz se sente profissionalismo, confiança, autoridade, clareza e diferença; a revisão de fidelidade entra aqui.
  Corrija, volte à revisão 1 e repita até uma volta inteira não achar nada P0, P1 ou P2. O que sobrar e depender da empresa vira pendência na entrega.
- **Validação antes de entregar:** responda no fim do `revisoes.md` as 10 perguntas de `references/protocolo-de-excelencia.md`, cada uma com sim ou não e a evidência. Um "não" relevante volta para a construção.
- Depois mostre ao Lucas.

### 10. Entrega (`apresentacao.md`)
- Cinco linhas: o que a empresa é, o gesto escolhido e por que ele vende mais.
- Lado a lado: o site novo, os concorrentes da região e as referências internacionais.
- Prints de antes e depois, lado a lado, por aba.
- O link de visualização.
- **O Índice Pixel (N/100)** com as pendências que ainda tiram ponto, o `dna.md` e o `contrato.md`.
- **O `revisoes.md`:** os ciclos das cinco revisões, o que foi corrigido em cada um e as 10 perguntas da validação respondidas com evidência.
- A linha nova em `references/registro-de-projetos.md` e o `aprendizados.md` do projeto (`references/evolucao-da-skill.md`).
- A lista de pedidos à empresa (da etapa 3).
- **A lista das peças ilustrativas:** cada imagem ou vídeo gerado por IA numa linha, com o arquivo e o pedido à empresa ("trocar pela foto real do copinho verde", "filmar a calda no balcão"). É o que separa a entrega do 10.
- O `CLAUDE.md` do projeto no formato de DESIGN.md (`references/cena-por-segmento.md`): materiais, cores por papel, tipografia por papel, Faça/Evite e Movimento. Cada seção-assinatura numa pasta própria (`src/secoes/<nome>/`), para ser trocada ou reaproveitada sem quebrar o resto.

## Regras inegociáveis
- **Nada inventado.** Onde faltar, escreva `[confirmar com a empresa]`. Depoimento ou avaliação inventados: nunca, nem como exemplo.
- **Só a marca da própria empresa.** Nada copiado de outra marca e nada de banco de imagens genérico. Das referências se leva a mecânica, nunca o layout, o texto ou as imagens.
- **É uma proposta.** Não vai ao ar no domínio da empresa nem em nome dela sem a aprovação dela.
- **Texto com cara de gente,** curto, no tom da marca, sem frase de efeito vazia.

## Lições do teste da Real Forte (nota 2/10 na primeira versão)
- **O símbolo da marca vira o guia do site.** Se o logotipo tem um objeto (torre, folha, engrenagem), ele vira uma peça 3D que acompanha a visita e "pisa" em lugares definidos de cada seção. Na Real Forte, uma torre de xadrez em Three.js anda em linha reta, como no xadrez, de casa em casa.
- **A peça só pisa em espaço vazio reservado para ela** (um tabuleiro, um pedestal). Nunca por cima de texto parado.
- **Cores vivas da marca, fundo claro.** Fundo escuro com cartões de vidro tudo igual foi lido como "amador e repetitivo". Use as cores da marca em faixas inteiras (azul, laranja) alternadas com branco.
- **Foto real de equipe e de cliente é obrigatória.** Procure primeiro numa versão anterior já aprovada pelo cliente (os artefatos guardam as imagens embutidas) antes de dizer que não há fotos.
- **Cada seção com uma forma diferente**, todas ligadas à metáfora do negócio (na Real Forte: triagem de sintomas, receituário, monitor de sinais vitais, prontuários). Repetir o mesmo cartão em toda seção derruba a nota.
- **A torre de reserva em SVG** entra quando o 3D não carrega. O site nunca fica sem o símbolo.

## Lições do teste da Fioretto (o copinho "tosco")
O site funcionava, mas a peça-assinatura parecia recorte colado. O copinho era um desenho chapado em SVG com bolas de sorvete feitas de círculos cortados da mesma foto, empilhadas como adesivos. Sem sombra, sem luz, sem peso. **O gesto certo com acabamento de clip-art derruba o site inteiro.**
- **A peça-assinatura é o lugar mais caro do site.** É onde a pessoa olha mais tempo. Ela tem de parecer foto ou filme, nunca desenho de código. Leia a seção "Acabamento premium" de `references/fazer-desejar.md` antes de construir.
- **Nada de montar o produto com formas de CSS ou SVG por cima de foto.** Círculo com foto dentro, listra chapada e borda lisa são lidos como amador na hora.
- **O movimento tem de ter física de verdade:** peso, queda, quique, respingo, gota, vapor. No vídeo de bebida, a água pula e respinga; no sorvete, a bola afunda um pouco e a calda escorre.
- **Teste do zoom:** amplie o print da peça-assinatura a 200%. Se parecer adesivo, recorte ou ícone, refaça antes de mostrar.


## Lições do segundo teste da Fioretto (nota 8/10: "estamos no caminho certo")
O mesmo site foi de "tosco" para 8 com quatro mudanças. Elas são o piso para qualquer cliente, não um extra:
- **Peça real em camadas:** produto gerado no Nim em folhas com a mesma luz, recortado (rembg) e montado entre a parte de trás e a frente da embalagem. A borda cobre a base do produto, e ele pousa com sombra, amasso e quique. A receita está em `projetos/fioretto/site-teste/LEIA-ME.md`.
- **Composição de vitrine na primeira tela:** palavra gigante de borda a borda com o produto por cima e o botão pousado nele. Régua: os demos de profitize.com.br, em `references/padrao-internacional.md` §2.
- **Uma tela por produto,** empilhando na rolagem, com o nome gigante e o botão com o nome do produto.
- **Revisor de olho fresco às cegas:** ele recebe os prints como "versão A" e "versão B", sem saber qual é a nova, e dá nota de 0 a 10 em três critérios: vontade em 3 s, acabamento de perto e se serve só para aquele negócio. Só mostre ao Lucas quando a nova ganhar nos três.
- **O que ainda faltava para o 10:** a embalagem verdadeira da marca (pedir a foto à empresa), matéria em movimento filmada (calda escorrendo, respingo) e uma troca de material entre as seções (vidro da vitrine, gelo, papel).

## Lições do teste da Fazenda Camocim (16/12/2026)
Nota do Lucas: **9/10** ("para um feijão com arroz, 10/10"). O piso está resolvido: marca, fotos em 4K, uma tela por produto, simulador, zero recusas. O que faltou para o 10 foi **ousadia**. A partir daqui, todo site leva pelo menos uma aposta além do piso, decidida no conceito (etapa 5) e não no fim:
- **Matéria filmada como capítulo:** um vídeo gerado no Nim, preso à rolagem, da matéria do ofício em movimento (na Camocim seria a cereja caindo e quicando no terreiro, a torra, o café escorrendo).
- **Uma peça que atravessa as abas:** o símbolo da marca (o jacu, o grão) sai de uma aba e chega na outra pela transição, em vez de cada aba começar do zero.
- **Uma cena que só aquele negócio tem,** grande o bastante para virar o print que a pessoa manda para alguém.
A ousadia de cada segmento, com exemplos reais e o caminho mais barato para fazer, está em `references/ousadia-por-segmento.md`; o exemplo do Lucas (a lata que sua com a rolagem) é a receita 37. Escreva a aposta no `roteiro.md` com o custo (créditos e peso da pasta) e confira com o revisor às cegas se ela subiu a nota de "vontade em 3 s".
- **Foto pequena do cliente vira 4K antes do código.** O site antigo tinha fotos de 900 a 1.900 px e embalagens de 500 px. Ampliadas no SeedVR2 (cerca de 83 créditos no total), viraram fotos de 3.840 px e embalagens de 2.096 × 2.592. Cada ampliação entra na lista das peças ilustrativas, com o pedido da foto original.
- **Confira o rótulo ampliado a 200%.** Letra grande e logo saem fiéis; letra miúda (selo, tabela) pode sair embaralhada. Se embaralhou, a peça aparece menor ou a letra miúda fica fora do enquadramento.
- **Vídeo com frase queimada na imagem entra inteiro, sem palavra gigante por cima.** O filme da Camocim já escreve "a força e a excelência da terra para o mundo"; por cima dele, só as notas dos cantos e o botão.
- **Rótulo branco some no recorte automático.** O rembg apagou a etiqueta branca do Icatu. Se o fundo é liso, recorte por preenchimento a partir dos cantos (limiar 28) e confira a borda.
- **Efeito feito em código sobre a foto real vale mais que imagem gerada.** O "olho do jacu" (lavoura cinza, só a cereja madura vermelha) saiu de uma máscara por cor sobre a foto do cliente, com os buracos do brilho preenchidos e o fundo desfocado tirado. Zero crédito e zero rótulo redesenhado.

## Lições da varredura completa das referências (15/12/2026)
Quatro varreduras, feitas a pedido do Lucas: os 48 exemplos do Claude CMS, as 92 landing pages da biblioteca Profitize Build, o código das 4 demos da Profitize e o catálogo inteiro do aitmpl.com. As fontes estão em `pesquisa-diaria/2026-12-15-varredura/`. O que entrou como regra:
- **Troca de material tem forma definida** (`padrao-internacional.md` §2, item 4): um palco só com a peça atravessando o site, a peça parada com o mundo trocando por variante, ou fundos nomeados como material. Nunca 3 seções seguidas com o mesmo fundo, e o `conferir.py` conta isso.
- **A matéria filmada é um capítulo**, não um efeito por cima (receitas 31 e 32). Antes de gerar, faça o teste literal da cena. O fundo do vídeo é o fundo da seção, e o loop não tem emenda.
- **A página imita o documento do ofício** e a prova diz o método (`cena-por-segmento.md`). O premium não muda de segmento; mudam o documento, a matéria e a prova.
- **Tipografia pela voz do mundo do cliente** (`direcao-de-arte.md`). Isso corrigiu uma contradição antiga: a skill mandava itálico e letra mono e, ao mesmo tempo, os listava como sinal de IA. Agora o itálico aparece uma vez por aba e a mono só com dado técnico real.
- **Simulador que diz não e oferece a saída,** com a conta inteira e o resultado preso no menu ou na barra de baixo (`padrao-internacional.md` §1).
- **Linhas novas de segmento:** indústria (a peça abre nas camadas de fabricação), distribuição (a operação contada por destino, "chega até mim?" na primeira tela), agro (calendário de safra) e oficina ou construção (a foto vira desenho técnico).
- **Acabamento invisível das demos** (receitas 18 a 30): palavra medida pela tinta, um gesto igual a um passo, curvas da casa, movimento reduzido que mantém a história e quadros carregados do grosso para o fino.
- **Peso da pasta por mecânica:** 3D leve ou código até 7 MB; filme preso à rolagem de 25 a 45 MB, com a primeira tela sempre em até 3 MB.

## O que entrou em 17/12/2026 (Pixel 2.0, por acréscimo)
Pedido do Lucas: "aperfeiçoar e agregar, não apagar". Tudo acima continua valendo. Entraram a descoberta do negócio, o DNA digital, a direção criativa com três caminhos e matriz, a arquitetura por modelo de negócio, a biblioteca criativa (18 linguagens e os sites feitos com IA), o anti-genérico, a arquitetura técnica, o registro de projetos contra repetição, o Índice de Qualidade Pixel (mínimo 90) e a evolução com aprovação: **regra nova vira proposta e só entra depois que o Lucas aprova** (`references/evolucao-da-skill.md`). O histórico fica em `CHANGELOG.md`, na pasta do plugin.

## Lições do teste da Marbrasa e pedidos do Lucas (17/12/2026), para TODA empresa
Pedidos do Lucas, com as palavras dele: "mantenha o mesmo nível" depois da primeira tela; "quero que os clientes batam o olho e vejam DIFERENCIAL, e não um site genérico mais arrumadinho"; e "eu não quero que o Nim crie nada além dos produtos... senão vão pensar 'nossa, isso a gente não tem, foi criado'... quero que aumente o nível e que desperte no cliente a vontade de comprar". Vale para qualquer segmento.
- **O nível não cai depois da primeira tela.** Toda seção que apresenta produto, linha ou processo tem o seu momento premium, ligado ao ofício. Na Marbrasa, a primeira tela é o tear (o símbolo pole a chapa) e as três famílias são a serraria: cada bloco é cortado pelo fio e polido na rolagem, um por vez, com o palco preso (`projetos/marbrasa/site/src/secoes/serraria/`). No café, seria o grão caindo na água a cada origem. Bloco de texto mais foto repetido três vezes é reprovado.
- **A IA só cria em cima do produto real da empresa, para dar vontade de comprar.** Em toda empresa, o Nim ou o ChatGPT (prompt completo em inglês, em 4K, entregue ao Lucas) põe o PRODUTO REAL do cliente onde ele fica irresistível: a chapa dela como bancada numa cozinha desejável, o café dela na xícara sob luz de manhã, o tênis dele no pé em movimento. A foto real do produto entra como referência, e o resultado é conferido contra o original (veio, cor, rótulo, forma). Se mudou, refaz.
- **Nunca invente o que a empresa não tem:** máquina, fábrica, prédio, frota, equipe, estrutura ou lugar. O cliente olharia e pensaria "isso a gente não tem". Na Marbrasa, a primeira cena gerada (um bloco no tear de fio diamantado) saiu do site por isso.
- **O "uau" do processo vem do código sobre as fotos reais**, como a serraria (corte e polimento feitos em código sobre a foto real de cada chapa) e o tear da primeira tela.
- **Diferencial contra o concorrente vem antes do código.** Abra os sites dos concorrentes da região e o líder do segmento, anote o que todos fazem igual e escreva o que só esse cliente terá. A pesquisa diária faz isso todo dia, por segmento.
- **O revisor de olho fresco pega o que os scripts não pegam:**
  - o voltar do navegador saindo da ficha;
  - botão claro sobre fundo claro;
  - a mesma ação com cinco nomes;
  - texto provisório à vista do público.

  Use as duas rodadas.

## Pedidos do Lucas no site da WS Naturais (18/12/2026), para TODA empresa
Palavras dele: "a tela principal é o lugar onde a pessoa vai abrir primeiro, tem que ser o lugar onde chama mais a atenção do cliente... faça animações incríveis e divertidas", "seja mais ousado nas animações... seja divertido atacando o cliente e as estratégias de marketing" e "que tudo o que conversamos esteja gravado para eu não precisar pedir das próximas vezes". Vale para qualquer segmento, sem ele repetir:
- **A primeira tela é a mais forte do site.** É ali que o produto real faz a coisa mais divertida e inesperada que ele faz de verdade: a granola derrama do pacote, o lanche se monta, a lata sua, o tênis pisa. O movimento começa sozinho ao abrir (curto, que se pula com um toque) e continua na rolagem.
- **Um brinquedo na primeira tela.** Um toque ou clique no produto faz o gesto do ofício: sacudir o pacote e derramar, girar a lata, apertar o lanche. Física de verdade (peso, queda, quique, giro), uma vez por toque, sem loop. No celular, o toque não trava a rolagem.
- **Os pedaços que se mexem saem da foto real do produto**, recortados (rembg com o alfa limpo: maior região, borda de 1 px) e conferidos a 200%. Se o recorte não passar, o prompt para o ChatGPT vai ao Lucas (peças soltas sobre fundo liso, fáceis de recortar), nunca desenho de código.
- **Ousado e divertido, com marketing de ataque:** títulos curtos e brincalhões e gestos que dão vontade de comprar. A brincadeira fica no título curto e no gesto; número, promessa e virtude continuam saindo só do que a empresa já diz.
- **Com movimento reduzido**, a primeira tela mostra o estado final parado (o produto e os pedaços já pousados), sem nada sumir.
- **O que o Lucas pede numa conversa vira regra gravada** na skill (por acréscimo, sem apagar) e no `CLAUDE.md` e `aprendizados.md` do projeto, com commit e push no mesmo dia.
- **Efeitos realistas, premium e internacionais, um novo por segmento** (Lucas, 18/12/2026: "para cada segmento vai ter um novo efeito, algo caindo, deslizando ou surgindo... efeito 4K junto com o ChatGPT e o Nim... um bom ponto de partida foi abrir o pacote e derramar as granolas, mas upar isso"). A matéria do produto decide o verbo; o efeito parece filmado (profundidade, desfoque de movimento, sombra de contato, peso por peça, luz coerente com a foto); cada site supera o efeito do anterior; a rota é código sobre recorte real, ChatGPT para peças e quadros 4K, Nim para matéria em movimento (com o custo aprovado antes). Tudo em `references/efeitos-realistas.md`, lido nas etapas 5, 7 e 8.
- **Bastante colorido, sem ficar infantil, repetitivo nem enjoativo** (Lucas, 18/12/2026: "verifica também se o site está bastante colorido sem ficar criança e repetitivo e enjoativo"). As cores saem das embalagens ou do material real da marca, nunca de uma paleta inventada. Cada aba ganha a cor de um produto. A cor forte entra só em faixa inteira e escura, com letra clara. Nos trechos claros entra o tom do produto bem clarinho (mesmo matiz, claro e pouco saturado, medido em OKLCH; misturar com branco em RGB deixa cinza sujo). Nunca duas faixas seguidas com a mesma cor e nunca mais de duas cores fortes por tela. A letra fica sempre em duas cores (a clara e a escura da marca). Atrás de uma foto com fundo próprio, a faixa usa a cor desse fundo, senão a emenda fica suja. Na conferência, meça a cor dominante de cada trecho (print de cada seção) e liste as seguidas parecidas, e o revisor de olho fresco responde: colorido? adulto? enjoa?
