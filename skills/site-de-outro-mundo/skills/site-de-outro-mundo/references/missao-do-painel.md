# Missão do painel: "Refazer site a partir de um link"

O Lucas abre a missão no painel do Real Forte Lab (tela **Sites do Pixel**). O painel não constrói nada: **quem constrói é você, o Claude Code**, com esta skill. O painel mostra o andamento e guarda as duas aprovações do Lucas.

## Como a missão chega
O Lucas cola no Claude Code um comando assim:
```
/site-de-outro-mundo missao ms1a2b3c

Pixel, execute a missão ms1a2b3c do painel Real Forte Lab (artefato da74b0ee-799b-424b-8fd7-9aa881701b43). ...
```
- **ID da missão:** `ms1a2b3c`.
- **Painel:** o artefato `da74b0ee-799b-424b-8fd7-9aa881701b43`.
- A missão é o documento `missoes/<id>` no banco do painel.

## Dois caminhos para ler e escrever
**Caminho 1: direto no painel (preferido).** Procure nas suas ferramentas as do artefato: `db_get`, `db_write` e `db_list` (servidor *claude-artifacts*; se não aparecerem, procure por "db_get" na busca de ferramentas).
- Ler: `db_get(slug=<painel>, path="missoes/<id>")`. Guarde o `version` que volta.
- Escrever: `db_write(slug=<painel>, ops=[{op:"merge", path:"missoes/<id>", ifVersion:<version>, data:{...}}])`.
- Se a escrita for recusada por versão, leia de novo e reenvie. Uma escrita por vez.
- **Nunca** escreva os campos do Lucas: `escolha`, `aprovacaoPrevia`, `ajustes[].texto`, `url`, `objetivo`, `publico`, `carroChefe`, `concorrente`.

**Caminho 2: pacote (quando as ferramentas do artefato não existem).**
- O Lucas baixa no painel o `missao-<id>.json` ("Baixar pacote da missão") e salva na pasta do Lab.
- Você lê esse arquivo e escreve o andamento em `projetos/<empresa>/andamento-<id>.json`, com os mesmos campos abaixo.
- Ao fim de cada etapa, diga ao Lucas: "andamento salvo em …; no painel, toque em Trazer andamento".
- As aprovações continuam no painel: peça ao Lucas para escolher o conceito ou aprovar a prévia lá e baixar o pacote de novo (ou dizer aqui qual escolheu).

## Os campos que você escreve
Sempre junto: `atualizadoEm` (ISO) e uma linha nova no começo de `log`: `{em, quem:"claude-code", texto}`. Mantenha as linhas antigas, até 60.

| Etapa | `etapa` | O que preencher |
|---|---|---|
| Pegou a missão | `diagnostico` | log "Claude Code pegou a missão" |
| Diagnóstico pronto | `concorrentes` | `diagnostico` (abaixo) |
| Concorrentes prontos | `conceitos` | `concorrentes` |
| Três conceitos prontos | `conceitos` | `conceitos` e `recomendacao`. **Pare e espere a escolha.** |
| Lucas escolheu | `construcao` | `construcao.nota` (o que está fazendo) |
| Conferindo | `conferencia` | `construcao.passos` |
| Prévia pronta | `previa` | `previa` (abaixo). **Pare e espere a aprovação.** |
| Lucas pediu ajuste | quando `etapa` = `ajustes` | faça os ajustes com `feito:false`, marque `feito:true`, volte para `previa` |

### `diagnostico`
```json
{
  "vende": "o que a empresa vende",
  "paraQuem": "para quem",
  "onde": "onde atua",
  "problema": "qual problema resolve",
  "diferencial": "o que a diferencia",
  "acao": "a ação que o site precisa gerar",
  "fontes":   [{"texto": "o que foi lido e onde", "url": "https://..."}],
  "lacunas":  ["o que não está no site e precisa ser pedido à empresa"],
  "hipoteses":["o que você deduziu e ainda não está confirmado"]
}
```
- Cada uma das seis respostas sai de uma fonte listada. Se não tem fonte, a resposta vai para `hipoteses`, nunca para o campo como fato.
- Campos opcionais que o Lucas deixou em branco (objetivo, público, carro-chefe, concorrente): deduza pelo site e escreva a dedução em `hipoteses`.

