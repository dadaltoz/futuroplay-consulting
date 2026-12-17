# Parecer do revisor de olho fresco · Marbrasa · 17/12/2026

## Veredito: **corrigir**

O site funciona de ponta a ponta. O gesto da primeira tela é da Marbrasa e de mais ninguém, a ação está certa, os contatos são os reais e nada que vi é inventado. Não achei P0. Há um P1, que é de processo: os prints do teste às cegas não batem com o site que está no ar e precisam ser refeitos antes de ir ao Lucas. Há também uma série de P2 de acabamento e de promessas do roteiro que não foram entregues. A ficha soma **58 de 71**.

Os prints deste parecer estão em `/tmp/claude-0/s/445550524274/scratchpad/rev2/`.

---

## 1. Teste às cegas (feito antes de abrir o site)

| Critério (0–10) | Versão A | Versão B |
|---|---|---|
| Vontade em 3 segundos | 3 | 8 |
| Acabamento de perto | 3 | 6 |
| Serve só para aquele negócio | 4 | 8 |

- **A:** WordPress padrão. O banner de cookies cobre a primeira tela no celular, o carrossel diz "saiba mais", há um bloco "Nossos produtos" quase invisível (desbotado) no computador e uma mistura de letras. A pedra aparece pequena.
- **B:** a chapa verde em tela cheia, com as barras do logo polidas, prende o olho na hora. De perto perde ponto: o fosco parece foto desfocada, a primeira tela tem coisa demais (dois botões, a etiqueta, a dica e o botão do topo) e, no celular, as barras viram um "pente" denso.
- **Palpite:** a **B é a nova**. A é o site atual (marbrasa.com.br).
- **Atenção (P1):** os prints da B estão **desatualizados**. Neles o botão do topo diz "WhatsApp" e o subtítulo diz "57 anos transformando rochas naturais em possibilidades". No site ao vivo, o topo diz "Falar com vendas" e o subtítulo diz "…de pedreiras exclusivas, há 57 anos". No celular, os prints mostram "WhatsApp" e "Abas" no topo; ao vivo, os dois estão na barra do polegar, embaixo. O teste às cegas foi feito sobre uma versão que não existe mais.

## 2. Os três testes do checklist

- **Lembrança:** "uma chapa verde, fosca, em que as barras do logo da Marbrasa descem como lâminas e deixam faixas polidas; depois eu mesmo polia com o mouse até 100 %". É uma imagem concreta, não um clima. **Passa.**
- **Olhos semicerrados** (`pc-inicio-dobra-semicerrado.png`, `cel-inicio-dobra-semicerrado.png`): o que mais chama atenção são as barras (o foco que o contrato quer). O ponto claro mais forte depois delas é "Ver as pedras". No celular, porém, "Ver as pedras" e "Falar com vendas" (barra do polegar) viram dois blocos claros do mesmo peso, e não fica claro qual é o principal. **Passa em parte.**
- **Troca de logo:** com o logo de outra pedreira de Cachoeiro, quebram as lâminas do tear (são o símbolo de 17 barras), a régua do menu, as pedreiras com nome e o Loft da Stone Fair. Continuariam servindo a qualquer um: o gesto de polir em si, o catálogo com filtro e o simulador por uso. **Passa, nota 2 de 3.**

## 3. O que foi testado ao vivo (resumo)

