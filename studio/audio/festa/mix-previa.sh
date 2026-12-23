#!/usr/bin/env bash
# Mix da prévia da "Festa": voz com as pausas da direção + bateria CC0 (Felix Blume), abafada (do lado de fora) até 20,67 s (corte de "e curte a festa") e
# aberta depois + efeitos da tela (`efeitos.mjs`). Ganho fixo (sem loudnorm dinâmico, que murchava a virada). Uso: bash audio/festa/mix-previa.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
ffmpeg -nostdin -v error -y -i audio/festa/take/take-1-lucas-z.mp3 -filter_complex "[0]aresample=48000,aformat=channel_layouts=mono,asplit=5[a][b][c][d][e];[a]atrim=0:8.09,apad=pad_dur=0.3[a1];[b]atrim=8.09:12.47,asetpts=PTS-STARTPTS,apad=pad_dur=0.2[b1];[c]atrim=12.47:17.80,asetpts=PTS-STARTPTS,apad=pad_dur=0.5[c1];[d]atrim=17.80:20.94,asetpts=PTS-STARTPTS,apad=pad_dur=0.7[d1];[e]atrim=20.94:26.95,asetpts=PTS-STARTPTS,apad=pad_dur=1[e1];[a1][b1][c1][d1][e1]concat=n=5:v=0:a=1[o]" -map "[o]" "$T/voz.wav"
node audio/festa/efeitos.mjs "$T/efeitos.wav"
ffmpeg -nostdin -v error -y -ss 39.673 -t 29.65 -i audio/biblioteca/blume-batucada-valparaiso.mp3 -i "$T/voz.wav" -i "$T/efeitos.wav" -filter_complex "[0]aresample=48000,aformat=channel_layouts=stereo,asplit=2[x][y];[x]atrim=0:20.67,lowpass=f=260:p=2,lowpass=f=420,volume=0.55[f];[y]atrim=20.67:29.65,asetpts=PTS-STARTPTS,volume='if(lt(t,2.25),1.15,if(lt(t,2.85),1.15-(t-2.25)*1.0,0.55))':eval=frame,afade=t=out:st=7.98:d=1[d];[f][d]concat=n=2:v=0:a=1[t];[1]aformat=channel_layouts=stereo,volume=7.5dB,apad=whole_dur=29.65,asplit=2[v][s];[t][s]sidechaincompress=threshold=0.06:ratio=2.5:attack=15:release=220[td];[v][td][2]amix=inputs=3:normalize=0,alimiter=limit=0.84:level=false[o]" -map "[o]" -t 29.65 "$T/mix.wav"
I=$(ffmpeg -nostdin -i "$T/mix.wav" -af ebur128 -f null - 2>&1 | awk '/I:/{v=$2} END{print v}')
G=$(python3 -c "print(round(-14-($I),2))")
ffmpeg -nostdin -v error -y -i "$T/mix.wav" -af "volume=${G}dB,alimiter=limit=0.84:level=false" -c:a aac -b:a 192k public/festa/mix-previa.m4a
echo "mix: $I LUFS, ganho $G dB"
