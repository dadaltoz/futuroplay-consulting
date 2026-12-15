# Peças do site Fioretto

## Do site antigo (todas usadas)
20 fotos em `raio-x/imagens/` (não versionadas, 43 MB; `raio-x/baixar_fotos.py` baixa de novo) → `site/public/img/fotos/*.webp` com `pecas/preparar_fotos.py` (lado maior até 1600 px, nunca ampliadas). Logo → `site/public/img/logo.png`. Fonte Madurai Slab → `site/public/fontes/madurai-slab.woff2` (recortada para latim).

## Geradas no Nim (Nano Banana 3, 2K 4:3, 12 créditos cada, 36 no total)
| Arquivo | O que é | Uso |
|---|---|---|
| originais/vitrine-frutas.jpg | 12 cubas de frutas e açaí vistas de cima | 12 cubas |
| originais/vitrine-chocolates.jpg | 8 chocolates + açaí com leite em pó, amendoim, café, creme | 12 cubas |
| originais/vitrine-cremes.jpg | 9 cremes + baunilha, morango sorbet, coco tostado | 12 cubas (coco tostado sem uso) |

Revisão: as três saíram na grade 4×3 pedida, sem texto e sem logo, cada cuba com a cor e o pedaço do sabor pedido. Jabuticaba e açaí ficaram parecidos (os dois roxo-escuros, fiel aos sabores). `cortar_cubas.py` corta 36 quadrados de 480 px.
