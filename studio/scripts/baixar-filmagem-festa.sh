#!/usr/bin/env bash
# Baixa e corta a filmagem da "Festa" (origem e licença: public/festa/LICENCAS.md). Os clipes NÃO vão para o Git: a
# licença dos bancos não permite redistribuir o arquivo. Uso: bash scripts/baixar-filmagem-festa.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA=public/festa/filmagem; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT; mkdir -p "$SAIDA"
CV=https://cdn.coverr.co/videos
curl -fsS -o "$TMP/luzes.mp4" "$CV/coverr-fingers-scrolling-on-a-smartphone-1562/1080p.mp4"
curl -fsS -o "$TMP/tela.mp4" "$CV/coverr-person-typing-on-a-smartphone-at-night-8907/1080p.mp4"
curl -fsS -o "$TMP/bandeiras.mp4" "$CV/coverr-hanging-out-at-a-concert-476/1080p.mp4"
curl -fsS -o "$TMP/lampadas.mp4" https://assets.mixkit.co/videos/341/341-1080.mp4
cortar() { # arquivo início duração x saída [filtro extra]
  ffmpeg -nostdin -v error -y -ss "$2" -t "$3" -i "$TMP/$1.mp4" -vf "crop=608:1080:$4:0,scale=1080:1920:flags=lanczos${6:-}" \
    -an -r 30 -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -movflags +faststart -g 15 "$SAIDA/$5.mp4"
}
cortar luzes 1 5.2 600 mao-luzes
cortar tela 5.2 4.2 500 mao-tela
cortar bandeiras 9 2.2 656 publico-bandeiras
cortar lampadas 0 2.4 656 lampadas-maos
cortar lampadas 2.15 4.3 656 lampadas ",setpts=1.6*PTS,minterpolate=fps=30:mi_mode=blend"
echo "Filmagem pronta em $SAIDA"
