#!/usr/bin/env bash
# FATIAR VÍDEO EM QUADROS · skill "site de outro mundo"
# Transforma o vídeo gerado (MP4) na sequência de imagens WEBP que o site desenha conforme a pessoa rola ou arrasta.
# Uso:  bash fatiar_video.sh entrada.mp4 site/quadros/heroi [quadros_por_segundo=24] [largura=1600]
# Gera também uma versão menor para celular em <pasta>-celular (largura 800).
set -euo pipefail
ENT="${1:?Informe o vídeo}"; SAI="${2:?Informe a pasta de saída}"; FPS="${3:-24}"; LARG="${4:-1600}"
command -v ffmpeg >/dev/null || { echo "Falta o ffmpeg (instale: brew install ffmpeg / winget install ffmpeg / apt install ffmpeg)"; exit 1; }
mkdir -p "$SAI" "${SAI}-celular"
ffmpeg -loglevel error -y -i "$ENT" -vf "fps=${FPS},scale=${LARG}:-2:flags=lanczos" -c:v libwebp -quality 78 -compression_level 5 "$SAI/q_%04d.webp"
ffmpeg -loglevel error -y -i "$ENT" -vf "fps=${FPS},scale=800:-2:flags=lanczos" -c:v libwebp -quality 72 -compression_level 5 "${SAI}-celular/q_%04d.webp"
N=$(ls "$SAI" | wc -l | tr -d ' ')
TAM=$(du -sh "$SAI" | cut -f1); TAMC=$(du -sh "${SAI}-celular" | cut -f1)
echo "Pronto: $N quadros em $SAI ($TAM) e na versão celular ($TAMC). No site use TOTAL_QUADROS = $N."
[ "$N" -gt 240 ] && echo "Atenção: mais de 240 quadros pesa. Baixe para 18 quadros por segundo ou encurte o vídeo." || true
