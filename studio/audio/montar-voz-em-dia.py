#!/usr/bin/env python3
"""
Voz da "Sócio em dia" no tempo do vídeo (V1: a fala nunca é acelerada nem esticada; só o SILÊNCIO entre frases cresce).

Uso: python3 audio/montar-voz-em-dia.py
Entrada: audio/socio-em-dia/take/take-1-lucas-z.mp3 (Lucas Z, 27,17 s)
Saída:   public/audio/socio-em-dia/voz.wav (48 kHz mono 16 bits; fora do Git) e src/composicoes/socio-em-dia/legenda.json

PALAVRAS: início de cada palavra no take (s), do whisper small com DTW − 0,09 s (atraso medido contra a energia do áudio
nas 10 entradas de frase). PAUSAS: ponto do take no meio de um silêncio real e quantos quadros de silêncio entram ali
(o preenchimento é o próprio ruído de sala da pausa, espelhado; sem emenda audível).
"""
import json
import os
import subprocess

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAKE = os.path.join(RAIZ, 'audio/socio-em-dia/take/take-1-lucas-z.mp3')
SR, FPS, FIM = 48000, 30, 899

PAUSAS = [(9.30, 6), (13.52, 11), (14.88, 12), (19.24, 16), (22.0, 22)]
PALAVRAS = {
    'gancho': 'Sócio 0.03 atrasou 0.50 a 0.80 mensalidade. 0.90 Quem 2.12 da 2.25 sua 2.43 diretoria 2.63 vai 3.10 cobrar? 3.25',
    'dor': 'Cobrar 4.45 parceiro 4.98 é 5.45 o 5.52 pior 5.68 trabalho 6.15 da 6.31 diretoria. 6.49',
    'lembrete': 'O 7.52 lembrete 7.62 vai 8.10 sozinho 8.22 pro 8.63 sócio. 8.87',
    'vence': 'Atrasou, 9.76 a 10.50 carteirinha 10.62 vence 11.21 e 11.63 o 11.71 desconto 11.87 no 12.20 ingresso 12.35 pausa. 12.80',
    'volta': 'Pagou 13.80 no 14.15 Pix, 14.35 a 15.03 carteirinha 15.21 e 15.73 o 15.78 desconto 15.95 voltam 16.37 na 16.63 hora. 16.88',
    'sistema': 'Quem 17.70 cobra 18.04 é 18.33 o 18.40 sistema. 18.70 A 19.47 diretoria 19.67 continua 20.40 parceira 20.75 do 21.11 sócio. 21.36',
    'cta': 'Cadastre 22.22 sua 22.80 torcida 23.03 antes 23.62 da 23.80 temporada. 24.12 Você 24.96 só 25.20 paga 25.40 quando 25.78 estiver 26.08 no 26.35 ar. 26.54',
}


def no_video(t):
    return t + sum(q for em, q in PAUSAS if t > em) / FPS


def silencio(x, em, n):
    """n amostras feitas do ruído de sala em volta de `em` (±60 ms), ida e volta, sem salto"""
    meia = int(0.06 * SR)
    c = int(em * SR)
    trecho = x[c - meia:c + meia]
    ida = np.concatenate([trecho[meia:], trecho[::-1], trecho])
    volta = np.tile(np.concatenate([trecho, trecho[::-1]]), n // (2 * len(trecho)) + 2)[:n]
    f = min(480, n // 4)
    r = np.linspace(0, 1, f)
    volta[:f] = volta[:f] * r + ida[:f] * (1 - r)
    fim = x[c - f:c]
    volta[-f:] = volta[-f:] * (1 - r) + fim * r
    return volta


def main():
    cru = subprocess.run(['ffmpeg', '-v', 'error', '-i', TAKE, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(cru, dtype=np.float32).astype(np.float64)
    partes, a = [], 0
    for em, q in PAUSAS:
        c = int(em * SR)
        partes += [x[a:c], silencio(x, em, q * SR // FPS)]
        a = c
    y = np.concatenate(partes + [x[a:]])
    y = np.concatenate([y, np.zeros(max(0, FIM * SR // FPS - len(y)))])[:FIM * SR // FPS]
    destino = os.path.join(RAIZ, 'public/audio/socio-em-dia')
    os.makedirs(destino, exist_ok=True)
    # nível de prévia: −14 LUFS por ganho fixo e limitador (sem mudar tempo nem tom)
    p = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=y.astype(np.float32).tobytes(), capture_output=True)
    lufs = float(p.stderr.decode().split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'volume={-14 - lufs + 2.0:.2f}dB,alimiter=limit=0.80:level=disabled:latency=1', '-c:a', 'pcm_s16le', os.path.join(destino, 'voz.wav')], input=y.astype(np.float32).tobytes(), check=True)
    blocos = []
    for bloco, txt in PALAVRAS.items():
        t = txt.split()
        ps = [(t[i], no_video(float(t[i + 1]))) for i in range(0, len(t), 2)]
        blocos.append({'id': f'{bloco}-0', 'palavras': [
            {'text': w, 'startMs': round(s * 1000), 'endMs': round((ps[i + 1][1] if i + 1 < len(ps) else s + 0.4) * 1000)} for i, (w, s) in enumerate(ps)]})
        print(bloco, ' '.join(f'{w}@{round(s * FPS)}' for w, s in ps))
    with open(os.path.join(RAIZ, 'src/composicoes/socio-em-dia/legenda.json'), 'w') as f:
        json.dump(blocos, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print(f'voz.wav: {len(y) / SR:.2f} s, take a {lufs:.1f} LUFS')


main()
