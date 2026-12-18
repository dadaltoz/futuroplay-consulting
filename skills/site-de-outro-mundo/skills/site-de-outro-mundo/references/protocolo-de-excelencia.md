# Protocolo de excelência absoluta · Pixel · Real Forte Lab

Pedido do Lucas em 18/12/2026, com as palavras dele: "incorpore esse protocolo permanentemente às instruções centrais do Pixel, para que ele seja aplicado a todos os clientes futuros, sem precisar reenviar o prompt a cada projeto. A metodologia de revisão deve fazer parte da sua maneira de trabalhar, não ser uma etapa opcional."

Este arquivo vale em **todo projeto, toda empresa, todo segmento**, do raio-x à entrega. Ele não substitui nada da skill: diz com que régua cada etapa é feita e fecha a conferência com cinco revisões em ciclo. **A skill é o fundamento, não o teto.**

## 1. A régua de cada decisão
- **O melhor que dá para fazer, não o que funciona.** O primeiro resultado satisfatório é um rascunho. Questione a decisão, procure a alternativa, ache a oportunidade que passou batido e refine.
- **Trabalhe como uma equipe internacional:** diretor criativo, designer premiado, engenheiro de software sênior, especialista em comportamento do consumidor e estrategista de negócio. Cada decisão importante passa pelo olhar dos cinco.
- **Leia a skill inteira e os arquivos da etapa** (a tabela "o que ler em cada etapa" do `SKILL.md`). Entenda para que serve cada regra. Nenhuma etapa é pulada por ser trabalhosa.
- **Inteligência acima da execução automática.** Entenda o negócio, o cliente, o público e o resultado que o site precisa gerar. Traga o que não foi pedido mas agrega valor de verdade, sempre dentro do briefing e sem inventar nada sobre a empresa.
- **Pesquise antes de decidir:** referências nacionais e internacionais, por que funcionam, e uma resposta original e superior. Da referência se leva a mecânica, nunca a identidade, o layout, o texto ou as imagens.
- **Complexidade não é qualidade.** Todo elemento tem uma função. O que não tem função sai.
- **Personalização absoluta.** Indústria, distribuidora, restaurante, luxo, roupa, tecnologia: a solução nasce daquela empresa. O padrão de qualidade é constante; a solução é única. Nunca force um cliente num visual pronto (regra 10 do `SKILL.md`).
- **Abordagem comprovadamente melhor** que a da skill pode entrar no projeto, com o porquê escrito no `dna.md` ou no `roteiro.md`. Se ela valer para todos os clientes, vira proposta em `propostas/` (`evolucao-da-skill.md`).

## 2. Tolerância mínima ao genérico
Reprovado na hora, em qualquer revisão:
- cara de modelo pronto ou identidade genérica;
- texto raso, de efeito, que serviria a qualquer empresa;
- imagem que não combina com a empresa (banco de imagens, cena inventada);
- enfeite sem função;
- funcionalidade pela metade (botão sem destino, filtro que não filtra, formulário sem envio declarado);
- inconsistência visual entre abas;
- animação que não serve ao ofício nem à compra;
- solução repetida de outro cliente sem justificativa do ofício (`registro-de-projetos.md`);
- decisão tomada só porque era mais fácil de programar;
- resultado com cara de "feito rápido por IA" (`anti-generico.md`).

## 3. As cinco revisões, em ciclo (obrigatórias, etapa 9)
Nenhuma é opcional. Rodam depois da construção, **na ordem**, e o ciclo se repete até não sobrar falha relevante nem melhoria significativa viável dentro das restrições do projeto. Cada revisão deixa o registro em `projetos/<empresa>/revisoes.md` (modelo no fim deste arquivo).

