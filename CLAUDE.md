# Real Forte Lab — painel de diagnóstico da Real Forte Consultoria

Painel em um arquivo HTML só, publicado como Artifact no claude.ai. Quem constrói é o Lucas Smarssaro Dadalto. A Real Forte é a consultoria do pai dele. O painel serve aos consultores: empresas, setores, check-up, "o que eu vi", gargalos e oportunidades, biblioteca de soluções, RF Intelligence, RF Sinais, o Estúdio (RF Voz, Leitor de planilha, Fábrica, Mapa mental) e o **Realfort Squad** na tela Início: o escritório do time de IA feito a partir de uma FOTO aprovada pelo Lucas (pasta `realfort-squad/`), com interface de vidro no jeito Apple (pílula do Atlas, etiquetas, gavetas, Quick Look). Ele é o painel principal do Início, ao lado da barra lateral do Lab (empresas, RF Intelligence, Biblioteca, RF Sinais, Ajustes), com a lista de empresas embaixo. Sem barra de menu do Mac (pedido do Lucas: não é para parecer um MacBook). O hub 3D, o anfiteatro, a cidade com ilhas e o protótipo em pixel art foram apagados (estão no histórico do git).

- **Artifact publicado (sempre atualizar este, nunca criar outro):** https://claude.ai/artifact/6fryTDCEREKpMdKnRKihm8
- Última versão publicada: **v119** (3 emojis de pessoas brancas no computador: 1 loiro, 2 de cabelo preto). Antes: **v118** (pílula do Atlas no topo do Squad saiu; o microfone fica na barra "Pergunte ao Atlas"). Antes: **v117** (Filipe com i). Antes: **v116** (foto do perfil vinda do computador: botão, toque na fotinha ou arrastar). Antes: **v115** (perfis com senha: Lucas, Wanderley, Filipe (id interno `felipe`); fotinha e nome no alto da barra; "Feito por" nos relatórios; microfone no Safari pelo ditado da Apple). Antes: **v114** (a ilha também mostra os agentes trabalhando/prontos em qualquer tela menos o Início; apagar reunião pergunta "Tem certeza…"). Antes: **v113** (ilha da reunião: gravando no RF Voz e andando pelo Lab, uma ilha de vidro no topo). Antes: **v112** (microfone do Atlas e da RF Intelligence usam o ditado do Claude). Antes: **v111** (mapa mental com a foto/logo da empresa no centro). Antes: **v110** (pedido não muda de tela sozinho: o "pronto · Abrir" aparece na etiqueta do agente; card fixo do Report saiu). Antes: **v109** (balão do Atlas cresce para cima, sem cortar). Antes: **v108** (Excluir reunião no RF Voz e sinais funcionando: confirmação do próprio painel). Antes: **v107** (Excluir sinal no RF Sinais). Antes: **v106** (Atlas conversa, mapa mental da Pixel, Fábrica com "Fechar e começar outra", sem órbita no canto, sem Feedback do Lucas). Antes: **v105** (visual Apple em todo o Lab + Estúdio do Squad: RF Voz, Leitor de planilha, Fábrica de ferramentas + sugestões prontas nos agentes).
- Os DADOS do painel (empresas, anotações, gargalos, arquivos, fotos, áudios) ficam guardados NO artifact (capabilities `db` e `assets`). Publicar num artifact novo = painel vazio. Sempre publicar no mesmo link, passando a URL acima.
- Capabilities em uso: `sample` (`{images:true}`, IA), `assets`, `db`, `downloads`, `user`, `dictation` (gravar a reunião no RF Voz; entrou na v105). Na republicação, não passar `capabilities` (assim elas continuam). Se um dia precisar declarar de novo, mandar o conjunto inteiro: `{assets:{}, db:{}, downloads:{}, sample:{images:true}, user:{}, dictation:{}}`.

## Como montar

```
python3 montar.py        # junta src/ em dist/real-forte-sistema.html e confere sintaxe e nomes duplicados
```

