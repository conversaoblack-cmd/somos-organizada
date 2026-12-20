# fx-gate e render (procedimento com comandos)

Complementa as seções 4 e 6 do `SKILL.md`. Tudo roda dentro de `studio/` com o CLI do Remotion e o ffmpeg do estúdio;
nenhum script de terceiros. Saídas em `out/` (fora do Git) ou na pasta da campanha (`campanhas/<pasta>/04-portao-visual/`).

"Não deu erro" não prova nada: um efeito só conta quando muda os pixels que deveria mudar, e só fica quando melhora o
quadro de um jeito que a mesa percebe.

## 0. Preparar a composição para o gate

- A composição recebe `fx` nas props (`{dof, bloom, vinheta, grao}`), tudo no valor do plano por padrão.
- Cada efeito escreve `[FX] <nome> ativo` no primeiro uso real (ver `pos-processamento.md`).
- Escolha **um quadro por plano onde o efeito tem o que fazer** (refletor em quadro para bloom, foco separado para DOF)
  e anote em `campanhas/<pasta>/04-portao-visual/fx-gate.md`.

## 1. Versões únicas

```bash
npm ls remotion @remotion/three @remotion/media three @react-three/fiber postprocessing @react-three/postprocessing
```

Passa quando há **uma** cópia de cada e todas as `@remotion/*` = versão do `remotion` (4.0.535 hoje). Cópia aninhada
(`node_modules/@react-three/postprocessing/node_modules/postprocessing`) reprova: o composer descarta efeitos em silêncio.

## 2. Liga/desliga por efeito (stills)

```bash
Q=300   # quadro do plano
npx remotion still <Id> out/gate/q${Q}-tudo.png --frame=$Q
npx remotion still <Id> out/gate/q${Q}-sem-bloom.png --frame=$Q --props='{"fx":{"bloom":false}}'
# repita para dof, vinheta, grao
ffmpeg -hide_banner -i out/gate/q${Q}-tudo.png -i out/gate/q${Q}-sem-bloom.png -lavfi psnr -f null - 2>&1 | grep PSNR
```

Leitura (pontos de partida):

- PSNR `inf` ou ≥ 60 dB entre ligado e desligado: o efeito **não está rodando** (ou não tem o que fazer nesse quadro).
  Pare e descubra antes de seguir.
- Muda os pixels mas, lado a lado e em recorte 200%, ninguém sabe dizer o que melhorou: **tire o efeito** (custa render).
- Tempo de cada still (o CLI mostra): anote ligado e desligado. É o custo real do efeito naquele plano.
- Log: o still ligado mostra `[FX] <nome> ativo`; o desligado não. Se não aparecer, rode de novo com `--log=verbose`.

Monte uma folha lado a lado para a mesa, com o mesmo enquadramento:

```bash
ffmpeg -hide_banner -i out/gate/q${Q}-tudo.png -i out/gate/q${Q}-sem-bloom.png -filter_complex "[0][1]hstack,scale=1080:-1" out/gate/q${Q}-bloom-ab.png
```

## 3. Tira de quadros seguidos (cintilação)

Still isolado esconde o que pisca. Por plano, ~10 quadros seguidos no trecho de maior movimento:

```bash
npx remotion render <Id> out/gate/tira-q300 --sequence --image-format=png --frames=300-309
ffmpeg -hide_banner -pattern_type glob -i 'out/gate/tira-q300/*.png' -vf "scale=270:-1,tile=5x2" out/gate/tira-q300.png
# variação quadro a quadro (pico isolado = algo piscou)
ffmpeg -hide_banner -pattern_type glob -i 'out/gate/tira-q300/*.png' \
  -vf "tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG" -f null - 2>&1 | grep YAVG
```

- Movimento suave dá números suaves; um valor fora da curva aponta o quadro que piscou. Recorte a região e olhe a 200%.
- Procure: halo de refletor que respira sem motivo, aresta do celular cintilando, moiré nas fileiras distantes de
  placas, grão "fervendo" em bloco, borda do aparelho com franja (canvas transparente).
- Para cintilação em área pequena, recorte antes de medir (`crop=w:h:x:y,` no começo do `-vf`).

## 4. Primeiros quadros e concorrência

- O primeiro quadro que cada aba do Chrome desenha pode sair diferente dos seguintes (sombra, textura, pós ainda
  inicializando). A entrega já usa `concurrency 1` (`remotion.config.ts`); confira mesmo assim que o quadro 0 combina com
  o 1 (PSNR do par como o dos pares seguintes).
