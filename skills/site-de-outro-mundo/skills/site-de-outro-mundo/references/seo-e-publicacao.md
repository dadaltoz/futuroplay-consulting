# Ser encontrado no Google e publicar a prévia

Site de outro mundo que ninguém acha não vende. Faça isto em toda aba.

## Em cada página
- `<title>`: o nome da empresa e o que ela faz, em até 60 caracteres. Ex.: "Lança Alimentos · Geleias, biscoitos e massas".
- `<meta name="description">`: uma frase real sobre a página, em até 155 caracteres.
- `<html lang="pt-BR">`, um único `<h1>` por página, títulos na ordem (h1 → h2 → h3).
- Imagem de compartilhamento (Open Graph), para o link ficar bonito no WhatsApp:
```html
<meta property="og:title" content="…"><meta property="og:description" content="…">
<meta property="og:image" content="/compartilhar.jpg"><meta property="og:type" content="website">
```
  `compartilhar.jpg` tem 1200 × 630, com o logo e uma cena do site.
- `alt` em toda imagem de produto, com o nome do produto.
- Texto real em HTML, e não dentro de imagem ou canvas. O Google lê texto, não o 3D.

## A empresa para o Google (dados estruturados)
Na página inicial, só com dados que estão no site antigo:
```html
<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "Organization",
  "name": "…", "url": "…", "logo": "…/logo.png",
  "address": { "@type": "PostalAddress", "streetAddress": "…", "addressLocality": "…", "addressRegion": "ES", "postalCode": "…", "addressCountry": "BR" },
  "telephone": "…", "sameAs": ["https://www.instagram.com/…"] }
</script>
```
Loja ou atendimento físico: use `"@type": "LocalBusiness"`.

## Prévia para mostrar ao cliente
- Publique a prévia num endereço de teste (GitHub Pages, Netlify ou Vercel), **nunca no domínio da empresa**.
- Na prévia, impeça o Google de indexar:
```html
<meta name="robots" content="noindex, nofollow">
```
- Quando a empresa aprovar, a equipe dela (ou a Real Forte, se contratada) publica no domínio oficial e tira o `noindex`.
- Na versão final: `sitemap.xml` com todas as abas e `robots.txt` apontando para ele.
