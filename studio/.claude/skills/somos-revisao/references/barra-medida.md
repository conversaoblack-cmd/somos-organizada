# Barra medida: limite, como medir e o que anotar

Cada item tem **limite** (passa ou não passa), **como medir** com as ferramentas do estúdio ou o ffmpeg, e **o que
anotar** em `campanhas/<peça>/revisao/rodada-N/barra.md`. Um número que ninguém mediu não existe: "deve estar ok" é
FALHA. Os itens marcados como **faixa de trabalho** são números iniciais do estúdio (não vieram do dono); se o dono
mudar, muda aqui.

Convenções: `V` = o MP4 da rodada (1080×1920, 30 fps). Quadro `n` = `round(t × 30)`. `R` = pasta da rodada
(`campanhas/<peça>/revisao/rodada-N`). Rode tudo de dentro de `studio/`. A cor de sobreposição das medições é o
verde-limão `0xC6FF00` (a mesma do `evidencias.mjs`: fora da paleta de propósito).

## Preparação (uma vez por rodada)

```bash
node scripts/qc.mjs V R/qc.json --dur <segundos>
node scripts/evidencias.mjs V R/evidencias                 # quadros a cada 0,5 s, folha, folha-zona, onda
ffmpeg -hide_banner -nostats -i V -vf "scdet=threshold=10" -f null - 2>&1 | grep -o "lavfi.scd.time: [0-9.]*" > R/cortes.txt
```

Quadro nativo de um instante (para medir em pixels, nunca na folha reduzida):

```bash
ffmpeg -v error -y -i V -vf "select='eq(n\,N)'" -fps_mode passthrough -frames:v 1 R/q/fN.png
```

Janela densa em volta de um corte (3 quadros antes, 3 depois):

```bash
ffmpeg -v error -y -i V -vf "select='between(n\,N-3\,N+3)'" -fps_mode passthrough R/q/corteN_%02d.png
```

## B1 · QC técnico (já no `qc.mjs`)

- **Limite:** `qc.json` com **zero problemas** (não basta "sem crítica"): 1080×1920, 30 fps, h264, yuv420p, tag bt709,
  duração ± 0,1 s, áudio presente e não mudo, deriva ≤ 0,1 s.
- **Anotar:** nota do QC e a lista `problemas` (vazia).

## B2 · Quadros parados > 0,6 s

O `qc.mjs` só acusa parado ≥ 1 s. A barra é mais dura:

```bash
ffmpeg -hide_banner -nostats -i V -map 0:v -vf "freezedetect=n=-60dB:d=0.6" -f null - 2>&1 | grep -E "freeze_(start|end)"
```

- **Limite:** nenhum trecho parado > 0,6 s, com duas exceções: o pouso do fechamento (0,6–1,4 s) e um respiro
  desenhado antes de uma revelação, declarado no briefing, ≤ 1,5 s e com algo vivo no quadro. Soma de tudo o que é
  parado ≤ 1 s a cada 30 s de peça.
- **Anotar:** cada trecho (início–fim) e a exceção que o cobre, se houver.

## B3 · Herói ocupa 60–85% (e o recorte do produto, 80–90% da largura útil)

Pegue o quadro nativo no meio de cada plano (os cortes estão em `R/cortes.txt`) e ponha uma grade de 10%:

```bash
ffmpeg -v error -y -i R/q/fN.png -vf "drawgrid=w=iw/10:h=ih/10:t=2:c=0xC6FF00@0.7" R/q/fN-grade.png
```

- **Limite:** o herói do plano (o que o plano existe para mostrar) ocupa 60–85% do quadro na sua dimensão dominante
  (largura para recorte de tela, altura para aparelho em pé). Quando o herói é uma tela do produto vale o H3: largura
  do recorte entre 80% e 90% da largura útil da zona essencial na altura em que ele está (acima de y 840 a zona tem
  840 px: 672–756 px; abaixo, 660 px: 528–594 px). Plano aberto de situação < 1 s seguido de aproximação: isento.
- **Como medir com número:** conte as células da grade ou, para o recorte, meça a caixa do recorte em pixels no quadro
  nativo (o Read abre o PNG; se precisar, recorte com `crop=w:h:x:y` para conferir a borda).
- **Anotar:** plano, quadro, herói em uma palavra, porcentagem medida.

## B4 · Texto do app ≥ 40 px

"40 px" é o corpo da letra no quadro final. Na prática mede-se a **altura da maiúscula**, que nas fontes de interface
fica em torno de 0,7 do corpo: **maiúscula ≥ 28 px** no quadro 1080×1920. Texto de cena (título, número) segue o teste
de leitura da `motion-review`: corpo ≥ 44 px (maiúscula ≥ 31 px).