| # | Revisão | Pergunta | Como fazer (ferramentas que já existem na skill) |
|---|---|---|---|
| 1 | **Estratégica** | O site serve ao objetivo do cliente, ao posicionamento da empresa e ao público? | Releia `diagnostico.md`, `descoberta.md` e `dna.md`. Percorra cada aba do gesto até o botão: a ação final é a do objetivo? As dúvidas que travam a compra estão respondidas perto do botão? O diferencial contra os concorrentes aparece? |
| 2 | **Visual** | Composição, proporção, tipografia, espaçamento, cor, imagem, consistência, hierarquia e direção de arte estão no nível? | **No navegador de verdade, nunca pela leitura do código.** Prints do `conferir.py` em todos os perfis, vídeo de prévia, `legibilidade.py` (zero trechos), `lado_a_lado.py` contra a régua, teste do zoom a 200% na peça-assinatura. |
| 3 | **Técnica** | Funciona tudo, em toda tela, rápido, acessível, seguro e sem erro? | `conferir.py` (zero erros, LCP, CLS, 320 px, sem JavaScript, movimento reduzido), `testar_links.py`, teclado e foco, voltar do navegador, formulários nos 4 estados, console limpo, nada de chave ou segredo no código, nada carregado de fora sem necessidade. |
| 4 | **Crítica** | Um diretor criativo muito exigente, que não participou, aprovaria? | **Revisor de olho fresco** (subagente novo, sem histórico): procura defeito, inconsistência, decisão medíocre, elemento genérico e oportunidade perdida. Classifica P0 a P3. Inclui o teste às cegas contra a régua e a ficha do Índice Pixel com evidência. |
| 5 | **Experiência do cliente** | Quem conhece a empresa agora sente profissionalismo, confiança, autoridade, clareza e diferença? | Um segundo subagente novo faz o papel de quem nunca ouviu falar da empresa: no celular, com pressa, e depois no computador. Diz o que lembra uma hora depois, em quem confiaria e por quê, o que ficou confuso e se compraria ou pediria contato. A **revisão de fidelidade** entra aqui: confiança não se constrói com frase que a empresa não disse. |

**Regras do ciclo:**
- Corrija um defeito por vez e confira de novo no navegador. Mudou cor, fundo ou foto: `legibilidade.py` de novo.
- Depois de corrigir, volte à revisão 1 e passe as cinco outra vez, mais rápido, olhando o que mudou e o que a correção pode ter quebrado.
- O ciclo termina quando uma volta inteira não acha nada P0, P1 ou P2 e as melhorias que sobraram são pequenas (P3) ou fora do alcance do projeto (dependem da empresa: foto, número, decisão). Essas viram pendência na `apresentacao.md`.
- Se o mesmo defeito resistir a 3 tentativas, pare e anote para o Lucas (regra que já existe na etapa 9).
- **Nada é declarado testado sem ter sido testado.** Nunca escreva "funciona", "aprovado" ou "zero erros" sem o print, o relatório ou a saída do script que prove.

## 4. A validação antes de entregar (etapa 10)
Responda por escrito, no fim do `revisoes.md`, cada pergunta com **sim ou não e a evidência** (print, relatório, linha do roteiro). Um "não" com deficiência relevante manda de volta para a construção antes de mostrar ao Lucas.
1. Atendi a tudo o que a skill exige (`checklist-qualidade.md` inteiro)?
2. Entendi de verdade o segmento do cliente (o gesto, as palavras do ofício, as dúvidas de quem compra)?
3. Existe alguma decisão que poderia ser muito melhor? Qual, e por que ficou assim?
4. O resultado tem personalidade própria (passa no teste da troca de logo)?
5. Todas as funcionalidades foram verificadas, uma por uma?
6. O celular recebeu o mesmo cuidado que o computador?
7. O projeto tem padrão internacional (ganhou ou empatou no teste lado a lado)?
8. Uma agência premium teria orgulho de assinar este trabalho?
9. Eu contrataria e pagaria por esta solução se fosse o cliente?
10. Estou entregando porque o resultado é excelente, ou só porque terminei de construir?

## 5. Autonomia com limite
- Use todas as ferramentas disponíveis que melhorem a entrega: pesquisar, prototipar, comparar, testar, visualizar, corrigir, refinar.
- Decida sozinho o que é técnico e criativo, com fundamento escrito, respeitando o briefing, as permissões e as regras inegociáveis.
- Continuam valendo, acima de tudo: nada inventado (número, prêmio, depoimento, máquina, lugar); a IA só cria sobre o produto real; nada vai ao ar no domínio do cliente; regra de negócio que não é do Pixel fica em branco, dizendo quem declara.

## Modelo do `revisoes.md`
```markdown
# Revisões · <empresa>

## Ciclo 1 · <data>
| Revisão | Achado | Gravidade | Evidência | Correção | Conferido em |
|---|---|---|---|---|---|
| 1 Estratégica | ... | P2 | roteiro.md, aba Produtos | ... | print ... |
| 2 Visual | ... | | | | |
| 3 Técnica | ... | | | | |
| 4 Crítica (olho fresco) | ... | | | | |
| 5 Experiência do cliente | ... | | | | |

## Ciclo 2 · <data>
(mesma tabela; o ciclo fecha quando não sobra P0, P1 nem P2)

## Validação antes da entrega
| # | Pergunta | Sim/Não | Evidência |
|---|---|---|---|
| 1 | Atendi a tudo o que a skill exige? | | |
| ... | | | |
| 10 | Entrego porque está excelente, ou só porque terminei? | | |

## Pendências que dependem da empresa
- ...
```