- Rascunho com `--concurrency=4`: o início de cada lote de cada aba é suspeito; não julgue cintilação em rascunho.
- Trecho renderizado sozinho: comece 2 quadros antes e descarte esses 2 (ver "Emenda").

## 5. Cor da tela

Ver `materiais-e-tela.md` ("Como conferir"). Feito no still do plano com o pós que ele terá na peça.

## 6. Recompressão como o Instagram

A plataforma recomprime tudo e não publica os parâmetros. A simulação abaixo é **aproximação** (taxa baixa de H.264);
a prova de verdade é um upload privado de teste (decisão do dono).

```bash
ffmpeg -hide_banner -i render.mp4 -c:v libx264 -preset veryfast -crf 28 -maxrate 3.5M -bufsize 7M \
  -pix_fmt yuv420p -c:a aac -b:a 128k out/gate/ig-simulado.mp4
ffmpeg -hide_banner -ss <segundos> -i out/gate/ig-simulado.mp4 -frames:v 1 out/gate/ig-<segundos>.png
```

Olhe nos quadros escuros e de movimento:

- **faixas** (degraus) no degradê do `#070A12` e no halo dos refletores → grão leve pode ajudar (único motivo para ligar);
- **lama**: grão, névoa e partículas viram blocos → baixar ou tirar;
- texto do app e legenda continuam nítidos (H3, H5);
- preto não virou cinza nem verde-escuro.

## 7. Render de entrega

- Flags vêm do `remotion.config.ts` (não repita nem contradiga na linha de comando): Chromium da nuvem quando existe,
  `concurrency 1`, codificação não paralela, `angle` no Mac / `swangle` na nuvem, intermediário PNG, H.264 `yuv420p`,
  10 Mbit/s, `bt709`.
- Comando e QC: `docs/instalacao.md` (`npx remotion render …` e `node scripts/qc.mjs …`); determinismo:
  `node scripts/testar-render.mjs` depois de qualquer mudança no pós.
- Supersample (`--scale=2` + redução) multiplica o custo por ~4: só no Mac, só se a borda do aparelho ou das placas
  mostrar degrau no render 1×, decidido por peça.

### Custo

| Medida (nuvem, 15–16/10/2026) | Valor |
|---|---|
| 3D simples por quadro | ~0,4 s |
| still 3D | ~6 s |
| peça de 45 s com 3D e vídeo na textura | ~40 min |

O pós soma por quadro do plano em que está ligado. Some antes de começar: (quadros do plano) × (tempo do still com pós
− sem pós). Se a peça passar de ~1 h na nuvem, corte efeitos, use meia resolução no DOF/bloom ou deixe o plano caro
para o render no Mac.

### Emenda quando a mudança é local

Vale só quando a mudança **não altera nenhum quadro fora do trecho** (mudou componente compartilhado = render inteiro).

```bash
A=600; B=779          # trecho que mudou (quadros, inclusive)
npx remotion render <Id> out/trecho.mp4 --frames=$((A-2))-$B --muted
ffmpeg -hide_banner -i render-anterior.mp4 -i out/trecho.mp4 -filter_complex \
 "[0:v]split[x][y];[x]trim=end_frame=$A,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=2,setpts=PTS-STARTPTS[b];\
  [y]trim=start_frame=$((B+1)),setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0[v]" \
 -map "[v]" -map 0:a -c:v libx264 -b:v 10M -pix_fmt yuv420p \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy render-emendado.mp4
```

- Os 2 quadros a mais no começo do trecho absorvem o "primeiro quadro da aba".
- O vídeo é reencodado uma vez inteiro (sem emenda de fluxo comprimido, que solta quadros fora de ordem); o áudio é o da
  mix inteira, copiado do render anterior (ou montado de novo pelo `montar-trilha.mjs`).
- Confira: quadros fora do trecho contra o render anterior com PSNR alto (~50 dB, só a perda da reencodagem); quadros
  dentro do trecho com a mudança; duração e QC (`scripts/qc.mjs`) iguais.

## 8. Relatório do gate

Em `campanhas/<pasta>/04-portao-visual/fx-gate.md`, uma tabela por plano: versões (ok/falha), cada efeito (PSNR
ligado×desligado, log, tempo do still, fica/sai e por quê), tira (sem cintilação / quadro e região), cor da tela (Δ
medido), recompressão (faixas/lama/ok). Só depois disso o render longo começa.
