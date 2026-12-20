---
name: somos-luz-e-acabamento
description: Luz, material, pós-processamento e acabamento 3D das peças de vídeo da Somos Organizada (Remotion + React Three Fiber), sempre determinístico (tudo função do quadro). Use ao acender uma cena 3D do estúdio, escolher materiais do celular e das placas, ligar bloom/DOF/vinheta/grão, conferir efeitos antes do render (fx-gate) ou planejar o render. Não use para tela, CSS ou UI do produto (web/).
---

# Luz e acabamento do estúdio

Esta skill decide **como a cena é iluminada e finalizada**: hierarquia de luz, materiais, cadeia de pós, conferência dos
efeitos e custo de render. Ela serve à harmonia que o dono pediu. Nunca é desculpa para pôr mais efeito no quadro.

**Leia antes:** `studio/docs/jurisprudencia-do-dono.md`. Aqui valem como lei **H1** (um foco por quadro), **H2** (o fundo
não compete), **H6** (celular crível ou sem moldura) e **Q2** (padrão de publicidade profissional, algo único da marca).
Quando esta skill e uma skill de terceiros (`threejs-*`, `threejs-cinematic-scenes`, `device-3d-stage`) divergirem,
vale esta; quando esta e a jurisprudência divergirem, vale a jurisprudência.

Também: `studio/marca/marca.md`, `studio/marca/linguagem-visual.md`, `studio/docs/decisoes.md` e `studio/docs/limitacoes.md`.

O que o estúdio já tem e esta skill usa: `src/biblioteca/Arquibancada3D.tsx` (placas instanciadas, halo aditivo, `Refletor`,
`Estadio`, `CameraNoFrame`), `src/biblioteca/Celular3D.tsx` (corpo extrudado, tela `meshBasicMaterial` sem tone mapping),
`src/composicoes/apresentacao/Palco.tsx` (palco noturno, fundo desfocado em CSS **estático por cena**, `Frente` com
canvas transparente), `mosaico.ts` e `camera.ts`.

## Regras de ouro

1. **O herói é a coisa mais clara do quadro.** Tela do celular, recorte do app ou texto: nada no fundo passa do brilho dele.
2. **Luz primeiro, pós depois.** O pós não conserta luz errada; se o quadro só fica bom com bloom ou grade, a luz está errada.
3. **Um efeito forte por plano** (ver "Orçamento"). Plano de produto quase sempre não tem nenhum.
4. **Tudo é função do quadro.** Nada de `useFrame` no nosso código, relógio do R3F, `performance.now()` para animar,
   `Math.random()` sem semente, efeito que lê o `time` interno do `postprocessing`.
5. **A tela do produto não passa por tone mapping, grade, vinheta, grão nem DOF.** Cor fiel (H7 depende disso).
6. **Cada efeito prova que está ligado e que vale o custo** (fx-gate) antes de qualquer render longo.
7. **Sem `scale` animado em elemento com blur ou sombra, e sem `filter: blur` animado** (lição de `limitacoes.md`). Foco que
   muda dentro do plano é DOF no 3D, nunca blur CSS interpolado.

## 1. Hierarquia de luz de estádio

A marca vive à noite: fundo `#070A12`, refletor de estádio de cima e da frente, sem luz de balada. A ordem de brilho muda
com o **tipo de plano**:

| Plano | Mais claro → mais escuro | Arquibancada / mosaico |
|---|---|---|
| **Produto** (a tela ou o recorte é o assunto) | tela/texto (branco da UI = 1,0) > recorte de borda do aparelho > refletor (fora do quadro ou abafado) > fundo | **calmo**: placas apagadas, desfocado e escurecido, sem halo, sem pisca, sem virada (H2) |
| **Capítulo** (abertura, virada, final) | o gesto do capítulo (a onda que vira, a grade 2×2 que nasce) > refletores > placas acesas > estrutura | pode acender, virar e brilhar; ainda com **um** foco (H1) |

Valores de partida (ajuste olhando o still, nunca só pelo número):

