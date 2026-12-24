#!/usr/bin/env bash
# Baixa e corta a filmagem da "Festa" (origem e licença: public/festa/LICENCAS.md). Os clipes NÃO vão para o Git: a
# licença dos bancos não permite redistribuir o arquivo. Uso: bash scripts/baixar-filmagem-festa.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA=public/festa/filmagem; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT; mkdir -p "$SAIDA"
CV=https://cdn.coverr.co/videos
curl -fsS -o "$TMP/celular.mp4" "$CV/coverr-scrolling-on-green-screen-iphone-2240/1080p.mp4"
curl -fsS -o "$TMP/pessoa.mp4" "$CV/coverr-the-silhouette-of-a-man-who-is-standing-in-a-tunnel-6498/1080p.mp4"
curl -fsS -o "$TMP/show.mp4" "$CV/coverr-cheering-crowd-1136/1080p.mp4"
curl -fsS -o "$TMP/bandeira.mp4" "$CV/coverr-hanging-out-at-a-concert-476/1080p.mp4"   # a bandeira que se vê pela porta e no fecho
# Um quadro da câmera = um quadro do vídeo (24/25 → 30 q/s, ~1,2x mais rápido): converter repetindo quadro dava tranco.
# A festa tem UMA luz: a mesma conversão quente que se vê pela porta (compor-porta-festa.py).
QUENTE="colorchannelmixer=rr=.375:rg=.657:rb=.066:gr=.139:gg=.649:gb=.047:br=.077:bg=.258:bb=.206,colorbalance=rs=.02:bs=-.02:rm=.06:gm=-.03:bm=-.06,curves=all='0/0 0.12/0.07 0.5/0.52 0.9/0.92 1/0.96'"
curl -fsS -o "$TMP/bandeirao.mp4" "https://assets.mixkit.co/videos/42080/42080-1080.mp4"   # bandeira num mastro, contra o céu: vira silhueta
# um de cada vez: cada um já usa os 4 núcleos
python3 scripts/compor-porta-festa.py porta "$TMP/pessoa.mp4" "$TMP/bandeira.mp4" "$SAIDA/homem-na-porta.mp4" 122 - "$TMP/bandeirao.mp4"
python3 scripts/compor-porta-festa.py travessia "$TMP/pessoa.mp4" "$TMP/show.mp4" "$SAIDA/travessia.mp4" 106 "$TMP/bandeira.mp4" "$TMP/bandeirao.mp4"
# a conversa do grupo (inventada) na mão filmada
node campanhas/2026-12-23-festa/captura/grupo.mjs
python3 scripts/compor-celular-festa.py "$TMP/celular.mp4" "$TMP/bandeira.mp4" "$SAIDA/mao-grupo.mp4" 91
# fecho: vai e volta entre os quadros 135 e 274 (a bandeira balança; ninguém nota a volta)
ffmpeg -nostdin -v error -y -i "$TMP/bandeira.mp4" -filter_complex "[0:v]trim=start_frame=135:end_frame=275,crop=608:1080:900:0,scale=1080:1920:flags=lanczos,$QUENTE,gblur=sigma=3,split[a][b];[b]reverse[c];[a][c]concat=n=2,setpts=N/30/TB" \
  -frames:v 218 -an -r 30 -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -movflags +faststart -g 15 "$SAIDA/show-fundo.mp4" &
wait
# o fundo das telas é a própria porta, sem o homem, bem desfocada
ffmpeg -nostdin -v error -y -i "$SAIDA/travessia.mp4" -vf "select='eq(n,1)',scale=1296:-1,crop=1080:1920:108:150,gblur=sigma=16,eq=gamma=1.2,colorchannelmixer=rr=1.08:gg=.86:bb=.66,noise=alls=3:allf=t" -frames:v 1 -q:v 1 public/festa/fundo-telas.jpg
echo "Filmagem pronta em $SAIDA"
