# Evolução da skill: como o Pixel aprende sem se desmontar

Leia no fim de cada projeto e sempre que a pesquisa diária trouxer algo novo. A ideia do Lucas (17/12/2026): **"agregar e aperfeiçoar cada dia mais, não apagar"**. Tudo o que a skill já sabe fica: as quatro leis, a lei zero e a régua da interface premium, as receitas, as lições de cada cliente, os scripts e o fluxo do painel. O conhecimento novo entra por cima, e só depois de avaliado.

## O que pode mudar sozinho e o que espera o Lucas
| Tipo de mudança | Quem faz | Onde entra |
|---|---|---|
| Exemplo novo na biblioteca criativa, **aberto e rolado** (com prints e data) | a pesquisa diária ou o Pixel no projeto | direto no arquivo da linguagem (`biblioteca-criativa/`) |
| Linha no rodízio da pesquisa | a pesquisa diária | `pesquisa-diaria/rodizio.md` |
| Linha no registro de projetos | o Pixel, ao entregar | `references/registro-de-projetos.md` |
| Receita técnica nova, testada num projeto | o Pixel | **proposta** |
| Regra nova, mudança de regra, mudança de etapa, de lei ou de nota mínima | ninguém sozinho | **proposta** → o Lucas aprova → entra |
| Apagar qualquer regra, lição ou receita | só com pedido explícito do Lucas | — |

## Como escrever uma proposta
Arquivo `propostas/AAAA-MM-DD-<tema>.md` na pasta do plugin (ao lado de `skills/`), com cinco blocos:
1. **O que muda:** o arquivo e o trecho, antes e depois.
2. **De onde veio:** o projeto, o site aberto (link e data) ou o pedido do Lucas.
3. **A prova:** o print, a nota do índice ou o achado do revisor que mostra que funciona.
4. **O que pode quebrar:** que regra antiga ela toca e como as duas convivem.
5. **Decisão do Lucas:** em branco. Quando ele aprovar, aplique, registre no `CHANGELOG.md` e mova a proposta para `propostas/aprovadas/`. Se recusar, mova para `propostas/recusadas/` com o motivo.

## Aprendizado por projeto
No fim de cada projeto, escreva `projetos/<empresa>/aprendizados.md` com no máximo 10 linhas:
- o que o Lucas elogiou e o que criticou (palavras dele);
- a nota do índice de qualidade e onde perdeu ponto;
- o que o revisor de olho fresco achou;
- o que faria diferente.
Se uma lição se repetir em dois projetos, ela vira proposta.

## Versões
- `CHANGELOG.md` na pasta do plugin: data, versão e o que entrou, em linguagem de gente.
- A versão fica em `.claude-plugin/plugin.json` (campo `version`): o número do meio sobe quando entra etapa ou módulo novo; o último, quando entra exemplo, receita ou correção.
- Antes de uma mudança grande, marque o estado anterior com uma etiqueta no git (`pixel-v1-antes`, local, e o commit `ba5a4f1` no histórico marcam a skill antes de 17/12/2026; o servidor recusou enviar etiquetas). Assim dá para comparar e voltar.

## Skill de terceiros: checklist antes de usar ou copiar algo
1. **Licença:** MIT ou Apache 2.0 permitem adaptar citando a fonte. Sem licença = só estudo, nenhum trecho copiado.
2. **Segurança:** leia todo script antes de rodar. Nada que baixe e execute código de fora, que peça chave ou senha, que mande dado para servidor desconhecido. Repositório com alerta de segurança fica de fora.
3. **Não rode código baixado no navegador** (servir um modelo de terceiro para fotografar): leia o código.
4. **Conflito com a casa:** muitas skills de design liberam foto de banco, depoimento fictício e fonte por CDN. Aqui isso continua proibido; leve só o método.
5. **Registro:** cite a fonte e a licença no arquivo que recebeu a ideia (como `direcao-de-arte.md` faz).
