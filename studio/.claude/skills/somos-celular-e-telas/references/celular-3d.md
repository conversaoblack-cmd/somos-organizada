# O celular da marca em R3F: medidas, materiais, luz, cor e planos

Um componente só, usado em todas as peças, para que o aparelho seja sempre o mesmo (mesma luz, escala e câmera). Base:
`src/biblioteca/Celular3D.tsx` e `PalcoCelular` (fov 30, câmera em z, `near` 4). Código de referência para copiar e
adaptar (nunca importar de lá): `.claude/skills/device-3d-stage/references/DeviceStage.tsx`, `DeviceModel.tsx`,
`screen-projection.ts`. Versões: as do `studio/package.json` (Remotion 4.0.535, R3F 9.8.2, three 0.186.1).

## 1. Medidas (proporções do iPhone 17 do `device-frames`, sem marca)

Escala: **1 unidade = 35,725 mm**, o que dá 2,000 de largura ao corpo e mantém o enquadramento do `PalcoCelular`.

| Peça | mm | unidades | Nota |
|---|---|---|---|
| Corpo | 71,45 × 149,61 | 2,000 × 4,188 | `device-frames` |
| Espessura | ≈ 8 | ≈ 0,224 | aproximação (o `device-frames` não traz); bisel arredondado, sem aresta viva |
| Tela ativa | 66,57 × 144,06 | 1,8634 × 4,0326 | largura do `device-frames`; altura = largura × 2532/1170 (proporção da captura; a do aparelho é 0,5% mais alta e a diferença vai para a borda preta) |
| Borda preta (vidro) | 2,44 nos lados, 2,78 em cima e embaixo | 0,0683 / 0,0777 | tela centrada no corpo |
| Câmera frontal (pílula) | 20,74 × 6,07, centro a 7,79 do topo do corpo | 0,5806 × 0,1699, centro 0,218 abaixo do topo | **só** com a faixa superior gravada (seção 6) |
| Botões esquerdos | centros a 34,08 / 48,23 / 62,43 do topo; comprimentos 6,9 / 11,2 / 11,2 | 0,954 / 1,350 / 1,748; 0,193 / 0,314 / 0,314 | saliência 0,45 mm (0,0126); aparecem no giro |
| Botão direito | centro a 55,32 do topo; comprimento 17,7 | 1,549; 0,495 | idem |

**Canto contínuo do corpo** (não é arco de círculo). Perfil do canto superior esquerdo, do topo para a lateral, em
unidades a partir do vértice do retângulo envolvente: `[0,5383, 0] [0,4067, 0,0006] [0,2763, 0,0134] [0,1556, 0,0633]
[0,0633, 0,1556] [0,0134, 0,2763] [0,0006, 0,4067] [0, 0,5383]`. Espelhe nos outros três cantos e passe uma curva suave
pelos pontos (`THREE.Shape` com `splineThru` por canto e retas entre eles). O canto da tela não é publicado: use o mesmo
perfil reduzido a ~0,87 (≈ 16,8 mm) e diga que é aproximação. O `ShapeGeometry` da tela precisa de UV 0..1 recalculado
(o `geometriaTela` do `Celular3D.tsx` já faz), senão a captura estica.

Sem logo, sem texto, sem lente traseira visível de frente. O lado de trás só aparece se a peça pedir; nesse caso, liso.

## 2. Camadas e materiais (da frente para trás)

1. **Pílula** (se houver): preta fosca, por cima da tela.
2. **Vidro:** plano fino transparente com reflexo do ambiente fraco. O reflexo só passa pela tela no giro, e nunca
   sobre o texto que a voz cita; no frontal e na passagem para o close, vidro sem reflexo sobre a tela.
3. **Tela:** a captura ou a gravação (seção 4). Não recebe luz.
4. **Borda preta:** quase preta (`#05070C`), lisa, rugosidade baixa (~0,15): reflete o ambiente de leve.
5. **Corpo:** grafite (`COR.superficie2` ou vizinho), metálico (0,6–0,8) e rugosidade 0,25–0,35, com o ambiente de
   reflexo ligado: é o brilho rolando pela borda no giro que faz o aparelho parecer de verdade (H6).

## 3. Luz de estúdio

- **Ambiente de reflexo:** `RoomEnvironment` convertido com `PMREMGenerator` (o `StudioEnvironment` do
  `DeviceStage.tsx`). Sem ele o metal parece plástico.
- **Chave:** direcional de cima e da frente (como a do `PalcoCelular`), branca neutra.
- **Recorte:** direcional por trás, desenhando a borda. Azul da marca permitido só como recorte fino; nada saturado
  atrás da tela (H2). Preenchimento ambiente baixo.
- Tone mapping ACES vale para o corpo e o vidro. A tela fica fora dele (seção 4).
- Fundo das cenas de produto: escuro e parado (`#070A12` ou vizinho), sem grade, partícula ou placa piscando (H2).
- Pós-processamento (grão, bloom, vinheta: `somos-luz-e-acabamento`) não muda a cor da tela além da tolerância da
  seção 4; bloom nunca na tela.

## 4. Cor fiel da tela

- Textura: `CanvasTexture` de um `OffscreenCanvas` 1170×2532 alimentado pelo `onVideoFrame` do `<Video headless>` do
  `@remotion/media` (ou desenhado uma vez a partir do PNG). `colorSpace = NoColorSpace`: os bytes sRGB passam crus.
- Material da tela: `ShaderMaterial` próprio, `toneMapped: false`, que só amostra a textura (vezes o brilho, que vale 1
  fora da animação de acender). Assim não há decodificação dupla nem o ACES "graduando" a interface.
