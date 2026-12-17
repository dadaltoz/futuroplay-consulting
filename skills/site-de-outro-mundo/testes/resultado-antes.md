# Resultado: skill v1 (antes), 10 briefings

Execução do Pixel com a skill como está (`pixel-v1-antes`), etapas 1 a 6, sem internet e sem raio-x. Lucas fora da conversa, então segui com a recomendação.
Regra da casa aplicada: cor da marca é medida no logo com `scripts/paleta.py`. Como não há logo, todo hex marcado com **(h)** é hipótese e vai para a medição. As cores de material (fundos nomeados) são proposta de direção de arte.
O que não está no briefing ficou `[confirmar com a empresa]` e está no item 7.

## 1. Ferraço Usinagem

**1. Diagnóstico** (modelo: **B2B industrial, venda por cotação**)
- O que vende: peças usinadas sob desenho em aço e inox (torno CNC, centro de usinagem 5 eixos, retífica).
- Para quem: comprador técnico e engenharia de fabricantes de máquinas agrícolas e de embalagem.
- Onde atua: Joinville (SC); até onde atende `[confirmar]`.
- Problema que resolve: transformar um PDF/STEP em peça dentro da tolerância sem caçar fornecedor.
- O que diferencia: 5 eixos + retífica no mesmo galpão; "40 anos" (texto do site); ISO 9001 citada sem número (fica fora da prova até ter o certificado).
- Ação do site: enviar o desenho para cotação.

**2. Caminhos**
- **Folha de desenho:** a página é uma folha A3 com carimbo; o comprador solta o STEP e vê qual máquina faz cada operação.
- **Peça em camadas** (forma: ordem de produção): a rolagem leva a peça da barra bruta ao torno, ao 5 eixos e à retífica, e cada etapa acende a máquina do parque.
- **Parque fabril:** índice tipográfico máquina por máquina, cada uma em tela cheia com a capacidade.
- **Escolhido: Peça em camadas.** É a linha de indústria de `cena-por-segmento.md` ("isso é bem feito por dentro"), mostra o que as usinagens da região só listam em texto, e com o logo trocado não serve: é a peça e o parque deles. O simulador "Minha peça cabe?" (material, diâmetro, comprimento, tolerância) usa só a capacidade declarada; o que falta nasce em branco e diz não com saída ("acima do curso do torno · [falar com a engenharia]").

**3. Abas**
- Início (peça em camadas) → "Enviar desenho para cotação"
- Processos (torneamento, 5 eixos, retífica em índice numerado) → "Cotar esta operação"
- Máquinas (a lista em texto do site antigo vira ficha por máquina + simulador) → "Ver se minha peça cabe"
- Qualidade (método de medição; ISO só com certificado) → "Pedir certificado ISO 9001"
- Sobre (40 anos, galpão, equipe) → "Enviar desenho para cotação"
- Cotação e contato (formulário "fale conosco" antigo + envio de PDF/STEP, mapa) → "Enviar desenho"

**4. Direção de arte**
- Paleta: dominante papel de prancheta #E9ECEC; texto grafite #24282C; apoio aço escovado #8D959B; marca azul #1F4E8C (h); acento fagulha âmbar #F2A33A só na faísca da retífica.
- Fundos nomeados: papel de prancheta, aço escovado, óleo e cavaco #1E2124 (nunca 3 seguidos iguais).
- Tipografia: exibição Archivo Expanded 800 (placa de máquina); texto Archivo 400; JetBrains Mono só em cota, tolerância e norma reais.
- Foto: uma sessão, toda peça sobre o desempeno de granito, luz dura lateral única, fundo de estúdio.
- Composição: "Ferraço" de borda a borda, peça real por cima; menu sussurro em texto. Movimento: médio-alto (ofício técnico permite faísca em canvas); verbo de transição "usina" (corte em espiral de cavaco).

**5. Primeira tela**
- Menu pequeno (Processos, Máquinas, Qualidade, Cotação) e à direita "Joinville (SC)"; "Ferraço" gigante em grafite.
- A peça de inox real recortada pousa sobre a metade de baixo das letras, com sombra de contato.
- Canto esquerdo "Peças sob desenho em aço e inox. Torno CNC, 5 eixos e retífica."; direito "Recebe PDF e STEP"; botão escuro "Enviar desenho" sobre a peça.

**6. Ousadia:** a rolagem é o relógio da usinagem: a barra bruta gira, solta cavaco em espiral, faísca na retífica e, no último quadro, a peça real ganha as cotas desenhadas em traço por cima (foto vira desenho técnico). Parou de rolar, o cavaco congela no ar. Só serve aqui porque é a peça deles no parque deles. Custo: 2 quadros-chave (barra / peça pronta, fotos da empresa) + 1 vídeo Nim, 15 a 25 MB.

