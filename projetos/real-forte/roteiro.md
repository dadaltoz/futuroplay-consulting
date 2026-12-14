# Roteiro · Real Forte Consultoria · conceito "O consultório"

> **Escolha:** o Lucas escolheu no chat o conceito 1, "O consultório" (14/12/2026). O campo `escolha` do painel ainda mostra a rodada reprovada; quem atualiza é o Lucas.
> **Imagens:** nenhuma gerada por IA. Tudo é material do site antigo (fotos, logos, banners, artes dos cursos) ou feito em código (torre 3D em Three.js, torre de reserva em SVG, traço do monitor em SVG).
> **Texto:** os textos de serviço, história, equipe, cursos e depoimentos são os do site antigo, inteiros. O que é **texto novo** (precisa de revisão da empresa): as frases de sintoma da triagem, o agrupamento dos serviços em 5 áreas, a linha "quem tem essa área no currículo" (tirada das bios) e os títulos das abas.

## O gesto
Contar o que a empresa sente e ser encaminhado, como numa consulta. A torre do logotipo é o guia: anda em linha reta, como no xadrez, e só pousa em lugar reservado (a elipse tracejada de cada casa do tabuleiro, ou o pedestal no topo das abas).

## Mapa das abas (as palavras do menu antigo)
| Aba | Arquivo | O que aparece | O que a pessoa faz | Microexperiência | Forma |
|---|---|---|---|---|---|
| Início | `index.html` | abertura com o símbolo (1,3 s, pula com clique ou tecla); faixa com os sócios e "44 anos sendo médicos de empresas."; triagem; monitor com números do site; 3 depoimentos; esteira de logos; corpo clínico; portas para as outras abas; chamada vermelha | toca num sintoma | a torre anda casa a casa (primeiro na linha, depois na coluna) até a especialidade; o receituário preenche com indicação, serviço, texto do site antigo, consultores e botão do WhatsApp | tabuleiro + receituário |
| Empresa | `empresa.html` | prontuário 1982→2026 com ficha lateral, história inteira, direcionadores | rola | o traço do monitor (ECG) ao lado dos marcos se desenha conforme a rolagem | prontuário |
| Serviços | `servicos.html` | as 12 especialidades como receitas (Rx 01…12) | procura pelo nome ou filtra pela área | contador "x de 12 serviços"; busca ignora acento | receitas |
| Serviço (×11) | `servico-*.html` | texto completo do site antigo, listas com visto; receituário lateral com indicação, consultores e WhatsApp | lê e marca diagnóstico | itens da lista ganham o visto ao entrar na tela | tratamento |
| Cursos | `cursos.html` + 2 páginas de curso | as 5 artes de curso do site antigo, com os botões originais; "Em breve" como no site | abre o curso ou pede orçamento in company | cartazes levemente tortos que se endireitam no toque | mural |
| Equipe | `equipe.html` | foto dos sócios + 5 crachás com foto, cargo, registro, e-mail, telefones e currículo completo | abre o currículo | crachá balança na presilha | crachás |
| Clientes | `clientes.html` | as 48 marcas | procura pelo nome ou pela letra | gavetas de arquivo com a etiqueta da empresa | gavetas |
| Parceiros | `parceiros.html` | as 7 instituições parceiras | lê | guias numeradas | guias |
| Depoimentos | `depoimentos.html` | os 11 depoimentos, com foto, nome, cargo e link do site da empresa | lê | cartas com canto dobrado | cartas |
| Contato | `contato.html` | ficha de consulta + WhatsApp, telefone, e-mail, endereço, mapa e redes | preenche a ficha | o botão abre o WhatsApp com a mensagem pronta; nada é enviado pelo site | ficha |
| Currículo | `curriculo.html` | botão para o cadastro de currículos da empresa (mesmo endereço do site antigo) | abre o cadastro | — | — |

## Direção de arte
- **Cores (medidas, `marca.md`):** petróleo `#003549` domina; vermelho `#FF3D24` nos botões e faixas de chamada; apoio `#01386C`, `#64B0C9`; fundo branco e creme `#FFF6ED`. Faixas inteiras de petróleo e vermelho alternadas com branco/creme.
- **Tipografia:** Barlow (substituta livre da DIN Next do site antigo), servida pelo próprio site.
- **Logo:** no menu, na abertura (símbolo), no receituário, no rodapé.
- **Ritmo:** abertura curta → faixa escura → creme (triagem) → petróleo (monitor) → branco (cartas) → cinza (clientes) → petróleo (equipe) → branco → vermelho (chamada) → creme (rodapé).
- **Som:** nenhum.
- **Movimento:** GSAP para a torre, Lenis para a rolagem, transição entre páginas do próprio navegador. Com "reduzir movimento" ligado, a torre aparece direto na casa, sem animação, e a rolagem é a normal.

## Celular
- Menu vira botão "MENU" com painel.
- Triagem: os sintomas viram uma fila que corre de lado; o tabuleiro tem 3 colunas e a torre é menor; ao tocar, a página desce até o receituário.
- Crachás do Início em duas colunas; demais abas em uma coluna.
- O pedestal da torre no topo das abas fica à direita do título, com folga medida (24 px) para nunca encostar no texto.

## Fora do ar até a aprovação
`<meta name="robots" content="noindex">` em todas as páginas e rodapé "Proposta · Real Forte Lab". Não vai para o domínio da empresa.
