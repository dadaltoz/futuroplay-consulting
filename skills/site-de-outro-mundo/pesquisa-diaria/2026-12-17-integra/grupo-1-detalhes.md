# Integra, grupo 1: os mínimos detalhes (Botões, Formulários, Cabeçalhos e menus, Rodapés, FAQ, Preços)

Pesquisa diária de 2026-12-17 para a skill Pixel (Real Forte Lab). Fonte: https://integra.arsenalpages.com, página pública de cada item em `/componentes/<slug>`. 102 itens, todos abertos e testados.

Regras seguidas: sem login, sem compra, sem copiar prompt ou código. Só a demonstração pública e a descrição. Daqui sai só a mecânica (o que mexe, quando, quanto tempo). O texto, as imagens e o código deles ficam lá. As folhas de prints ficaram só na pasta de trabalho (`/tmp/claude-0/s/445550524274/scratchpad/integra/1/<slug>/folha.jpg`), fora do repositório, porque são imagens deles.

## Como foi testado

Cada demonstração foi aberta num navegador automático, em tela cheia (1280×720) e no celular (390×780), e passou pelo mesmo roteiro:

- 15 s parada, para ver o que se mexe sozinho. O mouse passou em 3 alturas.
- Mouse por cima de até 4 alvos (2 medidos quadro a quadro) e 2 ou 3 cliques.
- Digitação nos formulários:
  - e-mail errado `lucas@empresa` + Enter, depois o certo;
  - busca por `pagamento`, `pagto` e `xqzw`;
  - texto longo com Shift+Enter;
  - código de 6 números com Backspace;
  - régua com as setas, End e arrasto;
  - arquivo arrastado por cima e escolhido.
- Tab 7 vezes (anotando o anel de foco de cada um), depois Enter, Espaço e Esc.
- Rolagem da página e repetição com "movimento reduzido" ligado.
- No celular: toque no ☰.
- `form-etapas` também foi percorrido à mão, etapa por etapa, e `botao-segurar` foi segurado e solto antes da hora.

O tempo de resposta foi medido assim: "1ª mudança" é quando a tela mudou depois do gesto, e "última" é quando parou de mudar.

Na coluna "visto":

- **visto**: tem folha de prints e medição.
- **visto(dados)**: o teste mediu o efeito (nome, duração, repetição), mas a foto não o mostra bem.
- Quando a demonstração não mostrou uma parte que a descrição promete, essa parte vem marcada "(só descrição)" dentro da linha. Nenhum item ficou só na descrição.

Imagens de `images.unsplash.com` são bloqueadas aqui. Por isso, as miniaturas com foto de banco aparecem cinza em alguns prints. Isso não muda a mecânica.

## O que vale para o grupo inteiro (medido)

- **Tempo de resposta.** Todo botão, link e campo responde no quadro seguinte ao gesto (13–35 ms medidos). As transições terminam em 150 ms (cor, hover), 250–300 ms (abrir, trocar aba), 450–500 ms (encher, virar, crescer) ou 700 ms (ganhar cor, polir). Quase sempre usam a mesma curva, que acelera e freia no fim. Só os efeitos "de vitrine" passam de 1 s: a cortina do menu (1,6 s), o confete (2 s) e o carregando (1,8 s).
- **Foco do teclado.** Quase tudo que é clicável ganha o mesmo anel: contorno de 2 px laranja, com 2 px de folga.
  - Campos de texto não ganham anel: só a borda muda de cor (laranja no `form-campo-flutuante` e no `faq-busca-filtrada`; quase invisível nos campos de e-mail dos rodapés).
  - Alguns itens usam anel duplo branco (`botao-colchetes`, `botao-contorno-vidro`).
  - Nenhum botão ficou com o foco invisível.
- **Movimento reduzido.** Em todos os 102 itens, as repetições em CSS pararam com "movimento reduzido" ligado. É a regra da casa, e eles cumprem.
- **Repetição sem fim.** 24 dos 102 itens têm algo se mexendo sozinho sem parar (17 dos 45 botões): borda que gira, brilho que passa, pulso, respiração, chama. É a maior fonte de enjoo do catálogo.
- **Formulário mudo.** Cinco formulários não dão resposta nenhuma ao enviar: os 4 rodapés com newsletter e o `formulario-email-pilula`, que só mostra o balão do navegador em inglês. Todos os campos de e-mail nativos aceitaram `lucas@empresa`, sem ponto no domínio. Só o `form-newsletter` tem estados próprios em português.
- **Celular.** Dois itens quebram no celular: o `cabecalho-vidro-fixo` (os links vazam para fora da cápsula) e o `precos-tabela-recursos` (a tabela fica cortada à direita). Os demais empilham bem. Onde havia efeito só de mouse, às vezes o celular já mostra o estado final: em `precos-faixa-horizontal`, o botão aparece sem hover.

`[CONDUZ]` marca os itens que servem ao "produto que conduz a descida" (seção no fim).

## 1. Todos os itens, por categoria