- **Chave:** direcional branco-frio `#E8EEFF`, de cima e da frente (`[0, 30, 25]` no `Palco`), intensidade 1,4–1,8.
- **Recorte do herói:** direcional por trás, azul `#2E6BFF` (ação/produto), 2–3; desenha a borda do aparelho contra o escuro.
- **Preenchimento:** ambiente 0,12–0,2. Mais que isso lava o preto e o fundo deixa de ser `#070A12`.
- **Luz da cena no herói:** a cor semântica vira luz (azul = ação, amarelo `#FFCC00` = o que entra, vermelho `#EF4444` =
  problema, só em capítulo). **Nunca verde**, nem refletido: a luz que o celular joga nas placas não herda o verde de um
  status "pago"/"LIBERADO" da tela (dívida da v3: halo verde nas placas).
- **Fundo em plano de produto:** luminância média do fundo ≤ ~1/4 da média do herói; nenhum ponto do fundo mais claro que
  o branco da UI; nenhuma cor saturada atrás de texto (H2). Movimento do fundo menor que o do herói e sem troca de cor
  enquanto a voz fala do produto.
- **Névoa de distância** (`fog` linear que afunda o fundo no `#070A12`) pode sempre. **Névoa visível, feixes de luz e
  god rays: no máximo um plano por peça**, e nunca em plano de produto.
- **Grade noturna:** pretos no token (`#070A12` medido no still, ±3 por canal), sombras levemente frias, altas em branco de
  LED; sem sépia, sem teal-and-orange, sem preto levantado em cinza. Se precisar de grade, é só em capítulo sem tela legível.

Hierarquia de emissivos (o que pode florescer): lâmpada/refletor (2–4, em HDR) > halo de placa (0,1–0,2, aditivo) > tela
(1,0, nunca floresce) > superfícies iluminadas (≤ 0,85 linear, nunca florescem).

## 2. Pós-processamento (`@react-three/postprocessing` dentro do `ThreeCanvas`)

**Estado:** o pacote **não está instalado** em `studio/package.json`. Hoje o brilho é feito sem pós (sprite aditivo com
`toneMapped={false}` em `Refletor` e nos halos), e o desfoque do fundo é CSS estático por cena. Isso continua sendo a
primeira escolha: é barato e determinístico. O composer entra quando a peça pedir DOF de verdade ou bloom de refletor
num capítulo.

Cadeia, nesta ordem, com valores de partida a 1080×1920:

| # | Efeito | Partida | Onde |
|---|---|---|---|
| 1 | `DepthOfField` | foco no herói (`target` = posição do herói), faixa cobrindo a profundidade dele, `bokehScale` 2–4 | separar herói de fundo; se o fundo já está em outra camada desfocada, dispensa |
| 2 | `Bloom` (seletivo por luminância) | `mipmapBlur`, `luminanceThreshold` 1,1–1,2, `luminanceSmoothing` 0,1–0,15, `intensity` 0,3–0,5, `radius` 0,55–0,65, `levels` 5–6 | só emissivos HDR (refletor); a UI branca (1,0) fica abaixo do limiar |
| 3 | `Vignette` leve | `offset` 0,4–0,5, `darkness` 0,2–0,3 (canto ≤ ~20% mais escuro) | capítulo; fora quando a tela ocupa mais de metade do quadro |
| 4 | Grão próprio com semente | quantidade 0,015–0,03, célula 1,5–2 px a 1080, mais forte nos meios-tons | **desligado por padrão**; só se a recompressão mostrar faixas no degradê escuro |

Determinismo e versões (detalhes e código em `references/pos-processamento.md`):

- Grão é `Effect` nosso com uniform `semente = useCurrentFrame()`; o `Noise` e qualquer efeito que use o `time` do
  `EffectPass` ficam fora (o tempo deles vem do relógio, não do quadro).
- O `useFrame` interno do `EffectComposer` é o laço de desenho chamado pelo `advance` do `ThreeCanvas`: permitido. O nosso
  código continua sem `useFrame`.
- O composer **desliga o tone mapping do renderer**. As cenas atuais contam com o ACES padrão do R3F nos materiais
  `meshStandard`: ao ligar o composer, reajuste a luz (superfícies ≤ 0,85) em vez de pôr `ToneMapping` global por cima
  da tela.