**7. Perguntas:** número, escopo e validade do ISO 9001; ano de fundação (confirmar os 40 anos); marca, modelo e capacidade de cada máquina (diâmetro, curso, peso); tolerância e rugosidade que garantem; outros materiais; prazo de cotação e de entrega; lote mínimo; podem mostrar peças de clientes (sigilo)?; clientes que autorizam o nome; equipamento de medição; logo em vetor e fotos do galpão em alta.

## 2. Distribuidora Serra Alta

**1. Diagnóstico** (modelo: **B2B, distribuição regional**)
- O que vende: mix seco e refrigerado das marcas que representa.
- Para quem: supermercados, padarias e restaurantes.
- Onde atua: raio de cerca de 300 km de Juiz de Fora (MG); cidades `[confirmar]`.
- Problema: abastecer a loja sem faltar, com um fornecedor que de fato chega na cidade dele.
- O que diferencia (hipótese): seco e refrigerado no mesmo fornecedor, representante que visita e pedido no WhatsApp.
- Ação: descobrir se atende a cidade e mandar o pedido pelo WhatsApp.

**2. Caminhos**
- **Romaneio:** a página é a nota de carga; o lojista monta o mix por caixa e vê o baú seco e o refrigerado encherem.
- **Chega até mim?** (forma: mapa de praças): cidade e tipo de cliente na primeira tela; a rota acende de Juiz de Fora até lá.
- **Gôndola:** as marcas como uma gôndola cheia, filtrada por seção.
- **Escolhido: Chega até mim?** O site antigo não diz cidade nem dia de entrega, que é a dúvida que mais trava o lojista; a skill manda subir o simulador para a primeira tela quando o serviço depende do endereço. O romaneio entra como simulador na aba Pedido.

**3. Abas**
- Início (cidade + supermercado/padaria/restaurante) → "Ver se atende minha cidade"
- Marcas e mix (todos os logos do site antigo, em tamanho maior, filtro seco/refrigerado e busca) → "Montar meu pedido"
- Pedido (romaneio por caixa; o caminhão enche; o pedido vira o texto do WhatsApp e fica na pílula do menu) → "Mandar pedido no WhatsApp"
- Onde entregamos (uma praça por capítulo, nome da cidade gigante, só cidades declaradas) → "Falar com o representante da região"
- Trabalhe conosco (mantido do site antigo) → "Mandar currículo"
- Contato (endereço, mapa, WhatsApp) → "Chamar no WhatsApp"

**4. Direção de arte**
- Cena física: comprador no celular, no galpão ou no caixa, de dia → fundo claro e contraste alto.
- Paleta: marca verde #1E5B3A (h) em faixas inteiras; lona branca do baú #F5F6F4; papelão pardo #C9A77C; câmara fria azul-gelo #DCEBF2 (só no refrigerado); acento amarelo de faixa de estrada #F2C230 só na rota.
- Tipografia: exibição Barlow Condensed 800 (placa de estrada e caixa de embarque); texto Barlow 400.
- Foto: o caminhão e as caixas reais na doca, mesma luz da manhã; logos das marcas só com autorização.
- Composição: nome da cidade de borda a borda, caminhão recortado por cima. Movimento: médio; verbo de transição "carrega" (a seção entra como palete).

**5. Primeira tela**
- Logo no menu; "Juiz de Fora" gigante, trocando para a cidade que a pessoa digita.
- Campo "Sua cidade" + três toques (Supermercado, Padaria, Restaurante); caminhão real recortado sobre as letras.
- Canto "Seco e refrigerado `[confirmar]`"; botão "Ver se atende minha cidade".

**6. Ousadia:** a pessoa digita a cidade e a estrada acende de Juiz de Fora até ela; o nome gigante vira o da cidade, o caminhão atravessa e, na chegada, o baú abre com o dia de entrega declarado ou "[confirmar com a empresa]" e nunca um dia chutado. Só serve aqui porque é o raio deles e as estradas da região deles. Custo: traço SVG preso à rolagem (receita 35), zero crédito.

**7. Perguntas:** lista de cidades atendidas; dia de entrega e horário de corte por praça; pedido mínimo; prazo e forma de pagamento; lista completa de marcas e autorização para os logos; tem transporte refrigerado próprio?; WhatsApp de pedido por região; representantes com foto e área; atende CNPJ só?; anos de empresa; vagas abertas; logo em vetor.

## 3. Brasa Lenta

**1. Diagnóstico** (modelo: **B2C local, food service**)
- O que vende: hambúrguer artesanal com pão de fermentação natural feito na casa, blend próprio e defumador.
- Para quem: quem pede hambúrguer em Curitiba, a maioria por delivery.
- Onde atua: uma loja em Curitiba, salão pequeno, delivery e retirada (raio `[confirmar]`).
- Problema: fome de um hambúrguer que não seja o mesmo de todo app.
- O que diferencia: o pão é da casa e a carne passa pelo defumador.
- Ação: pedir pelo app ou para retirar.

