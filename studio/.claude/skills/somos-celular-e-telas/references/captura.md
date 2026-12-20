# Captura do produto: passo a passo

O estúdio só **lê** o produto: nada aqui altera `web/`, `functions/` ou `testes-e2e/`. Dado diferente = semente própria
em `studio/scripts/`, só contra o emulador local.

## 1. Subir o ambiente

1. `bash testes-e2e/dev-local.sh` em segundo plano (emuladores + semente dos testes; `docs/instalacao.md`).
2. `node studio/scripts/semente-estudio.mjs` (identidade fictícia da torcida: escudo e cores).
3. Build de produção apontado para os emuladores, servido na porta 4173, do mesmo jeito que o
   `testes-e2e/navegador.sh` faz (`vite build --mode emulador` e `vite preview --mode emulador --port 4173`). O roteiro
   usa `"base": "http://127.0.0.1:4173"`. Motivo: o modo de desenvolvimento monta o leitor de QR duas vezes
   (StrictMode) e a câmera não chega ao vídeo; e o vídeo deve mostrar o código que vai ao ar.

## 2. Escrever o roteiro (`campanhas/<peça>/captura/<fluxo>.json`)

Um arquivo por fluxo; o nome do arquivo é o nome da gravação. Campos e ações: cabeçalho do `gravar-produto.mjs`. O que
a experiência ensinou:

- **Comentário no topo** (`_comentario`) com o pedido do roteiro que o fluxo atende e a semente usada.
- **Tour do 1º acesso:** primeiro passo `{"acao": "tocar", "texto": "Pular", "exato": true, "opcional": true}`.
- **`ocultar`** só cobre o que não é assunto: botão flutuante de ajuda (`button[aria-label^='Ajuda']`) e a faixa
  "Ambiente de teste da Pagar.me" (com `"subir": 1` quando o texto está dentro da faixa). Nunca esconda estado do
  produto que mude o sentido da tela.
- **Digitação lida no vídeo:** `"lento": 120` a `160` ms por tecla. A nítida faz ~9 quadros/s (~110 ms por quadro):
  assim cada letra aparece num quadro, e o campo não pula de "R$ 1,30" para "R$ 143,00".
- **Depois de cada resultado que será lido:** `pausa` de ≥ 1500 ms. O "segurar" do vídeo precisa de material parado
  (1,2 s ou mais) com folga para o corte.
- **Print em cada estado que vira macro:** `{"acao": "print", "nome": "..."}` depois de chegar ao estado. O PNG 3× não
  tem compressão de vídeo; para tela parada é melhor que um quadro da nítida. Para usar o retângulo de um toque num
  print, tire o print depois do toque (o retângulo vale para a tela no instante do toque, já rolada).
- **Hora na tela:** horários gravados pelo servidor (ex.: "Entrou às…" na portaria) usam o relógio da máquina. Grave
  num horário plausível para a cena (tarde ou noite de jogo) ou use telas sem hora.
- **Portaria:** `node scripts/camera-falsa.mjs <print-do-ingresso.png> <scratchpad>/camera.y4m` (≈ 540 MB, nunca no Git)
  e `"cameraFalsa"` no roteiro. A linha do tempo da câmera (1ª leitura → QR fora por 5 s → mesmo QR) dá LIBERADO e depois
  JÁ UTILIZADO. Na peça, comece o trecho quando o celular do torcedor já entra no visor (o visor vazio não é assunto).

## 3. Gravar

```bash
node scripts/gravar-produto.mjs campanhas/<peça>/captura/<fluxo>.json <pasta-de-trabalho>/<fluxo>
```

Saem `gravacao.mp4` (fluida), `gravacao-nitida.mp4`, os PNG, `marcas.json` (retângulo de cada toque em px da captura e
instante em ms) e `origem.json`. Falhou um passo: o gravador deixa `erro-passo-N.png` com a tela no momento da falha.

## 4. Auditoria antes de guardar (cada item, em cada print e numa folha da nítida)

Monte a folha da nítida com `node scripts/evidencias.mjs <pasta>/gravacao-nitida.mp4 <pasta>/folha --passo 0.5` e olhe
em tamanho real.

- [ ] Nenhum nome real de pessoa, clube ou torcida (C4); nome da torcida fictícia verossímil (não "Torcida Brasil").
- [ ] Nenhum e-mail visível (as contas são `@….test` e denunciam o ambiente); se o menu da conta mostra o e-mail, a cena
      não usa esse trecho ou ele é cortado fora da região.