- **Antes de instalar** (não instale sem registrar a decisão): `postprocessing` precisa aceitar three 0.186
  (6.39.5 ou mais nova; a 6.36.6 da referência fahniazz para em < 0.173); `@react-three/postprocessing` 3.2.x pede fiber
  ≥ 9.7 e traz `n8ao` e `maath`. Versão **exata** no `package.json`, `npm ls three postprocessing @react-three/postprocessing`
  com **uma** cópia de cada, decisão em `docs/decisoes.md`.

## 3. Celular e placas

Resumo; valores, ambiente de reflexo e conferência em `references/materiais-e-tela.md`.

- **Corpo:** metal escuro precisa de algo para refletir. Sem ambiente, metal vira preto chapado (é o que acontece hoje
  com `metalness` 0,65 sem mapa). Use um ambiente de reflexo nosso (caixa escura com faixa branca de refletor e faixa
  azul de recorte, PMREM gerado uma vez), sem HDRI baixado.
- **Vidro:** camada fina, sem `transmission` (caro no WebGL por software e entorta a tela); reflexo em faixa diagonal
  num canto vazio, nunca atravessando o texto da UI.
- **Tela:** textura sRGB em `meshBasicMaterial` com `toneMapped={false}`, multiplicador ≤ 1. Com composer, nenhum efeito
  de cor por cima. Acima de ~2× de aproximação a moldura sai e entra o recorte 2D (H6, H3).
- **Placas:** plástico fosco (rugosidade 0,55–0,7, sem metal); a cor acesa não pode estourar (o amarelo virando
  amarelo-claro é sinal de luz alta demais).

## 4. fx-gate (conferência antes do render)

Procedimento completo com comandos em `references/fx-gate-e-render.md`. Resumo:

1. **Versões únicas:** `npm ls` com uma cópia de `remotion`/`@remotion/*` (iguais), `three`, `postprocessing`,
   `@react-three/postprocessing`. Duas cópias = efeito some sem erro.
2. **Liga/desliga por efeito:** composição recebe `fx` nas props; still de cada plano com tudo ligado e com cada efeito
   desligado. Efeito que não muda o quadro está morto; efeito que muda e ninguém nota, sai (custa render).
3. **Prova de vida:** cada efeito escreve `[FX] <nome> ativo` no 1º uso; ligado sem log ou desligado com log = falha.
4. **Tira de ~10 quadros seguidos** por plano (não stills soltos): cintilação, halo que tremula, placa de borda em moiré só
   aparecem em sequência.
5. **Primeiros quadros com concorrência 1:** o 1º quadro de cada aba pode sair diferente; entrega já é `concurrency 1`;
   rascunho com `--concurrency=4` não serve para julgar início de trecho.
6. **Depois de recomprimir como o Instagram:** degradê escuro com faixas, grão virando lama, texto da tela borrado.
7. **Cor da tela:** região da UI no still comparada com a captura original.

## 5. Orçamento de efeitos

Por plano: **um** efeito forte. Fortes: bloom visível, DOF evidente, névoa/feixes, flash de virada, motion blur
(`@remotion/motion-blur`), câmera tremida. Fracos (cabem junto, se não tocarem a tela): vinheta leve, MSAA.

**Nunca usar:**

- lens flare, raio anamórfico, "light leak", poeira de lente, aberração cromática visível, glitch, scanline;
- grão pesado (acima de ~0,03) ou grão para esconder ruído de render;
- vinheta forte (canto mais de ~25% mais escuro) ou vinheta sobre a tela do produto;
- partículas, poeira flutuando, bokeh de enfeite, malha/grade de linhas no fundo, placas piscando atrás do produto;
- luz de balada ou cassino: strobe, neon, magenta, ciano saturado, cor girando;
- bloom que pega a UI branca, DOF na tela do herói, motion blur sobre texto;
- reflexo de vidro atravessando texto, luz verde (inclusive refletida da tela).

## 6. Render

- Flags do estúdio (`remotion.config.ts`): Chromium da nuvem quando existe; `concurrency 1` na entrega (rascunho
  `--concurrency=4`); codificação não paralela; WebGL `angle` no Mac (GPU) e `swangle` na nuvem (software); intermediário
  PNG; H.264 `yuv420p`, 10 Mbit/s, `bt709`. Não sobrescreva isso por linha de comando na entrega.
