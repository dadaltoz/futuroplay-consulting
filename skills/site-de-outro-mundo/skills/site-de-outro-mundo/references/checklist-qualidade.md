# Checklist do padrão 5 estrelas

Passe item por item olhando os prints da conferência. O que não passar, corrija e confira de novo.
Este checklist continua inteiro. A nota numérica (0 a 100, mínimo 90) vem do Índice de Qualidade Pixel (`pixel-quality-index.md`), que usa estes mesmos itens como evidência: cada item que falha aqui tira ponto lá.

## Interface premium (lei zero: vem antes de tudo)
- [ ] No teste lado a lado (`scripts/lado_a_lado.py`), o revisor às cegas não achou nenhuma referência da régua mais cara que o nosso, no computador e no celular.
- [ ] A primeira tela tem no máximo 7 elementos.
- [ ] Só dois tamanhos de letra por tela: a exibição enorme e o texto pequeno. Nenhum tamanho do meio.
- [ ] Menu pequeno e discreto, sem barra cheia nem botão grande colorido.
- [ ] Nenhuma caixa, cartão com sombra ou moldura em volta de texto.
- [ ] Um botão só por tela, com o verbo do pedido.
- [ ] Margens laterais iguais em toda a página, com respiro largo.
- [ ] Todas as fotos parecem da mesma sessão (mesma luz, mesmo fundo).

## Marca
- [ ] O logo oficial aparece no menu, na abertura e no rodapé, nítido, sem distorção e sem ser redesenhado.
- [ ] A cor dominante da marca ocupa grandes áreas da página, e não só detalhes.
- [ ] Os hex batem com a paleta medida em `marca.md`.
- [ ] Os slogans e hashtags estão escritos exatamente como a marca escreve.

## Conteúdo
- [ ] Todas as linhas do `inventario.md` têm destino, e as que não entraram têm o motivo escrito.
- [ ] Todos os produtos estão no catálogo, inclusive os das páginas 2, 3, 4… do site antigo.
- [ ] Nada foi inventado: nem número, nem preço, nem depoimento, nem prêmio, nem cliente.
- [ ] Cada número diz de onde veio (o método ou a fonte), e a data que aparece (próxima entrega, corte do pedido) é calculada pela regra declarada, não escrita à mão.
- [ ] O texto soa como gente e como a marca, sem frase de efeito vazia.
- [ ] Três varreduras no texto. "E daí?": toda característica diz o que a pessoa ganha. "Prova?": toda afirmação tem fonte no raio-x; sem fonte, sai ou vira [confirmar com a empresa]. "Palavra vazia": cortadas "qualidade", "excelência", "soluções", "compromisso", "referência no mercado".

## Negócio e mercado
- [ ] O site leva à ação do objetivo definido em `pesquisa.md` (vender, orçamento, revendedor…).
- [ ] O carro-chefe da empresa tem destaque.
- [ ] O site faz algo que nenhum concorrente da região faz, e isso está na frente de quem visita.
- [ ] A ideia veio de uma referência internacional citada, adaptada e não copiada.

## Experiência
- [ ] O gesto-assinatura é exclusivo daquele negócio: trocando o logo, ele não serviria para o concorrente.
- [ ] A pessoa entende o que fazer em 3 segundos, sem ler instrução longa.
- [ ] O site tem várias abas, com navegação clara e transições entre elas.
- [ ] Todo caminho termina num botão de ação real que funciona.

- [ ] A primeira tela tem a frase-fato (o quê, para quem, onde), uma linha de apoio de até duas frases e o botão principal sem rolar. No celular, o botão fica preso embaixo.
- [ ] Cada botão diz o que a pessoa leva ("Montar meu pedido"), nunca "Saiba mais", "Enviar" ou "Clique aqui", e a ação mantém o mesmo nome até o fim.
- [ ] Busca vazia, formulário enviando ou com erro, e simulador sem regra têm o seu estado escrito (receita 16).
- [ ] **Teste do gesto interrompido:** um segundo dedo no meio do arrasto, soltar fora da área, trocar de aba no meio e arrastar de novo. Nada trava nem duplica.
- [ ] **Teste da remoção:** tire cada animação, uma por vez; se ninguém sentiria falta, ela sai.
- [ ] Tudo que se mexe sozinho por mais de 5 s tem pausa e para fora da tela.

