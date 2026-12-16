# Marca e inventário: a etapa que separa o site 5 estrelas do bonito genérico

Antes de desenhar qualquer coisa, monte dois arquivos na pasta do cliente.

## 1. `marca.md`: o dossiê da marca

**Logo**
- Prioridade: SVG embutido no site (`raio-x/imagens/logo-embutido-*.svg`), depois o PNG de maior resolução, depois o arquivo pedido à empresa.
- **Nunca redesenhe nem "recrie" o logo.** Se só existe em baixa resolução, use pequeno e peça o arquivo original.
- Anote as versões que existem: cor, branca e monocromática.

**Cores, medidas e não chutadas**
```bash
python "$PASTA_DA_SKILL"/scripts/paleta.py raio-x/imagens/<logo> raio-x/imagens/<embalagem>
```
- Defina: dominante (o fundo de grandes áreas), apoio, destaque (pouca área, chama a ação) e os neutros.
- A dominante da marca ocupa de verdade a página. Um site de marca laranja é laranja, e não branco com detalhes laranja.

**Tipografia**
- Use a que o site e as embalagens já usam. Se for uma fonte paga, procure a mais próxima no Google Fonts e anote a troca.

**Tom de voz**
- Como a marca fala: copie 3 frases reais do site. O texto novo segue esse tom.
- **Corte o texto com cara de IA:** prosa de folheto ("referência no segmento", "soluções inovadoras", "excelência", "compromisso com a qualidade"), o "não é X, é Y", o "Imagine…", intensificador vazio e Título Com Maiúscula Em Toda Palavra. Teste: se você não diria isso ao cliente no balcão, corte.

**Hashtags, slogans e assinaturas:** todos, exatamente como a marca escreve.

## 2. `inventario.md`: tudo o que o site antigo tem

Monte uma tabela com contagem, para nada se perder:

| Tipo | Quantidade | Onde vai entrar no site novo |
|---|---|---|
| Páginas | | |
| Produtos ou serviços (somar todas as páginas da lista) | | |
| Fotos de produto | | |
| Outras fotos (equipe, loja, fábrica) | | |
| Vídeos | | |
| Textos institucionais (história, missão) | | |
| Números (anos, clientes, cidades) | | |
| Contatos e redes | | |
| Depoimentos reais com autor | | |
| Elementos clicáveis (menu, botões, formulários, WhatsApp, mapa, redes) | | |

**Regra:** cada linha precisa de um destino. "Não usado" só com o motivo escrito.

## 3. Nitidez das fotos
- Confira a resolução de cada foto de produto. **Nunca exiba maior que o arquivo.** Se o arquivo é pequeno, amplie antes com o SeedVR2 (seção "Fotos sempre em HD" de `fazer-desejar.md`) e registre como peça ilustrativa.
- Foto pequena: mostre pequena (numa vitrine, em grade) e coloque o arquivo maior na lista de pedidos para a empresa.
- Recorte de fundo: só em foto com fundo liso. Confira a borda ampliando o print.
- A melhor fonte é a arte original das embalagens, que fica com o marketing da empresa ou da agência dela.

## 4. Abas: o mapa do site
Desenhe o mapa antes do código. Base comum, que se adapta ao segmento:
- **Início:** a experiência-assinatura, um resumo do que a empresa é e as portas para as outras abas.
- **Produtos ou Serviços:** o catálogo completo, com busca, filtro por linha e página de cada item.
- **Sobre:** a história, os números reais e a equipe ou a fábrica.
- **Vídeos ou Galeria:** se houver material.
- **Contato:** endereço, mapa, WhatsApp e redes.

Cada aba tem a própria microexperiência, todas da mesma família visual.