### Botões (45)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [botao-3d-pressionar](https://integra.arsenalpages.com/componentes/botao-3d-pressionar) | visto | face desce sobre a base (transform 120 ms ease), hover sobe 2px | mouse/clique | 120 ms, 1x | não | botão principal com "prensar/carimbar" (gráfica, indústria) | 2 |
| [botao-arco-iris](https://integra.arsenalpages.com/componentes/botao-arco-iris) | visto | borda 5 cores gira (loop 2 s) + halo; hover filter 200 ms; aperta encolhe | tempo | loop | enjoa | nenhum (cor fora do produto) | 0 |
| [botao-aurora-viva](https://integra.arsenalpages.com/componentes/botao-aurora-viva) | visto | degradê multicolor flui (loop 6 s) + halo; hover halo cresce 300 ms; aperta scale 150 ms | tempo | loop | enjoa | nenhum | 0 |
| [botao-borda-movel](https://integra.arsenalpages.com/componentes/botao-borda-movel) | visto | feixe corre o contorno (loop 3,2 s); hover: fundo clareia e seta anda 150 ms; clique nada | tempo/mouse | loop | enjoa | só se virar "fio percorre o contorno 1x no hover" | 1 |
| [botao-borda-tracejada](https://integra.arsenalpages.com/componentes/botao-borda-tracejada) | visto | tracejado marcha em loop 1,2 s, no hover fica branco e acelera | tempo/mouse | loop | enjoa | área de envio de foto/planta (só parado e acelerando no arrastar) | 1 |
| [botao-brilho-orbital](https://integra.arsenalpages.com/componentes/botao-brilho-orbital) | visto | feixe gira nos cantos (loops 3 s e 6 s), hover realce interno 300 ms, clique afunda 300 ms | tempo | loop | enjoa | nenhum | 0 |
| [botao-brilho-passante](https://integra.arsenalpages.com/componentes/botao-brilho-passante) | visto | reflexo diagonal atravessa (loop 3,4 s); hover brightness 150 ms | tempo | loop | enjoa | é o nosso "polir" mas em loop: só a versão 1x/gesto | 1 |
| [botao-carregando](https://integra.arsenalpages.com/componentes/botao-carregando) | visto | clique: "Enviando…" com giro (700 ms) ~1,8 s → verde "✓ Enviado!" → volta sozinho; aria-busy; Enter também | clique/teclado | ~1,8 s + 2 s, 1x | não | envio de orçamento/pedido (todos); verbo do ofício no rótulo ("Pedido enviado") | 3 |
| [botao-chama](https://integra.arsenalpages.com/componentes/botao-chama) | visto(dados) | chamas tremulam (5 loops 1,5–2,1 s), hover cresce 500 ms | tempo | loop | enjoa | nenhum (cara de promoção barata) | 0 |
| [botao-colchetes](https://integra.arsenalpages.com/componentes/botao-colchetes) | visto | 4 colchetes se afastam do centro (250 ms, curva com mola leve) e escurecem; foco = anel branco duplo | mouse | 250 ms, 1x | não | "enquadrar/medir": topografia, ótica, fotografia, projeto | 2 |
| [botao-comando-copiar](https://integra.arsenalpages.com/componentes/botao-comando-copiar) | visto | pílula com o comando; ícone de copiar vira ✓ verde (cor 300 ms) e volta em ~2 s; Enter funciona | clique/teclado | ~2 s, 1x | não | copiar a referência do produto, a chave Pix, o endereço da loja | 2 |
| [botao-confete](https://integra.arsenalpages.com/componentes/botao-confete) | visto | clique/Enter solta confete em canvas com gravidade (~2 s); aperta scale 150 ms; reduzido não solta | clique | ~2 s, 1x | enjoa (festa a cada clique) | só no fim de um pedido grande, 1 vez | 1 |
| [botao-contorno-luz](https://integra.arsenalpages.com/componentes/botao-contorno-luz) | visto(dados) | 3 feixes giram nas bordas (loops 2,4–4 s); hover fundo 150 ms | tempo | loop | enjoa | nenhum | 0 |
| [botao-contorno-vidro](https://integra.arsenalpages.com/componentes/botao-contorno-vidro) | visto | contorno fino clareia e fundo acende (250 ms ease), sobe 1-2 px; aperta encolhe 250 ms; foco anel branco duplo | mouse | 250 ms, 1x | não | botão secundário de qualquer site sobre foto escura | 1 |
| [botao-copiar](https://integra.arsenalpages.com/componentes/botao-copiar) | visto(dados) | botão 36 px troca o ícone por ok por 2 s; hover fundo 150 ms | clique | 2 s, 1x | não | igual ao comando-copiar (mesma família) | 2 |
| [botao-dividido](https://integra.arsenalpages.com/componentes/botao-dividido) | visto | ação principal + seta que abre/fecha lista (opacity+translate 200 ms), aria-expanded, Tab entra nos itens com anel laranja, item acende no hover | clique/teclado | 200 ms | não | "Pedir orçamento ▾ WhatsApp / e-mail / ligar"; "Baixar ▾ catálogo / ficha" | 2 |
| [botao-download-progresso](https://integra.arsenalpages.com/componentes/botao-download-progresso) | visto | clique: botão encolhe (width 500 ms) e vira barra "Baixando… 44%… 96%" → "✓ Concluído" verde → volta; Enter/Espaço ok | clique/teclado | ~3 s, 1x | não, se o progresso for real | baixar catálogo/ficha técnica em PDF (progresso real do arquivo) | 2 |
| [botao-escala-mola](https://integra.arsenalpages.com/componentes/botao-escala-mola) | visto(dados) | mola (Framer, WAAPI): cresce 5% no hover (150 ms) e encolhe 5% no aperto (250 ms) | mouse/clique | 150–250 ms | não | genérico, botão de apoio | 1 |
| [botao-estrelas-cintilantes](https://integra.arsenalpages.com/componentes/botao-estrelas-cintilantes) | visto | 6 estrelas saltam ao redor no hover com mola (450 ms, curva que passa do ponto) e atrasos escalonados 0–200 ms; somem ao sair | mouse | 450–650 ms, 1x por hover | pouco | a mecânica (partículas escalonadas com mola) serve com o grão/lasca do produto; estrela roxa "IA" não | 1 |
| [botao-fita-deslizante](https://integra.arsenalpages.com/componentes/botao-fita-deslizante) | visto | no hover a cor desliza da esquerda e enche o botão (500 ms, curva lenta-rápida), rótulo inverte, círculo da seta fica laranja | mouse | 500 ms, 1x | não | "encher": café enchendo, tinta cobrindo, chapa sendo polida | 2 |
| [botao-glitch](https://integra.arsenalpages.com/componentes/botao-glitch) | visto | rótulo treme em camadas ciano/magenta (loop 550 ms enquanto o mouse fica) | mouse | loop no hover | enjoa | nenhum (estética de jogo) | 0 |
| [botao-gradiente-giratorio](https://integra.arsenalpages.com/componentes/botao-gradiente-giratorio) | visto(dados) | borda cônica gira (loop 4 s); hover fundo 300 ms | tempo | loop | enjoa | nenhum | 0 |
| [botao-holofote-cursor](https://integra.arsenalpages.com/componentes/botao-holofote-cursor) | visto | luz radial segue o cursor dentro do botão e na borda (aparece em 300 ms, some em 300 ms ao sair) | mouse | segue o mouse, sem loop | não | luz rasante na pedra, metal, joia, verniz (mesmo verbo "brilhar" da Marbrasa) | 2 |
| [botao-icone-expansivel](https://integra.arsenalpages.com/componentes/botao-icone-expansivel) | visto | círculo só com ícone vira cápsula com o texto (largura 450 ms, curva que freia no fim; texto entra 300 ms com 120 ms de atraso); também no foco do teclado | mouse/foco | 450 ms, 1x | não | botão flutuante de WhatsApp que abre "Falar com o vendedor"; "Baixar catálogo" | 2 |
| [botao-liquido](https://integra.arsenalpages.com/componentes/botao-liquido) | visto | onda de cor fica balançando no pé do botão (loop 5 s) e no hover sobe e enche (700 ms) | tempo + mouse | loop parado + 700 ms | a onda parada enjoa | café, bebida, tinta: só a parte "enche no hover", sem a onda em loop | 2 |
| [botao-magnetico](https://integra.arsenalpages.com/componentes/botao-magnetico) | visto | o botão anda alguns px na direção do cursor (500 ms, curva que freia), fica laranja e a seta gira 45° (300 ms); volta com mola | mouse | 300–500 ms | pouco | genérico de agência; só seta girando serve | 1 |
| [botao-metal-escovado](https://integra.arsenalpages.com/componentes/botao-metal-escovado) | visto | aço escovado em CSS (riscos finos + reflexo cônico); no hover um brilho desliza 1x (700 ms); aperta encolhe 150 ms | mouse | 700 ms, 1x | não | quem vende inox/aço/alumínio: o botão é do material do produto | 2 |
| [botao-neon-respirando](https://integra.arsenalpages.com/componentes/botao-neon-respirando) | visto(dados) | neon rosa respira (loop 3,2 s); hover acende 150 ms | tempo | loop | enjoa | nenhum | 0 |
| [botao-neumorfico](https://integra.arsenalpages.com/componentes/botao-neumorfico) | visto | 3 botões "sabonete" com sombra clara+escura; texto fica laranja no hover (200 ms), afunda ao apertar (sombra interna) | mouse/clique | 200 ms | não enjoa, mas é estilo datado | nenhum (sombra de cartão, cara de template) | 0 |
| [botao-ondas-clique](https://integra.arsenalpages.com/componentes/botao-ondas-clique) | visto (hover clareia 150 ms; onda de 800 ms medida, não fotografada) | igual ao anterior, mais refinado | clique | 800 ms, 1x | pouco | mesma família de botao-ondas | 1 |
| [botao-ondas](https://integra.arsenalpages.com/componentes/botao-ondas) | visto(dados; a onda dura 650 ms e não saiu na foto) | onda nasce no ponto do clique e se desfaz (650 ms linear) | clique | 650 ms, 1x | pouco | água, piscina, lavanderia: a gota cai onde o dedo toca | 1 |
| [botao-pilula-seta](https://integra.arsenalpages.com/componentes/botao-pilula-seta) | visto | pílula creme + círculo preto com seta; no hover o texto se afasta da seta (gap 150 ms) e o círculo cresce; entra subindo ao carregar | mouse/carregar | 150 ms, 1x | não | CTA principal de qualquer cliente, com a cor tirada do produto | 2 |
| [botao-pixel-retro](https://integra.arsenalpages.com/componentes/botao-pixel-retro) | visto(dados) | botão 8 bits com borda em degraus; sobe no hover e afunda no clique (150 ms) | mouse/clique | 150 ms | não | nenhum (estética de jogo) | 0 |
| [botao-play-pulsante](https://integra.arsenalpages.com/componentes/botao-play-pulsante) | visto(dados) | 3 anéis saem do play em sequência (loop 2,6 s); hover cresce 150 ms | tempo | loop | enjoa | só se o vídeo for o centro da aba e 1 ciclo ao entrar na tela | 1 |
| [botao-pulso](https://integra.arsenalpages.com/componentes/botao-pulso) | visto(dados) | anel pulsa em volta (loop 1,6 s) | tempo | loop | enjoa | nenhum (vira "pisca-pisca") | 0 |
| [botao-segurar](https://integra.arsenalpages.com/componentes/botao-segurar) | visto | ao segurar, uma faixa vermelha enche da esquerda em 1,2 s; ao completar vira verde "✓ Projeto excluído"; soltando antes, a faixa volta e nada acontece; aviso "Mantenha pressionado por 1,2 s"; Espaço segura pelo teclado | pressionar e segurar | 1,2 s, 1x | não | confirmar algo de verdade grande (cancelar pedido) — raro em site de empresa | 1 |
| [botao-seta-hover](https://integra.arsenalpages.com/componentes/botao-seta-hover) | visto | pontinho laranja cresce e enche o fundo (300 ms), o rótulo sai e entra o mesmo texto com seta | mouse | 300 ms, 1x | não | o "ponto" vira a gota de tinta, o grão de café, a semente: cresce e enche | 2 |
| [botao-shader-laranja](https://integra.arsenalpages.com/componentes/botao-shader-laranja) | visto | manchas laranja e preto se misturam sem parar dentro dos botões (WebGL); brilho no hover não foi fotografado (os botões não aparecem como alvos clicáveis no teste) | tempo | loop | enjoa | só se a mancha fosse o próprio produto (café, chocolate, brasa) e parada em reduzido | 1 |
| [botao-tecla-3d](https://integra.arsenalpages.com/componentes/botao-tecla-3d) | visto(dados) | igual ao 3D pressionar: face desce 100 ms e volta com mola | mouse/clique | 100 ms | não | mesma família do 3d-pressionar | 2 |
| [botao-tema](https://integra.arsenalpages.com/componentes/botao-tema) | visto | chave sol/lua: o cartão inteiro troca de escuro para claro (500 ms), role=switch, Enter/Espaço funcionam | clique/teclado | 500 ms | não | raro em site de empresa; a ideia "a chave troca o ambiente" serve para dia/noite de um produto (iluminação, fachada) | 1 |
| [botao-texto-rolante](https://integra.arsenalpages.com/componentes/botao-texto-rolante) | visto | no hover o texto sobe e entra a 2ª frase ("Ver demonstração" → "Vamos lá →"), cores invertem (300–350 ms) | mouse | 350 ms, 1x | não | 2ª frase com a promessa REAL do cliente ("Pedir orçamento" → "Resposta no mesmo dia") | 2 |
| [botao-varredura](https://integra.arsenalpages.com/componentes/botao-varredura) | visto(dados) | reflexo atravessa em loop (2,8 e 3,6 s); hover seta anda 300 ms | tempo | loop | enjoa | é o "polir" em loop: só a versão 1x | 1 |
| [botao-vidro](https://integra.arsenalpages.com/componentes/botao-vidro) | visto(dados) | vidro fosco com reflexo diagonal que atravessa 1x no hover (700 ms); aperta 200 ms | mouse | 700 ms, 1x | não | mecânica = nosso "polir"; o vidro fosco a casa recusa | 1 |
| [selo-circular-giratorio](https://integra.arsenalpages.com/componentes/selo-circular-giratorio) | visto | texto em círculo girando sem parar (loop 10 s) com seta no meio; nenhum alvo clicável na demo | tempo | loop | enjoa | só parado, como carimbo (selo de garantia, "desde 1987") | 0 |
| [selo-vidro-fosco](https://integra.arsenalpages.com/componentes/selo-vidro-fosco) | visto | pílula translúcida acima do título; na demo nada reage (a entrada subindo 10 px é só descrição) | carregar | 1x | não | recusado: vidro genérico; o "selo acima do título" só com número real | 0 |

### Formulários (8)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [campo-prompt-ia](https://integra.arsenalpages.com/componentes/campo-prompt-ia) | visto | caixa que cresce com o texto, contador 64/2000, chips de sugestão preenchem o campo, Enter envia e Shift+Enter quebra linha, botão de enviar acende quando há texto, mensagem verde de enviado | digitar/clique/teclado | imediato | não | "Descreva sua obra/pedido" com chips de serviços reais do cliente (o seletor de modelo sai) | 2 |
| [form-campo-flutuante](https://integra.arsenalpages.com/componentes/form-campo-flutuante) | visto | o rótulo sobe e encolhe ao focar/preencher (borda e rótulo laranja); só CSS; não valida e-mail nem telefone (aceitou "Marcelo Souza" no telefone) | foco/digitar | imediato | não | formulário de orçamento de todos — com máscara de telefone e aviso de erro que ele não tem | 2 |
| [form-codigo-otp](https://integra.arsenalpages.com/componentes/form-codigo-otp) | visto | 6 casas; digitar avança sozinho, Backspace volta, aceita colar | digitar | imediato | não | site de empresa não tem login: não serve | 0 |
| [form-etapas](https://integra.arsenalpages.com/componentes/form-etapas) | visto (roteiro completo) | 3 etapas com barra de 3 segmentos: 1) chips de serviço (aria-pressed, 1º já marcado) 2) faixa de investimento em chips + prazo em texto 3) nome, e-mail, mensagem → "Enviar briefing"; cada etapa barra o avanço com aviso curto ("Selecione uma faixa de orçamento.", "Informe seu nome."); "← Voltar" guarda o que foi escolhido | clique/teclado | troca imediata | não | orçamento de todos: 1) o que precisa (produtos reais) 2) quantidade/metragem/prazo 3) contato — a pessoa escolhe antes de se expor | 3 |
| [form-login-vidro](https://integra.arsenalpages.com/componentes/form-login-vidro) | visto | login em vidro fosco: e-mail, senha, "Esqueci a senha", Entrar, Google; campos ganham borda laranja no foco; Entrar sem nada não avisa nada | foco/clique | — | — | site de empresa não tem login | 0 |
| [form-newsletter](https://integra.arsenalpages.com/componentes/form-newsletter) | visto | e-mail inválido: borda vermelha + "Digite um e-mail válido, como nome@empresa.com." (aria-live); válido: giro ~1 s e o formulário vira a caixa verde "✓ Pronto! Confira sua caixa de entrada"; no celular empilha | digitar/Enter/clique | ~1 s | não | "Receba a tabela de preços / o catálogo por e-mail" (só se o cliente manda mesmo) | 3 |
| [form-upload-arrastar](https://integra.arsenalpages.com/componentes/form-upload-arrastar) | visto | área tracejada; arrastando um arquivo por cima a borda fica laranja e o fundo esquenta; escolhido, mostra "1 arquivo(s) selecionado(s) · foto-obra.jpg"; aceita PNG/JPG/PDF | arrastar/clique | imediato | não | "Envie a foto ou a planta da obra" (marmoraria, móveis planejados, reforma) | 2 |
| [formulario-email-pilula](https://integra.arsenalpages.com/componentes/formulario-email-pilula) | visto | campo com envelope + botão pílula com seta; vazio mostra o balão nativo do navegador ("Please fill out this field", em inglês); aceita "lucas@empresa"; enviado não mostra nada; celular empilha | clique/Enter | — | — | só o desenho; faltam estados próprios em português | 1 |

### Cabeçalhos e menus (14)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [barra-anuncio-rolante](https://integra.arsenalpages.com/componentes/barra-anuncio-rolante) | visto | mensagens correm (loop 26 s); X fecha e some na hora (~15 ms); X escurece no hover | carregar+tempo; clique | loop | enjoa | aviso de frete/prazo real; parado em reduzido | 1 |
| [barra-aviso-colada](https://integra.arsenalpages.com/componentes/barra-aviso-colada) | visto | faixa rosa colada embaixo com link sublinhado e X; X clareia (opacity 150 ms); fechar some seco, sem animação | clique | 1x | não | aviso real ("atendemos sua região", "catálogo 2026") | 1 |
| [cabecalho-vidro-fixo](https://integra.arsenalpages.com/componentes/cabecalho-vidro-fixo) | visto | cápsula de vidro com links; hover nos links quase não muda; no celular os links vazam para fora da cápsula (sem menu de celular) | — | — | — | nenhum (vidro genérico, quebra no celular) | 0 |
| [colunas-indice-miniaturas](https://integra.arsenalpages.com/componentes/colunas-indice-miniaturas) | visto | 4 colunas com título, filete e miniatura P&B; no hover a miniatura ganha cor e cresce devagar (filtro+escala 700 ms) e aparece uma seta ↗ (150 ms); celular vira grade 2x2 | mouse/foco | 700 ms, 1x | não | [CONDUZ] sumário de linhas de produto: a pedra/o tecido/a embalagem "acende" a cor ao passar | 3 |
| [dock-magnetico](https://integra.arsenalpages.com/componentes/dock-magnetico) | visto | fileira de ícones que crescem conforme a distância do cursor (150 ms), rótulo em cima; Tab percorre com anel | mouse | 150 ms, segue o mouse | pouco | [CONDUZ] a "fileira para escolher": fotos reais das variantes (latas, sabores, chapas) que crescem sob o cursor; os ícones coloridos de app não | 2 |
| [marca-balao](https://integra.arsenalpages.com/componentes/marca-balao) | visto | logotipo em duas peças (balão de fala + pílula verde-limão); parado, sem interação | — | — | — | a casa nunca redesenha o logo do cliente | 0 |
| [menu-aba-preta](https://integra.arsenalpages.com/componentes/menu-aba-preta) | visto | aba preta pendurada no topo, cantos de baixo arredondados com curva côncava ligando à borda; links bege acendem (150 ms); no celular os 5 links encolhem e cabem | mouse | 150 ms | não | forma de "aba de pasta" para gráfica, editora, escritório (o recorte combina com papel) | 1 |
| [menu-capsula](https://integra.arsenalpages.com/componentes/menu-capsula) | visto | cápsula flutuante; uma pílula de fundo desliza até o link sob o cursor (150 ms) e volta ao ativo; o cabeçalho some quando a página desce (visto no Espaço); no celular, ☰ abre painel com links + botão, Esc fecha e o foco volta ao ☰ | mouse/clique/teclado | 150 ms | não | menu de qualquer cliente; o indicador pode ter a cor/forma do produto | 3 |
| [menu-cortina-expansivo](https://integra.arsenalpages.com/componentes/menu-cortina-expansivo) | visto | clicar num link do topo: a imagem de capa cobre a tela entrando por cima e por baixo (1,2–1,6 s, curva lenta-rápida-lenta), o painel de links desce depois (atraso 500 ms) e o texto aparece por último (500 ms após 1,1 s); "← Voltar" fecha; no celular abre igual | clique | ~1,6 s, 1x por abertura | pode cansar se o menu for muito usado | [CONDUZ] "cortina do material": a foto real do produto cobre a página ao abrir uma linha (chapa, tecido) — melhor como passagem entre seções do que como menu | 2 |
| [menu-flutuante-pilula](https://integra.arsenalpages.com/componentes/menu-flutuante-pilula) | visto(dados) | pílula com marca e 3 links; link ganha fundo no hover (150 ms) | mouse | 150 ms | não | genérico de portfólio | 1 |
| [menu-hamburguer-animado](https://integra.arsenalpages.com/componentes/menu-hamburguer-animado) | visto | ☰ vira ×; o painel abre/fecha por um círculo que cresce a partir do botão (clip-path 700 ms) e os links entram um após o outro (500 ms escalonado); link fica laranja no hover; celular igual | clique/teclado | 700 ms | não | [CONDUZ] menu de celular de qualquer cliente; o círculo pode nascer do logo/produto | 2 |
| [menu-lateral-recolhivel](https://integra.arsenalpages.com/componentes/menu-lateral-recolhivel) | visto | barra lateral recolhe para ícones (largura 300 ms); item ativo com fundo cor de cobre; Tab percorre; Esc não fecha | clique/teclado | 300 ms | não | é de painel de sistema, não de site de empresa | 0 |
| [menu-megamenu](https://integra.arsenalpages.com/componentes/menu-megamenu) | visto | "Soluções ▾" abre no hover/foco/clique um painel em 3 colunas com títulos laranja (opacidade + deslize 250 ms), aria-expanded; Tab entra nos links; no celular o painel cabe em 3 colunas | mouse/clique/teclado | 250 ms | não | distribuidora/indústria com muitas linhas: colunas por família de produto | 2 |
| [menu-painel](https://integra.arsenalpages.com/componentes/menu-painel) | visto | "Produtos ▾"/"Recursos ▾" abrem painel com colunas de links + descrição e um cartão de destaque ("Lançamento") (opacidade+deslize 200 ms, seta gira 150 ms); aria-expanded; no celular vira lista empilhada com o cartão no fim; clicar no logo levou a demo para outro site (falha da demo) | mouse/clique/teclado | 200 ms | não | megamenu de indústria com o cartão de destaque = foto real do lançamento | 2 |

### Rodapés (12)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [rodape-cartao-flutuante](https://integra.arsenalpages.com/componentes/rodape-cartao-flutuante) | visto | rodapé dentro de cartão arredondado com brilho no topo; "Inscrever" não dá resposta nenhuma; "lucas@empresa" passa como válido | — | — | — | recusado: cartão com brilho genérico e formulário mudo | 0 |
| [rodape-cta-grande](https://integra.arsenalpages.com/componentes/rodape-cta-grande) | visto | faixa final com título grande e botão "Começar agora →" que cresce (scale 150 ms); colunas de links abaixo | mouse; teclado | 150 ms, 1x | não | último convite antes do rodapé (orçamento, WhatsApp); o título precisa ser a promessa real | 2 |
| [rodape-links-gigantes](https://integra.arsenalpages.com/componentes/rodape-links-gigantes) | visto | 3 links em tipo enorme; no hover o link fica laranja, desliza para a direita (padding 150 ms) e a seta ↗ aparece; anel de foco envolve a linha toda; no celular sem seta | mouse; teclado | 150 ms, 1x | não | rodapé de portfólio/estúdio (marcenaria, arquitetura): "Projetos / Ateliê / Contato" | 2 |
| [rodape-mapa-do-site](https://integra.arsenalpages.com/componentes/rodape-mapa-do-site) | visto | 5 colunas de links com selo "novo"; hover só troca a cor | mouse | instantâneo | não | site grande; neutro | 1 |
| [rodape-marca-gigante](https://integra.arsenalpages.com/componentes/rodape-marca-gigante) | visto | logo enorme cortado pela borda; newsletter "Assinar" sem resposta; "lucas@empresa" aceito | — | — | — | o logo cortado é comum; formulário mudo é proibido | 1 |
| [rodape-marca-meio-tom](https://integra.arsenalpages.com/componentes/rodape-marca-meio-tom) | visto | marca gigante feita de pontos de retícula; perto do mouse os pontos se afastam e esquentam de cor (laranja); links ganham sublinhado que cresce (350 ms) | mouse | ~260 ms, segue o mouse | não (só reage perto) | gráfica/serigrafia: "retícula" é o ofício; para os outros, recusar (efeito pelo efeito) | 2 |
| [rodape-minimalista-social](https://integra.arsenalpages.com/componentes/rodape-minimalista-social) | visto | links em linha e redes em botões redondos; nada reage além da cor | — | — | — | neutro | 1 |
| [rodape-monumental](https://integra.arsenalpages.com/componentes/rodape-monumental) | visto | marca monumental cortada na base; newsletter "Assinar" sem resposta; "lucas@empresa" aceito pelo campo de e-mail | — | — | — | igual ao marca-gigante | 1 |
| [rodape-newsletter-colunas](https://integra.arsenalpages.com/componentes/rodape-newsletter-colunas) | visto | newsletter + 3 colunas; "Assinar" não responde | — | — | — | formulário mudo | 1 |
| [rodape-obrigado-estrela](https://integra.arsenalpages.com/componentes/rodape-obrigado-estrela) | visto | título "OBRIGADO" troca de idioma a cada clique na estrela (SHUKRAN, THANK YOU…) com faíscas 700 ms; clicar no e-mail copia e mostra "COPIADO" + aviso para leitor de tela "Endereço de e-mail copiado"; estrela gira em loop 48 s e grão em loop 900 ms | clique; teclado; tempo | 350–700 ms; loops na estrela e no grão | a estrela em loop enjoa | [CONDUZ] a palavra "COPIADO" se escreve à mão, traço a traço (450 ms por traço, 35 ms entre eles) = técnica da legenda com seta desenhada; copiar e-mail/telefone com aviso escrito (qualquer ofício); a estrela não | 2 |
| [rodape-relogio-local](https://integra.arsenalpages.com/componentes/rodape-relogio-local) | visto | hora de São Paulo atualiza a cada segundo + bolinha verde pulsando (loop 1 s) "Aberto a novos projetos" | tempo | contínuo | o pulso enjoa; a hora não | loja/padaria/oficina: "Aberto agora, fecha às 18h" com a hora real do lugar e sem pulso; "abrir/fechar" | 3 |
| [rodape-voltar-ao-topo](https://integra.arsenalpages.com/componentes/rodape-voltar-ao-topo) | visto | botão redondo com anel que mostra quanto da página já desceu; hover: seta sobe 150 ms; apertar encolhe; anel de foco duplo; (a rolagem suave até o topo é só descrição: a demo não rola) | rolagem; clique; teclado | 150 ms | não | qualquer página longa; o anel pode ser do material (fio de cobre, linha de costura) | 2 |

### FAQ (10)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [faq-abas-categorias](https://integra.arsenalpages.com/componentes/faq-abas-categorias) | visto | pílula laranja desliza até a aba clicada (300 ms), perguntas da aba trocam, 1ª já aberta; role=tab, aria-selected; Tab percorre abas e perguntas | clique/teclado | 300 ms | não | FAQ por assunto de distribuidora (Pedido, Entrega, Nota fiscal) | 2 |
| [faq-acordeao](https://integra.arsenalpages.com/componentes/faq-acordeao) | visto | título fixo à esquerda + lista; abre com altura animada (grid-template-rows 300 ms, curva que freia) e o + gira para × num círculo branco; uma aberta por vez; aria-expanded; celular empilha | clique/teclado | 300 ms | não | FAQ de qualquer cliente; receita técnica da altura | 3 |
| [faq-busca-filtrada](https://integra.arsenalpages.com/componentes/faq-busca-filtrada) | visto | busca filtra na hora, pinta o trecho achado, mostra "Nada encontrado para “xqzw”"; ignora acento; não acha abreviação ("pagto"); campo ganha borda laranja no foco | digitar | imediato | não | FAQ grande de distribuidora/indústria (prazo, frete, nota) | 2 |
| [faq-cards-brilho](https://integra.arsenalpages.com/componentes/faq-cards-brilho) | visto(dados) | card aberto ganha fundo e borda de luz (500 ms), ícone gira, altura anima (500 ms); um por vez | clique | 500 ms | não | é o acordeão com "cartão de brilho" genérico | 1 |
| [faq-cartoes-virando](https://integra.arsenalpages.com/componentes/faq-cartoes-virando) | visto | grade 2x2: frente com nº e pergunta, verso laranja com a resposta; vira em 3D (500 ms) no clique ou Enter; aria-pressed; vários podem ficar virados; sem hover | clique/teclado | 500 ms, 1x | não | [CONDUZ] frente = foto real do produto, verso = ficha (medida, acabamento, uso) | 2 |
| [faq-conversa-bolhas](https://integra.arsenalpages.com/componentes/faq-conversa-bolhas) | visto | chip vira bolha do visitante → três pontinhos pulando ~1 s → resposta entra; a conversa acumula; o mesmo chip repetido repete a conversa | clique/teclado | ~1 s por pergunta | enjoa se repetir a mesma pergunta | "Tire dúvidas com o vendedor": só respostas reais, sem fingir atendente vivo | 2 |
| [faq-duas-colunas-busca](https://integra.arsenalpages.com/componentes/faq-duas-colunas-busca) | visto | busca filtra os cartões; sem resultado mostra "Nenhuma pergunta encontrada."; + gira 150 ms ao abrir; várias abertas ao mesmo tempo (details/summary nativo, Enter e Espaço funcionam) | digitar; clique; teclado | 150 ms, 1x | não | FAQ de serviço com muitas perguntas; sem destaque do termo e sem aviso para leitor de tela (pior que faq-busca-filtrada) | 1 |
| [faq-lateral-fixa](https://integra.arsenalpages.com/componentes/faq-lateral-fixa) | visto | coluna da esquerda (título + botão de contato) fica presa enquanto a lista rola; perguntas em details com + que gira (150 ms) e abre sem animação de altura; botão fica laranja no hover | clique/rolagem | 150 ms | não | FAQ longo de indústria: o botão "Falar com o comercial" sempre à vista | 2 |
| [faq-mais-gigante](https://integra.arsenalpages.com/componentes/faq-mais-gigante) | visto | acordeão claro de linhas finas; + vira − (300 ms) e a resposta abre (altura 500 ms); uma por vez; foco com contorno laranja na linha | clique/teclado | 300–500 ms | não | FAQ editorial de marca premium (pedra, café especial, móveis) | 2 |
| [faq-numerado-linhas](https://integra.arsenalpages.com/componentes/faq-numerado-linhas) | visto(dados) | número grande à esquerda; linha muda de cor no hover (150 ms); abre com altura 300 ms e ícone girando; aria-expanded | mouse/clique/teclado | 150–300 ms | não | FAQ com etapas numeradas ("01 Como pedir", "02 Prazo") | 2 |

### Preços (13)

| item (link) | visto ou só descrição | o que faz (o verbo) | gatilho | duração e se repete | enjoa em 10 repetições? | serve para qual ofício, com qual verbo | nota |
|---|---|---|---|---|---|---|---|
| [card-preco-destaque](https://integra.arsenalpages.com/componentes/card-preco-destaque) | visto(dados) | borda cônica gira (loop 6 s) em volta do plano com selo | tempo | loop | enjoa | nenhum | 0 |
| [preco-slider-uso](https://integra.arsenalpages.com/componentes/preco-slider-uso) | visto | arrastar ou usar as setas muda a quantidade (25→75→100) e o preço "Você pagaria" na hora (R$ 47→102→129); trilho laranja enche; foco com anel no trilho | arrastar/teclado | imediato | não | simulador de quantidade (metragem, caixas, sacas) SÓ com a tabela real do cliente; sem tabela, mostra prazo/frete e não preço | 2 |
| [precos-alternancia](https://integra.arsenalpages.com/componentes/precos-alternancia) | visto | chave Mensal/Anual (role=radio, pílula desliza 300 ms com curva que freia) e os preços trocam com um sobe-e-entra (350 ms): 29/79/199 → 23/63/159; plano do meio branco com selo "Recomendado"; celular empilha | clique/teclado | 300–350 ms | não | empresa raramente vende assinatura; a troca animada de número serve a "varejo × atacado" se o cliente tiver as duas tabelas | 1 |
| [precos-card-brilho](https://integra.arsenalpages.com/componentes/precos-card-brilho) | visto | plano recomendado com borda de luz girando (loop 6 s); botões só escurecem no hover 150 ms | tempo; mouse | loop | enjoa | nenhum como está; o destaque do plano deve vir de tamanho/peso, não de luz girando | 0 |
| [precos-cartao-vidro-selo](https://integra.arsenalpages.com/componentes/precos-cartao-vidro-selo) | visto | fita diagonal "OFERTA" no canto, preço antigo riscado (R$ 129 → R$ 79), lista com ✓ e botão laranja com pulso de sombra em loop 2 s | tempo | loop no botão | o pulso enjoa | oferta real e com data do cliente; sem o pulso | 1 |
| [precos-cobranca-anual-flip](https://integra.arsenalpages.com/componentes/precos-cobranca-anual-flip) | visto | chave Mensal/Anual (role=switch) que a demo também troca sozinha; no anual: 79→66 e 199→166, aparece "Você economiza R$ 158 por ano" em verde e o selo "2 meses grátis"; botões ficam laranja no hover (150 ms) | clique/teclado (+ tempo na demo) | 150 ms | a troca sozinha enjoa | a frase da economia em reais é a lição (mostrar o ganho, não só o preço) — só com número real | 1 |
| [precos-comparativo](https://integra.arsenalpages.com/componentes/precos-comparativo) | visto | três colunas listando todos os recursos, os não incluídos riscados e apagados; borda de luz girando no destaque (loop 6 s) | tempo | loop | enjoa | só a ideia "o que não vem fica riscado" (kit/pacote de serviço); a borda girando não | 1 |
| [precos-faixa-horizontal](https://integra.arsenalpages.com/componentes/precos-faixa-horizontal) | visto | linhas largas por plano; no hover a linha ganha um clarão que segue o cursor e o botão "Escolher" acende laranja (150 ms); no celular o botão já aparece (sem hover) | mouse; teclado (anel no botão) | 150 ms, 1x por linha | não | lista de pacotes/serviços com muita descrição (oficina, buffet); "acender" a linha escolhida | 2 |
| [precos-plano-unico-gigante](https://integra.arsenalpages.com/componentes/precos-plano-unico-gigante) | visto | um só preço em tipo enorme, benefícios ao lado, garantia embaixo; hover só filtro 150 ms | mouse | 150 ms | não | produto de preço único (curso, kit, assinatura); a nota da garantia colada no botão é a parte útil | 2 |
| [precos-tabela-recursos](https://integra.arsenalpages.com/componentes/precos-tabela-recursos) | visto | tabela por grupos; a coluna sob o mouse ganha fundo (coluna "Pro" já vem marcada); sem alvos clicáveis; no celular a tabela é cortada à direita | mouse | instantâneo | não | comparar 3 tamanhos/acabamentos; quebra no celular como está | 1 |
| [precos-tres-colunas-vidro](https://integra.arsenalpages.com/componentes/precos-tres-colunas-vidro) | visto | três cartões de vidro sobre brilho, o do meio elevado; nada reage | — | — | — | recusado: vidro e cartão com sombra genéricos | 0 |
| [precos-tres-planos-destaque](https://integra.arsenalpages.com/componentes/precos-tres-planos-destaque) | visto | três planos, o do meio maior com borda laranja e selo "Mais escolhido"; hover 150 ms | mouse | 150 ms | não | é o padrão de todo site; só serve se o "mais escolhido" for dado real | 1 |
| [precos-troca-moeda](https://integra.arsenalpages.com/componentes/precos-troca-moeda) | visto | seletor BRL/USD/EUR em pílula; ao trocar, os algarismos sobem (~450 ms) e o símbolo muda; a demo troca sozinha a cada poucos segundos; anel de foco em cada moeda | clique; teclado; tempo (só na demo) | ~450 ms, 1x por troca | não (se não trocar sozinho) | [CONDUZ] troca de unidade real: m² ↔ peça, kg ↔ caixa, 6 ↔ 12 unidades; "contar" | 2 |

## 2. Os melhores do grupo (nota 3)

Para cada um: a folha de prints em uma frase, a mecânica que fica e a adaptação para dois clientes de segmentos diferentes.

### form-etapas: orçamento em 3 etapas
- **Folha** (`roteiros/form-etapas2/folha.jpg`): 12 quadros.
  - Etapa 1: chips de serviço, com o primeiro já marcado.
  - Tentar avançar sem a faixa de investimento mostra "Selecione uma faixa de orçamento.".
  - Etapa 2: com a faixa marcada.
  - Etapa 3: tentar enviar sem nome mostra "Informe seu nome.".
  - "← Voltar" mantém tudo o que foi escolhido.
  - A barra de 3 segmentos enche a cada etapa.
- **Mecânica:** a pessoa escolhe antes de se identificar. Cada etapa barra só o que falta, com uma frase curta. O contato fica por último.
- **Marmoraria:**
  1. Bancada, escada, lavatório ou piso, com a foto da peça no chip.
  2. Pedra (granito, mármore, quartzito) + metragem aproximada + prazo.
  3. Nome e WhatsApp, com envio opcional da foto ou planta (mecânica do `form-upload-arrastar`).
- **Distribuidora de embalagens:**
  1. Família (caixa, saco, filme).
  2. Quantidade em caixas + de quanto em quanto tempo compra.
  3. CNPJ e contato.

  O botão final diz "Pedir cotação", e não "Enviar briefing".

### botao-carregando: o envio que mostra que trabalhou
- **Folha:** botão parado → "Enviando…" com o giro (cerca de 1,8 s) → verde "✓ Enviado!" → volta sozinho em cerca de 2 s. O Enter faz o mesmo, e o botão avisa o leitor de tela que está ocupado.
- **Mecânica:** três estados, cada um com uma frase.
- **Padaria:** "Reservar fornada" → "Separando…" → "✓ Separado para sábado, 7h".
- **Oficina mecânica:** "Agendar revisão" → "Guardando horário…" → "✓ Terça, 8h. Mandamos lembrete no WhatsApp".

  O verbo é sempre do ofício, nunca "Enviar".

### form-newsletter: o erro que ensina e o acerto que fecha a caixa
- **Folha:**
  - Com e-mail errado, a borda fica vermelha e aparece "Digite um e-mail válido, como nome@empresa.com.", lido pelo leitor de tela.
  - Com e-mail certo, o botão gira por cerca de 1 s e o formulário inteiro vira uma caixa verde "✓ Pronto!".
  - No celular, empilha.
- **Mecânica:** o erro dá um exemplo, e o acerto substitui o formulário em vez de deixá-lo lá.
- **Distribuidora:** "Receber a tabela do mês". O erro diz "Digite como compras@suaempresa.com.br".
- **Torrefação de café:** "Avisar quando chegar o lote novo". O acerto diz "✓ Pronto! Você recebe o aviso do próximo lote".

  O cliente precisa mandar esse e-mail de verdade. Senão, o formulário sai do site.

### colunas-indice-miniaturas: a miniatura acende `[CONDUZ]`
- **Folha:** 4 colunas, cada uma com título, um filete e a miniatura em preto e branco. A que está sob o mouse ganha cor e cresce devagar (700 ms) e mostra uma seta ↗ (150 ms). No celular, vira grade 2×2.
- **Mecânica:** "acender". O apagado vira a cor real do produto, uma vez por gesto, e também no foco do teclado.
- **Marmoraria:** 4 famílias de pedra em cinza. A sob o mouse ganha a cor real da chapa.
- **Confecção de uniformes:** 4 linhas (escolar, industrial, saúde, gastronomia). O tecido ganha a cor da peça.

### faq-acordeao: o acordeão certo
- **Folha:** título fixo à esquerda e a lista à direita. Ao abrir, o + gira para × dentro de um círculo branco e a resposta desce com altura animada (300 ms). Só uma fica aberta por vez. Tab, Enter e Espaço funcionam. No celular, empilha.
- **Mecânica:** é a receita técnica da altura (`grid-template-rows` de 0fr para 1fr), com `aria-expanded` e uma aberta por vez.
- **Marmoraria:** "Mancha com limão?", "Quanto tempo leva a instalação?". O ícone pode ser um filete da pedra.
- **Escola de idiomas:** "Tem aula experimental?", "Posso trocar de turma?". Mesma mecânica, outro ícone.

### menu-capsula: o menu que sai da frente e devolve o foco
- **Folha:** uma pílula desliza por baixo do link apontado (150 ms) e volta ao link ativo. O cabeçalho some quando a página desce. No celular, ☰ abre um painel; Esc fecha e o foco volta ao ☰.
- **Mecânica:** o indicador desliza, o menu some na descida e volta na subida, e Esc devolve o foco a quem abriu.
- **Torrefação:** a pílula tem a cor do grão torrado da marca.
- **Indústria de esquadrias:** o indicador é um filete de alumínio escovado (mecânica do `botao-metal-escovado`, sem brilho em repetição).

### rodape-relogio-local: o dado vivo do lugar
- **Folha:** "Hora em São Paulo" com os segundos correndo, "Aberto a novos projetos" com bolinha verde, links que ficam laranja e anel de foco em cada um. No celular, empilha.
- **Mecânica:** um dado real que muda sozinho porque o mundo mudou, não porque é enfeite. O pulso da bolinha sai.
- **Padaria:** "Agora 06:42 · forno aceso · pão francês sai às 7h". Depois do horário: "Fechado · abre amanhã às 6h".
- **Oficina:** "Aberto agora · fecha às 18h · sábado até 12h". O texto sai da tabela de horário real do cliente.

Ficaram com nota 2, mas quase subiram: `botao-download-progresso`, `botao-fita-deslizante`, `botao-texto-rolante`, `faq-busca-filtrada`, `form-upload-arrastar`, `menu-megamenu`, `precos-troca-moeda`, `rodape-links-gigantes`, `rodape-voltar-ao-topo`.

## 3. O que levar para a skill

1. **Regra de vontade de comprar: escolher antes de se expor.**
   - Todo pedido de orçamento tem até 3 etapas: o quê (produtos reais, em chips com foto) → quanto, quando e onde → contato.
   - Cada etapa barra só o que falta, com uma frase curta.
   - "Voltar" guarda as escolhas.
   - A régua de quantidade só mostra preço se o cliente der a tabela. Sem tabela, mostra prazo ou frete.
   - Fontes: `form-etapas`, `campo-prompt-ia` (chips), `faq-conversa-bolhas`, `preco-slider-uso`.
2. **Receita técnica: os 4 estados de todo envio.**
   - Parado.
   - Trabalhando: o verbo do ofício no gerúndio, e o botão avisa o leitor de tela que está ocupado.
   - Feito: ✓ + o que acontece depois, com aviso ao leitor de tela.
   - Erro: frase em português com exemplo.

   Nunca o balão nativo em inglês. O e-mail exige ponto depois do @ (o campo nativo aceita `lucas@empresa`). Nenhum formulário pode ficar mudo.

   Fontes: `botao-carregando`, `form-newsletter`, `botao-download-progresso`, `formulario-email-pilula`, `rodape-newsletter-colunas`, `rodape-monumental`, `rodape-marca-gigante`, `rodape-cartao-flutuante`.
3. **Verbos de toque novos: ACENDER e ENCHER.**
   - Acender: a foto apagada (P&B) ganha a cor real do produto no hover ou no foco, em 700 ms, uma vez.
   - Encher: a cor tirada do produto enche o botão, da esquerda ou a partir de um ponto, em 300–500 ms, uma vez. Nunca a onda parada em repetição.

   Entram no cardápio ao lado de POLIR, CORTAR, BRILHAR e PESO, e continua valendo o máximo de 3 verbos por site.

   Fontes: `colunas-indice-miniaturas`, `botao-fita-deslizante`, `botao-seta-hover`, `botao-liquido`, `precos-faixa-horizontal`.
4. **Regra de dose contra o enjoo.**
   - Nada se move sozinho em repetição: 24 dos 102 itens fazem isso e estão recusados.
   - A demonstração que troca sozinha (moeda, mensal/anual) também é proibida no site.
   - O site usa no máximo 4 durações (150 cor, 300 abrir, 500 encher, 700 acender ou polir) e uma única curva.
   - Tudo que passa de 1 s acontece uma vez por visita.

   Fontes: `botao-borda-movel`, `botao-brilho-passante`, `botao-varredura`, `precos-card-brilho`, `precos-cobranca-anual-flip`, `precos-troca-moeda`.
5. **Receita técnica de teclado e celular.**
   - Anel de 2 px com 2 px de folga, numa cor tirada do produto, em tudo que é clicável. Campo troca a cor da borda.
   - Esc fecha e devolve o foco a quem abriu.
   - Estados anunciados: `aria-expanded`, `aria-pressed`, `role=switch` e `role=tab`.
   - O que abre no hover também abre no foco.
   - No celular, o que era hover já aparece pronto.

   Fontes: `faq-acordeao`, `menu-capsula`, `menu-megamenu`, `botao-dividido`, `botao-icone-expansivel`, `faq-abas-categorias`, `precos-faixa-horizontal`.
6. **Regra de vontade de comprar: dado real no lugar do enfeite.**
   - "Aberto agora, fecha às 18h", com a hora do lugar.
   - A economia em reais ("Você economiza R$ …"), e não só o preço.
   - A segunda frase do botão é a promessa real ("Pedir orçamento" → "Resposta no mesmo dia").
   - Copiar Pix, endereço ou e-mail com "Copiado" escrito e anunciado.

   Fontes: `rodape-relogio-local`, `precos-cobranca-anual-flip`, `botao-texto-rolante`, `botao-comando-copiar`, `rodape-obrigado-estrela`.
7. **Receita técnica: a passagem em 3 tempos.**
   - A imagem cobre a tela em 1,2–1,6 s, com curva lenta-rápida-lenta.
   - O painel chega 0,5 s depois.
   - O texto chega 1,1 s depois.

   Com movimento reduzido, vira troca seca. É o "cortina do material" do cardápio de descidas (regra 8), agora com os tempos medidos.

   Fonte: `menu-cortina-expansivo`.

## 4. Não serve, e por quê

- **Se move sozinho sem parar (a casa recusa efeito em repetição):** `botao-arco-iris`, `botao-aurora-viva`, `botao-brilho-orbital`, `botao-chama`, `botao-contorno-luz`, `botao-gradiente-giratorio`, `botao-neon-respirando`, `botao-pulso`, `botao-play-pulsante`, `botao-borda-movel`, `botao-borda-tracejada`, `botao-brilho-passante`, `botao-varredura`, `botao-shader-laranja`, `card-preco-destaque`, `precos-card-brilho`, `precos-comparativo` (a borda), `precos-cartao-vidro-selo` (o pulso), `selo-circular-giratorio`, `barra-anuncio-rolante`.
  - Dessa lista, sobrevivem só as versões "uma vez por gesto": brilho que passa = POLIR, fio que corre o contorno = CORTAR.
- **Cor ou degradê que não vem do produto:** `botao-arco-iris`, `botao-aurora-viva`, `botao-neon-respirando`, `botao-glitch` (ciano e magenta), `botao-estrelas-cintilantes` (estrela roxa "de IA").
- **Vidro, sombra de cartão e brilho genéricos:** `cabecalho-vidro-fixo`, `form-login-vidro`, `precos-tres-colunas-vidro`, `selo-vidro-fosco`, `botao-vidro`, `botao-contorno-vidro`, `rodape-cartao-flutuante`, `botao-neumorfico`, `faq-cards-brilho`.
- **Cara de jogo, de festa ou de template de IA:** `botao-glitch`, `botao-pixel-retro`, `botao-confete` (festa a cada clique), `campo-prompt-ia` (o seletor de modelo; os chips servem).
- **Não existe em site de empresa:** `form-codigo-otp`, `form-login-vidro`, `menu-lateral-recolhivel` (é painel de sistema), `botao-tema`, `botao-segurar` (raro). Também os planos mensais e anuais de assinatura (`precos-alternancia`, `precos-cobranca-anual-flip`): a maioria dos clientes não vende assinatura.
- **Mexe na marca do cliente:** `marca-balao`. A casa nunca redesenha o logo.
- **Formulário mudo ou em inglês:** `rodape-newsletter-colunas`, `rodape-monumental`, `rodape-marca-gigante`, `rodape-cartao-flutuante`, `formulario-email-pilula`.
- **Quebra no celular:** `cabecalho-vidro-fixo`, `precos-tabela-recursos`.
- **Destaque que só é verdade com dado real:** `precos-tres-planos-destaque` ("Mais escolhido"), `selo-vidro-fosco` ("100 mil satisfeitos"), `precos-cartao-vidro-selo` ("OFERTA"). Sem o número do cliente, ficam fora.

## 5. Serve ao produto que conduz a descida

Nenhum dos 102 itens deste grupo é a descida conduzida pelo produto. Não há vista explodida, objeto viajando entre seções, arco 3D nem papel rasgado: este grupo é de detalhes.

Sete deles trazem uma peça que serve a ela: a troca de estado, a fileira para escolher, a cortina, a legenda desenhada e a contagem.

O material é sempre o mesmo: fotos reais do produto, do mesmo ângulo e com a mesma luz, recortadas com fundo transparente. Uma foto por estado: inteiro, aberto ou explodido, montado ou embalado, e a fileira de variantes. Com movimento reduzido, toda troca vira corte seco.

- **`faq-cartoes-virando`: troca de estado (inteiro ↔ ficha).** O cartão vira em 3D (500 ms) no clique ou Enter e anuncia que está virado.
  - Como fazer: na frente, a foto real do produto inteiro; no verso, a foto do produto aberto com 2 ou 3 legendas (medida, material, uso).
  - Na descida, o mesmo giro de 500 ms acontece uma vez, quando a seção chega ao meio da tela, e para virado. Depois disso, só vira de novo no clique.
- **`dock-magnetico`: a fileira para escolher.** A peça sob o cursor cresce conforme a distância (150 ms). Tab percorre a fileira.
  - Como fazer: a fileira é de fotos recortadas das variantes reais (latas por sabor, chapas por cor), não de ícones.
  - O clique troca a variante grande acima, e o fundo da seção passa (500 ms) para a cor tirada daquela foto.
  - No celular, vira uma fileira que rola de lado, com a escolhida maior.
- **`menu-cortina-expansivo`: a cortina do material, em 3 tempos** (imagem 1,2–1,6 s, painel +0,5 s, texto +1,1 s).
  - Como fazer: na passagem do produto "inteiro" para o "aberto", a foto da textura real (a chapa, o tecido, a massa) cobre a tela vindo de cima e de baixo. Quando abre, mostra o produto no estado seguinte.
  - Usar uma vez por visita, como passagem entre seções e não como menu.
- **`colunas-indice-miniaturas`: fileira que acende.** Uma das variantes em P&B ganha a cor real e cresce (700 ms).
  - Como fazer: as variantes ficam apagadas até a pessoa passar por cima, ou até a página chegar nelas. A escolhida acende e é ela que segue descendo para a próxima seção.
- **`rodape-obrigado-estrela`: legenda desenhada à mão.** A palavra "COPIADO" se escreve traço a traço (450 ms por traço, 35 ms entre eles), e um laço de caneta envolve o título.
  - Como fazer: a seta e a legenda que apontam para a peça da vista explodida ("tampa", "massa", "recheio") se desenham uma vez, quando aquela camada se separa, na cor do produto, e ficam paradas.
- **`precos-troca-moeda`: a contagem que acompanha a troca de estado.** Os algarismos sobem (cerca de 450 ms) quando o seletor muda.
  - Como fazer: quando o produto passa de "1 unidade" para "embalado", o número sobe junto (1 → 12 unidades, 1 peça → caixa com 24).
  - O número sai de um dado real do cliente, e a troca acontece só pelo gesto ou pela descida, nunca sozinha.
- **`menu-hamburguer-animado`: revelar por um círculo que nasce de um ponto** (círculo que cresce a partir do botão, 700 ms, itens entrando um depois do outro em 500 ms).
  - Como fazer: a vista explodida ou o estado seguinte aparece por um círculo que nasce do centro do produto (ou de onde o dedo tocou). Depois, as legendas entram uma a uma.
