# Padrão internacional: o que entra e o que não entra

Leia antes dos três conceitos e de novo na conferência. Vem da pesquisa diária de sites premium feitos por estúdios e por IA (Claude Code e outras). A pasta `pesquisa-diaria/` do repositório guarda as fontes de cada dia.

## 1. O que o concorrente jamais terá: o simulador do ofício
Os melhores sites feitos com IA não mostram o produto; **põem a pessoa para fazer o trabalho do ofício com cálculo de verdade**. Exemplos vistos na galeria do Claude CMS (https://claudecms.com/examples/):
- **Casa de chá:** escolhe temperatura, folha e tempo, e a xícara muda de cor e força.
- **Estação de esqui:** um controle de hora do dia recalcula a posição do sol e repinta a montanha.
- **Velaria:** troca tecido, área e vento, e o diagrama calcula a velocidade do barco.
- **Alfaiataria:** a pessoa dá as medidas e o site risca o molde do paletó e dá o preço.
- **Leilão:** sala de lances ao vivo com incremento real e calculadora da comissão do comprador.
- **Fretamento de jato:** planejador de rota que redesenha o mapa, a cabine e o orçamento item por item.
- **Fusão nuclear:** console que calcula a física e recusa o disparo impossível.
- **Museu:** planta baixa em SVG que leva à compra do ingresso com horário.

Como levar para os nossos clientes:
- O simulador usa **só a regra real da empresa**. Prazo, preço, limite e faixa que não estão no site antigo nascem **em branco**, com o rótulo de quem declara o número, e entram na lista de pedidos à empresa. Nunca preencha com valor "razoável".
- Exemplos de simulador por tipo de empresa (adaptar, nunca copiar):
  - **distribuidora:** montar o pedido do mix por caixa e ver o caminhão encher;
  - **indústria:** escolher a especificação e ver a peça ou a embalagem mudar;
  - **construtora:** trocar o andar e a hora do dia e ver a luz no apartamento;
  - **clínica:** marcar o sintoma e ver o caminho do atendimento;
  - **transportadora:** origem e destino redesenhando a rota e o prazo;
  - **sorveteria:** montar o copinho com peso e calda de verdade.
- O resultado do simulador termina no botão de ação do objetivo do site (pedido, orçamento, WhatsApp, visita), **levando o resultado junto**: o pedido montado vira o texto da mensagem (receita 14).
- **Ele não pede nada antes.** O resultado aparece antes de qualquer cadastro ou contato.
- **Ele diz não, explica por quê e oferece a saída.** "Acima da capacidade do caminhão pequeno em 2 paletes · [trocar para o truck]"; "Essa combinação não cabe no copinho de 300 ml · [ir para o de 500 ml]". A recusa usa a regra real e a unidade do ofício; regra que a empresa não declarou fica em branco com o nome de quem declara.
- **A conta inteira, não o preço de vitrine.** Quando houver preço, o simulador mostra cada linha (produto, frete, instalação, impostos), cada uma com a regra real do cliente.
- **O resultado viaja com a pessoa.** O total ou o pedido montado fica numa pílula no menu ("Pedido: 14 caixas") e, no celular, numa barra presa embaixo, junto do botão do WhatsApp.
- **Teste da utilidade:** ele ajudaria quem nunca vai comprar da empresa? Se não, é enfeite.
- **Cartão para compartilhar:** no fim, gere um cartão vertical 1080 × 1350 com o resultado, o logo pequeno e as cores da marca, com o botão "Mandar no WhatsApp" (`navigator.share` no celular, baixar no computador). Teste do print: fica bonito como captura e não tem número inventado.
- **A escolha vai para o endereço** (receita 15), para o mesmo link reabrir o mesmo resultado.
- **Quando o serviço depende do endereço, o simulador sobe para a primeira tela.** Distribuidora, gás, água, energia, internet e assistência técnica: de 2 a 3 campos (CEP ou cidade, tipo de cliente, linha de produto) respondem "chega até mim?" na abertura, sem cadastro. A região atendida e o dia de entrega só entram se a empresa declarar; até lá, o campo responde "[confirmar com a empresa]".
- **O produto faz a função dele sobre a própria página** (receita 30). A lente deixa nítido o site embaçado; o protetor escurece só onde cobre; a película escurece o vidro; o filtro limpa o que passa por ele. É o simulador do ofício sem formulário: a pessoa vê o produto trabalhando.

## 2. Cada segmento fala de um jeito (e continua premium)
O premium não é um estilo só. Cada ofício tem o seu registro, e o site tem de soar como o melhor daquele ofício:

| Segmento | Registro | Tipografia e cor | Detalhe que mostra o nível |
|---|---|---|---|
| Fotografia, arte, museu | silêncio, espaço | fina e grande, uma cor dona da página | a foto real ocupa o espaço, nada disputa com ela |
| Advocacia, contabilidade, banco | autoridade | serifada clássica, carvão e bronze ou marinho | logotipo vertical que encolhe na rolagem, frase que se preenche ao rolar |
| Indústria, tecnologia de ponta | precisão | grotesca firme, fundo escuro, dado ao vivo | números técnicos reais em faixas finas, console que calcula |
| Hospitalidade, chá, café, comida | calma e apetite | serifada editorial, papel, tons da matéria | data e hora reais (próxima torra, horário de hoje), frase concreta de quando chega |
| Esporte, turismo | energia, lugar | grotesca enorme, cor do lugar | condição ao vivo (pistas abertas, maré, clima) |
| Comércio e varejo local | confiança prática | robusta, cores da fachada | retirada, entrega e balcão de verdade, com horário |

**Orçamento de efeito por tipo de negócio:**
- **Ofício técnico** (indústria, energia, tecnologia, engenharia): pode ter efeito abstrato (shader, fundo vivo, partícula, dado ao vivo).
- **Lugar e serviço** (restaurante, loja, clínica, escritório, hotel): o movimento vem da foto ou do vídeo real do lugar, não de efeito abstrato.
- **Produto** (alimento, bebida, cosmético, moda): a peça aparece grande, com uma foto diferente por seção e matéria que se mexe (`fazer-desejar.md`).
- **Claro ou escuro:** decida com uma frase sobre a cena física: quem usa, onde e sob que luz. O comprador da distribuidora no celular, no galpão, de dia, pede fundo claro e contraste alto.

**O botão diz o que a pessoa leva:** verbo + coisa ("Montar meu pedido", "Pedir orçamento da obra", "Ver lojas abertas"). Nunca "Saiba mais", "Enviar" ou "Clique aqui".

**Duas portas quando há dois públicos:** se a empresa vende ao consumidor e ao lojista, abra as duas portas logo no Início.

**Frase de abertura concreta**, nunca slogan: "Torrado na terça. Na sua porta na sexta." vale mais que "Qualidade em cada grão". Use os fatos do próprio cliente.

**A composição de vitrine (o nível que o Lucas pediu: profitize.com.br, seção Projetos).** Os quatro demos de lá (Fermento, pizzaria; Torra, café; Grau, ótica; Prado, financeiro) dividem cinco mecânicas. São elas que separam o site premium do "título à esquerda, foto à direita" de modelo pronto:
1. **Palavra gigante + produto na frente.** O nome do produto ou a frase de duas palavras ocupa a largura da tela, **medida pela tinta da fonte para encostar nas duas bordas** (receita 18; o "15 a 20 vw" erra de fonte para fonte), e a peça real recortada fica POR CIMA da metade de baixo das letras. O texto pequeno se divide nos dois cantos de baixo (à esquerda o fato do ofício, à direita o contato ou o horário). O botão pousa em cima do produto. No celular, a palavra continua de borda a borda.
2. **Uma tela por produto, presa na rolagem.** A seção fica parada enquanto a rolagem troca o produto: a palavra gigante vira o nome do sabor ("Margherita", "Calabresa"), a peça é trocada com um giro ou uma queda, e o botão leva o nome dele ("Pedir margherita"). Um contador discreto ("Sabor 1 de 5") mostra onde a pessoa está. **Um gesto = um passo** (receita 22): sem detectar a intenção da roda, o trackpad pula três produtos de uma vez. Setas, pontos e teclado também trocam.
3. **Mídia dentro da frase.** Uma foto ou um vídeo pequeno entre duas palavras do título ("Torra [xícara] Café"). Fica no tamanho de uma palavra, com cantos retos e sem moldura.
4. **Troca de material, não de cor de cartão.** Foi o que faltou para a Fioretto passar do 8. Três formas, da mais forte para a mais simples:
   - **Um palco só, e a peça atravessa o site** (receita 19). Um único produto vai do herói ao cardápio, ao forno, à caixa e ao pedido; cada cena é uma etapa do ofício. A janela da cena tem a forma de um objeto do ofício e muda de forma (boca do forno → cartão → caixa), com camadas de matéria real subindo dentro e o fundo passando por uma rampa de cores medidas nas fotos (receita 20).
   - **A peça fica parada e o mundo troca por variante.** O produto real continua no lugar; fundo, cor do líquido, rótulo e a matéria-prima daquela variante (fruta, grão, lasca de madeira) mudam juntos em volta. É o contrário da tela por produto, em que a peça troca. Serve para qualquer linha com variantes: sabores, linhas de produto, acabamentos.
   - **Fundos nomeados como material.** No plano (`direcao-de-arte.md`), de 3 a 4 fundos com nome de material do ofício (na sorveteria: vidro da vitrine, mármore do balcão, papel do copinho, calda escura), cada um com a sua cor de texto e de acento. **Nunca 3 seções seguidas com o mesmo fundo** (o `conferir.py` conta). As seções chegam com borda de matéria (curva que assenta ou papel rasgado, receita 21), nunca com reta seca.
5. **Dois tipos, contraste forte, escolhidos pela voz do ofício.** Uma fonte de exibição com personalidade e uma de texto neutra; não há terceira família. A fonte sai do mundo do cliente (cartaz de feira, letreiro pintado, egípcia de embalagem, grotesca de placa industrial), nunca de uma lista fixa: Playfair, Newsreader, Instrument Serif, Fraunces e Space Mono já são o "padrão de gerador". O itálico aparece **uma vez por aba** (na abertura ou na tela do produto), e a letra mono só onde há dado técnico real. Fatos curtos do processo, com número real do cliente ("Massa de 48 horas", "Doze minutos a 210 °C").
6. **A transição é o verbo do ofício** (receita 26). A pizzaria corta em fatias, o café sobe como folha, a ótica desfoca e foca, a padaria levanta farinha. A troca de produto e o pulo longo do menu usam esse verbo, não um esmaecer qualquer.
7. **A matéria filmada é um capítulo em tela cheia** (receita 31), entre duas seções de produto: calda escorrendo, colher afundando, grão no vapor, líquido caindo. O fundo do vídeo é o fundo da seção. Gerada no Nim enquanto a empresa não filma a dela, marcada como ilustrativa.
8. **A abertura conta o número do processo** (receita 25): "0 h → 48 h de fermentação", "20 °C → 210 °C". Ela nunca passa do que realmente carregou, e a saída é o gesto do ofício. Só com número real do cliente.

Leve a mecânica, nunca o layout, o texto, as fotos ou a gravura. Os demos usam CNPJ de exemplo, preços e lotes inventados: isso não entra aqui. Número só se o cliente tiver.

**Prova pelo calendário do ofício.** O tempo real do ofício vale mais que selo: tabela de safra (que fruta existe em que mês) para quem planta ou distribui hortifruti; prazo acompanhando a peça ("dia 1 → dia 7") para quem fabrica sob encomenda; horário do turno para padaria e fábrica. Só com o calendário que a empresa declarar.

**O padrão de acabamento invisível das demos** (receitas 27 a 29): um jogo de 4 curvas com nome por site; hover desligado enquanto se rola; "apertado" no toque só depois de 70 ms; modo pressa (quem rola rápido não vê animação atrasada); movimento reduzido que mantém a história inteira com corte seco; Lenis fora do toque; WebGL só com placa de vídeo de verdade.

**Faixa viva no topo ou no rodapé:** uma linha com o dado real do dia (aberta agora, próxima entrega, estoque, horário de hoje). Faz o site parecer em operação, não um folheto. A variante mais forte é a **data de corte calculada pela regra real**: "Pediu até 13h de quarta, chega quinta". É calculada no código a partir da regra declarada pela empresa, nunca escrita à mão; sem a regra declarada, a faixa não entra.

**O premium não muda de segmento para segmento; mudam o documento, a matéria e a prova.** É a conclusão da varredura da galeria Claude CMS. Os sites fortes têm (a) uma ideia de material só, (b) uma cor que pertence a essa matéria, (c) um simulador que fala a unidade do ofício e (d) a prova pelo método. Os fracos usam a mesma casca para qualquer assunto, e é isso que denuncia o site feito por IA.
- **A página tem a cara do documento do ofício:** folha de desenho naval na velaria, painel de equipamento no fabricante de áudio, catálogo de leilão impresso, corte de engenharia na usina. No Brasil: romaneio ou nota de carga (distribuidora), laudo (laboratório), planta e memorial (construtora), ficha técnica (indústria), receituário (clínica), comanda (restaurante), placa de sabores (sorveteria). Escreva no roteiro: "a página é diagramada como [documento]".
- **Prova pelo método:** dizer como o número foi obtido vale mais que o número ("medido em cinco pontos da pista, sem média"; "pesado na saída da fábrica"). Cada número do site diz de onde veio.
- **Cadeia de procedência:** cada etapa com o seu documento (fazenda, lote, torra, envase; matéria-prima, laudo, ensaio). Só com documento real do cliente.

## 3. O que NÃO entra (reprovado mesmo aparecendo em galerias)
- **Produto desenhado em CSS ou SVG chapado** (relógio, frasco, saco de café, ferramentas em ilustração plana). Fica com cara de clip-art; é o erro do copinho da Fioretto. Produto é foto ou geração realista.
- **Clichê de SaaS:** gradiente roxo, cartão de vidro, bolhas pastel, painel falso com números inventados.
- **Número inventado** para dar credibilidade ("4,9 de 38 mil avaliações", "99,99% de disponibilidade") sem fonte do cliente.
- **Copiar** layout, texto, marca, foto ou código de outro site. Das referências se leva só a mecânica.
- **Efeito que não conta nada do negócio** (partícula solta, cursor enfeitado) e **biblioteca externa por link** (só pelo npm, dentro do projeto).
- **Fonte paga sem licença** e **vídeo pesado** sem versão leve para o celular.
- **Os sinais de página gerada por IA** listados em `references/direcao-de-arte.md` (creme com terracota, cartões iguais, rótulo em caixa-alta acima de todo título, "surge e sobe" em toda seção…).
- **Gatilhos de manipulação:** escassez falsa, contagem regressiva, "últimas unidades", preço âncora, isca. Garantia, teste grátis e "sem compromisso" só se a empresa declarar.
- **Página "nós contra o concorrente"** ou "alternativa a X": expõe o cliente e foge do escopo.
- **Quiz com resultado de frase de efeito** ("Você é um Arquiteto da Meia-Noite").
- **Imagem de banco ou cena 3D da comunidade** (Unsplash, Spline de terceiros) no lugar do produto do cliente.
- **Cadastro antes da ferramenta,** pop-up de e-mail e contagem de visitantes.

## 4. Onde pesquisar (a tarefa diária usa esta lista)
- **profitize.com.br/build/landing-pages** (92 landing pages, uma por nicho, cada uma com vídeo de prévia). A frase de cada uma ("[segmento]: [a peça] faz [movimento]") é o melhor mapa de gesto por segmento que existe. **Limite:** é feita para negócio local e consumidor final; não tem indústria pesada, distribuidora, atacado nem agro de produção. Para esses, o método das 5 perguntas da `biblioteca-de-gestos.md` continua sendo o caminho.
- Skills de direção de arte do catálogo aitmpl que ensinam e não precisam ser instaladas: `greatpages-landing-page` (brasileira: riqueza mínima por seção, recusas contáveis, orçamento de palavras, os três testes da crítica) e `premium-web-design` (teste literal da cena, harmonia de fundo, variedade de menu).
- **profitize.com.br, seção Projetos** (indicação do Lucas: "eu quero premium assim"). Os demos ficam em `<nome>-demo.vercel.app`: prado, grau, torra, fermento. É a régua de acabamento para produto e comida. Não confundir com profitize.ai, que é um app financeiro atrás de login.
- **Antes de estudar uma indicação, gaste um minuto no título e no HTML.** Se for app atrás de login ou página só de entrada, registre como "descartado" no `pesquisa-diaria/` e siga.
- Galerias de sites feitos com IA: Claude CMS examples (https://claudecms.com/examples/), PROMPTBUILT gallery (https://promptbuilt.gallery/), claude-directory no GitHub.
- Sites premiados: Awwwards (Site of the Day, filtros WebGL e por categoria), CSS Design Awards, FWA, Godly, Siteinspire, Land-book, Kentico Site of the Year (bom para indústria, B2B e logística).
- Técnica com código aberto: Codrops (tympanus.net/codrops), exemplos do Three.js e do GSAP.
- Skills de design para Claude Code: Impeccable (github.com/pbakaus/impeccable), Taste Skill (github.com/leonxlnx/taste-skill), frontend-design da Anthropic (github.com/anthropics/skills), skills oficiais do GSAP (github.com/greensock/gsap-skills), premium-frontend-ui (github.com/github/awesome-copilot). Ler as regras e trazer só o que melhora esta skill.
- Catálogos de skills, agentes, comandos e prompts: aitmpl.com (código em github.com/davila7/claude-code-templates, mais de 900 skills), awesome-claude-design (github.com/rohitg00/awesome-claude-design), vibehackers.io, claudemarketplaces.com, skills.sh.
- Prompts e exemplos de sites com Claude Code: motionsites.tech (prompts de sites animados com prévia), styles.refero.design (estilos com DESIGN.md), markanamedia.com (galeria comentada), biblioteca de prompts da documentação do Claude Code (code.claude.com/docs/en/prompt-library).
- Skills de rolagem presa ao tempo (17/12/2026): `scroll-film` (github.com/buildwithrekt/unsl0p, pasta `skills/scroll-film`: filme em quadros-chave encadeados, vídeo com quadro-chave denso, carga do grosso para o fino; virou a receita 38) e a pasta `agent-skills/web-design` de github.com/MengTo/Skills (`scroll-scrubbed-visual-sequence`, `scroll-scrubbed-object-handoff`: um objeto passa de uma cena para outra calculado só pela posição da rolagem). Leve a mecânica; a geração delas é paga (fal.ai, Higgsfield) e fica de fora. A regra "nunca comprimir" da `scroll-film` conflita com o peso da pasta da casa: vale o nosso limite.
- Para estudar como as marcas organizam o próprio sistema visual (nunca para copiar): getdesign.md e github.com/VoltAgent/awesome-design-md.
- Textos de quem testou a fundo: o caderno "prompting for frontend aesthetics" (github.com/anthropics/claude-cookbooks), o fluxo de revisão de design com subagentes e Playwright (github.com/OneRedOak/claude-code-workflows), as "impressões digitais" do visual padrão de IA (samhenri.gold/blog/20260418-claude-design) e os prompts completos de 3D e shader (ileanamarcut.substack.com/p/claude-design).
- Quando a rede bloquear um site, busque o repositório do GitHub por trás dele: o código dos catálogos e das skills quase sempre está lá.
- Marcas líderes de cada segmento, no mundo e no Brasil.
