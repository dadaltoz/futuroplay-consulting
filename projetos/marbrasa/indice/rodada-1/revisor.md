# Revisor de olho fresco · Marbrasa · 17/12/2026

## Veredito: **corrigir**

A ideia central se sustenta e funciona: as 17 barras do logo polem a chapa, a ficha vem dos dados reais e o simulador diz não. Por isso não é caso de reconstruir. Mas falta acabamento e vários estados ficaram sem resposta. A ficha soma **50 de 71** nos critérios de olho.

## 1. Julgamento às cegas (notas dadas antes de saber qual é a nova)

| Critério (0 a 10) | A | B |
|---|---|---|
| Vontade em 3 segundos | 2 | 7 |
| Acabamento de perto (foto/filme ou recorte?) | 4 | 6 |
| Serve só para aquele negócio | 3 | 8 |

- **A:** o banner de cookies cobre a primeira tela (no celular ele é metade da tela). O carrossel de ambiente vem com "saiba mais". Um bloco "Nossos produtos" aparece desbotado, como se não tivesse carregado. As fotos são reais, mas é um site WordPress de catálogo como qualquer outro do setor.
- **B:** a pedra é a página inteira e as barras do símbolo mostram a pedra polida por dentro da pedra fosca. Dá vontade de passar o dedo. De perto, a diferença entre fosco e polido convence, porque é a mesma foto tratada. Mas as barras têm borda dura: no computador leem como máscara retangular e no celular como faixas borradas. A caixa de etiqueta e o segundo botão dividem o olhar.
- **Palpite:** B é a nova. A é o site atual, com cookies, carrossel e o ícone de hambúrguer.

## 2. Os três testes (celular, uma mão, com pressa)