Precisa de `python3` e `node`. Imprime `build ok` quando está tudo certo. O arquivo publicado é `dist/real-forte-sistema.html`.
O `montar.py` monta antes a pasta `realfort-squad/` e tira de lá o CSS, o palco e o código do Squad (ver a seção do Squad).

## Onde está cada coisa (src/)

| Arquivo | O que tem |
|---|---|
| `parte-topo.html` | `<head>`, CSS inteiro (tokens de cor em `:root`, tema escuro), casca do HTML. Bibliotecas da CDN: jsPDF, autotable, pptxgenjs, **pdf.js 3.11.174** (prévia do PDF; liberada pelo Lucas), Three.js (só para a galáxia da Biblioteca). CSS do lugar do Squad (`#squad-host`, `body.squad-aberto` esconde a barra lateral) e da prévia `.ql-*` |
| `parte-meio.html` | um `<script>` pequeno do meio |
| `parte-squad.js` | **ponte do Realfort Squad**: `mostrarSquad` / `esconderSquad` (o Squad mora numa sombra, shadow DOM, em `#squad-host`, que é posto dentro do `#squad-lugar` do Início; no celular o card rola para o lado e começa no Atlas), `PONTE_SQUAD` (empresa, setores com a saúde, telas do menu Janela, `qualRelatorio`, `respostaDoTime` = Sherlock e Data com números do painel, `escolherAgentePelaIA`), prévia do PDF jeito Quick Look (`abrirPreviaPDF`, `salvarPreviaPDF`), `empresaDoEscritorio` / `escolherEmpresaDoEscritorio` (guarda só no navegador). Também `campoDisponivel` (WebGL para a galáxia) e `logoEhClara` (PDF) |
| `parte-apple.css` | **camada Apple** (o `montar.py` põe no fim do `<style>` do topo): fonte do sistema (SF Pro; Inter fora da Apple), números em SF Rounded, barra lateral flutuante de vidro azul-marinho, cartões sem borda (cantos 16–22 px), abas = controle segmentado, botões em pílula, campos preenchidos jeito iOS, janelas com fundo desfocado, aviso em cápsula escura. Depois, o CSS do Estúdio (`.rosto`, `.ag-card`, `.sala-time`, `.rn-*`, `.pl-*`, `.fb-*`) |
| `parte-galaxia.js` | galáxia de soluções da biblioteca |
| `parte-estudio.js` | **Estúdio do Squad** (entra ANTES de `parte-app.js`, embrulhado pelo `montar.py`; só declara funções). `TIME`, `rosto(id)` (rostos de `AVATARES`, que o `montar.py` tira de `realfort-squad/assets/rostos`), `salaDoTime` (agentes trabalhando enquanto a IA responde). **RF Voz** (`#reunioes`, `#rn-<id>`, `#rn-nova`; coleção `reunioes`): gravar aqui (ditado do Claude, `ligarDitado`), colar ou subir .txt/.vtt/.srt; `promptReuniao` + `conferirAnalise` (trecho tem de estar na transcrição; número tem de estar no trecho; responsável e prazo só se foram ditos); trecho abre a transcrição marcada; **ilha da reunião** (`atualizarIlha`, `#ilha` no `body`, jeito Dynamic Island): gravando e em outra tela do Lab, mostra título, tempo, onda e as últimas palavras (abre no hover/toque), Voltar e Parar; aos 55 min avisa o limite de 60 do Claude; se parou por tempo ou por a página sair da tela, "Pausada · Continuar". A mesma ilha mostra os agentes trabalhando e prontos (até 3, com Abrir e ×) em qualquer tela menos o Início (`ILHA.agentes`, que o Squad manda por `PONTE.entregas`; Abrir/× chamam `SQ.api.entrega`); Pergunte à reunião; guardar gargalo/oportunidade; ata em PDF (`montarAtaPDF`). **Leitor de planilha** (`#planilha`): `.xlsx` sem biblioteca (`lerXlsx`, zip + DecompressionStream), CSV/colagem (`lerTextoTabela`), `calcularPlanilha` (fatos F1…), gráficos SVG, limite em branco, `leituraPlanilha` (achado sem fato ou com número fora dos fatos cai). **Fábrica** (`#fabrica`): `promptFabrica`/`REGRAS_FABRICA`, continua se a resposta cortar, prévia em iframe `sandbox`, `conferirFerramenta`, versões, baixar .html; `levarParaFabrica` (vem do Builder e do RF Voz). `sugestoesDoAgente` / `fazerSugestao` / `atalhoDoEstudio` (Squad). `ACOES_ESTUDIO` entra no `ACOES` do app |
| `parte-app.js` | o app: estado `S`/`UI`, armazenamento, rotas (`#biblioteca`, `#sv-<setor>`, `#sg-<setor>`…), telas, check-up, IA, PowerPoint, PDF (`pdfDoSetor` / `pdfDaEmpresa` geram sem salvar; os botões e o Report usam os dois), RF Sinais, biblioteca, anotações com foto/áudio/arquivo, cliques. Início: `telaInicio` devolve o lugar `#squad-lugar` + as empresas, e o `render` chama `mostrarSquad` (se nada mudou, não redesenha, para a cena não recomeçar; sem suporte, volta o Início antigo); Início não usa a transição do navegador (travava); apresentação `#ap-<empresa>` (`telaApresentacao`, Esc volta para a empresa) |

