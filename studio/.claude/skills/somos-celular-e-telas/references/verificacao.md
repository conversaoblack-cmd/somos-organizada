# Verificação: quadros e medidas

Mede-se no PNG em tamanho real ou no arquivo codificado, nunca na imagem reduzida do chat (o erro já passou de 30 px).
Os comandos abaixo usam só ffmpeg, `od` e `awk` e foram testados nas gravações da apresentação.

## 1. Quadros a tirar

- Stills do Remotion: em cada plano o 1º, o do meio e o último quadro; em cada corte o anterior e o seguinte; na
  passagem contínua, cada quadro do dissolve.
  `npx remotion still <Composicao> <pasta>/q<N>.png --frame=<N>`
- Folha de contato do render inteiro (com zona essencial sobreposta): `node scripts/evidencias.mjs <video.mp4> <pasta>`.
- Folha só dos planos de produto: `ffmpeg -i q%d.png -vf "scale=540:-1,tile=4x2" -frames:v 1 folha.png` (ajuste a
  numeração), olhada em tamanho real.

## 2. Largura do recorte herói

Uma linha de 1 px atravessando o recorte; o primeiro pixel (x 0) é o fundo da cena:

```bash
ffmpeg -v error -i q.png -vf "crop=1080:1:0:<Y>,format=gray" -f rawvideo - | od -An -v -tu1 -w1 \
  | awk 'NR==1{f=$1} {d=$1-f; if(d<0)d=-d; if(d>8){if(a=="")a=NR-1; b=NR-1}} END{print "de x",a,"até x",b,"=",b-a+1,"px"}'
```

Escolha um `Y` em que o recorte encosta nas duas bordas com conteúdo claro (fundo do app diferente do fundo da cena).
Esperado: 860–970 px.

## 3. Tamanho do texto do app

Caixa de "tinta" numa janela pequena em volta de **uma maiúscula** (L, T, E, H, sem acento) ou de uma linha inteira;
o canto superior esquerdo da janela é o fundo:

```bash
tinta(){ # tinta <png> <largura> <altura> <x> <y>
  ffmpeg -v error -i "$1" -vf "crop=$2:$3:$4:$5,format=gray" -f rawvideo - | od -An -v -tu1 -w1 \
  | awk -v W="$2" 'NR==1{f=$1} {i=NR-1; x=i%W; y=int(i/W); d=$1-f; if(d<0)d=-d;
      if(d>40){ if(x0==""||x<x0)x0=x; if(x>x1)x1=x; if(y0=="")y0=y; y1=y }}
      END{print "tinta x",x0"-"x1,"y",y0"-"y1,"altura",y1-y0+1,"px"}'
}
tinta q.png 90 180 210 880
```

- Altura de uma maiúscula = **caixa-alta** (alvo ≥ 40 px no detalhe citado).
- Corpo ≈ caixa-alta ÷ 0,7 (Archivo; para fixar a razão, meça uma maiúscula num print cujo `font-size` você conhece
  pelo código de `web/`).
- Faça a medida no still do quadro final, não no print da captura.

## 4. Fator de ampliação da fonte

Calculado, não medido: `f = largura do recorte no quadro ÷ largura da região na captura` (3×; com região a 4×, divida
por 4/3 a mais). Liste `f` de cada plano macro no arquivo de dados da cena. Reprova acima de 1,25. No celular:
fluida em quadro parado reprova sempre (a fonte real é 390 px de largura).

## 5. Cor da tela do celular

Média RGB de uma área lisa de 40×40 px (fundo do app, cartão sem texto), no still do frontal e na captura:

```bash
media(){ ffmpeg -v error -i "$1" -vf "crop=40:40:$2:$3,scale=1:1:flags=area,format=rgb24" -f rawvideo - | od -An -tu1; }
media still-frontal.png <x_quadro> <y_quadro>
media captura.png <x_captura> <y_captura>
```

`x_captura = (x_quadro − esquerda_da_tela) ÷ 0,571` no frontal (fator da tabela de `celular-3d.md`); o mesmo para y.
Diferença ≤ 3 por canal. Se o vidro estiver refletindo nessa área, o plano não é de leitura ou o reflexo está errado.

## 6. Proporção da tela no aparelho

Largura e altura da tela projetada (pela projeção ou medindo as bordas como na seção 2, na horizontal e na vertical):
`altura ÷ largura` = 2532 ÷ 1170 = 2,164 ± 0,5%.

## 7. Câmera sem tremor

Diferença entre quadros seguidos num trecho de "segurar" (em segundos do render):

```bash
ffmpeg -v error -i render.mp4 -vf "trim=start=<A>:end=<B>,setpts=PTS-STARTPTS,crop=<W>:<H>:<X>:<Y>,\
tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - \
  | paste - - | awk '{print $3, $4}'
```

Recorte só a parte da tela que **não** muda naquele trecho (ex.: o rótulo ao lado do campo que está sendo digitado).
Esperado: `YAVG` perto de zero (resíduo de compressão, ≤ ~0,5) em todos os quadros; qualquer onda regular é câmera
mexendo. Picos só onde a própria interface muda.

## 8. Instantes e cortes

- Instante do resultado na gravação: luma de uma faixa no `.webm` (comando em `captura.md`, seção 6). No render, o
  mesmo comando na região do recorte confere que o resultado cai no quadro planejado ± 1.
- Corte limpo: luma média do quadro inteiro em volta de cada corte; um degrau no corte é esperado, um pico ou vale de
  1–2 quadros é um quadro que não estava pronto (piscada).

```bash
ffmpeg -v error -i render.mp4 -vf "scale=270:-1,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - \
  | paste - - | awk '{print $3, $4}' > luma.txt
```

- 3D sem quadro preto: no `luma.txt`, nenhum quadro de plano com celular com luma muito abaixo dos vizinhos (o fundo
  escuro já é baixo: compare com o quadro seguinte, não com zero).

## 9. Texto proibido em quadro (H4)

Não há OCR no estúdio: olhe a folha de contato procurando nome da torcida fictícia antiga ("Torcida Brasil"),
"dados de demonstração", slogan, nome da marca antes do fechamento, e-mail, faixa de ambiente de teste, botão de ajuda,
balão de tour. E confira as regiões usadas contra os prints da captura (o que a região inclui está lá).