- Custo medido: 3D simples ~0,4 s/quadro na nuvem, still 3D ~6 s, peça de 45 s ~40 min na nuvem (3D por software + vídeo
  na textura). Cada efeito do composer soma; meça o still com e sem e anote em `docs/decisoes.md`. Se o pós dobrar o
  still, corte o efeito mais caro ou rode DOF/bloom em meia resolução.
- **Mudança local = render do trecho e emenda** (2 quadros antes, descartados), vídeo reencodado uma vez com os mesmos
  parâmetros, áudio da mix inteira por cima. Conferir PSNR fora do trecho. Comandos na referência.
- Mac e nuvem renderizam o 3D por caminhos diferentes: confira um still do plano nas duas antes de confiar no visual.
  Em shader nosso: `x*x` em vez de `pow(x, 2.0)` (negativo vira NaN no Metal) e nada de divisão sem guarda.

## 7. Checklist do plano (antes de mostrar à mesa ou ao dono)

- [ ] H1: dá para apontar o herói em 1 s; ele é a área mais clara.
- [ ] H2: em plano de produto o fundo está calmo, escuro e sem cor saturada atrás de texto; arquibancada só em capítulo.
- [ ] H6: aparelho com volume, borda e reflexo críveis; sem moldura acima de ~2×.
- [ ] Q2: a luz conta a semântica da marca (azul ação, amarelo entra) e o plano não "poderia ser de outra marca".
- [ ] Preto do fundo no token; nenhum verde; no máximo um efeito forte; névoa/feixes só em um plano da peça.
- [ ] fx-gate verde (versões, liga/desliga, logs, tira, cor da tela, recompressão).

## Pontos que dependem do dono

- Se o grão entra em alguma peça (padrão: desligado).
- Se a peça terá um plano com névoa/feixes (e qual), dado o limite de um por peça.
- Upload de teste privado no Instagram para validar a recompressão real (a simulação com ffmpeg é aproximação).
- Instalação de `@react-three/postprocessing` + `postprocessing` (dependência nova do estúdio; registrar em `decisoes.md`).

## Procedência

Texto e código próprios do estúdio (20/12/2026). Ideias e fatos técnicos curtos vieram de, sem copiar trechos:

- `michaelheina/threejs-cinematic-skill-for-agents` (MIT, `97cabb3`, já instalada como `threejs-cinematic-scenes`): ordem
  da cadeia de pós, grão por quadro proporcional ao quadro e mais forte nos meios-tons, medir pretos por percentil,
  `pow` negativo no Metal, render por trecho e emenda.
- `fahniazz/claude-shorts-skills`, `cartoon-3d-short` (MIT, `e744eb1`): prova de que `EffectComposer` do pmndrs roda no
  Remotion em 1080×1920; ideia do fx-gate (versões únicas, liga/desliga, log de prova de vida, tira de quadros, primeiros
  quadros); grão desligado por padrão. O script `fx_gate.mjs` **não** foi copiado nem executado.
- `scottstts/Threejs-Awesome-Graphics-Agent-Skills` (MIT; alguns exemplos GPL-3.0 não usados, `9384ecd`): bloom como
  brilho de fontes HDR com hierarquia, limiar acima da superfície mais clara que não brilha, "o grade não conserta luz",
  lista contra flare, poeira de lente e grão pesado.
- `EnzeD/r3f-skills`, `r3f-postprocessing` (`4a11805`; licença só no README): apenas inspiração (composer desliga o tone
  mapping, bloom antes do tone map, não empilhar AA). Nada reescrito a partir do texto.
- Skills instaladas `threejs-lighting`, `threejs-materials`, `threejs-postprocessing` (CloudAI-X, MIT), `device-3d-stage`
  (sub-level, MIT) e `remotion-markup/3d.md` (Remotion).
- Peers conferidos no registro do npm em 20/12/2026 (`npm view`, sem instalar): `postprocessing` 6.39.5 (09/2026) e
  6.39.6 (11/2026) aceitam three 0.186; `@react-three/postprocessing` 3.2.2 (10/2026).
- Relatório: `studio/docs/pesquisa-skills/pesquisa-skills-3d.md`. Registrar esta skill em `.claude/skills/PROCEDENCIA.md`
  (tabela de skills próprias) quando o diretor aprovar.