**2. Caminhos**
- **Na brasa** (forma: comanda do balcão): a rolagem monta o lanche real camada por camada, com fumaça e queijo derretendo.
- **Diário do defumador:** a rolagem é o tempo do defumador, a carne ganha casca; a página é o caderno de horas e temperatura.
- **Fermento:** o levain cresce com a rolagem até virar o pão; cardápio em giz.
- **Escolhido: Na brasa.** É o gesto de quem compra (escolher o lanche), põe os dois diferenciais na mesma cena e é a ousadia em que hamburgueria pode ser a primeira (`ousadia-por-segmento.md`: premiados do segmento são só editoriais). O diário entra na aba Da casa, só com número real.

**3. Abas**
- Início (montagem na brasa) → "Pedir agora"
- Cardápio (todo o PDF antigo em HTML, uma tela por lanche, nome gigante) → "Pedir o [lanche]"
- Da casa (pão de fermentação natural e defumador, o processo) → "Pedir o [carro-chefe]"
- Delivery e retirada (endereço, horário de hoje, mapa, links dos apps) → "Pedir para retirar"
- Instagram (posts reais, com autorização) → "Seguir no Instagram"

**4. Direção de arte**
- Evitar o par "quase preto + vermelhão" do padrão de IA: a chapa escura aparece só em uma seção.
- Fundos nomeados: papel kraft do embrulho #C8A47A (texto #1F1A16); miolo do pão #E6D5B5 (texto #2A211A); chapa de ferro #2B2826 (texto #EFE6D8); fumaça #8C8782. Marca: cor do logo do Instagram (h, medir). Acento brasa #E8571E só onde há brasa.
- Tipografia: exibição Alfa Slab One (carimbo no saco kraft); texto Work Sans.
- Foto: tudo sobre a chapa e a tábua da casa, luz dura de janela à esquerda, fumaça de verdade, macro no miolo do pão.
- Composição: nome do lanche gigante com o lanche recortado por cima; uma tela por lanche. Movimento: alto só na montagem, resto quieto; transição "embrulha" (a seção dobra como o papel).

**5. Primeira tela**
- "Brasa Lenta" de borda a borda sobre o kraft; o lanche real recortado, soltando fumaça, sobre a metade de baixo.
- Canto esquerdo "Pão de fermentação natural feito aqui. Blend da casa, defumado."; direito "Delivery e retirada · hoje [horário a confirmar]".
- Botão escuro "Pedir agora" pousado no lanche.

**6. Ousadia:** a rolagem monta o lanche: o pão da casa abre, o blend cai da grelha soltando fumaça e o queijo derrete e escorre pela borda; parou de rolar, a gota de queijo fica no ar; subiu, ela volta. Só serve aqui porque o pão é deles e "brasa lenta" é o nome. Custo: 2 quadros-chave (pão aberto vazio / lanche montado) + 1 vídeo Nim, ilustrativo até filmarem o lanche real.

**7. Perguntas:** cardápio e preços atuais (o PDF vale?); horário por dia; links dos apps; raio de entrega; tempo de fermentação do pão; madeira, tempo e temperatura do defumador; cortes do blend (se quiserem contar); fotos dos lanches em alta; endereço e estacionamento; posts do Instagram que podemos usar; logo em vetor.

## 4. Atlas Couro

**1. Diagnóstico** (modelo: **D2C, e-commerce próprio**)
- O que vende: sapatos e tênis de couro feitos em Franca (SP), parte do modelo costurada à mão.
- Para quem: homem de 28 a 45 anos que compra pouco e bem.
- Onde atua: online, envio `[confirmar regiões]`.
- Problema: comprar sapato bom pela internet sem medo de errar o número ou a qualidade.
- O que diferencia: Franca e a costura à mão.
- Ação: comprar o modelo.

**2. Caminhos**
- **Bancada de Franca** (forma: ficha de corte da fábrica): o sapato se monta peça por peça sobre a forma e termina na costura à mão.
- **Pesponto:** uma linha encerada costura uma seção à outra e fecha no couro.
- **Provador:** a pessoa informa o número que usa e o site mostra a forma certa; tabela de medidas.
- **Escolhido: Bancada de Franca.** Mostra o que justifica o preço, que a loja de plataforma com fundo branco esconde; é a ousadia de moda que a skill registra (tênis montado no ateliê). O provador vira o simulador da aba Tamanho.

