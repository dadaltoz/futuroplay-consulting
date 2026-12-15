# Fioretto · Conferência da prévia (15/12/2026)

Prévia rodando em `npm run build` + `vite preview`. Prints em `conferencia/<aba>/`, antes e depois em `conferencia/antes-depois/<aba>/antes-depois.html`, links em `conferencia/links.json`.

## Resultado das máquinas
| Teste | Resultado |
|---|---|
| conferir.py nas 5 abas, computador e celular | 0 erros, 0 arquivos faltando. Peso: Início 1,0 MB · Cardápio 2,5 MB (com todas as fotos carregadas na rolagem) · Lojas 0,1 MB · História 0,4 MB · Contato 0,1 MB |
| Página mais larga que a tela (390 px) | nenhuma |
| Links internos e âncoras | todos existem |
| Links externos | 30 Como chegar (os do site antigo), 14 WhatsApp, 11 telefones, Instagram e Facebook. O Instagram não abre daqui (rede bloqueada); o endereço é o do site antigo |
| testar_links.py | marca os links relativos como "confira": conferidos à mão acima |

## O gesto (teste automático)
- Computador: 9 sabores tocados → 9 bolas no copinho, 9 nomes na lista, contador do topo em 9. "Tirar a última" → 8.
- Celular (iPhone 13, toque): 5 toques → 5 bolas; com o copinho fora da tela aparece a barra fixa "no copinho".
- "Pronto, montei" desenha o cartão "Meu copinho Fioretto" (1080×1350) com o logo, as bolas, os sabores e @fiorettosorveteria.
- Teclado: setas trocam as abas da vitrine e levam o foco junto.
- Movimento reduzido: abertura não aparece, todos os 14 blocos já visíveis, a bola entra direto no copinho.
- Cardápio: "pistache" acha 4 itens; busca sem resultado mostra o aviso; filtro Bolos mostra 4; link vindo do Início filtra a seção.
- Lojas: "guarapari" → 4; RJ → 5; ponto Grande Vitória → 12; "Só abertas agora" filtra pelo relógio de Brasília.
- Contato: enviar vazio lista o que falta; preenchido mostra que a prévia não envia.

## Checklist
- Marca: logo oficial no menu, na abertura, no herói e no rodapé · verde do logo em faixas inteiras · hex do `marca.md` · slogans exatos.
- Conteúdo: as 20 fotos, os 3 depoimentos, os 38 sabores, 18 picolés, 8 sobremesas, 4 bolos, 3 para levar e as 30 lojas estão no site. Nada de preço, número ou prêmio inventado.
- Foto nunca maior que o original (os bolos de 550 px ficam em até 550 px).
- Contraste: branco sobre o verde-limão não passava (2,1); o destaque nas faixas verdes virou verde-escuro com marca-texto creme. Botões em vermelho um tom abaixo (#C93732) para o texto branco passar de 4,5.
- Google: title, description, h1 e imagem de compartilhamento em cada aba; schema.org da empresa (Início) e das 30 lojas (Lojas) só com dados do site; `noindex`.
- Rodapé: "Proposta · Real Forte Lab".

## Não feito
- Lighthouse e as skills web-design-guidelines / web-quality-audit (não estão instaladas aqui).
- Teste num celular de verdade.

## Pedidos à empresa (o que está marcado para confirmar)
1. Fotos de cada sabor na cuba (hoje são ilustrações geradas por IA, com selo).
2. Logo em SVG ou PNG maior.
3. Licença da fonte Madurai Slab para o site novo (veio do site atual).
4. Link do iFood das 14 lojas com delivery.
5. Horário das 8 lojas que dizem "consulte": Bento Ferreira, Praia do Morro, Setiba, Praia dos Castelhanos, Ubu, Iriri, Aracruz e Barão da Lagoa Dourada.
6. "Mais de 25 unidades" (texto) contra 30 lojas na lista.
7. Rodapé antigo fala "Campos: Pelinca e Centro"; a lista tem Pelinca e Barão da Lagoa Dourada.
8. Saquarema aparece em "Rio de Janeiro — Capital" na lista antiga (mantido no texto do grupo; no mapa fica em Saquarema).
9. Itaúnas (ES) com WhatsApp de DDD 21.
10. Os celulares marcados como "Tel" também atendem WhatsApp?
11. "Mais de 42 anos" (texto de 2024) ou atualizar para 2026.
12. Para onde vão as mensagens do formulário de contato.
