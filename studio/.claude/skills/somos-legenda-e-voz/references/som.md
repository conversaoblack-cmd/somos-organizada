# Som: ducking, master, SFX e licença

Leis: V1 (voz primeiro) e V3 (música com licença). Ferramentas: `audio/montar-trilha.mjs` (mix), `audio/montar-batucada.mjs`
(bateria gravada), `audio/gerar-sfx.mjs` (efeitos sintetizados), `scripts/qc.mjs` (medida no MP4).

## Níveis

| Camada | Ponto de partida | Regra |
|---|---|---|
| Voz | referência (0 dB relativo), já tratada no `alinhar-take` (passa-alta 80 Hz, EQ, compressão 3:1) | nunca mudar velocidade (V1) |
| Trilha / batucada | −8 a −14 dB no `mix.json` (`trilha.ganhoDb`) | abaixa sob a voz |
| Ducking | `profundidadeDb` −12 (padrão do script); −14 a −16 na frase do dinheiro e no convite final | **voz ≥ 8 dB acima da música em toda fala** |
| SFX | −12 a −17 dB em relação à voz | só em ação real |

`ducking` no `mix.json`: `ataqueMs` 80, `preRolagemMs` 120 (a música começa a descer antes da primeira sílaba),
`releaseMs` 350, `vaoMinimoS` 0,7 (vão menor que isso continua abaixado: a música não "bombeia" entre frases);
`regioes` para mudar a profundidade num trecho (ex.: abertura só com batucada, sem voz).
Quando as falas ficam a menos de 0,7 s umas das outras, o ducking junta tudo num bloco só e `regioes` (lida no início do
bloco) não muda nada no meio. Aí o arco vai em `trilha.automacao`: pontos `{frame, db}`, interpolados em dB e somados ao
ducking (exemplo: `audio/socios/mix.json`).

## Margem voz × música (≥ 8 dB por fala)

O `montar-trilha` mede e imprime a margem de cada fala (voz × trilha e voz × trilha + SFX, loudness integrado no intervalo
da fala, antes do master) e grava em `mix-resultado.json`. Com `"margemMinimaDb": 8` no `mix.json` (toda peça nova), fala
abaixo disso reprova. Confira também janela a janela (400 ms) onde a palavra soa: a média da fala esconde ponta de palavra
afogada. O jeito manual, se precisar:
1. Loudness da voz no intervalo da fala (`tempos.json`: `inicioMs`–`fimMs`), por exemplo
   `ffmpeg -ss <ini> -to <fim> -i public/audio/<peca>/voz.wav -af ebur128 -f null -` (valor integrado do trecho).
2. Loudness da trilha **no mesmo trecho e já abaixada**: exporte a trilha sem voz com o mesmo ducking (um `mix-*.json` com a
   voz zerada, se o script permitir; senão, meça a trilha crua e some a profundidade do ducking: aproximação).
3. Margem = voz − música. Menos de 8 dB em qualquer fala: aprofunde o ducking só naquela região ou baixe a trilha. Não suba a voz
   isolada (muda o master).


## Master

- Alvo: **−14 LUFS integrado (±1)** e **true peak ≤ −1 dBTP**. O `montar-trilha` normaliza e limita a 192 kHz (a 48 kHz o
  limitador deixa passar pico).
- Medir no **MP4 entregue**, não no WAV: `node scripts/qc.mjs <video.mp4> <saida> --dur <s> --formato vertical`. O AAC pode
  devolver picos mais altos que o WAV; se o MP4 passar de −1 dBTP, refaça o master com teto −1,5 (ou −2) e renderize de novo.
- Nada de compressão extra no master além do limitador: a dinâmica da voz já foi tratada.

## SFX

- Só em **ação real** que a imagem mostra: toque no botão, QR lido (LIBERADO/BARRADO), dinheiro entrando no caixa, virada de
  capítulo (abertura, virada, fechamento). Um SFX por evento com significado.
- Nunca em cima da palavra-chave da fala (mascara a voz): desloque para o vão ou baixe 6 dB ali.
- Whoosh de transição centrado no corte (começa um pouco antes); impacto no clímax, não em toda cena.
- SFX do estúdio são sintetizados (`gerar-sfx.mjs`); de terceiros, só com licença lida.

## Licença (V3)

- Toda trilha, batucada e SFX com linha em `audio/LICENCAS.md` **antes** do render de entrega: arquivo, origem (link),
  licença com versão, uso comercial, atribuição, quem leu e quando, peças.
- Aceitos: autoral do estúdio, CC0, domínio público. CC-BY só com crédito previsto no post; NC, ND, SA: fora.
- Percussão de torcida é bem-vinda (V3); **cântico ou gravação de torcida real: proibido**; nada que lembre a bateria de
  uma torcida existente.
- Voz: plano da ElevenLabs com uso comercial (pendente do dono).

## Conferência final por transcrição

Transcreva o **mix final** (não só a voz) com o whisper e compare com os `texto` das falas: toda fala tem de sair
inteligível com a música por baixo. Diferença que muda o sentido (número, nome, "subsede") = ajustar mix ou regravar a frase.
Diferença só de grafia (número por extenso × algarismo) é aceitável.
