---
name: somos-celular-e-telas
description: Use para mostrar o sistema real da Somos Organizada em vídeo vertical do estúdio (studio/) — gravar telas do produto, decidir entre gravação e tela reconstruída, pôr a gravação no celular 3D da marca (frontal, giro suave, macro sem moldura), ampliar com nitidez e levar a câmera até o trecho que importa. NÃO serve para mexer nas telas, no CSS ou nos fluxos do produto em web/ (para isso existe a somos-organizada-ux).
---

# Celular e telas do produto no vídeo

Esta skill cuida do **produto em quadro**: de onde vem cada tela, como ela é capturada, em que aparelho aparece, com que
nitidez e como a câmera chega até o detalhe. O **processo** da peça é o da `somos-organizada-creative-director`; as
**regras de quadro** (herói, zona segura, legenda, tipografia) são da `somos-direcao-reels`.

**Lei acima de tudo:** `studio/docs/jurisprudencia-do-dono.md`. Esta skill cita os códigos (H1–H7, V1, C4, Q1–Q2). Se
ela divergir de lá, vale lá. Se `device-frames`, `device-3d-stage`, `filming-software` ou `photographing-software`
divergirem daqui, vale aqui.

O que o dono reprovou e esta skill existe para não repetir (16/10/2026): o "mockup do celular navegando" (H6); a gravação
num cartão com o celular embaixo e a arquibancada ativa atrás (H1, H2); recortes pequenos (H3); "Torcida Brasil · dados
de demonstração" na tela (H4). O que funcionou e continua: telas **gravadas** do produto real (H7), câmera falsa na
portaria com leitor e QR reais, instantes medidos no arquivo.

> O cabeçalho de `scripts/gravar-produto.mjs` ainda diz "dado fictício sempre rotulado na peça". **Revogado por H4**:
> nada de rótulo no vídeo; o aviso de dado fictício vai no texto do post e no `entrega.md`.

## 1. De onde vem cada tela (decida por plano, antes de animar)

Padrão: **gravação real do produto** (H7). Suba para a linha seguinte só quando a de cima comprovadamente não serve.

| # | Fonte | Use quando | Registro |
|---|---|---|---|
| 1 | Gravação real: `<fluxo>.webm` (fluida) e `<fluxo>-nitida.webm` | há uso: toque, digitação, leitura de QR, resultado aparecendo | `origem.json` + `marcas.json` do gravador |
| 2 | Print da mesma sessão (`<nome>.png`, 1170×2532) | a tela está parada no plano inteiro (mais limpo que um quadro de vídeo) | idem |
| 3 | Região recapturada a 4× (mesmo build, mesma semente, mesmo passo) | o texto que a voz cita não chega ao tamanho da seção 4 sem ampliar a fonte mais de 1,25× | `origem.json` dizendo escala e região (o gravador ainda não tem a opção: ver seção 7) |
| 4 | Tela reconstruída | **exceção**; só com todos os critérios abaixo | `origem.json` com `"reconstruida": true` |

Tela reconstruída só entra se **tudo** for verdade:

1. As linhas 1 a 3 foram tentadas e não dão o estado ou a nitidez pedidos (diga qual falhou e por quê).
2. O estado existe no produto, no commit gravado: está no código de `web/` (componente e texto), não é desejo do roteiro.
3. Parte do **DOM real** renderizado pelo mesmo build (instantâneo da página com o CSS embutido); só muda texto ou dado,
   e cada mudança sai do código-fonte do componente. Nada desenhado "parecido" em JSX, nada gerado por IA.
4. Foi comparada lado a lado com uma captura real (fonte, peso, raio, espaçamento, ícone): diferença nenhuma visível.
5. A `produto-review` da mesa sabe que é reconstruída.

Proibido sempre (H7): inventar tela, botão, número, texto ou estado; redesenhar a interface; usar a moldura ou a UI de
outra marca. O método "refazer as telas do app a partir do código" (`synthetic-ui-demo`) **não** é adotado. Na dúvida,
grave. Levantar um cartão da gravação para fora do vidro (`device-3d-stage/references/ui-off-the-glass.md`) não é padrão:
só com aprovação do diretor, uma vez por peça.

