# Cada segmento pede um site diferente

Padrão de referência: a biblioteca do ProfitizeBuild (profitize.com.br/build/landing-pages, 91 sites, um por nicho). Estudado em 14/12/2026. Leve daqui **a mecânica e o nível**, nunca o layout, o texto ou as imagens deles.

## A fórmula
Cada site dessa biblioteca se resume em UMA frase:

> **[segmento]: [o produto do cliente] faz [um movimento ligado ao negócio] quando a pessoa [rola / passa o mouse / clica / arrasta].**

- O produto é o protagonista: o burger, a pizza, a torre, o relógio, o carro, o implante. Nunca um ícone, um cartão ou uma foto de banco.
- O movimento conta o negócio. Na pizzaria, a mesma pizza se parte, gira, entra no forno e fecha na caixa. No advogado criminalista, o advogado sai de dentro da estátua da Justiça. Na construtora, um voo de drone mostra a obra do terreno até a entrega da chave.
- O resto do site segue a mesma linguagem: abas, cardápio, serviços, contato.

**Antes dos três conceitos, escreva a frase de cada um nesse formato.** Se a frase servir para outro segmento trocando só o nome, o conceito é genérico: refaça.

## Como cada tipo de negócio se comunica

| Segmento | O que a pessoa precisa sentir | Mecânicas que funcionam |
|---|---|---|
| Comida e bebida (burger, pizza, açaí, café, chá, cerveja, sorvete) | Fome, vontade de pedir agora | Produto real recortado, gigante, com ingredientes flutuando. Cada categoria (lanches, porções, bebidas) com cor própria em painel cheio. O produto se monta, parte, gira ou troca de sabor no clique. Nome gigante por trás do produto. |
| Imóvel e construção (lançamento, condomínio, construtora) | Me ver morando lá | Voo de drone preso à rolagem atravessando a casa. Torre em que cada andar abre a planta em maquete 3D mobiliada. Obra do terreno à chave. Fotos noturnas e hora azul. |
| Advocacia e consultoria | Confiança, seriedade, resultado | Preto e branco com grão de filme, tipografia com serifa e itálico. Um símbolo forte (estátua, contrato sendo revisado e assinado no scroll). Processo em passos numerados. Perguntas frequentes. Chamada "fale agora com…". |
| Saúde e estética (dentista, clínica, psicologia, vet) | Alívio, cuidado, segurança | Objeto do tratamento em 3D (implante que abre peça por peça). Antes e depois arrastável. Fotos editoriais com vidro fosco. Paisagem calma em camadas. |
| Luxo e produto (relógio, perfume, joia, carro) | Desejo, exclusividade | Fundo preto, filme preso à rolagem entrando no produto. O produto gira, abre em peças ou atravessa a tela. Palavra gigante atrás. |
| Moda e varejo | Me imaginar usando | Peça em 3D que gira, troca de cor ou de look. Provador, arara, loja de verdade com sacola. |
| Tech, SaaS e fintech | Clareza e confiança | O painel do produto nasce de uma paisagem. Cartão ou objeto de metal em 3D que reage ao cursor e encaixa no app. |
| Turismo e hospedagem | Estar lá | Plano contínuo de drone, janela de avião que abre, um dia contado por horários. |
| Serviços locais (barbearia, salão, academia, pet) | Querer marcar | O objeto do ofício em 3D (cadeira, ferramenta, peça de academia). Cada serviço com seu objeto. Agendamento direto. |
| Escola e educação | Pertencer | Lousa, caderno que se desdobra, montagem de vídeos das turmas. |

## Como esses sites são produzidos (e por que ficam profissionais)
Cada item da biblioteca vem com quatro peças. Faça igual para cada cliente:
1. **Prompt longo e específico (~5 mil tokens):** propósito, cena-assinatura descrita quadro a quadro, sistema visual (cores medidas, fontes, espaçamento) e o conteúdo real do cliente.
2. **CLAUDE.md na raiz do projeto:** as regras do site, que não se perdem entre uma sessão e outra.
3. **Checklist de ajuste (cerca de 11 passos):** trocar textos, cores, imagens, contatos, SEO e conferir no celular.
4. **Pasta de arquivos pronta ANTES de codar (5 a 7 MB):** produto recortado em PNG, vídeos de drone ou do produto, modelos 3D, texturas. **O site é tão bom quanto essas peças.** Sem elas, o resultado volta a ser genérico. Use as fotos do cliente; o que faltar, gere no Higgsfield com o mesmo produto do cliente e marque como "ilustrativa, trocar pela real".

## Coisas que esses sites sempre têm
- Um momento-assinatura só, forte, na abertura. O resto é calmo e bem diagramado.
- Tipografia grande e com personalidade, misturando um peso pesado com um itálico ou um script.
- Produto em alta resolução, recortado ou em tela cheia. Nunca miniatura.
- Seções que sobem por cima da anterior, painéis de cor cheia, nada de cartões iguais em grade.
- Abas ou páginas próprias para cardápio, serviços e produto (a loja abre de verdade).
- Rodapé com a marca grande.
