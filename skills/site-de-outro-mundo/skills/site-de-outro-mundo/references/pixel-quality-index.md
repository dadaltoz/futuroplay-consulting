# Pixel Quality Index (PQI): a nota de 0 a 100 que precisa de prova

Leia na etapa 8 (🔒 auditoria). O PQI substitui o "achei bonito" por critérios que se verificam. **Meta interna: 90.** Abaixo disso o site não vai ao Lucas; volta para correção.

## Como a nota é feita
- Cada bloco tem critérios. Cada critério vale pontos e só conta **com evidência**: um número medido pelo script, um print (arquivo), uma linha do DNA ou do contrato, ou um teste feito (o que foi clicado e o que aconteceu). Sem evidência, o critério vale **zero**, mesmo que pareça certo.
- Os critérios medidos por máquina saem do `scripts/indice_de_qualidade.py`, que roda o navegador, mede e soma.
- Os critérios de olho saem do **revisor de olho fresco** (subagente sem o histórico), que recebe os prints, o DNA, o contrato e esta página, e preenche `ficha-do-revisor.json` com nota e evidência por critério. O olhar de design vem antes de ler os números do script.
- O script junta as duas partes, escreve `pqi.md` e `pqi.json` e diz o que falta para 90.
- **Nada simulado conta como funcionando.** Formulário que não envia para lugar nenhum, carrinho de mentira, rastreio que não consulta: o critério vale zero e entra nas pendências com a palavra "simulado".

## Os sete blocos
### 1. Identidade e direção artística (20) · revisor
| Critério | Pts | Evidência exigida |
|---|---|---|
| A primeira tela cumpre o contrato (tese, foco, escala, ação) | 5 | print da primeira tela + frase do contrato |
| Logo oficial, cores e letras do DNA aplicadas, sem cor ou fonte fora do plano | 4 | lista de cores e fontes medidas pelo script × DNA |
| Um conceito fotográfico só: as imagens parecem da mesma sessão | 4 | folha com todas as imagens |
| Cada seção tem forma própria ligada ao mundo do cliente (não o mesmo bloco repetido) | 4 | prints da rolagem inteira |
| Teste da troca de logo: com o logo de um concorrente, o site deixaria de fazer sentido | 3 | frase do revisor dizendo o que quebraria |

### 2. Adequação ao segmento (15) · revisor
| Critério | Pts | Evidência |
|---|---|---|
| Arquitetura de acordo com o modelo de negócio (`arquitetura-da-informacao.md`) | 4 | mapa × tabela do modelo |
| A informação que o cliente desse mercado procura está à mão (horário, cidades, capacidade, prazo, troca) | 4 | print onde aparece |
| Nível de movimento igual ao do DNA (nem mais, nem menos) | 3 | vídeo/prints + linha do DNA |
| Tom e vocabulário do ofício (palavras da empresa, não de agência) | 4 | 3 frases do site × 3 frases reais de `descoberta.md` |

### 3. Experiência do usuário (15) · revisor + script
| Critério | Pts | Evidência |
|---|---|---|
| Da primeira tela à ação em até 3 toques no celular | 4 | caminho tocado, passo a passo |
| Heurísticas de Nielsen, nota 0 a 4 em cada uma das 10; vale a média × 1,5 (máx. 6) | 6 | tabela com o achado que justifica cada nota abaixo de 4 |
| Três pessoas: primeira vez, testa limites (formulário vazio, voltar, recarregar), celular com uma mão e interrompida | 3 | o que cada uma encontrou |
| Estados de erro, vazio e carregando escritos e testados | 2 | print de cada estado |

### 4. Qualidade técnica (15) · script
| Critério | Pts | Como mede |
|---|---|---|
| Zero erro de console e zero arquivo que não carrega, em todas as telas | 4 | relatório do `conferir.py` |
| LCP até 2,5 s e CLS até 0,1 no celular | 4 | medido no navegador |
| Links internos e externos respondendo | 3 | `testar_links.py` |
| Peso da primeira tela até 3 MB; da página inteira dentro do teto da mecânica | 2 | soma dos arquivos carregados |
| HTML com `lang`, um `h1`, título e descrição da página, imagens com medida | 2 | auditoria do script |

### 5. Estratégia comercial (15) · revisor
| Critério | Pts | Evidência |
|---|---|---|
| A ação principal está na primeira tela na forma em que funciona | 4 | print |
| As objeções de `descoberta.md` estão respondidas perto da ação, só com fatos da empresa | 4 | lista objeção → onde |
| Prova real (cliente, número, certificação com número, foto real) e nenhuma inventada | 4 | cada prova com a fonte |
| Uma ação com um nome só em todo o fluxo; contatos reais | 3 | lista dos rótulos dos botões |

### 6. Originalidade (10) · revisor + script
| Critério | Pts | Evidência |
|---|---|---|
| Zero sinais contáveis de página de IA (`anti-generico.md`) ou cada um justificado no livro de decisões | 4 | contagem do script |
| Não repete o projeto anterior em paleta, letra, forma, menu e momento (`registro-de-projetos.md`) | 3 | comparação com a linha anterior |
| Tem um momento que só esse negócio poderia ter | 3 | print/vídeo + frase |

### 7. Responsividade e acessibilidade (10) · script
| Critério | Pts | Como mede |
|---|---|---|
| Nada mais largo que a tela de 320 a 1920 px | 2 | medido em 5 larguras |
| Contraste do texto ≥ 4,5:1 (≥ 3:1 em texto grande), medido no fundo real atrás de cada texto | 2 | script |
| Teclado: dá para chegar a todos os links e botões com Tab, e o foco aparece | 2 | script percorre com Tab |
| Campos de formulário com rótulo; botões e links com nome | 2 | script |
| Movimento reduzido conta a mesma história; sem JavaScript o conteúdo aparece; zoom não bloqueado | 2 | prints dessas telas |

## Ciclos de correção
1. Rode o script e o revisor. Anote cada achado com P0 (impede o uso), P1 (quebra função ou celular), P2 (estraga a experiência), P3 (detalhe).
2. Corrija **em lote**, do mais grave para o menos, um defeito por vez com print novo.
3. Recapture tudo e rode de novo. Cada achado fica `resolvido`, `parcial` ou `aberto`.
4. No máximo três ciclos. Se não chegar a 90, mostre ao Lucas com a nota, o que falta e por quê (às vezes é material que só a empresa tem).
5. **Compilar não é terminar.** O site só está pronto com links, formulários, navegação, contraste, teclado, celular, desempenho e estados de erro conferidos.

## O que o PQI não mede (e fica no julgamento do Lucas)
Gosto, a relação com o cliente e o preço. O PQI garante o piso e a coerência com o DNA; a nota do Lucas continua sendo a régua final e entra no `registro-de-projetos.md`.