- **Computador (1366x860):** o tear desce em cerca de 1,3 s; varrer com o mouse levou o medidor de 16 % para 38 %; "Polir a chapa inteira" leva a 100 % e troca a dica por "Polida. Ver a ficha do Forest Wave". Nenhum erro de console nas 6 abas. Nada mais largo que a tela. Um h1 por aba.
- **Celular (390x844), com o dedo:** arrastar de lado sobre as barras leva de 16 % para 37 % sem rolar a página; arrastar na vertical rola normalmente; dois dedos no meio do arrasto não travam. Sobre o título e os botões (y 480–720) o arrasto não pole nada, porque o texto cobre a tela de desenho.
- **Caminho com uma mão:** "Ver as pedras" → Forest Wave → "Falar com vendas sobre esta pedra" = 3 toques. O link abre `api.whatsapp.com/send?phone=5528999136971&text=…Quartzito Forest Wave`.
- **Limites:** granitos com "Só translúcidos" dá 0 pedras, com mensagem que diz como sair. Recarregar mantém o filtro na URL. O voltar do navegador com a ficha aberta fecha a ficha. Esc fecha e devolve o foco à chapa. O link direto `#forest-wave` abre a ficha, e recarregar com ela aberta a mantém aberta. Um hash inválido não faz nada.
- **Movimento reduzido:** as barras já aparecem polidas e a história continua inteira (`pc-reduzido-0s.png`).
- **Sem JavaScript:** a Início mostra a chapa já polida e o botão. Em Pedras, cada chapa leva à ficha completa escrita em HTML (`pc-semjs-clique-pedra.png`). Excelente.
- **Links externos (só o endereço conferido):** WhatsApp 5528999136971 em todos; telefone (28) 2101-5255; e-mail; catálogos PT/EN/ES em marbrasa.com.br; Dropbox de imagens; Instagram, LinkedIn, YouTube e Facebook; relatórios de igualdade salarial. Nenhum `href="#"`.

## 4. Achados

### P0 (impede o uso)
Nenhum.

### P1 (quebra função ou celular)
1. **Os prints do teste às cegas não são do site atual.**
   - Onde: `revisor/cego/versao-B-computador.jpg` e `versao-B-celular.jpg`.
   - Como reproduzir: compare com `rev2/pc-inicio-dobra.png` e `rev2/cel-inicio-dobra.png`. O botão do topo, o subtítulo e o lugar de "WhatsApp/Abas" no celular são diferentes.
   - Correção: refazer os prints e rodar o juiz cego de novo antes do PQI.

### P2 (estraga a experiência)
2. **O "Falar com vendas" da gaveta fica escondido atrás da barra do polegar.**
   - Onde: celular, qualquer aba, botão "Abas".
   - Como reproduzir: toque em "Abas". O botão da gaveta fica entre y 764 e 812, e a barra fixa o cobre (`cel-gaveta.png`). Os links da gaveta também ficam no topo da tela, longe do polegar.
3. **De perto, o fosco parece desfoque, não pedra levigada.**
   - Onde: Início, a fronteira entre a parte fosca e a polida.
   - Como reproduzir: polir um trecho e olhar a 100 % (`pc-tear-perto.png`). O lado "fosco" é a foto borrada. O contrato já previa esse risco e pedia, nesse caso, a luz que varre a chapa como reforço. Isso não foi feito.
4. **A microexperiência da Marmoraria não foi entregue.**
   - Onde: /marmoraria.html, seção Acabamentos.
   - Como reproduzir: role até Acabamentos. O roteiro prometia "a mesma foto do Preto São Gabriel tratada, polido x fosco". O que existe é uma grade de 9 itens, só 3 com foto (de obras diferentes). "Jateado" e "Apicoado" dizem apenas "Fale com vendas sobre este acabamento".
5. **A Pedreiras não tem a interação prometida, e uma nota interna vazou para o texto.**
   - Onde: /pedreiras.html.
   - Como reproduzir: clique numa pedreira. Nada acende: é uma lista parada, e não existe o mapa ou romaneio do roteiro. Embaixo de três fotos aparece "Foto da página de pedreiras do site atual.", que é nota de bastidor. O alt "Pedreira publicada na página de pedreiras da Marbrasa" tem o mesmo problema.
6. **A aba Pedras, no celular, chega sem nenhuma pedra na primeira tela.**
   - Onde: /pedras.html em 390x844.
   - Como reproduzir: abra a aba (`cel-pedras-chegada.png`). A tela inteira é título, texto e 9 botões de filtro, o que contraria "a pedra é sempre maior que o texto".
7. **Contraste do filtro ativo abaixo do mínimo.**
   - Onde: /pedras.html, filtro "Onde vai a pedra?" selecionado.
   - Como reproduzir: texto branco sobre Gaya #7E9697 dá **3,14:1** com letra de 16 px. O mínimo é 4,5:1.