## Qualidade visual
- [ ] **Toda letra legível sobre o fundo real** (`scripts/legibilidade.py`, todas as abas, computador e celular): zero trechos abaixo de 4,5:1, ou 3:1 no texto grande. Inclui texto sobre foto, sobre vídeo, sobre fundo que muda com a rolagem, botões, menu e legendas. Rodado de novo depois da última mudança de cor ou de foto.
- [ ] Nenhuma foto está borrada ou ampliada além do tamanho original.
- [ ] Os recortes de fundo estão limpos (ampliar e conferir a borda).
- [ ] Toda foto grande está em HD (de 2K a 4K, ampliada no SeedVR2 se veio pequena), nenhuma esticada pelo navegador, e o rótulo ampliado foi conferido a 200%.
- [ ] O espaçamento é consistente e os textos estão alinhados em colunas que terminam juntas.
- [ ] Não há texto escondido atrás de imagem, nem imagem cortada sem querer.

## Acabamento premium (peça-assinatura)
- [ ] A peça-assinatura é imagem ou vídeo realista, e não desenho, SVG chapado ou círculo de CSS com foto dentro.
- [ ] Ampliado a 200%, o print do gesto parece foto ou filme, e não adesivo ou recorte.
- [ ] Toda peça que pousa tem sombra de contato, afunda um pouco e assenta com peso.
- [ ] A luz vem do mesmo lado em todas as peças geradas.
- [ ] Cada produto tem a própria imagem; nenhuma foto é repetida para fingir variedade.
- [ ] A matéria do produto se mexe como na vida real (respingo, gota, vapor, calda, névoa), quando o segmento pede.
- [ ] Em comida, bebida e cosmético, a matéria tem um **capítulo em tela cheia** (receita 31), não só um efeito por cima.
- [ ] Toda cena gerada passou no **teste literal** ("a cena mostra X; o assunto do site é X") e o fundo do vídeo é o fundo da seção onde ele pousa.
- [ ] O vídeo em loop não pula na emenda (assista três voltas seguidas).

## Padrão internacional
- [ ] O site tem um simulador do ofício que calcula com a regra real da empresa, e o que falta de regra está em branco com o nome de quem declara.
- [ ] Tipografia, cor e tom seguem o registro do segmento (`references/padrao-internacional.md`).
- [ ] A frase de abertura é um fato concreto do cliente, e não slogan.
- [ ] Há uma faixa viva com um dado real do dia, se o cliente tiver esse dado.
- [ ] Nada da lista "O que NÃO entra" aparece na página.

## Técnica
- [ ] Zero erros no `relatorio.json` da conferência, no computador e no celular.
- [ ] A primeira tela aparece em até 3 segundos no 4G; o peso total da primeira tela fica em até 3 MB.
- [ ] O gesto funciona com o dedo no celular.
- [ ] Com `prefers-reduced-motion`, a página fica parada, completa e bonita, **e a história continua inteira**: as cenas presas e os passos ficam, só a animação vira corte seco.
- [ ] **Teste do trackpad:** na tela por produto, um gesto de roda solto (com inércia) troca um produto só, nunca três. Setas e teclado também trocam.
- [ ] O simulador foi acionado de verdade na conferência e o texto que ele monta (a mensagem do WhatsApp, o cartão de 1080 × 1350) foi lido inteiro.
- [ ] Contraste de texto de pelo menos 4,5:1, sem cinza claro (o celular é lido no sol), e foco visível no teclado.
- [ ] Link "Pular para o conteúdo", `lang="pt-BR"`, zoom liberado e página inteira a 200% de zoom sem quebrar.
- [ ] O `conferir.py` não mostra aviso (página mais larga que a tela, botão sem nome, imagem sem alt ou sem medida, alvo menor que 44 px) e mede LCP até 2,5 s e CLS até 0,1 no celular, em três rodadas seguidas.
- [ ] Conferido também em 768 px (tablet) e 1920 px: nada vaza para o lado, nada se sobrepõe, nenhum texto é cortado.
- [ ] O rodapé tem "Proposta · Real Forte Lab" até a empresa aprovar.
- [ ] Todo efeito de WebGL ou WebGPU tem uma foto ou um quadro parado no lugar quando não roda (tela preta reprova).
- [ ] Vídeo com movimento reduzido mostra o pôster parado (o quadro final), não toca.
- [ ] Filme preso à rolagem (receita 38): rolar rápido para a frente e para trás não trava nem volta a 0; o vídeo tem quadro-chave a cada 8 quadros (`ffprobe`) e o servidor aceita `Range`.
- [ ] Todas as fotos e vídeos são servidos do próprio projeto, nunca de um host de terceiros: se ele cair, a loja fica vazia.

## Os três testes do revisor de olho fresco
- [ ] **Lembrança:** "fechou a aba; uma hora depois, o que você descreveria?". Se a resposta for um clima ("era bonito, clean"), a direção não se comprometeu: refaça a peça-assinatura.
- [ ] **Olhos semicerrados:** com o print da primeira tela borrado, o botão principal é o ponto mais chamativo.
- [ ] **Troca de logo:** com o logo de um concorrente, o site deixaria de fazer sentido.