## 2. Kit de captura (passo a passo em `references/captura.md`)

- **Ambiente:** build de produção apontado para os emuladores (porta 4173, como o `testes-e2e/navegador.sh`). Nunca o
  modo de desenvolvimento: o StrictMode monta o leitor de QR duas vezes e a câmera não chega ao vídeo.
- **Roteiro por fluxo** em `campanhas/<peça>/captura/<fluxo>.json` → `node scripts/gravar-produto.mjs`. Saem duas
  gravações ao mesmo tempo: a **fluida** (screencast, ~30 quadros/s, mas com resolução real de 1×, 390×844, ampliada) e
  a **nítida** (capturas a 3×, ~9 quadros/s), mais prints 3×, `marcas.json` e `origem.json`. Aparelho emulado: 390×844
  a 3×, toque, pt-BR, fuso America/Bahia, corretor desligado, `Math.random` com semente. Portaria: `scripts/camera-falsa.mjs`
  gera a câmera (.y4m) com o QR real do ingresso.
- **Torcida fictícia verossímil, sem rótulo na tela (H4):** nome, escudo e cores próprios, que não sejam de clube ou
  torcida real (C4) nem usem verde como cor de marca; pessoas e valores fictícios e plausíveis. A semente do estúdio
  (`scripts/semente-estudio.mjs`) troca escudo e cores, mas o nome ainda é "Torcida Brasil": **trocar antes da próxima
  gravação** (ver seção 7).
- **Conferir antes de guardar** (lista completa em `references/captura.md`): nenhum nome ou e-mail real nem endereço
  `@….test` visível; hora e data plausíveis no fuso; tour do primeiro acesso fechado; faixa "Ambiente de teste da
  Pagar.me" e botão flutuante de ajuda ocultos (`ocultar`, só para o que não é assunto); nenhum erro no console
  (`origem.json`); data no formato brasileiro; nada sublinhado pelo corretor.
- **Converter para WebM VP9** antes de usar no Remotion (o Chromium do estúdio não decodifica H.264 pelo WebCodecs).
- **Medir no arquivo final, nunca no olho:** instantes pela mudança de luma da região no `.webm` (a nítida chega ~0,3 s
  depois do instante do `marcas.json`); regiões em pixels da captura, conferidas no quadro do instante usado (o layout
  rola quando um campo ganha foco). Tudo anotado no arquivo de dados da cena (molde em `references/captura.md`).

## 3. O celular da marca e os três planos (medidas em `references/celular-3d.md`)

**O aparelho:** um componente só para todas as peças (evolução de `src/biblioteca/Celular3D.tsx`), com as proporções
do iPhone 17 do `device-frames` (corpo 71,45 × 149,61 mm, tela ativa 66,57 mm de largura, canto contínuo pelo perfil
medido), corpo com volume e bisel, vidro, botões laterais. **Sem logo de fabricante, sem barra de status inventada**,
tela com a proporção exata da captura (1170:2532; nunca esticar). Luz de estúdio: ambiente de reflexo (PMREM), chave
de cima e da frente, recorte discreto por trás. **Cor fiel da tela:** a tela não passa pelo tone mapping
(`toneMapped: false`) e a textura não é convertida duas vezes (rota do `device-3d-stage`: `NoColorSpace` + material
próprio que só amostra a textura); confira medindo (seção 6). Pós-processamento não altera a tela.