8. **Título de exibição quebrado com hífen.**
   - Onde: /a-marbrasa.html, h1.
   - Como reproduzir: aparece "Pioneira no seg-/mento, há 57 anos." em 1366 e em 390. Os títulos h1 e h2 usam `hyphens:auto` em todas as abas.
9. **Palavras de virtude que o DNA proíbe.**
   - Onde: Início, Quartzitos ("padrões únicos e marcantes"); A Marbrasa, Valores ("excelência", "compromisso", "referência").
   - Como reproduzir: leia as seções. Mesmo sendo texto da empresa, o DNA manda trocar por dado da ficha.
10. **Primeira tela carregada demais.**
    - Onde: Início.
    - Como reproduzir: conte os elementos. No celular há logo, etiqueta com medidor, barras, h1, subtítulo, "Ver as pedras", "Polir a chapa inteira", dica, "Abas" e "Falar com vendas": cerca de 10, contra o máximo de 7 do checklist. São três botões disputando ("um botão só por tela").

### P3 (detalhe)
11. **O simulador não separa bancada de cozinha.** Em "Bancada", os mármores ficam recomendados ("A ficha recomenda bancadas. Resistência a manchas: baixa."). É honesto com a ficha, mas a frase do DNA ("Para bancada de cozinha, veja os quartzitos") não aparece como resposta.
12. **O hash inválido falha calado.** Em /pedras.html#nao-existe nada acontece e nenhum aviso aparece.
13. **O vazio não tem atalho.** A mensagem diz como sair, mas não há botão "Limpar filtros".
14. **Sinais do anti-genérico sem justificativa:**
    - seta "→" em todo link de texto ("Ver os granitos →", "Conhecer a reserva →");
    - numeração 01–06 na gaveta, que não é sequência;
    - menu no esquema "logo à esquerda, abas no meio, botão à direita", o mesmo lugar do projeto anterior.
15. **Durante a abertura, as lâminas passam por cima dos nomes da régua.** Elas parecem cilindros de degradê cinza, mais desenho que aço (`pc-tear-700ms.png`).
16. **Inconsistências pequenas de texto:**
    - "Baixo Guandu/ES" (Pedreiras) contra "Baixo Guandú/ES" (Pedras);
    - "das rochas clássicas às exóticas" repetido na Início e em Pedras;
    - a entrelinha do subtítulo "27 materiais…" é exagerada no celular.
17. **A legenda "Preto São Gabriel em ambiente" está num render** em que a pedra quase não aparece (Início, Granitos).
18. **Alvos de toque menores que 44 px:** "Ver a pedreira…" na ficha (25 px) e os links do rodapé (22 px).
19. **A chapa Emerald Green tem um triângulo azul no canto,** um reflexo na foto (catálogo de Pedras).
20. **Legendas dos filtros desalinhadas** no computador: "Família" e "Onde vai a pedra?" ficam em alturas diferentes.

## 5. Soma da ficha

| Bloco | Nota | Máximo |
|---|---|---|
| 1. Identidade e direção artística | 14 | 20 |
| 2. Adequação ao segmento | 13 | 15 |
| 3. Experiência (parte do revisor) | 12 | 15 |
| 5. Estratégia comercial | 14 | 15 |
| 6. Originalidade (parte do revisor) | 5 | 6 |
| **Total do revisor** | **58** | **71** |

Nielsen: média 3,4, vezes 1,5 = 5,1, arredondado para 5. A ficha completa, com a evidência de cada critério, está em `ficha-do-revisor.json`.

**Para chegar perto de 90 no PQI**, nesta ordem:
1. refazer os prints do teste cego;
2. tirar o botão da gaveta de trás da barra do polegar;
3. pôr uma pedra na primeira tela de Pedras no celular;
4. corrigir o contraste do filtro ativo e o hífen dos títulos;
5. entregar os acabamentos polido x fosco na mesma foto;
6. ligar pedreira → pedras e apagar as notas de bastidor;
7. dar ao fosco uma textura de pedra levigada (ou a luz que varre a chapa);
8. cortar as palavras de virtude.
