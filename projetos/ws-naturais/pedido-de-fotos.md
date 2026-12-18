# Pedido de fotos · WS Naturais (para gerar no ChatGPT)

**Como fazer:** abra uma conversa nova no ChatGPT para cada foto, **anexe a imagem de referência indicada** (está em `fotos-referencia/`, mandei na conversa) e cole o prompt inteiro. Peça a maior resolução que ele der. Se sair com embalagem, texto ou logo na imagem, peça de novo dizendo "no packaging, no text, no logo". Me devolva aqui; eu amplio para 4K e confiro contra a granola real.

Regra: a IA só mostra o **conteúdo real** (a granola, o coco, as castanhas). **Nenhuma embalagem, rótulo ou logo é gerado** — o pacote no site é sempre o arquivo oficial da WS.

---

## Foto 1 · A tigela da Granola Tradicional (o estado "servido")
**Anexe:** `ref-1-granola-tradicional.jpg`
**Onde entra:** Início, depois que a granola cai; capa da receita de granola.
```
Use the attached image only as the exact reference for the granola itself: golden-brown toasted rolled-oat clusters, whole cashews, whole Brazil nuts with their thin brown skin, whole almonds, dark raisins, a few golden corn flakes and thin toasted coconut strips. Keep those ingredients, sizes and colors faithful; do not add any ingredient that is not in the reference (no chocolate, no seeds on top, no berries inside the granola).

Create a premium food photograph, 4K, 3:2 horizontal: a matte off-white handmade ceramic bowl seen from a 35-degree angle, filled with thick plain white yogurt, with a generous heap of this granola on top spilling slightly over the rim, a few clusters and one cashew resting on the surface in front of the bowl. Next to the bowl, a few slices of fresh banana and three strawberries cut in half. Surface and background: one seamless flat deep navy blue paper backdrop (hex #001A7D), no texture, no props, no table edge. Lighting: soft morning sunlight from the upper left, one light source, gentle natural shadow falling to the right, crisp detail on the oat flakes and nut skins, appetizing and real, shot on a 100mm macro lens at f/5.6, true-to-life colors, no oversaturation.

No packaging, no text, no logo, no hands, no spoon brand, no watermark. Photorealistic, not illustrated, not 3D-rendered.
```

## Foto 2 · A granola caindo (o momento da queda)
**Anexe:** `ref-1-granola-tradicional.jpg`
**Onde entra:** Início, trecho "a janela" (a granola sai do pacote e cai).
```
Use the attached image only as the exact reference for the granola: golden-brown toasted rolled-oat clusters, whole cashews, whole Brazil nuts with thin brown skin, whole almonds, dark raisins, golden corn flakes and thin coconut strips. Same ingredients, sizes and colors; nothing added.

Create a high-speed food photograph, 4K, 4:5 vertical: a stream of this granola falling from the top of the frame into an empty matte off-white ceramic bowl at the bottom center, individual clusters, nuts and raisins frozen in mid-air at different depths, a few pieces bouncing at the rim. Background: one seamless flat deep navy blue backdrop (hex #001A7D), nothing else in the scene. Lighting: crisp morning sunlight from the upper left, one light source, sharp detail on every falling piece, slight natural motion blur only on the smallest crumbs, true-to-life colors.

No packaging, no bag, no hands, no text, no logo, no watermark. Photorealistic, not illustrated, not 3D-rendered.
```

## Foto 3 · Chips de coco (cacau e canela)
**Anexe:** `ref-3-chips-de-coco-cacau.jpg` e `ref-3-chips-de-coco-canela.jpg`
**Onde entra:** Início (janela da linha Coco) e fichas dos chips.
```
Use the two attached images only as the exact reference for the product: thin, curled, oven-baked coconut chips — one batch dusted with cocoa (dark brown), one batch dusted with cinnamon and brown sugar (warm amber). Keep the real shape: irregular curled strips with the fibrous coconut texture visible. Do not reproduce the bag, the printed bowl illustration, any text or any logo from the references.

Create a premium food photograph, 4K, 3:2 horizontal: two natural half-coconut-shell bowls side by side on fine pale sand, the left bowl heaped with the cocoa coconut chips, the right bowl heaped with the cinnamon coconut chips, a few chips and a little cocoa dust scattered on the sand in front. Late-afternoon golden sunlight from the right, one light source, long soft shadow, shallow depth of field with the sand dissolving into a soft out-of-focus turquoise sea line at the very top of the frame. True-to-life colors, crisp texture on the chips.

No packaging, no people, no text, no logo, no watermark. Photorealistic, not illustrated, not 3D-rendered.
```

## Foto 4 · Mix de amêndoas na mão (a campanha da marca, em 4K)
**Anexe:** `ref-4-mix-de-amendoas.jpg`
**Onde entra:** Início (janela da linha Amêndoas) e ficha do Mix.
```
Use the attached image only as the exact reference for the nut mix inside the jar: cashews, roasted peanuts, Brazil nuts, almonds, dark raisins and dried cranberries. Keep that exact mix, sizes and colors. Do not reproduce the jar, the label, any text or any logo.

Create a bold studio photograph, 4K, 4:5 vertical: one open adult hand, palm up, entering from the bottom right, holding a generous handful of this nut mix, a few pieces falling from the fingers frozen in mid-air. Background: one seamless flat bright cyan backdrop (hex #01DCF8). Lighting: hard midday sunlight from the upper left, one light source, crisp short shadow of the hand on the backdrop, vivid but true-to-life colors, sharp detail on the nut skins.

No packaging, no jar, no text, no logo, no jewelry, no watermark. Photorealistic, not illustrated, not 3D-rendered.
```

---
**Depois que chegarem:** amplio com `ampliar.py` até 3.840 px, confiro forma e cor contra a referência (se a cor fugir, corrijo só na granola com máscara), recorto o que precisar e marco cada uma como "imagem ilustrativa" na lista de peças da entrega.

## Foto 5 · o pacote aberto (herói do Início)
Referência: `fotos-referencia/granola-tradicional-fechada-referencia.jpg` (a embalagem real, de frente, sobre cinza claro).
Uso: o herói. O pacote real fechado pousa, troca para esta foto aberta, e a granola sai pela boca, animada em código com recortes da foto real.
Prompt (ChatGPT, anexar a referência):

> Edit the attached photo. Keep this exact WS Naturais "Granola Tradicional 500g" stand-up pouch, identical: same front angle, same size and position in the frame, same proportions, same colors, same logo, same artwork, and every word of text letter by letter ("GRANOLA", "tradicional", "61% INTEGRAL", "Receita Caseira", "Vegano", "TORRADINHA / MUITO CROCANTE / FONTE EM FIBRAS", the ingredient list, "Peso Líq. 500g"). Do not redraw, restyle, translate or move anything on the label. The only change: the pouch is now opened. The top strip above the zip line (the part with "NOVA EMBALAGEM MESMO PRODUTO" and "Abre fácil") has been torn off along the dashed tear line, leaving a slightly irregular torn edge just above the zipper. The zipper is unzipped and the mouth of the bag is gently pulled open, so we see a little into the opening: dark inside, with real granola (golden oat clusters, cashews, a Brazil nut, almonds, corn flakes) heaped up to the rim, two or three pieces just peeking over the edge. Same soft studio light coming from the top, same subtle plastic sheen and wrinkles as the original. Plain flat light gray background (#ECECEC), no props, no shadow on the floor, no extra text. Photorealistic product photography, ultra sharp, 4K, square 1:1.