| Plano | Câmera (PalcoCelular, fov 30) | Para quê | Não use para |
|---|---|---|---|
| **Frontal** | yaw 0, pitch 0, roll 0; distância 10 → celular ~1500 px de altura, tela ~668 px de largura | dizer "é um app no celular"; ponto de partida e de chegada da passagem para o close | ler texto do app: um corpo de 16 px CSS sai com ~27 px; só se lê o que no app tem ≥ 24 px CSS |
| **Giro suave** | yaw 8–13° (máx. 13°), pitch ≤ 4°, roll 0; ~8% mais perto que o frontal; o giro varia ≤ 6° no plano, num sentido só | variedade entre dois closes; mostrar volume, borda e reflexo de aparelho verdadeiro (H6) | leitura; passagem para o close (só o frontal projeta exato) |
| **Macro sem moldura** | 2D, sem aparelho: a região da nítida (ou do print) com 860–970 px de largura | o detalhe que a voz cita: é o herói (H3) | contexto; dois detalhes ao mesmo tempo |

- **Um celular por quadro e nada ao lado dele (H1).** Celular + cartão de gravação no mesmo quadro só durante os 4–6
  quadros da passagem (seção 5). Fundo das cenas de produto escuro e parado (H2); a arquitetura da marca só em capítulo.
- Acima de ~1,5× do frontal a moldura já sai pelos lados; a partir daí o plano é o macro (H6: acima de ~2×, sem moldura).
  No 3D nunca aproxime além do ponto em que a textura passa a ser ampliada (distância ≈ 5,7).
- **Legenda (H5):** tem lugar fixo (faixa baixa da zona segura, ver `somos-direcao-reels`). No frontal, a parte da tela
  atrás da legenda é a mais calma (barra inferior, área vazia); se não for, suba o celular (o topo pode sair do quadro).
- Na tela do celular, a **fluida** só enquanto a interface se mexe (rolagem, gaveta, câmera da portaria); parada ou em
  leitura, a **nítida** ou o print. A fluida tem resolução real de 1×: no frontal ela já é ampliada ~1,7×.

## 4. Nitidez

- **Fator de ampliação da fonte** = px no quadro ÷ px reais da fonte. Ideal ≤ 1,0 (a fonte é reduzida); tolerado até
  1,25; acima disso, mude a fonte (nítida, print, região a 4×), nunca a câmera. Desfoque e profundidade de campo não
  resolvem texto borrado (shotcraft Q2): o problema está na cadeia de resolução.
- **Ampliar por tamanho, não por `scale`:** dê ao `<Video>`/`<Img>` largura e altura finais em px (como o
  `RecorteGravacao` do `ProvaCard.tsx`) ou use a propriedade CSS `zoom` no contêiner da câmera 2D. **Nunca
  `transform: scale` sobre texto** (o Chrome rasteriza no tamanho pequeno e amplia; com sombra, ainda quebrou o
  determinismo do render). No 3D, a textura da tela é a captura inteira (1170×2532) e o limite é o do parágrafo anterior.
- **Tamanho do texto do app no quadro final:**
  - todo texto do app num plano em que o produto é o herói: **corpo ≥ 40 px** (H3; é como o estúdio sempre mediu);
  - o detalhe que a voz cita: **caixa-alta ≥ 40 px** (régua da `somos-direcao-reels`; corpo ≈ 57 px).
  - Conta: `corpo_no_quadro = corpo_CSS × 3 × L ÷ R`, com `L` = largura do recorte no quadro e `R` = largura da região
    em px da captura 3×. Com L = 940: corpo 16 px CSS pede R ≤ 1128 (corpo 40) ou R ≤ 790 (caixa-alta 40); corpo 14 px
    pede R ≤ 987 ou R ≤ 691 (fator 1,36: só com região a 4×). Tabela completa em `references/celular-3d.md` (seção 7).
- **Recorte herói:** 860–970 px de largura (80–90% de 1080), centrado, composto acima da faixa da legenda; o detalhe
  citado dentro da zona de texto do `src/formatos.json`. Imagem pode passar da zona; o texto que prova, não.
- **Borda do recorte:** nunca corta texto, número ou ícone ao meio (dívida da cena 7a). A região termina num limite
  natural do layout (fim de cartão, linha vazia) ou sai em degradê (`RecorteApp`, `degrade`). Cantos com raio discreto.
- **Sem enfeite em volta:** nada de anel colorido, feixe, contorno brilhante ou cartão flutuando (a v2 reprovada). No
  máximo um destaque (`Foco`) por plano, dentro do recorte.

