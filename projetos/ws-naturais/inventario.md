# Inventário · WS Naturais (site antigo → site novo)

Coleta de 18/12/2026: páginas pelo navegador, produtos, receitas e notícias pela API pública do próprio WordPress (`/wp-json/wp/v2/...`), biblioteca de mídia de 2025–2026. Arquivos em `raio-x/`.

| Item | Quantidade | Onde está | Destino no site novo |
|---|---|---|---|
| Páginas do menu | 7 (Home, Empresa, Produtos, Blog, Receitas, Contato, Governança) + Política de Privacidade | `raio-x/paginas.json` | Início, Produtos, Receitas, A WS (Empresa), Notícias (Blog), Fale com a gente (Contato). **Governança** está no menu mas abre "Não encontramos essa página" → vira um trecho da aba A WS com o Relatório de Transparência e Igualdade Salarial e a Ouvidoria (o que existe); o conteúdo próprio de governança é pedido à empresa. Política de Privacidade: link no rodapé para a página atual [confirmar texto com a empresa]. |
| Linhas de produto | 6 (Granolas 9, Sem glúten 16, Cereais e Farinhas 11, Amêndoas 4, Coco 6, Açúcar Mascavo 2) | `raio-x/tipo.json` via `produtos.json` | Filtro por linha na aba Produtos, com o texto de cada linha copiado do site. |
| Produtos | **31**, todos com descrição, apresentação (peso/embalagem), ingredientes, alérgicos, selos e tabela nutricional | `raio-x/produtos.json` | Uma página por produto (`produtos/<slug>.html`) com a embalagem, a janela do ingrediente, a tabela nutricional inteira e os alérgicos. Nenhum produto fica de fora. |
| Selos | 7 (Vegano, Sem Glúten, Assado, Livre de Gordura Trans, Zero Adição Açúcar, Low Carb, Fonte de Fibras) | `raio-x/produtos.json` (`selos`) | Filtro "o que você procura" na aba Produtos (só os selos que a empresa já atribui). |
| Embalagens oficiais (fundo transparente) | 31 frentes + versos de 4 produtos; de 313 px (castanhas) a 6.059 px (óleo de coco) | `raio-x/imagens/embalagens/` | Peça principal de cada produto. As de 1.201 px (granolas) e 313 px (castanhas) são ampliadas com `ampliar.py` e ficam na lista de pedidos (arquivo original em alta). |
| Receitas | 11 (de 2021 a 11/12/2026) com texto completo e foto | `raio-x/posts.json` | Aba Receitas, cada uma ligada aos produtos WS que leva (a ligação já existe no site: "Sugestão de consumo"). |
| Notícias | 12 (2025–2026) | `raio-x/posts.json` | Aba Notícias. A de 13/03/2026 (granola mais vendida em ES, MG e RJ) e a de 16/09/2026 (Granola Select Proteica) sobem para o Início como prova. |
| Fotos institucionais reais | vista aérea da fábrica (6.954 × 2.975), armazém, caminhão, caixa "saudável como a vida deve ser", visita de Mário e Fabíola, lounge da Volta da Lagoa (dezenas, 6.000 × 4.000), WS Regência Surf Pro (pódio, atletas), Aninha Dagostini em Nazaré, Projeto Raízes | `raio-x/imagens/biblioteca/`, `raio-x/imagens/paginas/` | Aba A WS: a fábrica (aérea), o caminhão, o esporte (Regência, Volta da Lagoa, Aninha), as pessoas (Raízes). |
| Fotos de campanha da marca | "mão + produto" em fundo ciano (mix de amêndoas, granola caindo na tigela), granolas em fundo amarelo, moça com tigela em fundo amarelo, café da manhã na praia | `raio-x/imagens/biblioteca/` | Linguagem de referência das fotos novas (o site segue a campanha que a marca já faz). As pequenas (≈ 300–700 px) não entram grandes. |
| Fotos de receita | ≈ 15 (algumas geradas por IA pela própria empresa: arquivos "Gemini_Generated_Image") | `raio-x/imagens/posts/` | Aba Receitas, no tamanho original no máximo. |
| Vídeos | institucional MP4 (2022, 142 MB) + 2 do YouTube na Home (Lhauhp0Zkyw, z37JFWwSiF0) | `raio-x/videos/` | Institucional comprimido na aba A WS (H.264 ≈ 8–12 MB, com capa). YouTube: links para o canal (o YouTube não carrega nesta rede; conferir conteúdo). |
| Números declarados | 26 g de proteína a cada 100 g (Select); 1/2 xícara da Active fornece até 24% das necessidades diárias de fibras; granola mais vendida em ES, MG e RJ (Super Varejo/Scanntech, jun–nov/2025); 9ª vez consecutiva na Volta da Lagoa; mais de 100 atletas no WS Regência Surf Pro | `raio-x/produtos.json`, `raio-x/posts.json` | Só com a fonte ao lado. Nada novo. |
| Contatos | (27) 3373-5705, WhatsApp wa.me/2733735705, sac@wsnaturais.com.br, Rua Artur Pinto Santana, 414, Bairro Interlagos, Linhares - ES; Instagram, Facebook, LinkedIn, YouTube | `raio-x/dossie.md` | Rodapé e aba Fale com a gente. |
| Formulário de contato | 3 caminhos: Comercial ("Revenda os produtos WS naturais! Fale diretamente com nossa equipe comercial."), SAC, Ouvidoria; motivo "Revenda / Seja um distribuidor"; seleção de produto; anexo | `raio-x/paginas.json` | Mantidos os 3 caminhos. Envio: o destino do formulário atual não é visível de fora → o site novo abre o e-mail ou o WhatsApp com a mensagem montada; destino definitivo [confirmar com a empresa]. |
| Tags de medição | Google Tag Manager GTM-5N2B22SX; script de alcance da Hostinger | HTML do site | **Não instaladas** na proposta. Pendência da publicação oficial. |
| Textos provisórios à vista | "Lorem ipsum dolor sit amet..." no bloco "Fale com a gente" da Home | `raio-x/paginas.json` | Removido. |

## O que NÃO existe no site antigo (e por isso não entra inventado)
- Lista de pontos de venda / onde comprar → pedido à empresa.
- Loja on-line → o site novo não vende; leva a quem revende e ao comercial.
- Preços → não aparecem em lugar nenhum.
- Depoimentos de clientes → nenhum.
- Conteúdo da página Governança → página quebrada.