### `concorrentes`
Lista com `{nome, url, tipo:"direto"|"referencia", forte, fraco}`.
- Primeiro 3 a 5 **diretos** (mesma região e segmento).
- Depois 1 a 3 **referências** de fora.
- Tudo com fonte. Antes de propor design.

### `conceitos` e `recomendacao`
Três conceitos **diferentes de verdade** (não variações de cor): `{id:"c1", nome, ideia, interacao, porque, referencia, esboco?, recomendado:true|false}`.
- `interacao`: a interação que ajuda o cliente a escolher ou avançar (montar, comparar, simular, escolher).
- `porque`: por que esse conceito vende, ligado ao objetivo comercial.
- Só um tem `recomendado:true`.
- `recomendacao`: uma frase dizendo qual você recomenda e por quê, **ligada ao objetivo comercial** (ou à hipótese de objetivo).
- `esboco` (opcional): link https de uma prévia privada do esboço.

### `previa`
```json
{
  "url": "https://claude.ai/artifact/... (prévia privada)",
  "antesDepoisUrl": "https://... (página antes e depois)",
  "local": "caminho no Mac, se a prévia for só arquivo",
  "links": [{"texto": "o que foi testado", "ok": true, "nota": "detalhe"}],
  "pendencias": ["o que falta a empresa mandar ou decidir"],
  "nota": "resumo em uma frase"
}
```

## Onde as etapas novas cabem nos campos do painel (acréscimo de 17/12/2026)
O painel não mudou: os mesmos campos, as mesmas etapas, o mesmo comando. As saídas novas do Pixel cabem neles assim:
- **Modelo de negócio** (`descoberta.md`): a primeira linha de `diagnostico.hipoteses` (ou de `fontes`, se a empresa declarou), no formato `Modelo de negócio: B2B distribuição`. As oportunidades que o site antigo não aproveita vão como itens de `lacunas`, começando por "Oportunidade:".
- **Os três caminhos** (`direcao-criativa.md`) são os três `conceitos`. `ideia` leva a tese do cartão de 9 linhas; `porque` leva a nota da matriz e o critério que decidiu ("74/90; ganhou em lembrança e em ação"); `referencia` leva o "vem de". O caminho "o de sempre, bem feito" nunca é o recomendado.
- **DNA e contrato** ficam em `projetos/<empresa>/dna.md` e `contrato.md`. No painel, cite-os na primeira linha do `log` da etapa `construcao`.
- **Índice de Qualidade Pixel**: a `previa.nota` começa com `Índice Pixel: N/100`. Cada critério que perdeu ponto vira um item de `previa.pendencias`, começando por "Índice:". Abaixo de 90, a missão não vai para `previa`: fica em `conferencia` com o motivo no `log`.
- Campos novos (`dna`, `indiceQualidade`) só depois que o painel souber mostrá-los. Até lá, o que não cabe nos campos acima fica nos arquivos do projeto.

## Prévia privada
- Publique como artefato privado do Lucas (ferramenta de publicar artefato, se houver). Ou deixe em `projetos/<empresa>/site/dist/` e informe o caminho em `previa.local`.
- Na prévia: `<meta name="robots" content="noindex">` e o selo "Proposta · Real Forte Lab" no rodapé.
- O antes e depois sai de `scripts/antes_depois.py`. Os links saem de `scripts/testar_links.py`.
- **Nunca** publique no domínio do cliente, nem depois da aprovação. Publicar é um passo à parte, que o Lucas pede.

## Esperando o Lucas
Nas duas paradas, diga em uma linha o que ele precisa fazer no painel.
- Se a conversa continuar aberta, confira a missão de novo quando ele disser "continuar". Não fique lendo em laço.
- Se ele não estiver, encerre a rodada. A próxima rodada começa lendo a missão: o que já foi feito está nela.