## 5. Câmera na tela (detalhes e números em `references/camera-na-tela.md`)

- **Um foco por vez (H1):** a câmera vai a um trecho, segura, e só então vai ao próximo (ou corta). Nunca dois alvos
  distantes em sequência: entre focos a menos de ~1,5 s, um movimento só que enquadre os dois, ou corte.
- **Entrar:** movimento curto e firme. Duração pela razão de aproximação: `0,55 × |ln(z2/z1)| ÷ ln 2`, entre 0,30 e
  0,94 s (1× → 2× = 0,55 s); curva `ENTRADA` de `src/lib/movimento.ts`; chega ~5 quadros **antes** da palavra ou da ação
  que ilustra, e o movimento começa numa pausa da voz (V1: a voz manda, a câmera se ajusta a ela).
- **Segurar para ler:** parado de verdade (sem `pushIn`, sem deriva, sem "respirar") por ≥ palavras lidas × 0,3 s +
  0,5 s e ≥ 1,2 s depois que a ação termina. **Sem tremor:** câmera só por keyframes; zero ruído ou mão simulada.
- **Dentro do macro:** no máximo um deslocamento contínuo para acompanhar o que muda (o campo sendo digitado, a linha
  seguinte), sem afastar e aproximar de novo.
- **Orçamento:** aproximação entre 1,25× e 2,3× por movimento; troca de plano a cada ≥ 2,5 s (somos-direcao-reels).
- **Do celular inteiro para o close:**
  - **A, contínua** (o "entrar na tela"): frontal com yaw 0 → aproximação 3D → a camada 2D da nítida, posicionada a
    cada quadro pela projeção da câmera 3D, cobre a tela exatamente → dissolve de 4–6 quadros → a aproximação continua no
    2D até a região; a moldura sai do quadro. Uma por peça, no momento mais importante.
  - **B, corte seco** (padrão para as demais): frontal ou giro → corte para o macro, na ação ou numa pausa da voz. A
    mudança grande de escala lê como edição, não como salto.
- **E voltar:** corte seco para o frontal ou o giro (padrão). Afastar de volta só se houver ≥ 1,5 s até o próximo foco;
  nunca "afasta, aproxima, afasta" em sequência.
- **Tempo da gravação:** 1× quando a interação é lida (digitação, resultado); 1,2–1,5× só em espera ou carregamento.
  Nenhum trecho começa nos quadros logo antes de uma mudança da própria gravação (comece ≥ 1 quadro depois dela).

## 6. Checklist de verificação (antes do portão visual e da mesa)

Quadros: `node scripts/evidencias.mjs` (folha de contato) e stills do Remotion em cada plano (1º, meio, último quadro)
e em ±1 quadro de cada corte e dissolve. Medir em pixels no PNG em tamanho real, nunca na imagem reduzida do chat
(o erro já passou de 30 px). Comandos em `references/verificacao.md`.

- [ ] **H1:** em cada quadro, um herói em 1 s; celular e recorte juntos só no dissolve da passagem.
- [ ] **H2:** fundo das cenas de produto escuro e parado; nada saturado atrás do recorte ou do celular.
- [ ] **H3:** recorte herói com 860–970 px de largura; corpo ≥ 40 px em todo texto do app; caixa-alta ≥ 40 px no
      detalhe citado; fator de ampliação da fonte ≤ 1,25 em todo texto parado.
- [ ] Nenhum texto, número ou ícone cortado pela borda do recorte ou do quadro.
- [ ] **H4:** nenhum "Torcida Brasil", "dados de demonstração", slogan, nome da marca, e-mail `.test`, faixa de
      ambiente de teste, botão de ajuda ou balão de tour em quadro algum antes do fechamento.
- [ ] **H6:** aparelho com volume, borda e reflexo; yaw ≤ 13°, pitch ≤ 4°, roll 0; sem logo; sem barra de status
      inventada; acima de ~2× sem moldura.