## Realfort Squad (pasta `realfort-squad/`) — a tela Início

**Leia `realfort-squad/PROMPT_CLAUDE_CODE.md` inteiro antes de mexer.** É outro método: a cena é a FOTO
(`referencia/foto_original.png`, 1586×992); a interface de vidro é código por cima, nas coordenadas da foto
(`--u = 100cqw / 1586`); a vida são pedaços da própria foto mexendo poucos pixels + rostos de LED em SVG.
Nunca redesenhar robô, mesa ou escritório em código (CSS, Canvas, Three.js): foi o que deu errado no hub 3D
(o 3D e o protótipo em pixel art foram apagados a pedido do Lucas; estão no histórico do git).

- Fonte: `realfort-squad/src/modelo.html` (dados no topo: `AGENTES`, `ROSTOS`, `ATIVIDADE`, `PLAYLISTS`, `TELAS`, `REFLEXOS`, `FOLHA`).
- Montar: `cd realfort-squad && python3 ferramentas/montar.py` → `dist/index.html` (arquivo único, sem internet).
  Se mexer nas imagens: `limpar.py` → `apagar_rostos.py` → `pecas.py` → `globo.py` → `montar.py` (precisa de `opencv-python-headless`).
- Conferir: `python3 ferramentas/conferir.py` (seção 14: parado × foto, ≥5 robôs em 3 s, microfone em 0,7 s, largura, console),
  `python3 ferramentas/conferir_rostos.py` (rostos lado a lado com a foto) e `node ferramentas/prints.js`.
- `referencia/painel_atual.html` = a última versão montada. O Anexo C do PROMPT tem que ser igual a `src/modelo.html`.
- O que já foi feito da seção 13: tabela 13.1 do PROMPT.
- **Ligado ao painel:** o mesmo `modelo.html` roda sozinho (sem PONTE = dados da foto) ou dentro do painel (`iniciarSquad(sombra, PONTE_SQUAD)`).
  O painel pega o `<style id="squad-css">`, o palco entre `<!--PALCO-->` e `<!--/PALCO-->` e o `<script id="squad-js">`. Não edite o Squad no `dist` do painel: edite `realfort-squad/src/modelo.html`.
  Dentro da função, use sempre `$`/`RAIZ` (nunca `document.querySelector`): dentro do painel o Squad está numa sombra.
