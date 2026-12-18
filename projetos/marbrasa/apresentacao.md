# Marbrasa · proposta de site novo · Real Forte Lab

> Proposta interna. **Não é o site oficial** e não foi publicada em nenhum endereço. Feita com o Pixel 2.0 como teste da skill.

## Em cinco linhas
1. A Marbrasa extrai e beneficia mármores, granitos e quartzitos em pedreiras próprias. Está em Cachoeiro de Itapemirim/ES há 57 anos e tem também marmoraria e um compromisso ambiental real (Reserva Camilo Cola).
2. O gesto do ofício é **polir**: a chapa sai do tear fosca, o polimento revela a cor e o veio. É isso que o comprador quer ver.
3. A primeira tela é a chapa Forest Wave fosca. As 17 barras do símbolo da Marbrasa descem como lâminas de tear e deixam faixas polidas. O resto a pessoa pole com o mouse ou o dedo.
4. O catálogo responde "onde vai a pedra?" só com a ficha técnica da própria empresa. Ele apaga o que a ficha não recomenda e aponta a alternativa.
5. Toda ficha termina em "Falar com vendas sobre esta pedra", com o nome da pedra já escrito na mensagem do WhatsApp: 3 toques no celular.

## Antes e depois
- Comparação por aba (computador e celular): `antes-depois/antes-depois.html`. Os prints estão em `antes-depois/prints/`.
- Julgamento às cegas do revisor, com notas de 0 a 10 dadas sem saber qual era o site novo:

| Critério | Site atual | Proposta |
|---|---|---|
| Vontade em 3 s | 2 | 7 |
| Acabamento de perto | 4 | 6 |
| Serve só para a Marbrasa | 3 | 8 |

- Índice de Qualidade (Pixel Quality Index): ver `indice/pqi.md`. A 1ª rodada está em `indice/rodada-1/`.

## Peças ilustrativas
**Uma imagem gerada por IA no site, e só sobre o produto real:** a cozinha com ilha de Forest Wave, logo depois do tear (`cenas-ia/forest-wave-cozinha-cor-real.jpg`).
- Feita no Nim (Nano Banana 3 Edit, 4K, 25 créditos) com a foto real da chapa como referência. O desenho das ondas e as manchas rosadas batem com a chapa. A cor saiu verde-oliva e foi corrigida só na pedra, com máscara, para o verde-azulado da chapa (o original do Nim fica em `cenas-ia/forest-wave-cozinha-nim-4k.jpg`).
- Marcada no site como "Imagem ilustrativa: a chapa Forest Wave real aplicada em cena".
- Pedido à empresa: foto de uma obra real com Forest Wave, para trocar a cena.
- Créditos do Nim gastos neste site: 24 (a cena do tear, descartada porque mostrava máquina que não é da Marbrasa) + 25 (a cozinha) + 12 (ampliar 3 fotos do ChatGPT) = 61.
- As demais fotos são reais, da Marbrasa.
- A chapa "fosca" do tear e da serraria é a mesma foto real, tratada em código. Pedido à empresa: fotografar a mesma chapa levigada e polida, para trocar o tratamento pela foto real.
- Os cortes de borda da Marmoraria são desenhos esquemáticos em SVG, avisados na página.
- Próximo passo (regra nova: IA só em cima do produto real): `cenas-ia/prompts-chatgpt.md` tem três prompts que põem as chapas reais (Forest Wave, Via Láctea, Super White) em ambientes que dão vontade de comprar. Cada resultado tem de ser conferido contra a chapa original.
- **A abertura do Início, o bloco (ChatGPT, 18/12/2026):** `cenas-ia/forest-wave-bloco.jpg` e `cenas-ia/forest-wave-bloco-aberto.jpg`, geradas pelo Lucas a partir da foto real da chapa. Vieram com o verde 10° deslocado (matiz 176° contra 186° da chapa), e a cor foi corrigida só na pedra, com máscara, para 185°. Os originais ficam em `cenas-ia/originais-chatgpt/`. Ampliadas no SeedVR2 (veja abaixo). O zoom vai até 2,2x, e a chapa real (5.072 px) entra por cima antes do fim. No site sai a nota "Imagens ilustrativas, feitas a partir da chapa real.". Pedido à empresa: foto de um bloco real de Forest Wave no pátio e das chapas recém-serradas, para trocar as duas.
- **Pedras, a bancada que acende (ChatGPT, 18/12/2026):** `cenas-ia/cintilante-bancada-apagada.jpg` e `cintilante-bancada-acesa.jpg`. Mesma câmera e mesmos objetos nas duas. O veio confere com a chapa; a cor da apagada puxa um pouco para o quente pela luz da sala, e a acesa é quente de propósito (a luz de trás). Pedido à empresa: foto de uma obra real com Cintilante iluminada por trás.
- **Marmoraria, a escada (ChatGPT, 18/12/2026):** `cenas-ia/crema-avore-escada.jpg`. A pedra saiu mais bege que a chapa real (que é quase neutra): o bege a mais foi tirado só na área da escada, mantendo a luz da cena. Original em `cenas-ia/originais-chatgpt/`. Pedido à empresa: foto de uma escada real em Crema Avore.
- As cinco imagens do ChatGPT vieram com 1.672 px e foram ampliadas para cerca de 3.350 px: as 2 do bloco e a escada no SeedVR2 do Nim (12 créditos, 4 por foto), as 2 da Cintilante aqui mesmo, sem crédito (`scripts/ampliar.py` da skill, Real-ESRGAN). A cor média ficou igual nas cinco. As versões de 1.672 px com a cor já corrigida ficam em `cenas-ia/originais-chatgpt/cor-corrigida-1672/`.
- O Contato não leva IA: usa uma das 18 fotos reais de ambientes em Preto São Gabriel.
- O fundo do arco "Escolha a sua pedra" é a cor medida de cada chapa real (`site/ferramentas/escolher.py`), escurecida até o texto passar no contraste. Não é imagem gerada.