- [ ] Tela do celular: proporção 1170:2532 ± 0,5%; cor de uma área lisa da tela igual à da captura (≤ 3/255 por canal).
- [ ] Sem tremor: no "segurar", a diferença entre quadros é zero fora das mudanças da própria interface.
- [ ] Instantes: cada resultado cai no quadro planejado ± 1; nenhum trecho começa colado numa mudança da gravação.
- [ ] 3D: nenhum quadro preto ou vazio no começo de cada plano com o celular (luma mínima).
- [ ] **H7:** toda tela em `public/` tem `origem.json`; reconstruída marcada como tal e vista pela `produto-review`.

## 7. Pendências conhecidas (até resolver, vale o indicado)

1. **Nome da torcida fictícia (dono):** a semente ainda chama "Torcida Brasil" (H4 proíbe na tela). Até o dono escolher
   um nome verossímil e conferido como inexistente, não grave telas em que o nome aparece, ou não use esses quadros.
2. **Gravador (estúdio):** faltam a opção de região a 4× e a de faixa superior (`--topo-seguro` de iPhone, para a pílula
   da câmera frontal não cobrir o cabeçalho do app). Sem a faixa, o celular vai **sem pílula**.
3. **Régua de 40 px:** H3 diz "texto do app ≥ 40 px"; o estúdio mediu corpo, a `somos-direcao-reels` mede caixa-alta.
   Esta skill aplica as duas (seção 4) até o diretor fixar uma.
4. `Celular3D.tsx` ainda usa canto circular, `SRGBColorSpace` + `meshBasicMaterial` e luz pontual: migrar para o que
   `references/celular-3d.md` descreve e medir a cor antes da próxima peça.

## Procedência

Texto escrito com palavras nossas; nenhum script de terceiros executado. Fatos técnicos curtos citados com a origem.

- **Estúdio (nosso):** `scripts/gravar-produto.mjs`, `scripts/camera-falsa.mjs`, `src/biblioteca/Celular3D.tsx`,
  `src/composicoes/apresentacao/fluxos.ts` e `ProvaCard.tsx`; lições de `docs/decisoes.md` (15 e 16/10/2026);
  `docs/jurisprudencia-do-dono.md`; relatório `docs/pesquisa-skills/pesquisa-skills-design.md`.
- **ibelick/skills** `9cbc21e` (MIT), instaladas aqui: `device-frames` (medidas do iPhone 17, perfil de canto, botões,
  sem logo, sem barra de status sintética), `filming-software` (giro de 13°, "cada corte muda escala", conferir o
  arquivo codificado), `photographing-software` (capturar no viewport do aparelho com emulação, nunca esticar).
- **sub-level/marketing-videos** `696073f` (MIT), instalada como `device-3d-stage`: textura `NoColorSpace` + material
  sem tone mapping, `advance()` no render, câmera em `useLayoutEffect`, projeção exata da tela com yaw 0.
- **Vincentwei1021/video-shotcraft** `3401409` (Apache-2.0), só referência: regra Q2 (rasterizar a 2–4× e ampliar
  com `zoom`, não `scale`; desfoque não resolve nitidez), Q3 (sem tremor), `PageCam.tsx` (conta do `zoom` de layout).
- **alchaincyf/huashu-design** `43dc901` (MIT), só referência: captura com câmera × reconstrução × misto; kit de
  captura 2×/4× + tabela de coordenadas; moldura sai acima de ~2×; fórmula de duração por logaritmo da aproximação;
  chegar antes da ação, mover na pausa da voz, não bombear "afasta-aproxima".
- **digitalsamba/agent-video-toolkit** `ca7d4e6` (MIT), skill `synthetic-ui-demo`, só referência: alvos como
  constantes medidas e folha de contato antes do render. A reconstrução da UI a partir do código foi recusada (H7).
- **coreyhaines31/marketingskills** `90606af` (MIT), `video/references/code-rendered-product-films.md`, só
  referência: app semeado com elenco fictício, estado derivado só do código-fonte, auditoria de vazamento (nome,
  e-mail, fuso, idioma) antes de guardar.