- O `Celular3D.tsx` atual usa `SRGBColorSpace` + `meshBasicMaterial` com `toneMapped: false`. Pode dar a mesma cor no
  render do estúdio, mas não foi medido: meça antes de usar ou migre para a rota acima.
- **Medida:** still do frontal, média RGB de uma área lisa da tela (40×40 px) comparada com a mesma área da captura
  (coordenadas convertidas pela projeção): diferença ≤ 3 por canal. Comando em `verificacao.md`.
- Mipmaps e anisotropia (8) ligados: no frontal a captura é reduzida ~0,57× e sem mipmap o texto cintila.

## 5. Os três planos em números

`PalcoCelular` (fov vertical 30°, quadro 1080×1920): **S = 960 ÷ (d × tan 15°) = 3582,7 ÷ d** px por unidade, com `d`
a distância da câmera ao aparelho.

| Plano | d | Celular no quadro | Tela | Fator captura → quadro | 16 px CSS viram |
|---|---|---|---|---|---|
| Frontal | 10 | 717 × 1500 px | 668 × 1445 px | 0,57 | ~27 px |
| Giro | 9,2 (yaw 8–13°) | ~780 × 1630 px | ~725 px de largura | 0,62 | ~30 px |
| Limite da moldura (sai pelos lados, mirando o centro) | 6,63 (1,51× do frontal) | 1080 de largura | 1007 px | 0,86 | ~41 px |
| Limite da textura | 5,71 (1,75× do frontal) | maior que o quadro | 1170 px | 1,00 | ~48 px |

- **Frontal:** centro do celular em x 540; topo do aparelho por volta de y 150–250. Câmera olhando reto para −z,
  yaw/pitch/roll 0 (só assim a projeção para a passagem é exata).
- **Giro:** gire o **grupo do aparelho** em y (8–13°), pitch ≤ 4°, roll 0. A borda aparece com ~20 px (8 mm × sen 13°)
  e o reflexo do ambiente corre por ela. No plano, o giro anda ≤ 6°, num sentido só, sem ir e voltar. Alternar o lado
  do giro entre planos (esquerda, frontal, direita), nunca dois giros iguais seguidos.
- **Macro:** fora do 3D (seção 6 da skill e `camera-na-tela.md`). No 3D não passe de d ≈ 5,7 (a textura começaria a ser
  ampliada) e nunca chegue perto do `near` (4).
- A posição da câmera vai num `useLayoutEffect` (com efeito passivo o movimento atrasa um quadro).

## 6. Pílula da câmera frontal e o topo da tela

A captura do gravador começa o app em y 0 (no navegador emulado a área segura do topo é zero). Num celular de verdade,
o app instalado deixa a faixa da hora opaca e escura e começa abaixo dela. A pílula, no aparelho acima, ocupa da linha
~35 à ~141 da captura (≈ 12 a 47 px CSS): **por cima do cabeçalho do app**.

- Sem faixa superior na gravação: **celular sem pílula** (melhor um aparelho limpo do que esconder o escudo da torcida).
- Com faixa superior (gravador emulando a área segura de um iPhone: `--topo-seguro` do app em ~63 px CSS, o
  equivalente a 47 px × 1,35 do `index.css`): pílula sobre a faixa escura. Barra de status com hora e bateria
  continua proibida (não é do produto; o `device-frames` e o `photographing-software` concordam).

## 7. Tamanhos e limites do macro (recorte de L = 940 px de largura)

`corpo_no_quadro = corpo_CSS × 3 × L ÷ R` (R = largura da região em px da captura 3×). Caixa-alta ≈ 0,7 do corpo na
Archivo (confira medindo uma maiúscula num print: `verificacao.md`).

| Corpo no app (CSS) | Região máx. para corpo ≥ 40 px | fator | Região máx. para caixa-alta ≥ 40 px | fator |
|---|---|---|---|---|
| 12 px | 846 | 1,11 | 592 | 1,59 → só com região a 4× |
| 14 px | 987 | 0,95 | 691 | 1,36 → só com região a 4× |
| 16 px | 1128 | 0,83 | 790 | 1,19 |
| 18 px | 1170 (tela toda) | 0,80 | 888 | 1,06 |
| 20 px | 1170 | 0,80 | 987 | 0,95 |
| 24 px | 1170 | 0,80 | 1170 | 0,80 |

Com região a 4× a mesma região tem 4/3 dos pixels: o fator cai na mesma proporção (1,59 → 1,19; 1,36 → 1,02).

## 8. O que costuma dar quadro preto (resumo do `device-3d-stage`, adaptado)

- O render usa o OpenGL do `remotion.config.ts` (`angle` no Mac, `swangle` na nuvem): não passe `--gl` à mão.
  Entrega com concorrência 1 (MP4 idêntico).
- `delayRender` até a textura existir; no render, `advance(performance.now())` ao carregar e a cada `onVideoFrame`.
- `<Video headless>` dentro de `<Sequence layout="none">` com `trimBefore` em quadros; a velocidade da gravação na
  textura é feita calculando o quadro (o `playbackRate` não é respeitado na textura).
- Tela parada (PNG): o primeiro `advance` só depois que a textura foi ligada ao material (senão a tela sai vazia).
- Vídeo em WebM VP9 (o Chromium do estúdio não decodifica H.264 pelo WebCodecs).
- Confira a luma mínima do 1º quadro de cada plano com o celular (`verificacao.md`).