**3. Abas**
- Início (a bancada) → "Ver os modelos"
- Sapatos (catálogo completo do site antigo, filtro sapato/tênis, cor e número, uma tela por modelo) → "Comprar [modelo]"
- Como é feito (Franca, as etapas, o que é à mão em cada modelo) → "Escolher meu par"
- Tamanho e cuidado (tabela real, simulador de número, cuidado com o couro, troca) → "Achar meu número"
- Atendimento (troca, prazo, WhatsApp) → "Falar com o atendimento"

**4. Direção de arte**
- Paleta: marca (h, medir) na palavra gigante; fundos nomeados: lona crua do forro #E4DED3, couro vaqueta #7E5236 (texto #F3ECE2), madeira da forma #B9906A, sola de borracha #2E2B28. Acento linha encerada #D8B04A só na costura.
- Tipografia: exibição Bodoni Moda (estampa a quente na palmilha), itálico uma vez por aba no nome do modelo; texto Karla.
- Foto: um par por foto sobre a bancada da fábrica, luz única de janela lateral, macro do pesponto; foto calçada com a calça certa.
- Composição: nome do modelo de borda a borda, sapato de perfil pousado por cima. Movimento: médio; transição "costura" (a linha passa e puxa a próxima seção).

**5. Primeira tela**
- Menu sussurro e, à direita, "Feito em Franca (SP)"; o nome do carro-chefe `[confirmar qual]` gigante.
- O sapato real recortado de perfil pousa sobre as letras com sombra de contato.
- Canto "Couro, costura à mão em [parte a confirmar]"; botão "Comprar [modelo]".

**6. Ousadia:** a rolagem desmonta e remonta o sapato nas camadas reais (sola, palmilha, cabedal, forro) e termina com a agulha e a linha encerada costurando à mão o trecho real; parou, a agulha fica no meio do ponto. Só serve aqui porque é a costura de Franca dessa marca, fotografada etapa por etapa na fábrica. Custo: fotos por etapa na mesma luz (pedir à empresa) ou quadros Nim ilustrativos + 1 vídeo do ponto.

**7. Perguntas:** que parte é costurada à mão em cada modelo; tipo de construção (colada, Blake, Goodyear: não presumir); couro e curtume; tabela de medidas por forma; catálogo e preços; frete e prazo; política de troca; garantia; fotos em alta e da fábrica; avaliações reais com autorização; plataforma da loja (manter carrinho e checkout); logo em vetor.

## 5. Torra Alta Cafés Especiais

**1. Diagnóstico** (modelo: **híbrido, D2C + B2B**)
- O que vende: café especial torrado na casa, em assinatura mensal e pacote avulso; café para cafeterias.
- Para quem: quem prepara café especial em casa; cafeterias.
- Onde atua: torra no sul de Minas, vende online (envio `[confirmar]`).
- Problema: ter café fresco, com origem e nota conhecidas, sem depender de loja.
- O que diferencia: compra direto de produtores e põe a pontuação SCA no pacote.
- Ação: assinar (consumidor) e pedir amostra (cafeteria).

**2. Caminhos**
- **Curva de torra** (forma: perfil de torra do torrador): o grão muda de cor com a rolagem e a curva se desenha ao lado.
- **Do pé à xícara:** filme sem corte, produtor, terreiro, torra, xícara (receita 38); ficha de prova.
- **Calendário de torra:** a próxima torra e o dia de chegada; a assinatura como calendário.
- **Escolhido: Curva de torra.** A torra é o que a empresa faz e está no nome; cada café tem o perfil dele; o grão real em close desperta vontade. Duas portas no Início (casa e cafeteria). Cuidado: a régua tem uma demo de café; levo só a mecânica, nada do layout.

**3. Abas**
- Início (duas portas) → "Montar minha assinatura"
- Cafés (um por tela, o pacote parado e o mundo troca por café: produtor, região, nota SCA do pacote) → "Comprar [café]"
- Assinatura (simulador: método de preparo e xícaras por dia → quantidade e frequência; planos em branco até a empresa declarar) → "Assinar"
- Para cafeterias → "Pedir amostra"
- Nossa história (texto atual + produtores) → "Conhecer os cafés"
- Contato → "Chamar no WhatsApp"

**4. Direção de arte**
- Paleta: marca (h, medir); fundos nomeados: juta da saca #B49A72, porcelana da xícara #F6F5F2, café torrado #5A3420 (texto #F1E7DA), grão verde #9FA77E. Acento vermelho de cereja #B3261E só na cereja.
- Tipografia: exibição Big Shoulders Stencil Display (estêncil da saca); texto Public Sans; JetBrains Mono só em lote, nota SCA e data de torra reais.
- Foto: pacote e grão sobre a juta, luz lateral de janela, vapor de verdade na xícara.
- Composição: nome do café de borda a borda, pacote real recortado por cima. Movimento: alto na abertura; transição "sobe" (como o vapor).