- **Regras do Squad no painel (não inventar):** a animação de trabalho é ambiente (o pacote quer todos digitando); o que é RESULTADO é sempre verdade:
  Report gera o PDF de verdade e só salva com aprovação; Sherlock e Data respondem com números do painel; os outros dizem que a ferramenta ainda não está ligada e o pedido fica na fila (memória). O card do Report mostra parado / gerando / pronto / entregue, sem porcentagem inventada.
- **Atlas conversa (pedido do Lucas):** com IA ligada, o "Pergunte ao Atlas" e o "Mandar tarefa" viram conversa (`conversarComAtlas` em `parte-estudio.js`, `conversar()` no `modelo.html`). Memória só da visita (`ATLAS.historico`, 20 mensagens). Contexto do painel (`contextoDoAtlas`) + ferramentas (`ferramentasDoAtlas`): ver_setor, ver_empresa, ver_gargalo, buscar_biblioteca, ver_reuniao, ver_sinais, abrir_tela, gerar_relatorio, sugerir_ferramentas, mapa_mental, trocar_empresa. Cada ferramenta acende o agente dela; as que mudam de tela rodam depois da resposta. Apresentando: só a empresa apresentada. Ações diretas (Report PDF, Builder ferramentas) seguem o caminho rápido; sem IA, o caminho antigo.
- **Mapa mental (Pixel):** `#mapa` / `#mapa-<empresa>` (`telaMapa`, `montarMapa`). O mapa é um elemento vivo (`MAPA.el`) que o redesenho do painel só muda de lugar (não refaz). No centro, a foto (logo) da empresa num círculo branco (`logoDe`); sem logo, o nome. Setores à direita e à esquerda, itens em lista ao lado (`posicionarMapa`), nós deslizam com mola (`passoMapa`), arrastar (o galho vai junto), zoom (roda, pinça, botões), tocar no setor 2x fecha/abre o galho, cartão de detalhe com "Abrir no painel", filtros, busca, PNG. "Ler o mapa": a IA agrupa itens em temas; id que não existe cai; tema com menos de 2 itens cai.
- **Saiu (pedido do Lucas, 30/11):** a órbita do canto (o comando continua no Ctrl + K) e o Feedback do Lucas no painel (tela, rota, menu e código; a coleção `feedback` não é mais lida; a página do Google em `feedback/` continua no repositório).
- **Nada muda de tela sozinho (pedido do Lucas):** pedido feito no Squad (sugestão, atalho, Builder, Report, ação do Atlas) vira entrega: a etiqueta de vidro do agente mostra o carregando da Apple no lugar do ícone e depois o check verde, e a cápsula "Pronto · Abrir" aparece logo embaixo. Só o toque em Abrir leva até lá (`trabalho`, `novaEntrega`, `pronta`, `falhou`, `pintarEntregas` no `modelo.html`; `PONTE.preparar` → `prepararSugestao`, `PONTE.prepararFerramentas` → `prepararFerramentas`, que roda a IA do Builder em segundo plano e guarda o resultado). O Atlas devolve `entregas` em vez de mudar de tela. O card fixo do Report saiu no painel; o Report ganhou etiqueta (`ETQ_PAINEL`) e o Atlas tem uma que só aparece com entrega.
- **Sugestões prontas (pedido do Lucas):** tocar num agente abre a gaveta com "Sugestões para agora" (até 4, montadas com os dados da empresa: setor mais crítico, última reunião, setor com mais anotações). Um toque e ele faz (`PONTE.sugestoes` → `sugestoesDoAgente`). "resume a reunião", "lê essa planilha", "Builder, constrói…" no Pergunte ao Atlas abrem o espaço certo (`PONTE.atalho`). Apresentando: nenhuma sugestão.
- **Estúdio (pedido do Lucas, 30/11):** RF Voz (o "Plaud" da Real Forte; nome escolhido para ele), Leitor de planilha e Fábrica de ferramentas, cada um com espaço próprio na barra lateral ("Time de IA", com o rosto do agente). Mesma regra: animação dos agentes é ambiente; resultado é sempre conferido pelo código. Teste: `testes/teste_estudio.py`.
- **Builder sugere ferramentas (pedido do Lucas):** na aba Oportunidades do setor (botão "Sugerir ferramentas") ou pelo Squad ("Builder, que ferramentas dá para fazer na Logística?", ou a gaveta do Builder). Lê anotações, gargalos/oportunidades, check-up (o que não é "sim"), RF Sinais do setor e a Biblioteca (`leituraDoSetor`, `promptFerramentas`, `sugerirFerramentas` em `parte-app.js`). Até 5, só Excel / Google Sheets / página no navegador; sem evidência citada (A1, G2, C3, S-…) a sugestão é descartada; horas em branco (quem informa é o responsável pelo setor); regra de outra área avisada sem número. Botões: Guardar como oportunidade (situação "Aberto"), Pedir a especificação (texto da IA no cartão, com Copiar), Descartar. F5 apaga o que não foi guardado. Teste: `testes/teste_ferramentas.py`.
- **Animação = cinemagraph (pedido do Lucas, 30/11):** mãos e objetos NÃO se mexem (recorte subindo e descendo parecia foto editada). O trabalho aparece na luz: telas, luz da tela no corpo, traços no tablet, brilho na chave, reflexo na lupa, barras, globo, vapor, rosto de LED e fone. Não voltar a animar recorte de mão.
- **Peças que mexem:** mãos e objetos são recortados pelo CONTORNO (`CONTORNOS` em `ferramentas/pecas.py`) e o fundo embaixo é repintado (`assets/cena_fundo.*`). Peça nova = contorno novo (medir com zoom 6x) + rodar `pecas.py` e `montar.py`. Nunca voltar ao retângulo: ele arrasta barriga, peito e mesa junto.
- **Privacidade:** no modo apresentação o menu de empresas não abre, a busca não acha outra empresa, o balão e a fila antigos somem e a lista escondida é apagada do DOM.