## Google e compartilhamento
- [ ] Cada aba tem title, description, um h1 e imagem de compartilhamento.
- [ ] Os dados da empresa estão marcados para o Google (schema.org), só com dados reais.
- [ ] O texto importante está em HTML, e não preso no canvas ou no 3D.
- [ ] A prévia tem `noindex` e não está no domínio da empresa.

### Composição de vitrine (régua profitize.com.br)
- [ ] A primeira tela NÃO é "título à esquerda, produto à direita": tem palavra gigante de borda a borda e a peça real por cima dela.
- [ ] Os produtos-chave têm uma tela cada (seção presa na rolagem), com o nome gigante e o botão com o nome do produto.
- [ ] Cada mudança de seção muda a matéria do fundo (papel, forno, caixa, vitrine), não só a cor de um cartão. O `roteiro.md` tem a tabela de **fundos nomeados** e o `conferir.py` não acusa 3 seções seguidas com o mesmo fundo.
- [ ] As seções chegam com borda de matéria (curva que assenta ou papel rasgado) onde a troca de material acontece.
- [ ] As **recusas contáveis** do `conferir.py` estão zeradas: rótulo em caixa-alta acima de título, texto em degradê, emoji em botão, fonte do padrão de gerador sem a marca usar, parágrafo com mais de 45 palavras.
- [ ] A transição de troca usa o verbo do ofício (cortar, subir, focar, pingar), não um esmaecer qualquer.
- [ ] O grafismo-assinatura do ofício aparece no herói e mais 2 ou 3 vezes.
- [ ] Em 1440 px a página ocupa a tela de verdade: nada de coluna de celular com faixas vazias dos lados.
- [ ] Não sobrou resto de modelo pronto: a meta description, o `name` do `manifest.json`, o `theme-color` e o favicon são do cliente.
- [ ] `conferir.py` mede o LCP e o botão da primeira tela ANTES de rolar (corrigido em 15/12/2026: antes media depois da rolagem e acusava falso alarme).
- [ ] Tem uma aposta ousada do segmento (`ousadia-por-segmento.md`): a matéria do ofício muda de estado com a rolagem ou o gesto, o rótulo continua sendo a foto real, e no celular e com movimento reduzido a mesma ideia aparece.
- [ ] Depois da primeira tela, cada seção de produto, linha ou processo tem o seu momento premium ligado ao ofício (Marbrasa: a serraria). Nenhuma repete "texto de um lado, foto do outro".
- [ ] Há pelo menos uma imagem criada (Nim, ou prompt 4K entregue para o ChatGPT) que põe o PRODUTO REAL do cliente num cenário que dá vontade de comprar, conferida contra a foto original. Nada gerado mostra máquina, fábrica, prédio, equipe ou estrutura que a empresa não tenha.
- [ ] A lista "o que todos os concorrentes fazem igual" está no `roteiro.md`, e o site tem pelo menos um diferencial que nenhum deles tem.
- [ ] Cada aba tem um momento maior que o da anterior, escrito no roteiro (aba, momento, por que é maior).
- [ ] Imagem de IA do produto conferida contra a foto real, inclusive a cor medida; se só a cor fugiu, corrigida com máscara só no produto.
- [ ] Toques: no máximo 3 verbos do ofício no site, cada um uma vez por gesto, sem loop e sem sombra de cartão, desligados com movimento reduzido; o teste do enjoo (10 vezes seguidas) passa.
- [ ] Revisão de fidelidade feita (`scripts/fidelidade.py` mais o agente novo), `revisao-de-fidelidade.md` sem nenhuma linha de gravidade alta em aberto.
- [ ] Formas de descer: cada trecho tem a sua no roteiro, nenhuma se repete em seguida, há trecho de respiro entre dois presos, no máximo 3 presos por aba e no celular nenhum prende mais de 2 telas.
- [ ] O produto conduz a descida (regra 9, receita 39): na aba do carro-chefe ou no Início, o produto real atravessa as seções nos estados de compra (inteiro, aberto com legenda real, montado ou embalado, fileira para escolher), e o fim é a escolha.
- [ ] Escolhas para esta empresa (regra 10): o roteiro tem a tabela com o que foi escolhido do cardápio, por que serve a este ofício e o que foi descartado; a combinação não é cópia do último site.
- [ ] Protocolo de excelência (`protocolo-de-excelencia.md`): as cinco revisões (estratégica, visual no navegador, técnica, crítica de olho fresco, experiência de quem conhece a empresa agora) rodaram em ciclo até uma volta inteira sem P0, P1 nem P2; o `revisoes.md` registra cada ciclo e as 10 perguntas da validação, respondidas com evidência.