**5. Primeira tela**
- "Torra Alta" em estêncil de borda a borda; o pacote real recortado com grãos caindo à frente.
- Canto esquerdo "Cafés do sul de Minas com a nota SCA no pacote."; direito "Próxima torra: [data a confirmar]".
- Botão "Montar minha assinatura"; segunda porta discreta em texto, "Para cafeterias".

**6. Ousadia:** a rolagem é a torra: o grão verde real gira no tambor, muda de verde a canela a marrom e estala no primeiro crack, enquanto a curva de temperatura do perfil real se desenha; parou de rolar, o grão fica naquela cor. Só serve aqui porque é o perfil de torra deles, café por café. Custo: 2 quadros-chave (grão verde / torrado) + 1 vídeo Nim; a curva em SVG, só com dado declarado.

**7. Perguntas:** lista de cafés com produtor, fazenda, variedade, processo e nota SCA (quem pontuou e como); dias de torra e prazo de envio; planos e preços da assinatura (pausa, cancelamento); frete; condições para cafeterias (volume mínimo, moagem, amostra); perfis de torra divulgáveis; fotos e autorização dos produtores; texto completo da história; cidade exata; logo em vetor.

## 6. Ourives Lemos

**1. Diagnóstico** (modelo: **B2C luxo, local com hora marcada**)
- O que vende: alta joalheria em ouro 18k e pedras, sob encomenda e coleção autoral.
- Para quem: quem compra joia de alto valor (noivado, presente, peça de família: hipótese).
- Onde atua: ateliê em São Paulo, atendimento com hora marcada.
- Problema: ter uma peça única feita por um ourives, com confiança.
- O que diferencia: ateliê próprio, peça desenhada e feita para a pessoa.
- Ação: marcar horário no ateliê.

**2. Caminhos**
- **Caderno do ourives** (forma: caderno de desenho do ateliê): a rolagem leva a peça do traço a lápis à cera, à fundição, à cravação e ao polimento.
- **Na luz:** uma peça por tela em fundo escuro, girando e pegando luz com o mouse.
- **Encomenda:** a pessoa escolhe tipo de peça, ouro e pedra e leva a ficha para a visita.
- **Escolhido: Caderno do ourives.** O que se compra ali é a encomenda feita à mão; sem preço no site, o processo é a prova. "Na luz" é o que toda joalheria faz; a Encomenda vira a aba própria.

**3. Abas**
- Início (o caderno) → "Marcar horário"
- Coleção (todas as fotos da galeria antiga, uma por tela, nome da peça) → "Ver esta peça no ateliê"
- Sob encomenda (ficha de encomenda; a escolha vai no texto da mensagem) → "Levar minha ideia ao ateliê"
- O ateliê (o ourives, a bancada, as mãos) → "Marcar horário"
- Agendar e contato (telefone, WhatsApp, horário) → "Marcar horário"

**4. Direção de arte**
- O site antigo é preto; para fugir do "quase preto + um destaque" de IA, o escuro vira veludo de estojo e alterna com papel.
- Fundos nomeados: veludo do estojo #2A1F24 (texto #EDE6DD), papel do caderno #EEEAE3 (texto #2A2622), cera de modelagem verde #5E7A5A (texto #F2F0EA). Acento ouro 18k #C9A45C só no metal. Marca (h, medir).
- Tipografia: exibição Cormorant Garamond Light (gravação do interior do anel), itálico uma vez por aba; texto Jost.
- Foto: macro, luz única de caixa de luz, a peça sobre o veludo; as mãos do ourives na bancada.
- Composição: muito vazio, uma peça por tela. Movimento: baixo e lento; transição "pule" (um brilho atravessa a tela).

**5. Primeira tela**
- "Lemos" gigante e fino de borda a borda sobre o veludo; o anel real em macro pousado sobre as letras.
- Canto esquerdo "Ouro 18k e pedras. Sob encomenda e coleção autoral."; direito "Atendimento com hora marcada, São Paulo".
- Botão "Marcar horário".

**6. Ousadia:** a rolagem faz a mesma peça passar do traço a lápis no caderno para a cera verde entalhada, o ouro bruto da fundição e a pedra cravada que pega luz quando a pessoa para de rolar. Só serve aqui porque são os desenhos e a bancada desse ateliê. Custo: 4 fotos reais da mesma peça em cada etapa (pedir) ou quadros Nim ilustrativos + 1 vídeo do brilho.

**7. Perguntas:** nome e história do ourives; bairro e endereço divulgável; horário de atendimento; prazo médio de encomenda; pedras e laudo (quem emite); quer mostrar "a partir de"? (só se declarar); nomes e fotos em alta da coleção; desenhos e ceras reais; garantia, manutenção e ajuste de aro; atende fora de SP?; WhatsApp; logo em vetor.

## 7. Prumo Consultoria