## Páginas do Google (fora do painel, coladas no script.google.com pelo Lucas)

| Pasta | O que tem |
|---|---|
| `rf-sinais/` | `Codigo.gs` + `Formulario.html` do **RF Sinais** (o formulário que os setores das empresas abrem pelo link). Anexo opcional: até 3 arquivos (foto, PDF, planilha), 8 MB cada, foto reduzida no navegador (1600 px, JPEG). Envio em 3 passos: `reservarSinal` → `subirAnexo` (pasta "RF Sinais — Anexos", nome começa pelo código) → `enviarSinal`; se um anexo falha, `desfazerAnexos` e nada é gravado. Código de envio por página (`envio`) impede sinal duplicado. Coluna `anexos` no FIM da planilha (`link (nome) \| link (nome)`). `limparAnexosSemSinal()` roda à mão. A pasta nasce sem compartilhar: quem decide é o responsável pela Real Forte |
| `feedback/` | `Codigo.gs` + `Formulario.html` do **Feedback do Lucas** (a página que as pessoas dos setores respondem). Setores, critérios e modo (anônima/identificada) vêm no link (`?s=…&c=…&m=…`), nada de regra no Google. Planilha "Feedback do Lucas", colunas `codigo` (F-…), `recebido_em`, `setor`, `notas` (`Critério: n \| …`), `o_que_funcionou`, `o_que_podia_melhorar`, `nome`, `envio` |

No painel: RF Sinais em `lerSinais` / `lerAnexosSinal` / `cartaoSinal` (clipe e lista; só links do Drive viram botão). **Excluir** (`excluirSinal`): apaga do painel e guarda o id em `config.sinaisExcluidos`, para a "Buscar sinais" não trazer de volta; a linha na planilha do Google continua; tem Desfazer. (O Feedback do Lucas saiu do painel em 30/11; o código está no histórico do git.)

