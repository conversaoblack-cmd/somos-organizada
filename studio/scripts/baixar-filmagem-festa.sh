#!/usr/bin/env bash
# Baixa e corta a filmagem da "Festa" (origem e licença: public/festa/LICENCAS.md). Os clipes NÃO vão para o Git: a
# licença dos bancos não permite redistribuir o arquivo. Uso: bash scripts/baixar-filmagem-festa.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA=public/festa/filmagem; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT; mkdir -p "$SAIDA"
CV=https://cdn.coverr.co/videos
curl -fsS -o "$TMP/luzes.mp4" "$CV/coverr-fingers-scrolling-on-a-smartphone-1562/1080p.mp4"
curl -fsS -o "$TMP/tela.mp4" "$CV/coverr-person-typing-on-a-smartphone-at-night-8907/1080p.mp4"
curl -fsS -o "$TMP/pessoa.mp4" "$CV/coverr-the-silhouette-of-a-man-who-is-standing-in-a-tunnel-6498/1080p.mp4"
curl -fsS -o "$TMP/bracos.mp4" "$CV/coverr-cheering-crowd-1136/1080p.mp4"
curl -fsS -o "$TMP/show.mp4" "$CV/coverr-live-music-concert-5249/1080p.mp4"
curl -fsS -o "$TMP/chegando.mp4" https://assets.mixkit.co/videos/4186/4186-1080.mp4
# Um quadro da câmera = um quadro do vídeo (24/25 → 30 q/s, ~1,2x mais rápido): converter repetindo quadro dava tranco.
cortar() { # arquivo início(s) quadros x saída
  ffmpeg -nostdin -v error -y -ss "$2" -i "$TMP/$1.mp4" -vf "crop=608:1080:$4:0,scale=1080:1920:flags=lanczos,setpts=N/30/TB" \
    -frames:v "$3" -an -r 30 -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -movflags +faststart -g 15 "$SAIDA/$5.mp4"
}
python3 scripts/compor-porta-festa.py "$TMP/pessoa.mp4" "$TMP/show.mp4" "$SAIDA/homem-na-porta.mp4" 122 &
cortar luzes 1 155 600 mao-luzes &
cortar tela 5.2 115 500 mao-tela &
cortar chegando 0.2 55 1060 chegando-na-festa &
wait
cortar bracos 4.65 75 656 bracos-pra-cima &
cortar show 0.3 205 656 show-fundo &
wait
echo "Filmagem pronta em $SAIDA"