## Última revisão (18/12/2026)
- **Legibilidade da letra:** `legibilidade.py` da skill, em todas as 6 abas, no computador e no celular, rolando a página inteira e medindo o contraste da letra sobre o fundo real (foto, vídeo, véu). Começou com 17 trechos abaixo do mínimo e terminou com 0. Corrigido: textos cinza e translúcidos do "Escolha a sua pedra", o botão preto "Polir a chapa inteira", os nomes da régua do menu, a etiqueta das capas, as legendas sobre foto (bloco, cozinha, luz) e o tom da cor Etiqueta.
- **Revisor de olho fresco**, com estas correções:
  - dica no celular para as chapas ("Deslize as chapas de lado. Toque numa para ver a ficha.") e menos vão preto antes delas;
  - sombra na borda do tear, para que a emenda com o bloco pareça uma chapa entrando por cima;
  - o botão "Falar com vendas" da barra do celular fica recuado dentro da barra escura;
  - a mesma ação com um nome só, "Falar com vendas", com o complemento quando ajuda ("sobre esta pedra", "sobre meu projeto");
  - a sombra do texto saiu da capa clara da Marmoraria, onde borrava a letra;
  - saiu a frase de bastidor "Os textos são do próprio blog da Marbrasa";
  - no computador, o texto da luz foi para a direita, sobre a parede lisa, longe da planta.
- O painel da chapa da frente já estava alinhado com o título (72 px nos dois); o desalinhamento do print foi de outra largura de tela.

## Pedidos à empresa
**Urgente: segurança do site atual**
- A página inicial de marbrasa.com.br tem texto de apostas injetado (cassino, "Paripesa"), visto em 17/12/2026. É sinal de invasão no WordPress. Quem responde: quem cuida do site e da TI.

**Conteúdo** (quem responde: qualidade/produto)
- Revisão de fidelidade de 18/12/2026 (`revisao-de-fidelidade-18-12.md`), o que depende da empresa:
  - Quantas pedras estão no catálogo hoje? O site atual lista 27, mas a página de pedreiras cita Black Marbrasa, Turquesa e Champagne, que não estão na lista. Até a resposta, o site não escreve o número.
  - Quais mármores vêm de Alto Gironda? As fichas dão 8, a página de pedreiras dá outra lista (sem Portinari e Chocorosa, com Champagne). O site diz "segundo as fichas".
  - A Marmoraria faz escadas? A ficha do Crema Avore indica escadas, mas a lista de serviços não cita. A aba Marmoraria mostra a escada com o botão de vendas: confirmar antes de publicar, senão trocar a cena por bancada ou piso.
  - No site atual, o link "ambientes" do Crema Avore abre a página do Vênus.
- Ficha técnica das 9 pedras sem ficha: Super White, Marrom Grafite, Cinza Corumbá, Via Láctea, Cinza Castelo, Gaya White, Emerald Green, Belvedere e Avohai. Enquanto não chegam, a página diz "consulte vendas".
- De qual pedreira são três fotos da página de pedreiras (Itagaya, Alto Gironda, Itaouro).
- A correspondência entre fotos e obras. Foi deduzida pela ordem da página e precisa ser conferida.
- A área da reserva: o site atual diz "inserida em uma área de 270 ha" num trecho e "a área total possui 258 ha" em outro. Qual número vale? A proposta usa 270 ha.
- A descrição dos acabamentos Jateado e Apicoado.
- O endereço do tour virtual.

**Revisão de fidelidade** (quem responde: comunicação/diretoria; detalhes em `revisao-de-fidelidade.md`)
- O que é o selo "Prêmio Gazeta Empresarial 2024 · Exemplos que inspiram" e se ele entra na parte de ESG.
- A pasta do Dropbox com as imagens em alta é oficial? O site antigo aponta para materiais.marbrasa.com.br/marmoraria-marbrasa.
- A grafia oficial: "São Domingo do Norte" ou "São Domingos do Norte"; "São Gabriel de Baunilha" ou "da Baunilha".

**Medição e cookies** (quem responde: marketing e TI)
- O site antigo tem o Meta Pixel (anúncios do Facebook e do Instagram, instalado pelo plugin PixelYourSite) e um aviso de cookies da LGPD (CookieYes). A proposta não tem nenhum dos dois, de propósito: ela não mede nada antes da aprovação. Na publicação oficial, os dois precisam ir junto, com a mesma conta de pixel, senão as campanhas perdem os dados.

**Comercial** (quem responde: o comercial)
- Estoque e lotes: dá para mostrar no site? Hoje a página não fala disso.
- Prazos e onde entregam (por estado e por país).
- Para "Falar com vendas sobre meu projeto" na Marmoraria: o que a pessoa precisa mandar (planta, medidas, fotos)?
- Idiomas: o site atual anuncia 4 bandeiras. Quais mercados justificam versão em inglês ou espanhol?

## Como abrir
Na pasta `site/`, rode `npm install`, depois `npm run build` e `npx vite preview`. As instruções de design estão em `site/CLAUDE.md`.