**Relatório da passagem pelo setor** (aba "Relatório" de cada setor, rota `#sr-<setor>`): `abaRelatorio`, guardado em `s.passagem` (`inicio`, `fim`, `pessoas`, `leitura`); rascunho em `UI.passagem` (digitar não redesenha a tela). Período e "Equipe do setor" (nome, função e atribuições, em texto formal) nascem em branco: só o Lucas escreve (a IA não recebe as pessoas). `promptPassagem` pede introdução, panorama, o que está ruim, o que pode melhorar, o que já melhorou e conclusão, sem próximos passos, sem nomes, sem número inventado; o Lucas revisa. `montarPDFPassagem`: página 1 = capa (logo da empresa num cartão + logo da Real Forte), introdução, números e gráficos (rosca das situações, check-up, antes e depois em horas); depois leitura, equipe do setor (um cartão por pessoa: nome e função à esquerda, atribuições à direita) e, logo depois, a "Análise dos papéis" (`passagem.papeis`: posicionamento do Lucas, escrito por ele, a IA não mexe), o que foi aplicado (a ferramenta de cada item, link e horas), o que foi identificado e oportunidades (tabela com a ferramenta); o "o que eu vi" (anotação crua) NÃO vai para o PDF; última página = conclusão com assinatura e as duas logos. O PDF não leva selo de IA nem próximos passos (pedido do Lucas). Teste: `teste_relatorio.py`.

Atenção: `parte-app.js` começa com `<script>` e termina com `</script>`; código novo vai DENTRO do script. `parte-squad.js` NÃO tem a tag: o `montar.py` embrulha.

## Regras do Lucas (valem para tudo)

1. **Especificação antes de código** quando for ferramenta nova: o que entra, o que sai, o que nasce em branco e quem declara, o que acontece sem dado, o que acontece no F5.
2. **Nenhuma regra de negócio inventada.** Percentual, prazo, limite, meta: vira campo vazio com rótulo de quem declara. Se faltar número, devolver a pergunta e para quem fazer.
3. Vocabulário da área, em português. Código comentado em português, nomes de variável legíveis, sem truque.
4. Sem login de verdade, sem banco externo, sem dependência nova de fora (Three.js já é a exceção). **Exceção pedida pelo Lucas (v115): perfis com senha** (`PERFIS_INICIAIS`, portaria, `perfis()` em `S.config.perfis`, resumo SHA-256 de "realforte:<perfil>:<senha>", nunca a senha aberta; `sessionStorage` segura a aba). É uma trava de uso, não um cofre: todos veem os mesmos dados. O perfil `admin` (Lucas) cria, tira e redefine senha em "Perfis do Lab". O nome completo do perfil vai nos relatórios como "Feito por …" (sem foto). Teste: `testes/teste_perfis.py` (os outros testes entram já como Lucas pelo `olhar.py`).
5. Resposta direta, em português informal, sem enrolação. **Terminar toda resposta com uma linha: "O que eu fiz de diferente: …"**
6. **Privacidade de cliente:** no modo apresentação (`SQ.ap`) nenhuma outra empresa pode aparecer (nem escondida no DOM).
8. **Visual Apple em tudo** (pedido do Lucas, v105): parecer app da Apple, com as cores da Real Forte. Simples e bonito; uma ação laranja por vez. Coisa nova usa os tokens e componentes de `parte-apple.css`.
9. Ele é exigente com visual: quer acabamento profissional, nada de "maquete" ou "jogo barato". Sempre olhar as fotos antes de entregar.

## Armadilhas conhecidas

- **Microfone no Safari / app do Claude:** o ditado do Claude não existe lá. O Atlas cai no ditado da Apple (tecla 🎤 ou Fn duas vezes no Mac; microfone do teclado no iPhone): foca a barra, e quando o texto chega sem tecla e a fala para por 2 s, manda sozinho (`ditadoDaApple` no `modelo.html`). O RF Voz explica o mesmo no lugar do "Gravar aqui".
- **Microfone:** o reconhecimento de voz do navegador (`SpeechRecognition`) é bloqueado dentro do Claude. Usar o ditado do Claude (`garantirDitado`, `ditarPara(alvo)`, `pararDitado` em `parte-estudio.js`; no Squad, `PONTE.ditado`). `start()` tem de sair direto do clique. Só existe no Chrome/Edge pelo claude.ai (não no app do Claude no computador/celular nem no Safari).

