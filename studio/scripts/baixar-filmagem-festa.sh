#!/usr/bin/env bash
# Baixa e corta a filmagem da "Festa" (origem e licença: public/festa/LICENCAS.md). Os clipes NÃO vão para o Git: a
# licença dos bancos não permite redistribuir o arquivo. Uso: bash scripts/baixar-filmagem-festa.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA=public/festa/filmagem; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT; mkdir -p "$SAIDA"
CV=https://cdn.coverr.co/videos
curl -fsS -o "$TMP/mao.mp4" "$CV/coverr-typing-on-a-smartphone-4065/1080p.mp4"
curl -fsS -o "$TMP/pessoa.mp4" "$CV/coverr-the-silhouette-of-a-man-who-is-standing-in-a-tunnel-6498/1080p.mp4"
curl -fsS -o "$TMP/show.mp4" "$CV/coverr-live-music-concert-5249/1080p.mp4"
# Um quadro da câmera = um quadro do vídeo (24/25 → 30 q/s, ~1,2x mais rápido): converter repetindo quadro dava tranco.
# A festa tem UMA luz: a mesma conversão quente que se vê pela porta (compor-porta-festa.py).
QUENTE="colorchannelmixer=rr=.375:rg=.657:rb=.066:gr=.139:gg=.649:gb=.047:br=.077:bg=.258:bb=.206,colorbalance=rs=.02:bs=-.02:rm=.06:gm=-.03:bm=-.06,curves=all='0/0 0.12/0.07 0.5/0.52 0.9/0.92 1/0.96'"
cortar() { # arquivo início(s) quadros x saída [filtro]
  ffmpeg -nostdin -v error -y -ss "$2" -i "$TMP/$1.mp4" -vf "crop=608:1080:$4:0,scale=1080:1920:flags=lanczos,setpts=N/30/TB${6:+,$6}" \
    -frames:v "$3" -an -r 30 -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -movflags +faststart -g 15 "$SAIDA/$5.mp4"
}
python3 scripts/compor-porta-festa.py porta "$TMP/pessoa.mp4" "$TMP/show.mp4" "$SAIDA/homem-na-porta.mp4" 122 &
python3 scripts/compor-porta-festa.py travessia "$TMP/pessoa.mp4" "$TMP/show.mp4" "$SAIDA/travessia.mp4" 106 &
(python3 scripts/compor-porta-festa.py grade "$TMP/mao.mp4" "$TMP/show.mp4" "$SAIDA/mao-grade.mp4" 91) &
wait
cortar show 0.3 218 656 show-fundo "$QUENTE,gblur=sigma=6" &
wait
# o fundo das telas é a própria porta, sem o homem, bem desfocada
ffmpeg -nostdin -v error -y -i "$SAIDA/travessia.mp4" -vf "select='eq(n,27)',gblur=sigma=26" -frames:v 1 -q:v 3 public/festa/fundo-telas.jpg
echo "Filmagem pronta em $SAIDA"