- [ ] Data em formato brasileiro, hora plausível no fuso America/Bahia, evento com data que faça sentido.
- [ ] Sem tour aberto, sem balão de ajuda, sem faixa de ambiente de teste, sem aviso do navegador (instalar app, permissão).
- [ ] Sem sublinhado do corretor; acentos certos ("Ônibus", "Caravana", "Subsede").
- [ ] `origem.json`: `errosNoConsole` vazio. Erro do produto → `docs/dividas-do-produto.md` e aviso ao dono; não
      contorne escondendo.
- [ ] Cores da torcida fictícia não brigam com a semântica do vídeo (azul = ação, amarelo = o que entra, vermelho =
      barrado); verde só onde é a cor real do produto (ex.: LIBERADO).
- [ ] Dimensão conferida pelo próprio gravador (1170×2532); se algum arquivo saiu diferente, não use.

## 5. Converter para WebM VP9

O Chromium do estúdio não decodifica H.264 pelo WebCodecs e o `@remotion/media` caía no `<OffthreadVideo>`, que quebra
dentro do 3D. Ponto de partida (registre no `origem.json` o comando usado; a conversão de outubro não ficou anotada):

```bash
ffmpeg -v error -i gravacao-nitida.mp4 -c:v libvpx-vp9 -crf 18 -b:v 0 -row-mt 1 -pix_fmt yuv420p -an \
  public/<peça>/fluxos/<fluxo>-nitida.webm
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate -of csv=p=0 public/<peça>/fluxos/<fluxo>-nitida.webm
```

Confira: `vp9,1170,2532,30/1`. Texto colorido fino (amarelo sobre escuro) perde nitidez com a subamostragem de cor:
se o macro for desse texto, prefira o print PNG.

## 6. Medir instantes (no `.webm` final)

O `marcas.json` dá o instante do toque no relógio do gravador; a nítida chega ~0,3 s depois. Meça no arquivo:

```bash
# luma média de uma faixa da tela, quadro a quadro: o degrau é o instante em que o resultado aparece
ffmpeg -v error -i <fluxo>-nitida.webm \
  -vf "crop=1170:300:0:560,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - \
  | paste - - | awk '{print $3, $4}'
```

Escolha a faixa onde a mudança acontece (o ícone do resultado, o campo digitado). Anote o instante em segundos com duas
casas e confirme extraindo o quadro antes e o depois:

```bash
ffmpeg -v error -i <fluxo>-nitida.webm -ss 9.60 -frames:v 1 antes.png
ffmpeg -v error -i <fluxo>-nitida.webm -ss 9.67 -frames:v 1 depois.png
```

A fluida e a nítida não têm o mesmo atraso: meça cada uma. Se a gravação for refeita, **meça tudo de novo**.

## 7. Medir regiões (em px da captura, 1170×2532)

1. Extraia o quadro do instante em que o trecho **começa** e o do instante em que **termina**.
2. Proponha a região com números, recorte com `ffmpeg -i q.png -vf crop=W:H:X:Y r.png` e olhe o recorte em tamanho
   real. Ajuste por números até as bordas caírem em limites naturais do layout (fim de cartão, linha vazia).
3. Se a região mudou entre o começo e o fim (o layout rolou com o foco do campo), divida o trecho ou anime a região
   entre os dois valores medidos.
4. Confira o tamanho do texto com a conta da seção 4 da skill antes de desenhar a cena.

## 8. Registrar no arquivo de dados da cena

Um arquivo `.ts` por peça, no molde do `fluxos.ts` da apresentação: cada trecho com arquivo, `recDe` (s, medido),
velocidade, região (px da captura) e um comentário dizendo **como** cada número foi medido.

```ts
/** Trecho de gravação usado num plano. Instantes medidos no .webm (luma da faixa y 560–860), não no marcas.json. */
export type Trecho = {
  plano: 'frontal' | 'giro' | 'macro';
  arquivo: string;          // public/<peça>/fluxos/<fluxo>-nitida.webm (macro) ou a fluida (só em movimento)
  recDe: number;            // s da gravação em que o trecho começa (≥ 1 quadro depois de uma mudança da gravação)
  vel?: number;             // 1 quando a interação é lida; 1,2–1,5 só em espera
  regiao?: {x: number; y: number; w: number; h: number}; // px da captura, conferida no 1º e no último quadro
  regiaoFim?: {x: number; y: number; w: number; h: number}; // se o layout rola durante o trecho
};
```

Toda tela ou gravação copiada para `public/` leva o `origem.json` ao lado (H7).