```bash
# recorte da linha mais miúda que o espectador PRECISA ler, ampliado 4× com grade de 10 px do original
ffmpeg -v error -y -i R/q/fN.png -vf "crop=W:H:X:Y,scale=iw*4:ih*4:flags=neighbor,drawgrid=w=40:h=40:t=1:c=0xC6FF00@0.6" R/q/fN-texto.png
```

- **Limite:** toda linha do app que a narração ou a peça pede para ler tem maiúscula ≥ 28 px e fica na tela pelo
  orçamento de leitura (palavras × 0,3 s + 0,5 s). Texto que não precisa ser lido pode ser menor, mas não pode parecer
  que precisa (fica fora de foco ou cortado pela borda de propósito, nunca "quase legível").
- **Anotar:** a linha, o quadro, a altura medida da maiúscula, o tempo em tela.

## B5 · Legenda: ≤ 3 palavras, limpa, parada no lugar e sincronizada (± 2 quadros)

1. **Palavras por bloco** (o bloco é o que está na tela ao mesmo tempo):

   ```bash
   node -e "const L=require('./src/composicoes/<peça>/legenda.json');for(const b of L){const n=b.palavras.length;if(n>3)console.log(b.id,n,b.palavras.map(p=>p.text).join(' '))}"
   ```
   Limite: nenhuma linha impressa.
2. **Sem caixa, uma cor de destaque, posição constante:** em 6 quadros nativos com legenda (início, meio e fim),
   recorte a faixa da legenda. Limite: nenhum fundo ou caixa atrás das letras; no máximo uma cor de destaque além do
   branco; a linha de base varia ≤ 4 px entre os quadros; a legenda fica dentro da zona essencial.
3. **Origem do tempo:** o `audio/alinhar-take.mjs` distribui as palavras dentro da fala **pelo tamanho de cada uma**
   (estimativa). Estimativa não é sincronia: o tempo só passa se a medida abaixo confirmar.
4. **Começo de cada frase × voz real:** o início de cada fala depois de um silêncio é exato no `voz.wav`:

   ```bash
   ffmpeg -hide_banner -nostats -i public/audio/<peça>/voz.wav -af "silencedetect=n=-35dB:d=0.12" -f null - 2>&1 | grep silence_end
   ```
   Limite: o `startMs` da primeira palavra de cada bloco que começa depois de pausa fica a ≤ 2 quadros (66 ms) do
   `silence_end` correspondente.
5. **Palavras de dentro da frase:** transcreva o `voz.wav` com o whisper do estúdio, por palavra e com tempos por
   alinhamento de atenção (`whisper-cli -ml 1 -sow` e a opção de DTW da versão instalada; confira em `--help`; saída
   JSON completa). Compare cada palavra com o `legenda.json`. Limite: ≥ 90% das palavras a ≤ 2 quadros e nenhuma
   palavra-chave (a destacada) fora disso. É uma medida aproximada (o whisper erra tempo dentro da frase): uma diferença
   grande é pista para olhar a janela densa, não sentença sozinha.
6. **Exibição no render:** para 5 palavras sorteadas (inclua as destacadas), extraia os quadros `n−3 … n+2` em volta do
   `startMs`. Limite: a palavra aparece entre 0 e 2 quadros antes de ser falada, nunca depois.

- **Anotar:** contagem de blocos > 3 (zero), a tabela frase × silêncio, a porcentagem do item 5, os quadros do item 6.

## B6 · Zona segura

- **Limite:** em `R/evidencias/folha-zona.png`, nenhum texto essencial (legenda, título, número, botão do CTA) fora do
  contorno. Caso na borda: confirme no quadro nativo com as coordenadas de `src/formatos.json` (9:16: y 270–1250;
  acima de y 840, x 120–960; abaixo, x 120–780).
- **Anotar:** zero ocorrências, ou cada uma com quadro e coordenada.

## B7 · Troca de plano, transições e fechamento

Com `R/cortes.txt` calcule a duração de cada plano.

- **Limites (faixa de trabalho):** nenhum plano < 1,0 s fora de uma sequência rítmica declarada no briefing; nenhum
  enquadramento sem mudança (corte, câmera ou informação nova) por mais de ~3,5 s; transições de capítulo (as que usam
  a arquitetura da marca) ≤ 3 na peça e de no máximo 2 tipos; o fechamento ocupa ≤ 25% da peça e pousa 0,6–1,4 s.
- **Janela densa em cada corte e transição:** nenhum quadro com texto sobre texto, dois estados misturados, quadro vazio
  ou objeto que "pula" (aparece ou some em 1 quadro sem motivo).
- **Anotar:** a lista de planos com duração, o número de transições de capítulo e os achados das janelas densas.

## B8 · Loudness

- **Limite:** integrado −14 LUFS ± 1 e true peak ≤ −1 dBTP (do `qc.json`). Peça enérgica: faixa de loudness (LRA)
  ≥ 3 LU (abaixo disso soa como parede; é aviso, não reprovação).