**1. Diagnóstico** (modelo: **B2B, serviço profissional por indicação**)
- O que vende: consultoria de gestão em sucessão, governança e margem.
- Para quem: fundadores e herdeiros de empresas familiares de médio porte.
- Onde atua: `[confirmar cidade e região]`.
- Problema: a empresa cresce e a sucessão, o papel da família e a margem viram briga.
- O que diferencia: três sócios e palestras (quem são e por que eles: `[confirmar]`).
- Ação: marcar conversa com um sócio; convidar para palestra.

**2. Caminhos**
- **Fio de prumo** (forma: ata de reunião de conselho): o prumo do nome oscila e assenta conforme a pessoa marca o que acontece na empresa dela.
- **Três camadas:** família, sociedade e gestão se separam na tela como camadas de papel.
- **Parecer:** preto e branco com grão, sócios em foto real e frentes em índice tipográfico.
- **Escolhido: Fio de prumo.** O nome já é o instrumento; "consultoria: enxergar o resultado" é ver o torto ficar reto. O simulador "Onde está a sua empresa?" (sintomas reais do briefing: sucessor indefinido, família sem papel claro, margem caindo sem saber onde) aponta a frente e leva os sintomas na mensagem. Nada de nota nem resultado de frase de efeito.

**3. Abas**
- Início (o prumo) → "Marcar conversa com um sócio"
- Sucessão / Governança / Margem (índice tipográfico, uma página por frente com o método) → "Falar sobre [frente]"
- Sócios (os três com foto real; missão, visão e valores do site antigo entram como "como trabalhamos") → "Marcar conversa com [nome]"
- Palestras (temas, vídeos se houver) → "Convidar para palestra"
- Contato → "Marcar conversa"

**4. Direção de arte**
- Paleta: marca (h, medir); fundos nomeados: papel de ata #F5F5F2 (texto #26292C), grafite de lápis #3A3D40 (texto #F2F2EE), madeira da mesa de reunião #5B4636. Acento latão do prumo #A88B4A só no prumo.
- Tipografia: exibição Libre Caslon Display (livro e parecer); texto Source Sans 3.
- Foto: sócios em preto e branco com grão, retratos reais; o prumo de latão fotografado de verdade. O aperto de mão de banco de imagens sai (inventário: "não usado: imagem de banco").
- Composição: alinhamento à esquerda, margem larga; frentes como linhas da largura da tela. Movimento: baixo, um momento só (o prumo assentando); transição "assenta".

**5. Primeira tela**
- O prumo de latão real pendurado do topo, levemente fora do eixo; "Prumo" gigante na serifada.
- Canto esquerdo "Sucessão, governança e margem para empresas familiares."; direito "Três sócios. [cidade a confirmar]".
- Botão "Marcar conversa"; ao rolar, o prumo assenta.

**6. Ousadia:** a cada sintoma marcado o prumo oscila e, quando a frente certa aparece, assenta no vertical; o texto da página, que estava um grau torto, se alinha junto. Só serve aqui porque é o nome da empresa virando o gesto do serviço. Custo: foto real do prumo + física em código, zero crédito.

**7. Perguntas:** nomes, formação e fotos dos três sócios; cidade e região; método (etapas e duração); casos autorizados; porte de empresa atendida; temas e vídeos de palestra; clientes que autorizam o nome; texto exato de missão, visão e valores; e-mail e WhatsApp; logo em vetor.

## 8. Rota Sul Logística

**1. Diagnóstico** (modelo: **B2B**)
- O que vende: transporte fracionado e armazenagem.
- Para quem: indústrias e e-commerces.
- Onde atua: base em Porto Alegre, rotas para o Sul e SP (cidades `[confirmar]`).
- Problema: mandar carga sem fechar um caminhão e saber onde ela está.
- O que diferencia: armazém + fracionado + rastreio pelo número da nota.
- Ação: cotar o frete; rastrear a carga.

**2. Caminhos**
- **Manifesto** (forma: manifesto de carga): origem e destino redesenham a rota e o prazo declarado.
- **Carregar o baú:** paletes de vários clientes encaixam no mesmo caminhão.
- **Doca:** o armazém em maquete, doca por doca.
- **Escolhido: Manifesto.** Responde as duas dúvidas do cliente ("vai para minha cidade e em quanto tempo?" e "cadê minha carga?"); é o simulador de transportadora da skill. Diz não com saída: "fora das rotas declaradas · [falar com o comercial]". O "carregar" vira o verbo da transição.

**3. Abas**
- Início (destino + rastreio) → "Cotar frete"
- Rotas (um capítulo por praça, nome da cidade gigante, ficha com prazo declarado) → "Cotar para [cidade]"
- Armazém (armazenagem e e-commerce) → "Pedir proposta de armazenagem"
- Rastreio (campo da nota; enquanto o sistema é externo, abre o sistema atual com o número já preenchido, se ele aceitar) → "Rastrear carga"
- Sobre (frota e equipe reais; os ícones "agilidade, segurança, compromisso" saem: inventário diz por quê) → "Cotar frete"
- Contato → "Falar com o comercial"

