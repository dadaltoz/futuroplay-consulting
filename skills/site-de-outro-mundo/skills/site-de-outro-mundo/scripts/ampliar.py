#!/usr/bin/env python3
"""
AMPLIAR FOTO SEM CRÉDITO · skill "site de outro mundo" (pedido do Lucas, 18/12/2026)
Amplia uma foto com IA rodando aqui mesmo (Real-ESRGAN x4plus, modelo de fotos, em ONNX), sem gastar
crédito do Nim. Use quando a foto do ChatGPT ou do cliente vier pequena (ex.: 1.672 px) e o crédito do
SeedVR2 acabou. O SeedVR2 do Nim inventa um pouco mais de detalhe; este é mais fiel e de graça.

Uso:  python ampliar.py foto.jpg saida.jpg [largura_final=3344]
      O modelo amplia 4x em pedaços (para caber na memória) e depois a foto é reduzida até a largura final.
Precisa: pip install onnxruntime pillow numpy  e o arquivo do modelo, baixado uma vez:
      https://huggingface.co/julienkay/Real-ESRGAN-onnx/resolve/main/onnx/RealESRGAN_x4plus.onnx
      (salve ao lado deste script, ou aponte a variável de ambiente MODELO_AMPLIAR para ele)
Confira depois: a cor média não pode mudar e, a 200%, o veio, o rótulo e as letras não podem ter mudado.
"""
import os, sys, time
import numpy as np
from PIL import Image
try:
    import onnxruntime as ort
except ImportError:
    sys.exit("Falta o onnxruntime:  pip install onnxruntime")

PEDACO, SOBRA = 192, 16          # pedaço de 192 px com 16 px de sobra em cada lado, para não aparecer emenda

def ampliar(caminho, saida, largura_final=3344):
    modelo = os.environ.get('MODELO_AMPLIAR') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'RealESRGAN_x4plus.onnx')
    if not os.path.exists(modelo): sys.exit(f"Falta o modelo em {modelo}. Veja o topo deste arquivo.")
    sessao = ort.InferenceSession(modelo, providers=['CPUExecutionProvider'])
    im = np.asarray(Image.open(caminho).convert('RGB')).astype(np.float32) / 255
    H, W, _ = im.shape
    out = np.zeros((H * 4, W * 4, 3), np.float32)
    inicio = time.time(); total = ((H + PEDACO - 1) // PEDACO) * ((W + PEDACO - 1) // PEDACO); feito = 0
    for y in range(0, H, PEDACO):
        for x in range(0, W, PEDACO):
            y0, x0 = max(0, y - SOBRA), max(0, x - SOBRA)
            y1, x1 = min(H, y + PEDACO + SOBRA), min(W, x + PEDACO + SOBRA)
            entrada = im[y0:y1, x0:x1].transpose(2, 0, 1)[None]
            r = sessao.run(None, {sessao.get_inputs()[0].name: entrada})[0][0].transpose(1, 2, 0)
            # recorta a sobra e cola no lugar
            cy, cx = (y - y0) * 4, (x - x0) * 4
            h, w = min(PEDACO, H - y) * 4, min(PEDACO, W - x) * 4
            out[y * 4:y * 4 + h, x * 4:x * 4 + w] = r[cy:cy + h, cx:cx + w]
            feito += 1
            print(f"\r  {feito}/{total} pedaços", end='', flush=True)
    print(f"  ({time.time() - inicio:.0f} s)")
    grande = Image.fromarray((np.clip(out, 0, 1) * 255).round().astype(np.uint8))
    if largura_final and largura_final < grande.width:
        grande = grande.resize((largura_final, round(grande.height * largura_final / grande.width)), Image.LANCZOS)
    grande.save(saida, quality=93)
    a = np.asarray(Image.open(caminho).convert('RGB')).reshape(-1, 3).mean(0)
    b = np.asarray(grande).reshape(-1, 3).mean(0)
    print(f"  {os.path.basename(saida)}: {W}x{H} -> {grande.width}x{grande.height} · cor média antes {a.round(1)} depois {b.round(1)}")

if __name__ == '__main__':
    if len(sys.argv) < 3: sys.exit(__doc__)
    ampliar(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 3344)
