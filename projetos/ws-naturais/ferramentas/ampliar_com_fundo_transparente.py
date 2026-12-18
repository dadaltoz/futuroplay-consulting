#!/usr/bin/env python3
"""Amplia uma embalagem PNG de fundo transparente com o ampliar.py da skill, sem perder a transparência.
Uso: python ampliar_com_fundo_transparente.py entrada.png saida.png largura_final
1. Espalha a cor da borda para dentro da área transparente (para não aparecer halo branco ou cinza).
2. Amplia só a cor com o Real-ESRGAN (ampliar.py da skill).
3. Amplia a transparência à parte (Lanczos) e junta de novo."""
import sys, os, subprocess, tempfile
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

entrada, saida, largura = sys.argv[1], sys.argv[2], int(sys.argv[3])
SKILL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../skills/site-de-outro-mundo/skills/site-de-outro-mundo/scripts/ampliar.py')
im = Image.open(entrada).convert('RGBA')
cor = np.asarray(im).astype(np.float32)
alfa = cor[..., 3:4] / 255
# espalha a cor: média borrada da cor ponderada pela transparência, em vários raios
preenchida = cor[..., :3] * alfa
peso = alfa.copy()
acum_c, acum_p = preenchida.copy(), peso.copy()
for raio in (2, 6, 16, 40):
    bc = np.stack([gaussian_filter(preenchida[..., i], raio) for i in range(3)], -1)
    bp = gaussian_filter(peso[..., 0], raio)[..., None]
    falta = acum_p < 0.5
    acum_c = np.where(falta, bc, acum_c); acum_p = np.where(falta, bp, acum_p)
rgb = np.where(alfa > 0.99, cor[..., :3], acum_c / np.maximum(acum_p, 1e-4))
rgb = np.clip(rgb, 0, 255).astype(np.uint8)
with tempfile.TemporaryDirectory() as t:
    a, b = os.path.join(t, 'cor.png'), os.path.join(t, 'cor-grande.png')
    Image.fromarray(rgb).save(a)
    subprocess.run([sys.executable, '-I', SKILL, a, b, str(largura)], check=True)
    grande = Image.open(b).convert('RGB')
alfa_grande = im.getchannel('A').resize(grande.size, Image.LANCZOS)
grande.putalpha(alfa_grande)
grande.save(saida, optimize=True)
print(saida, grande.size)
