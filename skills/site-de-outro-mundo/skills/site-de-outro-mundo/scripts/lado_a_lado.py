"""Teste lado a lado: o nosso print no meio dos prints da régua premium, sem dizer qual é qual.

Uso:
  python lado_a_lado.py <pasta da conferência> <pasta de saída> [--produto caminho/do/print-da-tela-de-produto.jpg]

Gera:
  folha-computador.jpg  -> a nossa primeira tela entre as 4 aberturas da régua
  folha-celular.jpg     -> a nossa primeira tela no celular entre as 4 da régua
  folha-produto.jpg     -> (se passar --produto) a nossa tela de produto entre as telas de produto e matéria da régua
  gabarito.txt          -> qual letra é a nossa. NÃO mande este arquivo ao revisor.

As letras são sorteadas a cada rodada, para o revisor não decorar a posição.
"""
import os
import random
import sys

from PIL import Image, ImageDraw, ImageFont

PASTA_REGUA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "references", "regua")


def fonte(tamanho):
    """Usa a DejaVu se existir; senão, a fonte padrão do Pillow."""
    for caminho in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(caminho, tamanho)
        except OSError:
            pass
    return ImageFont.load_default()


def montar_folha(nosso, referencias, largura, altura, colunas, saida, nome_da_folha):
    """Põe o nosso print e as referências na mesma medida, embaralhados, cada um com uma letra."""
    todos = [("nosso", nosso)] + [("regua", r) for r in referencias]
    random.shuffle(todos)
    linhas = (len(todos) + colunas - 1) // colunas
    margem, faixa = 24, 56
    folha = Image.new("RGB", (colunas * (largura + margem) + margem, linhas * (altura + faixa + margem) + margem), "white")
    desenho = ImageDraw.Draw(folha)
    letra_nossa = ""
    for i, (tipo, caminho) in enumerate(todos):
        letra = "ABCDEFGH"[i]
        imagem = Image.open(caminho).convert("RGB")
        # mesma largura para todos; corta pela altura da primeira tela, sem esticar
        imagem = imagem.resize((largura, round(imagem.height * largura / imagem.width)))
        imagem = imagem.crop((0, 0, largura, min(altura, imagem.height)))
        x = margem + (i % colunas) * (largura + margem)
        y = margem + (i // colunas) * (altura + faixa + margem)
        desenho.text((x, y + 8), letra, fill="black", font=fonte(36))
        folha.paste(imagem, (x, y + faixa))
        if tipo == "nosso":
            letra_nossa = letra
    folha.save(os.path.join(saida, nome_da_folha), quality=80)
    return letra_nossa


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    conferencia, saida = sys.argv[1], sys.argv[2]
    os.makedirs(saida, exist_ok=True)
    regua = sorted(os.listdir(PASTA_REGUA))
    gabarito = []

    # primeira tela no computador (o print com movimento reduzido do conferir.py é de celular; não serve aqui)
    nosso_pc = next((os.path.join(conferencia, n) for n in ("computador-01.jpg",)
                     if os.path.exists(os.path.join(conferencia, n))), None)
    if not nosso_pc:
        print(f"Não achei computador-01.jpg em {conferencia}. Rode o conferir.py antes.")
        sys.exit(1)
    refs_pc = [os.path.join(PASTA_REGUA, n) for n in regua if n.startswith("pc-") and n.endswith("-abertura.jpg")]
    gabarito.append(f"folha-computador.jpg: o nosso é a letra {montar_folha(nosso_pc, refs_pc, 720, 450, 3, saida, 'folha-computador.jpg')}")

    nosso_cel = os.path.join(conferencia, "celular-01.jpg")
    if os.path.exists(nosso_cel):
        refs_cel = [os.path.join(PASTA_REGUA, n) for n in regua if n.startswith("cel-")]
        gabarito.append(f"folha-celular.jpg: o nosso é a letra {montar_folha(nosso_cel, refs_cel, 300, 650, 5, saida, 'folha-celular.jpg')}")
    else:
        gabarito.append("folha-celular.jpg: não gerada (faltou celular-01.jpg)")

    if "--produto" in sys.argv:
        nosso_prod = sys.argv[sys.argv.index("--produto") + 1]
        refs_prod = [os.path.join(PASTA_REGUA, n) for n in ("pc-pizzaria-produto.jpg", "pc-cafe-materia.jpg")]
        gabarito.append(f"folha-produto.jpg: o nosso é a letra {montar_folha(nosso_prod, refs_prod, 720, 450, 3, saida, 'folha-produto.jpg')}")

    with open(os.path.join(saida, "gabarito.txt"), "w", encoding="utf-8") as arquivo:
        arquivo.write("\n".join(gabarito) + "\n")
    print("\n".join(gabarito))
    print(f"Folhas em {saida}. Mande só as folhas ao revisor, nunca o gabarito.")


if __name__ == "__main__":
    main()
