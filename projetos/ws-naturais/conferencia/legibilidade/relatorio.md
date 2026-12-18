# Legibilidade da letra

Site: http://localhost:4173 · abas: index, produtos, produtos/granola-tradicional, receitas, receitas/acai-proteico-com-granola-zero-acucar-ws, noticias, noticias/a-atleta-ws-aninha-dagostini-reforca-sua-posicao-de-destaque-no-cenario-do-surfe-mundial, a-ws, contato · computador e celular

**3 trecho(s) abaixo do mínimo.** Meta: zero.

| Contraste | Mínimo | Tela | Aba | Texto | Elemento | Cor da letra | Opacidade | Rolagem (px) | Recorte |
|---|---|---|---|---|---|---|---|---|---|
| 4.34 | 4.5 | computador | index | Pouch 200g | `p.fileira__apresentacao` | rgb(0, 26, 125) | 1 | 7560 | recortes/computador-index-002.png |
| 4.38 | 4.5 | computador | index | Vegano | `li.` | rgb(0, 26, 125) | 1 | 7560 | recortes/computador-index-000.png |
| 4.45 | 4.5 | computador | index | Sem Glúten | `li.` | rgb(0, 26, 125) | 1 | 7560 | recortes/computador-index-001.png |

Como corrigir, nesta ordem: 1) a letra herda a cor certa do trecho (botão e campo não herdam sozinhos);
2) tire a opacidade da letra (texto translúcido perde contraste); 3) sobre foto, uma sombra curta de leitura
ou um véu no lado do texto; 4) fundo que muda de cor: calcule o fundo para o texto passar, nunca o contrário.
Olhe cada recorte: letra cortada pela barra fixa ou no meio de uma animação pode ser falso alarme; anote por quê.