- **Anotar:** os três números.

## B9 · Voz ≥ 8 dB acima da música

O `audio/montar-trilha.mjs` soma a voz com ganho 1, abaixa a trilha por automação e normaliza o total. Não há arquivo
só da música com o mesmo ganho do master, então ela é obtida por subtração (aproximada: o limitador deixa um resíduo
pequeno). O ganho de normalização `G` está em `audio/<peça>/mix-resultado.json` (última tentativa).

```bash
# voz no nível em que ela está no master
ffmpeg -v error -y -i public/audio/<peça>/voz.wav -af "volume=GdB" R/voz-no-master.wav
# música + SFX = master − voz
ffmpeg -v error -y -i public/audio/<peça>/final.wav -i R/voz-no-master.wav \
  -filter_complex "[1]aeval='-val(0)':c=same[inv];[0][inv]amix=inputs=2:normalize=0[m]" -map "[m]" R/musica-no-master.wav
# loudness de cada um na janela de cada fala (início e fim em s, de audio/<peça>/tempos.json)
ffmpeg -hide_banner -nostats -ss INI -to FIM -i R/voz-no-master.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffmpeg -hide_banner -nostats -ss INI -to FIM -i R/musica-no-master.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
```

- **Limite:** em **toda** fala, I(voz) − I(música) ≥ 8 LU.
- **Anotar:** a tabela por fala. Se o resíduo da subtração for audível ou a medida ficar duvidosa, registre e peça ao
  diretor uma saída da trilha sem voz com o mesmo ganho (mudança de script, fora desta skill).

## B10 · Sem tela preta e sem quadro vazio

```bash
ffmpeg -hide_banner -nostats -i V -map 0:v -vf "blackdetect=d=0.1:pix_th=0.06" -f null - 2>&1 | grep black_start
```

- **Limite:** nenhum trecho preto, exceto ≤ 3 quadros dentro de um mergulho de câmera. O quadro 0 é uma composição
  pronta (nada entrando pela metade). Também reprova **região** escura grande: um visor, cartão ou tela vazios que
  ocupam ≥ 10% do quadro por > 0,3 s. Confira com `crop=W:H:X:Y,signalstats` (YAVG < 20 na região) ou no quadro nativo.
- **Anotar:** os trechos e regiões, ou "nenhum".

## B11 · Sem cintilação

Brilho médio por quadro e contagem de vaivéns (sobe e desce em quadros seguidos):

```bash
ffprobe -v error -f lavfi -i "movie=V,signalstats" -show_entries frame_tags=lavfi.signalstats.YAVG -of default=nw=1:nk=1 > R/yavg.txt
python3 -I -c "
y=[float(l) for l in open('R/yavg.txt') if l.strip()]
d=[b-a for a,b in zip(y,y[1:])]
print([i+1 for i in range(1,len(d)) if abs(d[i])>=2 and abs(d[i-1])>=2 and d[i]*d[i-1]<0])"
```

- **Limite:** nenhum vaivém fora de um corte (compare com `R/cortes.txt`). A média do quadro esconde cintilação
  pequena: repita com `movie=V,crop=W:H:X:Y,signalstats` na região do 3D, do fundo e da tela do aparelho.
- **Determinismo (3D):** renderize o mesmo quadro duas vezes (`npx remotion still <composição> a.png --frame=N`, depois
  outro quadro, depois `N` de novo em `b.png`) e compare com `ffmpeg -i a.png -i b.png -lavfi psnr -f null -`.
  Limite: idênticos (PSNR infinito).
- **Anotar:** a lista de vaivéns (vazia) e o resultado do determinismo.

## B12 · O fundo não compete (mede o H2)

Nas cenas de produto, compare o movimento e a cor do fundo com os do herói:

```bash
ffprobe -v error -f lavfi -i "movie=V,trim=INI:FIM,crop=W:H:X:Y,signalstats" \
  -show_entries frame_tags=lavfi.signalstats.YDIF,lavfi.signalstats.SATAVG -of csv=p=0 > R/regiao.csv
```

Rode uma vez com a caixa do herói e outra com uma faixa de fundo do mesmo tamanho; e uma terceira com a faixa atrás da
legenda.

- **Limites (faixa de trabalho):** média de YDIF do fundo ≤ metade da do herói; atrás de texto, SATAVG baixa (fundo
  quase neutro; sem placa, grade ou cor de marca saturada atrás de letra).
- **Anotar:** os três pares de números por cena de produto.

## Folha de registro (`R/barra.md`)

| Item | Limite | Medida | Passa? | Evidência (quadro, arquivo) |
|---|---|---|---|---|
| B1 QC | zero problemas | … | sim/não | `qc.json` |
| … | … | … | … | … |

Uma linha "não" já reprova a rodada. Não existe "passa com ressalva" na barra.
