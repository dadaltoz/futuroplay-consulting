# Ser encontrado no Google e publicar a prévia

Site de outro mundo que ninguém acha não vende. Faça isto em toda aba.

## Em cada página
- `<title>`: o nome da empresa e o que ela faz, em até 60 caracteres. Ex.: "Lança Alimentos · Geleias, biscoitos e massas". No Início, o title e o h1 levam o ofício e a cidade ("Distribuidora de bebidas em Vila Velha").
- **Nome, endereço e telefone escritos igual** em todas as abas, no schema e no Perfil da Empresa no Google. Se o Perfil diverge do site antigo, anote no inventário como pedido à empresa.
- Cada unidade com endereço próprio ganha uma aba ou um trecho com âncora própria.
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
Só com dados que estão no site antigo:
- Use o tipo mais exato: `Restaurant`, `Bakery`, `IceCreamShop`, `Dentist`, `Store`, `AutoRepair`… Indústria e distribuidora sem balcão de atendimento ficam em `Organization`.
- Junte a empresa, o site e o caminho de navegação num `@graph`, ligados por `@id`:
```html
<script type="application/ld+json">
{ "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", "@id": "#empresa", "name": "…", "url": "…", "logo": "…/logo.png",
    "address": { "@type": "PostalAddress", "streetAddress": "…", "addressLocality": "…", "addressRegion": "…", "postalCode": "…", "addressCountry": "BR" },
    "telephone": "…", "sameAs": ["https://www.instagram.com/…"] },
  { "@type": "WebSite", "@id": "#site", "url": "…", "name": "…", "publisher": { "@id": "#empresa" } }
] }
</script>
```
- `openingHoursSpecification` e `geo` só com dado do site antigo.
- **Nunca** `AggregateRating` nem `Review` da própria empresa, e nada de `HowTo` (o Google descontinuou).
- Tudo o que está no schema aparece também na página.
- Valide em search.google.com/test/rich-results e em validator.schema.org.

## Prévia para mostrar ao cliente
- Publique a prévia como artefato privado do Claude ou deixe em pasta local; se o Lucas pedir um endereço de teste à parte, use um endereço que não seja da empresa. **Nunca no domínio da empresa.**
- O site usa a marca de uma empresa real: antes de virar link, o Lucas decide, e o topo de cada página diz que é uma demonstração e não o site oficial.
- Na prévia, impeça o Google de indexar:
```html
<meta name="robots" content="noindex, nofollow">
```
- Quando a empresa aprovar, a equipe dela (ou a Real Forte, se contratada) publica no domínio oficial e tira o `noindex`.
- Na versão final: `sitemap.xml` com todas as abas, `robots.txt` apontando para ele, e `canonical` e `og:url` em cada aba.

## Ser citado pelas IAs de busca (só na versão final)
- O `robots.txt` não bloqueia OAI-SearchBot, Claude-SearchBot e PerplexityBot. Confira também se a hospedagem ou o firewall do cliente não barram esses robôs por padrão.
- A 1ª ou a 2ª frase de cada aba responde à pergunta que o comprador faria a uma IA ("quem distribui X em Viana?", "sorveteria self service em Vila Velha aberta agora"), só com fato real do cliente.
- Perguntas frequentes valem pelo texto na página; desde maio de 2026 o Google não mostra mais resultado especial para elas. O `llms.txt` é opcional: nenhum buscador grande o usa hoje.
- Para mostrar ao cliente antes e depois se ele aparece nas respostas das IAs, há a skill `ai-search-check` (catálogo aitmpl, só texto, sem chave). Ela conta "aparece em 4 de 11 perguntas" e separa "não checado" de "ausente".
