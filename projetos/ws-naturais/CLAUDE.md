# WS Naturais · proposta de site (Real Forte Lab · Pixel)

Proposta, não é o site oficial. Nunca publicar no domínio da empresa. As páginas levam `noindex` e o rodapé diz "Proposta · Real Forte Lab".

## Pedidos do Lucas que valem sempre neste projeto
- O Início é o lugar que mais chama atenção: a granola real derrama do pacote, pousa e quica na palavra GRANOLA, e um toque no pacote sacode e derrama mais.
- Ousado e divertido, mas a brincadeira fica só nos títulos curtos e nos gestos. Números, promessas e virtudes saem só do que a WS já diz.
- Fotos sempre em HD (3.072 a 4.000 px), ampliadas com `ampliar.py` antes de entrar.
- As fotos do ChatGPT entram marcadas como "imagem ilustrativa", conferidas contra a embalagem real.
- A letra é revisada sempre (`legibilidade.py`) depois de qualquer mudança de cor, fundo ou foto.
- O histórico completo dos pedidos está em `aprendizados.md`.

## Materiais
- Embalagens reais ampliadas em `ampliadas/`; os pedaços de granola que se mexem são recortes da janela da embalagem real (`site/public/img/pecas/`).
- As fotos ilustrativas (ChatGPT) ficam em `ilustrativas/` e as originais em `ilustrativas/originais/`.

## Cores por papel
- Azul-marinho da embalagem Tradicional `#002150`: fundo do herói e dos trechos escuros.
- Ciano da marca `#02D7F8`: logo claro e destaques sobre o escuro.
- Cada produto repinta o fundo com a cor medida da sua embalagem (`site/ferramentas/paginas.py`, `CORES`).
- Cada aba tem a cor de uma embalagem, bem clarinha na abertura (`tokens.css`, CORES DAS ABAS): Produtos = Coco, Receitas = Select, Notícias = Zero Açúcar, A WS = Cacau, Contato = Active. O comparador é a faixa escura da Active.
- Contra o infantil: cor forte só em faixa inteira escura com letra creme; nos trechos claros, o tom clarinho do mesmo matiz (OKLCH) com letra azul; nunca a mesma cor em trechos seguidos.
- A tigela fica no azul `#011262` porque é o fundo da própria foto.

## Tipografia por papel
- A palavra gigante do produto em caixa-alta; a variante em letra manuscrita (Caveat), uma vez por aba.

## Faça
- O produto real conduz a descida: o herói (o pacote), a janela (o zoom nos ingredientes com os nomes), a tigela, a fileira (a escolha) e as linhas.
- Todo "Quero revender" leva a `/contato.html#revender`.

## Evite
- Inventar fábrica, equipe, prêmio ou número.
- Redesenhar embalagem ou logo com IA.
- Instalar as tags do site antigo (GTM-5N2B22SX): ficam como pendência da publicação oficial.

## Movimento
- Com movimento reduzido, tudo desce normal e o herói mostra os pedaços já pousados.
- No celular, nenhum trecho prende por mais de 2,5 telas.

## Como rodar
`cd site && npm install && npm run build && npx vite preview --port 4173`