- **Lembrança (uma hora depois):** "Era o site da pedreira em que o logo de barras polia uma pedra verde. Passei o dedo e a pedra ficou brilhante. Depois tinha um filtro 'onde vai a pedra' que apagava os mármores para área externa." É uma lembrança concreta, não um clima. **Passa.**
- **Olhos semicerrados:** no print borrado da primeira tela, o que chama mais atenção são as barras turquesa (de propósito, o contrato pede "foco: as barras"). O botão claro "Ver as pedras" vem em segundo lugar e é o ponto claro mais forte da metade de baixo. No celular a caixa de etiqueta escura no alto compete. Na Marmoraria o teste **falha**: "Enviar meu projeto" some no fundo (botão #ECEBEE sobre fundo #ECEBEE). **Passa no Início e falha na Marmoraria.**
- **Troca de logo:** com o logo de um concorrente, quebram o gesto (o símbolo é o próprio logo que pole), "Forest Wave · Pedreira exclusiva · Bahia", as pedreiras Itagraúna, Itagaya e Itaguandú com as pedras de cada uma, a Reserva Camilo Cola e o Preto São Gabriel como pedra da casa. **Passa.**

## 3. O que foi testado no navegador (Playwright, deviceScaleFactor 1)

- **Caminho no celular (390x844):** Início, toque em "Ver as pedras" (1), rolar (a primeira tela de Pedras só tem filtros), toque na chapa Gaya (2), toque em "Falar com vendas sobre esta pedra", que fica fixo embaixo (3). O link abre `api.whatsapp.com/send?phone=5528999136971&text=Olá! Vim pelo site e quero saber sobre o Quartzito Gaya.` São **3 toques**. As 27 fichas têm a mensagem com o nome certo da pedra.
- **Simulador:**
  - "Área externa": a frase é "a ficha recomenda 10 das 27 pedras. 8 ficam de fora pela própria ficha. 9 ainda sem ficha publicada.". Os 8 mármores ficam apagados (cinza) com "A ficha indica uso em interiores." e as pedras sem ficha com "Sem ficha publicada. Confirmar com a empresa.".
  - "Piso de muito tráfego": a contagem é a mesma e o motivo é "A ficha indica pavimentos de muito baixo tráfego.".
  - "Bancada": 18 recomendadas, em ordem da maior para a menor resistência a manchas, e os mármores com "Resistência a manchas: baixa".
  - "Ainda não sei" volta para "Mostrando 27 pedras."
  - Nenhuma opção aponta a alternativa.
- **Ficha:** "Fechar" fecha a ficha e devolve o foco à chapa. Esc fecha. Recarregar com `#gaya` reabre a Gaya. O voltar do navegador com a ficha aberta **sai da aba**.
- **Filtro e recarregar:** `?familia=granitos` e `?onde=piso` ficam no endereço e voltam ao recarregar. "Só translúcidos" não vai para o endereço e se perde.
- **Vazio:** com Granitos + Só translúcidos aparece "Mostrando 0 pedras.". Não diz por quê e não tem botão para limpar.
- **Polir:** passar o mouse leva de 16% a 49%. Quatro arrastos de dedo levam de 16% a 29%, e o arrasto vertical continua rolando a página (touch-action pan-y). "Polir a chapa inteira" leva a 100% e mostra o link "Ver a ficha do Forest Wave", que abre `/pedras.html#forest-wave`.
- **Movimento reduzido:** a página carrega já no quadro final das barras polidas, com 15% e os botões. A história continua inteira e nenhum elemento fica invisível.
- **Sem JavaScript:** aparece a chapa polida com o título e "Ver as pedras". As 27 chapas aparecem e a ficha abre por `:target` (#gaya).
- **Menu "Abas" no celular:** abre a lista em tela cheia com o WhatsApp embaixo e fecha com Esc.

## 4. Achados

### P0 (impede o uso)
- Nenhum.

### P1 (quebra função ou o celular)
1. **O voltar do navegador com a ficha aberta tira a pessoa de Pedras.**
   - Onde: /pedras.html, mais grave no celular, onde a ficha ocupa a tela inteira e parece uma página.
   - Reproduzir: abrir /pedras.html, tocar em Gaya (o endereço vira #gaya) e usar o voltar do navegador. A pessoa volta para a aba anterior (ou about:blank) em vez de fechar a ficha. `history.length` não muda ao abrir, porque a ficha usa replaceState.
   - Correção: pushState ao abrir e fechar no popstate.
2. **A ação principal da Marmoraria parece texto, não botão.**
   - Onde: /marmoraria.html, primeira tela, no computador e no celular.
   - Reproduzir: abrir a aba. "Enviar meu projeto" tem fundo e borda rgb(236,235,238) sobre o fundo da seção, que é o mesmo #ECEBEE (classe `botao--cheio`, feita para fundo escuro). O link funciona, mas ninguém vê que é o botão.

### P2 (estraga a experiência)
3. **O estado vazio não explica nada.**
   - Onde: /pedras.html.
   - Reproduzir: Granitos + Só translúcidos mostra "Mostrando 0 pedras." sem motivo ("nenhum granito é translúcido") e sem "Limpar filtros". A combinação também não é impedida.
4. **Texto provisório à vista do público.**
   - Onde: 9 etiquetas com "Origem: [confirmar com a empresa]" em /pedras.html; a legenda "[confirmar com a empresa qual pedreira]" na foto da Itagaya em /pedreiras.html; "Descrição a pedir à equipe" em Jateado e Apicoado em /marmoraria.html.
   - É honesto, mas parece site inacabado. O certo é esconder a linha ou escrever "Origem: consulte vendas".
5. **O roteiro de celular não foi feito.**
   - Onde: todas as abas no celular.
   - O roteiro pedia o menu-régua numa barra embaixo e o botão no polegar. O que existe é "Abas" e "WhatsApp" no canto superior direito, fora do alcance de uma mão. Fora da ficha, nenhuma ação fica presa embaixo (o checklist pede "no celular, o botão fica preso embaixo").
6. **Frases de agência e palavras vazias.**
   - Onde:
     - primeira tela: "57 anos transformando rochas naturais em possibilidades";
     - Início: "A uniformidade dessas rochas proporciona harmonia e versatilidade";
     - Marmoraria: "Tecnologia de ponta e habilidade artesanal";
     - Contato: "Nosso time de especialistas";
     - A Marbrasa: os valores com "excelência", "compromisso" e "qualidade".
   - Isso fere o DNA (Tom, "adjetivo sem dado") e a varredura "palavra vazia" do checklist.
7. **Movimento acima do DNA nas abas.**
   - Onde: as 27 etiquetas de /pedras.html (e outros blocos `.surge`).
   - Reproduzir: rolar a página. Cada etiqueta entra com o efeito "surge" (opacity 0 até entrar na tela). O DNA pede nível 1 nas abas, e esse efeito é o sinal 13 do anti-genérico. Por causa dele, o print `x-simulador-piso-celular.png` sai com metade das pedras em branco.
8. **A abertura mostra retângulos brancos chapados.**
   - Onde: Início, 0,3 a 1,5 s depois de carregar (prints/x-tear-1-abertura.png).
   - Reproduzir: carregar /. As barras descem como placas brancas sem textura e passam por cima dos nomes do menu ("Pedras", "Marmoraria"). Parecem bloco de interface, não a lâmina do tear. A textura de lâmina, ou a luz que varre (o "risco honesto" do contrato), resolveria.
9. **"Ambientes no site atual" manda para o WordPress antigo.**
   - Onde: dentro de cada ficha.
   - Reproduzir: abrir uma ficha, por exemplo a Gaya, e ver o link para marbrasa.com.br/ambientes-gaya/. A descoberta registra que esse site tem texto de apostas injetado. Enquanto o antigo não for limpo, o link não deveria existir.
10. **A objeção da bancada fica sem saída.**
    - Onde: /pedras.html, opção "Bancada".
    - Os mármores continuam acesos com "Resistência a manchas: baixa" e nada aponta os quartzitos, como o roteiro pedia. "Área externa" e "Piso" também não sugerem alternativa.
11. **A ação tem cinco nomes.**
    - Onde: em todo o site, com os rótulos "WhatsApp", "Falar com vendas no WhatsApp", "WhatsApp de vendas", "Falar com vendas sobre esta pedra" e "Enviar meu projeto".

### P3 (detalhe)
12. "Só translúcidos" não vai para o endereço e se perde ao recarregar.
13. "Mostrando 0 pedras." em Marcellus: o zero sai como "O".
14. Quando o tear termina, o título da primeira tela sobe cerca de 40 px, porque entram o botão "Polir a chapa inteira" e a dica (x-tear-1 x x-tear-2).
15. Só o Início tem imagem de compartilhamento (og:image). As outras cinco abas não têm.
16. Na Marmoraria, os acabamentos estão em grade de 3 colunas com fotos de celular, e a microexperiência do roteiro (acabamentos sobre o Preto São Gabriel, mesma foto tratada) não existe. Na A Marbrasa, os valores também estão em grade de cartões de texto.
17. O menu repete o arranjo "logo à esquerda, links no meio, botão à direita" (registro: sinal 14), mesmo com as barras.
18. As fotos não são da mesma sessão: render de ambiente com montanha, foto de celular de cozinha, peças em fundo preto de catálogo e fachada de prédio.
19. A Gaya na faixa "Três famílias" do Início é um arquivo de 800 px com grão forte. Num computador com tela retina ela aparece ampliada.

## 5. Ficha
A ficha está em `indice/ficha-do-revisor.json`. A soma dá **50 de 71**. Nielsen tem média 2,7 (4 de 6 pontos). Nenhum sinal de IA ficou justificado: o único sinal contado, "mesmo raio de canto", não tem linha no livro de decisões.