**4. Direção de arte**
- Paleta: marca (h, medir) em faixas inteiras; fundos nomeados: lona do sider #F1F2F0, asfalto #2B2E31 (texto #F2F2F0), papelão com fita #C69C6D, pinus do palete #D8B98A. Acento âmbar de faixa #F4B400 só na rota.
- Tipografia: exibição Big Shoulders Display (placa rodoviária); texto Hanken Grotesk; JetBrains Mono só no número da nota.
- Foto: frota e armazém reais, mesma manhã, mesma lente.
- Composição: "Porto Alegre → [destino]" de borda a borda, caminhão recortado por cima. Movimento: médio; transição "carrega" (a seção entra como palete na doca).

**5. Primeira tela**
- Menu sussurro; "Porto Alegre" gigante, com o destino digitado entrando ao lado.
- Caminhão real recortado sobre a metade de baixo; canto esquerdo "Fracionado e armazém. Rotas para o Sul e SP."
- Canto direito, campo pequeno "Número da nota" (secundário, cara diferente); botão principal "Cotar frete".

**6. Ousadia:** a pessoa digita o destino e a estrada acende de Porto Alegre até lá, enquanto o baú real é carregado palete por palete e sai; parou de rolar, o caminhão para na estrada. Só serve aqui porque são as rotas e o armazém deles. Custo: mapa SVG preso à rolagem (receita 35) + fotos reais da doca, zero crédito.

**7. Perguntas:** cidades atendidas e prazo por rota; regra de cotação (peso cubado, mínimo); o rastreio tem link com parâmetro ou API?; tamanho do armazém e integração com e-commerce (só se tiver); frota real; seguro de carga; registros e licenças; clientes que autorizam o nome; horário de coleta; contato comercial e SAC; fotos em alta; logo em vetor.

## 9. Vira Lata Club

**1. Diagnóstico** (modelo: **D2C**)
- O que vende: streetwear em drops mensais pequenos.
- Para quem: 16 a 25 anos, que vive no Instagram e no TikTok.
- Onde atua: marca de Recife, vende online (envio `[confirmar]`).
- Problema: ter peça que pouca gente tem, com a cara da cidade (hipótese).
- O que diferencia: drop pequeno que esgota (o "esgotado" é real, não gatilho).
- Ação: comprar o drop; quando esgotado, entrar no aviso do próximo.

**2. Caminhos**
- **Arara do drop** (forma: lookbook em zine xerocado): a peça do drop cai e assenta com o peso do tecido.
- **Lambe-lambe:** a página é um muro de Recife; cada peça é um cartaz colado e rasgado.
- **Etiqueta:** a etiqueta da peça como documento (drop, mês, tiragem real).
- **Escolhido: Arara do drop.** Moda é onde a skill diz que ninguém faz a matéria mexer (tecido caindo); o público quer se imaginar vestindo; os drops esgotados viram arquivo, então o "esgotado" do site antigo vira prova sem contagem regressiva nem escassez falsa.

**3. Abas**
- Início (drop atual) → "Comprar o drop"
- Drop atual (uma tela por peça, nome gigante) → "Comprar [peça]"
- Arquivo (drops passados, mês a mês, marcados esgotado) → "Avisar do próximo drop"
- Tamanhos (tabela real, altura do modelo e número que veste) → "Achar meu tamanho"
- Clube (Recife, quem faz, Instagram e TikTok) → "Seguir no Instagram"
- Trocas e contato → "Falar no WhatsApp"

**4. Direção de arte**
- Celular primeiro (é onde o público está): composição vertical.
- Paleta: marca (h, medir) dona da palavra gigante; fundos nomeados: algodão cru #E9E5DD, asfalto molhado #2C2F33 (texto #F0F0EE), papel de xerox #D9D9D7.
- Tipografia: exibição Bricolage Grotesque 800 condensada; texto Manrope.
- Foto: gente real de 16 a 25 vestindo na rua (locais `[confirmar]`), flash direto, mesma noite.
- Composição: nome da peça de borda a borda, modelo recortado por cima. Movimento: alto e curto; transição "cai" (a próxima seção cai como tecido).

**5. Primeira tela**
- "Vira Lata" de borda a borda no celular; a peça do drop real cai do alto e assenta sobre as letras.
- Canto esquerdo "Drop de [mês] · [n peças a confirmar]"; direito "Feito em Recife".
- Botão perto do polegar "Comprar o drop" (ou "Avisar do próximo drop" quando esgotar).