- **`confirm()` / `alert()` / `prompt()` do navegador NÃO funcionam dentro do Claude** (a moldura do artifact bloqueia e o `confirm` volta "não" sem mostrar nada: o botão parece morto). Usar `confirmar(titulo, texto, rotulo)` (em `parte-estudio.js`), que abre a janela do próprio painel e devolve true/false.

- **Comentário `//` no meio da linha** comenta o resto da linha. Quando inserir código por substituição de texto, usar `/* */` ou deixar o `//` no fim da linha. Já quebrou o código 4 vezes.
- O cofre de arquivos (`assets`) só aceita foto, áudio, vídeo, PDF e texto, até 20 MB. Planilha e arquivo grande vão num "envelope" .json em base64, cortado em partes de 14 MB (`guardarArquivo` / `baixarAnexo`).



- **`\u2028` dentro de regex** (`paraScript` dos `.gs`): ao reescrever o arquivo, o escape pode virar o caractere invisível de verdade e quebrar a linha ("Invalid regular expression: missing /"). Conferir com `node --check` (copiar o .gs para um .js) antes de entregar.
- **Texto no PDF (jsPDF)**: nunca usar `linhas(...)[0]` (corta o texto sem avisar; já cortou título de gargalo no relatório). Usar `caber(texto, largura, tamanho, mínimo, maxLinhas)` em `montarPDFPassagem`, que diminui a letra e quebra em linhas, e fazer a caixa crescer com o texto.

## Testes (Playwright + Chromium, sem placa de vídeo é lento)

Uma vez: `cd testes && npm install && pip install playwright` (se a versão do Playwright não achar o navegador, os testes novos usam `/opt/pw-browsers/chromium`) (as bibliotecas da CDN são servidas localmente pelo node_modules). Depois, rodar de dentro de `testes/`, passando o HTML montado:

```
python3 teste_squad.py                                              # Squad no Início: empresa e setores reais, Report (PDF, prévia, Salvar), Sherlock, menus do Mac, apresentação sem outra empresa
python3 teste_ferramentas.py                                        # Builder: ferramentas para o setor (IA simulada)
python3 teste_estudio.py                                            # RF Voz, Leitor de planilha, Fábrica, sugestões do Squad, Atlas conversa e mapa mental (IA e ditado simulados; precisa de openpyxl)
python3 tour.py <prefixo> <largura> [telas] [--escuro]              # fotos de todas as telas (saida_tour/) para conferir o visual
python3 teste_novos.py ../dist/real-forte-sistema.html             # cano do setor e RF Intelligence por voz
python3 teste_saude.py / teste_arquivo.py / teste_link.py      # telas do app (anotações, arquivos, biblioteca)
python3 teste_rf_sinais.py          # formulário do RF Sinais com anexos (Codigo.gs de verdade num Google de mentira: google_falso.js)
python3 teste_sinais_anexos.py      # painel lendo e mostrando os anexos dos sinais
python3 teste_feedback.py           # página do Google do Feedback (a tela saiu do painel; o teste confere que ela não aparece)
python3 teste_relatorio.py          # relatório da passagem pelo setor (PDF conferido com pdftotext e pdftoppm)
python3 teste_relatorio_longo.py    # relatório com textos longos: nada sai pela metade, nenhuma página quase vazia
```

`teste_saude.py` precisa de dois arquivos locais que não estão no git (`saida4-foto.jpg` e `audio-teste.m4a`). Os dados de teste ficam em `testes/dados/` (empresa "Distribuidora Exemplo"; nas fotos ela é renomeada para "Elson's"). Os testes simulam o `window.claude` (db, assets, downloads) em memória. O teste de "prompt de transformar" em `teste_saude.py` procura um texto antigo e dá False; não é erro do painel.