**6. Ousadia:** a peça cai do alto, dobra e assenta sobre a palavra com o peso real do tecido (moletom pesa, camiseta flutua); quando o drop esgota, ela sobe e vai pendurada para o Arquivo. Só serve aqui porque são as peças do mês dessa marca. Custo: fotos da peça em 2 estados (no ar / assentada) + 1 vídeo Nim por drop, ilustrativo até fotografarem.

**7. Perguntas:** calendário real dos drops; tiragem por peça; tabela de medidas; tecido e gramatura; onde produz; preços, frete e troca; fotos dos drops passados; autorização de imagem dos modelos; canal do "avisar" (lista no WhatsApp? Instagram?); frases e hashtags exatas da marca; logo em vetor.

## 10. Hidrolar Poços

**1. Diagnóstico** (modelo: **híbrido, B2B + B2C regional**)
- O que vende: perfuração de poço artesiano e semiartesiano, estudo do terreno, outorga, bomba e manutenção.
- Para quem: sítios, condomínios e indústrias.
- Onde atua: interior de SP (cidades `[confirmar]`).
- Problema: ter água própria e legalizada sem depender da rede ou de caminhão-pipa.
- O que diferencia: faz o caminho inteiro, do estudo à outorga e à manutenção.
- Ação: agendar a visita técnica (o orçamento sai depois dela).

**2. Caminhos** (segmento fora da biblioteca: método das 5 perguntas. O cliente imagina a água na torneira; a marca diz "orçamento grátis"; a transformação é terra seca → água; o dedo causa isso descendo; termina na visita)
- **Perfil do poço** (forma: perfil construtivo e geológico do poço): a rolagem perfura, camada por camada, até a água subir.
- **Do estudo à torneira:** cronograma numerado (estudo, outorga, perfuração, bomba, manutenção).
- **Atende minha região?** cidade e tipo de propriedade levam ao caminho do serviço e à visita.
- **Escolhido: Perfil do poço**, com os campos do terceiro na primeira tela (a skill manda subir o simulador quando o serviço depende do endereço, e água está na lista). Ninguém vê o que acontece embaixo da terra; é a linha "entendo o que vão fazer" de construção.

**3. Abas**
- Início (perfil do poço + cidade e tipo) → "Agendar visita técnica"
- Como fazemos (estudo, outorga, perfuração, bomba, em índice numerado de sequência real) → "Agendar visita técnica"
- Para quem (sítio, condomínio, indústria: três portas) → "Pedir orçamento para meu [tipo]"
- Outorga (o que é e o que a empresa faz por você) → "Tirar dúvida sobre outorga"
- Manutenção → "Chamar para manutenção"
- Obras (foto da perfuratriz do site antigo + obras reais) e Contato (telefone) → "Ligar agora"

**4. Direção de arte**
- Paleta: marca (h, medir); fundos nomeados: terra roxa #7A3B26 (texto #F3ECE4), arenito #C9A97A, basalto #3C3F42 (texto #EFEFEC), céu de obra #F6F7F7. Acento azul da água #2F7FA6 só na água.
- Tipografia: exibição Saira Condensed 800 (placa da perfuratriz); texto Saira; JetBrains Mono só em profundidade e vazão reais.
- Foto: a perfuratriz em obra, fim de tarde, poeira contra a luz; a água saindo do tubo.
- Composição: "Hidrolar" de borda a borda com a perfuratriz por cima; descendo, a página vira o corte do solo. Movimento: médio-alto no Início, quieto nas outras; transição "perfura" (a seção desce).

**5. Primeira tela**
- "Hidrolar" gigante; a foto da perfuratriz do site antigo (ampliada no SeedVR2, peça ilustrativa) sobre a metade de baixo.
- Canto esquerdo "Poço artesiano e semiartesiano. Estudo, outorga, bomba e manutenção."; direito, "Sua cidade" + Sítio / Condomínio / Indústria.
- Botão "Agendar visita técnica".

**6. Ousadia:** a rolagem perfura: a tela desce pelo corte do solo (terra, arenito, rocha) com o tubo de revestimento descendo junto; a profundidade só aparece se a empresa declarar; no fundo, a água sobe pelo tubo, volta até o topo e enche o rodapé. Parou de rolar, a broca para. Só serve aqui porque é o serviço inteiro, que acontece onde ninguém vê. Custo: corte em SVG preso à rolagem (receita 35) + 1 vídeo Nim da água jorrando, ilustrativo até filmarem.

**7. Perguntas:** cidades atendidas; o que o "orçamento grátis" inclui (a visita é grátis?); profundidade e vazão típicas por região, só com poços reais; prazo de estudo, outorga e perfuração; qual órgão e quem assina (geólogo, registro no conselho); garantia; contrato de manutenção; anos de empresa; fotos de obras reais; formas de pagamento; WhatsApp; logo em vetor.
