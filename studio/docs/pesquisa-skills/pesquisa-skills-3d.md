# Pesquisa de skills: 3D, shaders, pós-processamento, partículas, iluminação e VFX

Data: 2026-12-20. Pesquisa feita com `gh api` REST (busca de repositórios e de código `filename:SKILL.md`).
O endpoint `repos/{owner}/{repo}` está bloqueado nesta sessão, então os metadados vieram de `search/repositories?q=repo:X`
e o conteúdo de `git clone --depth 1` em `/tmp/claude-0/s/191308205529/scratchpad/clones/` (só leitura; nada foi
executado nem instalado; nada foi escrito no repositório do projeto).

Stack do estúdio considerado: Remotion 4.0.535 + `@remotion/three` (ThreeCanvas) + R3F 9 + three 0.186 + GSAP 3,
1080×1920, render quadro a quadro.

## Critério de compatibilidade com render determinístico

Uma skill é "compatível" quando tudo que anima é função pura do quadro. Os pontos que reprovam ou exigem adaptação:

- `useFrame` do R3F ou `renderer.setAnimationLoop`: proibido no Remotion (a regra oficial `remotion-markup/3d.md`, já
  instalada em `studio/.claude/skills/`, diz isso).
- `THREE.Clock`/`THREE.Timer`, `performance.now()`, nó `time` do TSL, `uniforms.time += delta`: trocar por uniform
  alimentado por `useCurrentFrame() / fps`.
- `Math.random()` em partículas e instâncias: trocar por gerador com semente (ex.: mulberry32 por índice).
- Efeitos do `postprocessing` que usam o tempo interno do EffectPass (Noise/grão, Glitch): o `delta` vem do laço do R3F,
  não do quadro do Remotion. Grão de filme precisa ser efeito próprio com semente = quadro.
- WebGPU/TSL: o render headless do Remotion é comprovado com WebGL + `--gl=angle`; WebGPU no Chrome headless não foi
  comprovado por nenhuma das fontes lidas. Skills só WebGPU servem como referência conceitual.
- Movimento com integração de estado (partícula avança com `dt` de um quadro para o outro): reescrever como função
  fechada de `t` ou simular de forma determinística do quadro 0 até o quadro pedido.

## Tabela dos melhores (até 12)

| # | Repositório / skill | ★ | Licença | Último push | Nota (1–5) |
|---|---|---|---|---|---|
| 1 | sub-level/marketing-videos → `.claude/skills/device-3d-stage` | 97 | MIT | 2026-10-07 | **5** |
| 2 | michaelheina/threejs-cinematic-skill-for-agents → `threejs-cinematic-scenes` | 394 | MIT | 2026-12-10 | **4,5** |
| 3 | CloudAI-X/threejs-skills (13 skills) | 5.450 | MIT | 2026-10-19 | **4,5** |
| 4 | fahniazz/claude-shorts-skills → `cartoon-3d-short` (RENDERING, modo PBR, `fx_gate`) | 952 | MIT | 2026-12-15 | **4** |
| 5 | EnzeD/r3f-skills (11 skills) | 140 | MIT declarada só no README (sem arquivo LICENSE) | 2026-08-31 | **4** (com ressalva de licença) |
| 6 | scottstts/Threejs-Awesome-Graphics-Agent-Skills (28 skills) | 1.141 | MIT (+ GPL-3.0 em alguns exemplos) | 2026-12-04 | **3,5** |
| 7 | gokayfem/shader-skills → `shader-art-coding` | 1.340 | MIT | 2026-12-14 | **3,5** |
| 8 | EL4CTEO/blender-skills (28 skills, Blender 5.3) | 6.895 | MIT | 2026-12-16 | **3,5** |
| 9 | Moh4696/open-3d-skills → `render-reel`, `threejs-scene` | 799 | MIT | 2026-11-30 | **3** |
| 10 | cumalibilgic/cinematic-3d-video | 37 | MIT | 2026-12-18 | **3** |
| 11 | peterfox/agent-skills → `remotion-3d-background-developer` | 25 | MIT | 2026-04-15 | **3** |
| 12 | dgreenheck/webgpu-claude-skill → `webgpu-threejs-tsl` | 1.321 | MIT só no README | 2026-04-10 | **2,5** |

Referência que já temos: `remotion-dev/skills` → `remotion-markup/3d.md` (9.847 ★; licença da Remotion, não SPDX).
Já está instalada no estúdio. Ensina só o básico (TheeCanvas com width/height, nada de `useFrame`, `<Sequence layout="none">`).
Não traz nada sobre luz, pós ou acabamento.

## Detalhe por candidato

### 1. sub-level/marketing-videos: `device-3d-stage` (nota 5)
- Caminho: `.claude/skills/device-3d-stage/` (SKILL.md, `references/DeviceStage.tsx` 327 linhas, `DeviceModel.tsx`,
  `screen-projection.ts`, `ui-off-the-glass.md`). Também aparece copiado no agregador VisualxIntelligence/motion-tools-and-skills.
  Pegue da origem (sub-level), que tem LICENSE MIT próprio.
- O que ensina (é exatamente o nosso caso do celular 3D): celular GLB real dentro do `ThreeCanvas` do Remotion, com a
  gravação de tela tocando no vidro. A tela é `CanvasTexture` alimentada por `<Video headless onVideoFrame>` do
  `@remotion/media`. `useVideoTexture` e `useOffthreadVideoTexture` estão obsoletos. Para a tela sair com a cor exata
  do app: textura `NoColorSpace` + `ShaderMaterial` próprio com `toneMapped: false`; senão o ACES do corpo do celular
  "gradua" a interface e ela fica lavada.
- Os 8 problemas que dão quadro preto, já com a solução:
  1. `--gl=angle` e `--concurrency=2`;
  2. câmera no `useLayoutEffect`, senão fica um quadro atrasada;
  3. `advance()` no render e `invalidate()` só no Studio;
  4. `delayRender` até o GLB carregar;
  5. `onLoaded` memoizado;
  6. primeiro `advance` adiado quando a tela é imagem parada;
  7. corte de trecho um quadro depois do corte da gravação;
  8. render final com `--scale=2` e redução Lanczos.
- Também traz: enquadramento medido (tabela de distância da câmera × % do quadro), multiplicador de 1,3 no dolly para o
  vertical, projeção de camada DOM sobre a tela, a técnica de "UI saindo do vidro" e o mesmo palco servindo para
  stills (PNG com fundo transparente).
- Determinismo: compatível. Foi feito para o render do Remotion. Atenção: a skill fixa `@remotion/*` 4.0.454, que
  precisa ser trocado pela nossa versão exata (4.0.535). Ela mesma avisa que versões diferentes criam duas cópias do
  `remotion` e o palco renderiza vazio.
- Scripts: nenhum executável dentro da skill (os .tsx são referência). O projeto-modelo tem `scripts/render-supersampled.sh`.
- Riscos: 97 estrelas (projeto pequeno). O exemplo usa a Higgsfield (B-roll por IA, pago), que não precisamos. O resto é independente.

### 2. michaelheina/threejs-cinematic-skill-for-agents: `threejs-cinematic-scenes` (nota 4,5)
- Uma skill de 199 linhas mais 11 referências (685 linhas) e o código completo de dois trailers (three r187).
- O que ensina: a skill mais "de cinema" encontrada. A cadeia de pós tem ordem e números calibrados em produção:
  - MSAA 4;
  - SAO com ruído fixo por pixel;
  - DOF com bokeh oval anamórfico e borda suave;
  - motion blur por reprojeção com teste de profundidade;
  - bloom com primeira redução ponderada (Karis);
  - streaks anamórficos sutis (0,085);
  - god rays só no céu;
  - film pass: distorção 0,085, aberração cromática 0,0034, halation, Hable, grade, vinheta e grão 0,05.
  
  Também traz:
  - grade "filme, não sépia": quente só nos médios e altos, sombras frias, S-curve 0,5, cor +10%;
  - grade noturna medida (sombras teal, ponto de preto);
  - linguagem de câmera: velocidade constante, corte no meio do movimento, rack focus em dioptrias, "focus breathing" e mão de operador (±5 cm, roll 0,2°);
  - "metal sem brilho estourado" (clamp de luminância ~14 antes do MSAA, para evitar cintilação);
  - catálogo de bugs (sintoma → causa → correção) e o teste de "artefato só aparece em movimento".
- Determinismo: regra 6 da própria skill: "tudo que anima é função pura do tempo do trailer T". É compatível no
  conceito, mas o motion blur suaviza o `dt` real do navegador. No Remotion o `dt` é fixo (1/fps), então simplifica.
- Precisa adaptar: é three.js puro com passes próprios (não R3F nem `@react-three/postprocessing`). Os shaders GLSL dos
  passes podem virar `Effect` customizados do `postprocessing`. Céu, nuvens e terreno não interessam. Pós, grade, lente,
  câmera e luz interessam.
- Scripts: `tools/` do exemplo (`build.mjs`, `cams.mjs`, `seq.mjs`, `flick.mjs`, mapa de cintilação, `measure.py` para
  medir percentis de luminância e saturação contra a referência). Usam Playwright + SwiftShader.
- Riscos: pesado (volumétricos a meia resolução, 56 amostras de DOF). Em 1080×1920 com `--scale=2` o render fica lento. Use o subconjunto.

### 3. CloudAI-X/threejs-skills (nota 4,5)
- 13 skills (~6.000 linhas): fundamentals, geometry, materials, lighting, textures, shaders, postprocessing,
  animation, loaders, asset-pipeline, performance, interaction, react-three-fiber.
- Qualidade: alta e atual. Diz "Targets three.js r186", a nossa versão exata. A ordem dos passes está correta:
  RenderPass → efeitos lineares → SMAA → OutputPass → FXAA. Também acerta:
  - bloom seletivo, DOF, SSAO, RectAreaLight, IBL, luz de contato;
  - SunLight com sombras em cascata;
  - seção WebGPU/TSL e `RenderPipeline` (r183);
  - "Common Mistakes" com APIs obsoletas (Clock → Timer);
  - R3F v9: `frameloop="never"` + `advance()`, tone mapping ACES padrão do fiber, `flat`/`linear`.
- Lacuna: não cobre `@react-three/postprocessing` (pmndrs). O pós é com o EffectComposer do three, então complementa com a EnzeD.
- Determinismo: é tempo real (`Timer`, `Math.random` nos exemplos). Serve como referência de API, não como receita de animação.
- Scripts: nenhum, só documentação. Risco baixo.

### 4. fahniazz/claude-shorts-skills: `cartoon-3d-short` (nota 4, como referência)
- O tema (cartoon contado em história) não é o nosso. O valor está na **mesma pilha que a nossa**: Remotion 4.0.540,
  fiber 9.8.2, `@react-three/postprocessing` 3.0.4, `postprocessing` 6.36.6, 1080×1920, com o `<EffectComposer>` do
  R3F dentro do ThreeCanvas e comprovado em produção.
- O que aproveitar:
  - `references/RENDERING.md` e `bible/modes/pbr.md` trazem a cadeia N8AO → LensBlur → Bloom (threshold 1,0; intensidade 0,5–0,6; mip fixado em 1920 de altura) → Neutral tone map → HueSaturation/Contrast por plano → Vinheta. Cada parâmetro de pixel escala com altura/1920. A luz é IBL de HDRI Poly Haven (CC0) mais um sol com sombra 4096. "A saturação vem do albedo, não do grade" (medido).
  - O **portão de QA de efeitos** (`templates/scripts/fx_gate.mjs`):
    - `npm ls postprocessing three @react-three/postprocessing` precisa mostrar exatamente uma versão de cada;
    - render A/B de cada efeito ligado e desligado (se menos de 0,5% dos pixels mudam mais que 3/255, o efeito não está rodando);
    - log `[FX] ativo`;
    - relatório antes do render final.
  - Lições: os primeiros quadros de cada aba saem errados com concorrência maior que 1 (re-renderize os quadros 0–15 com `--concurrency=1`); concorrência 2–3 em cenas grandes; o grão de filme foi desligado porque inflou o arquivo de 250 MB para 910 MB e virou "mingau" depois da compressão da rede social.
- Scripts: vários `.mjs` (`fx_gate`, `render_final`, `frame_check`, `dump_shots`) e Python (`export_extras`, `hdr_sky`).
- Riscos: muita coisa específica do canal deles (regras do usuário, narrador, Minecraft). Extraia, não instale.

### 5. EnzeD/r3f-skills (nota 4, ressalva de licença)
- 11 skills curtas (~80 linhas cada) que mudam decisões em vez de catalogar API. Alvo explícito: Fiber 9.7 / React 19 /
  `@react-three/postprocessing` 3.1 / `postprocessing` 6.39 em WebGL.
- `r3f-postprocessing` é a melhor referência curta do pmndrs encontrada:
  - o composer desliga o tone mapping do renderer, então use o efeito `ToneMapping` no fim;
  - bloom antes do tone map, com valores emissivos HDR;
  - `SelectiveBloom` só quando precisa de seleção, e ele exige `lights`;
  - SSAO exige `enableNormalPass`;
  - o `target` do DOF é posição no mundo;
  - "um dono renderiza a cena", nada de `gl.render` extra;
  - não empilhar MSAA, SMAA e FXAA;
  - não recriar o composer por quadro para animar uniform.
- Mais: avaliações (`evals/`), validação em navegador (`scripts/check-browser.mjs`) e checagem de versões (`check-releases.mjs`).
- Determinismo: as skills de animação são de tempo real (`useFrame`). Use pós, materiais e luz; ignore animation/interaction/physics.
- Licença: o README diz "MIT — use freely", mas não há arquivo LICENSE e o GitHub mostra "sem licença". Adotável com
  atribuição. O ideal é pedir ao autor que adicione o arquivo, ou só se inspirar e reescrever.

### 6. scottstts/Threejs-Awesome-Graphics-Agent-Skills (nota 3,5)
- 28 skills, incluindo router, reference-reading, camera-direction, lighting-and-gi, bloom, exposure-color-grading,
  temporal-stability, image-pipeline, procedural-vfx, SSAO e visual-validation. Tem galeria de exemplos e instalador `npx`.
- Qualidade: excelente nos **princípios**:
  - bloom como "veiling glare" com hierarquia de luminância (sol > luminárias > letreiros > superfícies);
  - limiar acima da superfície mais clara que não deve brilhar;
  - nada de bloom "pipocando" na borda do quadro;
  - um único tone map (AgX/ACES/Neutral);
  - "o grade não conserta luz errada";
  - "nenhum flare, sunburst, sujeira de lente ou grão pesado que não foi pedido";
  - estabilidade temporal (cintilação sub-pixel).
- Encaixa com a queixa de "poluído".
- Problema: 131 arquivos dependem de WebGPU/TSL (`RenderPipeline`, `BloomNode`, `GTAONode`) e só 27 citam WebGL. As
  receitas de código não servem direto no nosso pipeline WebGL + pmndrs.
- Licença: `MIT AND GPL-3.0-only`. O GPL vale só para alguns assets de exemplo (poça de chuva, areia deformável etc.,
  listados em `source_materials/THIRD_PARTY_NOTICES.md`). Não copie esses exemplos.
- Scripts: instalador `bin/*.mjs`, validadores, servidor da galeria.

### 7. gokayfem/shader-skills: `shader-art-coding` (nota 3,5)
- Skill de GLSL procedural (Shadertoy/WebGL2) com biblioteca testada (SDF, raymarching, ruído, nuvens), convenções
  claras (pipeline de cor linear → exposição → AgX → sRGB → dither TPDF; contrato `map()` com id de material; modos de
  debug) e checagem de compilação.
- Uso para nós: fundos sutis, transições por shader, texturas procedurais das placas, `ditherTPDF` contra banding em
  gradiente escuro (importante para compressão de Reels).
- Determinismo: o Shadertoy usa `iTime`. Basta alimentar com `frame/fps`. Compatível.
- Scripts: Python só com biblioteca padrão (`glsl_tools.py` bundle/check/search, `build_viewer.py`). `glslangValidator` é opcional.
- Riscos: foco em "arte de shader" (cenas raymarched inteiras), o que pode levar a fundos chamativos. Use com contenção.

### 8. EL4CTEO/blender-skills (nota 3,5)
- 28 skills para Blender 5.3: modelagem hard-surface, materiais PBR, baking de textura, lighting-lookdev (rig de
  estúdio, HDRI, fundo infinito, turntable), camera-framing, export-pipelines (GLB "web" com compressão, reimportação
  para conferir medidas, UVs e materiais) e asset-qa.
- Uso para nós: modelar a cadeira/placa da arquibancada e o celular com bevel real, assar AO e luz em textura e
  exportar GLB leve e conferido. É a melhor rota para "profundidade" sem pesar o render do Remotion.
- Scripts: `blender-core/scripts/run_in_blender.py` mais ferramentas por skill (Python bpy, rodam no Blender local).
- Riscos: exige Blender instalado no Mac/Windows do dono. Não é MCP (bom: não dá controle remoto ao agente).

### 9. Moh4696/open-3d-skills: `render-reel` e `threejs-scene` (nota 3)
- `render-reel` faz um reel de produto "3D em processo": o mesmo objeto passa por vários looks (estúdio mono com piso
  espelhado, light-box colorido, troca de acabamento com linha de varredura, wireframe, nuvem de pontos). Tem
  `CameraTrack` com rampas de velocidade até o corte e `study_reference.py`, que lê um vídeo de referência e gera folha
  de contato, cortes e ritmo.
- `looks.md` traz valores testados, por exemplo:
  - "prata vira ouro rosé se o ambiente for todo coral";
  - espelho a 1/3 da resolução com blur 1,5 contra efeito de tela;
  - espelhar a câmera, não a geometria.
- Determinismo: tem gravação quadro a quadro (`?record=1` + `frame-capture`). Compatível no conceito.
- Precisa adaptar: three r169 puro, sem R3F.

### 10. cumalibilgic/cinematic-3d-video (nota 3)
- Pipeline próprio (cena HTML com `seek(t)`, Chrome headless e ffmpeg) que duplica o Remotion.
- Regras corretas: função pura de `t`, `rng()` com semente, nada de `Date.now`/`getDelta`, HDR acima de 1 para o bloom.
- Vale ler `references/looks.md` (6 looks com valores exatos) e `cinematography.md`. O exemplo `product-turntable`
  (luz de estúdio, piso refletivo) se parece com o plano do celular.
- Scripts: `scripts/render.mjs` (Puppeteer + ffmpeg, com `--doctor`). Não precisamos.

### 11. peterfox/agent-skills: `remotion-3d-background-developer` (nota 3)
- Feita para o Remotion: fundos procedurais em GLSL dentro do ThreeCanvas, com `frame` como uniform e as regras
  oficiais repetidas. Cinco receitas: gradiente líquido, plasma, aurora, galáxia, geométrico.
- Risco de estética: são exatamente os fundos "que chamam muita atenção" de que o dono reclamou. Use só como modelo de
  shader de fundo determinístico, não o visual.

### 12. dgreenheck/webgpu-claude-skill (nota 2,5)
- Guia bom de TSL e WebGPURenderer (atualizado para `RenderPipeline` r183), mas os exemplos usam o nó `time`
  (relógio real) e WebGPU. Só vale se algum dia o Remotion renderizar WebGPU de forma confiável.
- Licença só no README (sem LICENSE).

## Descartados relevantes (e por quê)

| Repositório | ★ / licença | Motivo |
|---|---|---|
| ahujasid/mcp-for-blender | 40.232 / GPL-3.0 | É servidor MCP, não skill. Executa Python arbitrário no Blender a partir do chat (risco). Para gerar modelos, as skills com scripts locais da EL4CTEO bastam. |
| arjun988/blender-skills | 8.756 / MIT | 190 skills genéricas de estilos de jogo, dependentes de Blender MCP. Texto raso (ex.: "Lighting Artist" com listas). |
| linegel/threejs-complete-set-of-skill | 34 / ISC | Só WebGPU/TSL (bloom com `BloomNode`, oceanos, planetas). Repositório de 560 MB. |
| emalorenzo/three-agent-skills | 86 / MIT (README e package.json, sem LICENSE) | Centrado em `useFrame`, zustand e desempenho em tempo real. Parado desde jan/2026. |
| iart-ai/webgl-animation-skills | 92 / MIT | Partículas com `Math.random` e integração por `dt`. Genérico. |
| cesartevisual/threejs-skills | 33 / MIT | 26 skills de ~16 linhas: só listas do que considerar, sem receita. |
| FreekHeijting/Three.js-Claude-Skill-Package | 57 / MIT | Correto mas genérico (r160+). Avisa bem para não misturar EffectComposer do three com o pmndrs, mas a CloudAI-X e a EnzeD cobrem melhor. |
| majidmanzarpour/threejs-game-skills | 3.889 / MIT | Foco em jogo (gameplay, HUD). A ideia "forma antes de glow" é boa e já está nas escolhidas. |
| viettranx/3dviz-pro-max | 1.816 / MIT | Visualização científica e explicativa. 410 scripts e catálogo pesado. Fora do foco publicitário. |
| StarKnightt/world-taste | 426 / MIT | Mundos e paisagens (terreno, água, grama). O processo "declare antes de construir" é bom; o conteúdo não. |
| kiselas/every-frame-is-code | 146 / MIT | Runtime próprio (canvas/film.js). Concorre com o Remotion. |
| maomyu/motion3d-skills | 9 / MIT | WebGPU, tom de marketing, pouca adoção. |
| wolffe/three.js-skills | 15 / MIT | Ambientes, personagens, veículos. Fora do foco. |
| Felpborges/motion-3d-por-referencia | 41 / **sem licença** | Em português e bem pensado (medir a referência, construir objetos em paralelo), mas sem licença não é adotável. Serve só de inspiração de método. |
| shaderera/shaderera | 8 / MIT | Plataforma própria (CLI + MCP, Node 24) que substituiria o Remotion. Aprisiona. |
| make-pictures/make-pictures-studio | 6 / MIT | Pouca adoção. As skills 3D são genéricas. |
| mromidev/claude-animated-shorts, doorlessai/explainer-video, WinkLore, thuann-vn etc. | 7.344 / 4.181 … MIT | Shorts de cartoon contados em história. A fahniazz (mesma família) já cobre a parte útil. |
| VisualxIntelligence/motion-tools-and-skills | 35 / MIT | Agregador que copia skills de terceiros. Bom índice (`SOURCES.md`), mas pegue cada skill na origem. |
| sickn33/agentic-awesome-skills | 52.483 / MIT | Agregador de 3.800+ skills com espelhos (ex.: `threejs-postprocessing` copiado da CloudAI-X). Procedência difusa. |
| ComposioHQ, travisvn, BehiSecc (awesome-claude-skills) | 81.955 / 16.146 / 10.568, sem licença | Quase nada de 3D (0–2 linhas). |
| zhuyansen/awesome-claude-video-skills | 4.067 / NOASSERTION | Bom índice de vídeo (83 linhas sobre 3D), mas os itens são majoritariamente shorts de cartoon. Usado para achar candidatos. |
| dgreenheck/webgpu-claude-skill | 1.321 / só README | Ver item 12: WebGPU e relógio real. |

## Top 5 recomendado

1. **device-3d-stage (sub-level/marketing-videos)**: resolve o maior problema do vídeo anterior (o mockup do celular
   ruim) na nossa pilha exata, com os 8 problemas de quadro preto já resolvidos e o enquadramento vertical medido.
   Adaptar a versão para 4.0.535 e trocar a gravação por telas do nosso app.
2. **threejs-cinematic-scenes (michaelheina)**: o "acabamento de publicidade". Dá a ordem da cadeia de pós, os números
   de lente e grão, a grade "filme, não sépia", a câmera com intenção e o catálogo de bugs de cintilação. Portar só pós,
   grade, câmera e luz para `Effect`s do pmndrs.
3. **CloudAI-X/threejs-skills**: referência de API exata para three r186 e R3F v9 (luz, IBL, sombras, materiais,
   shaders, pós). Evita código obsoleto. Não tem scripts e o risco é zero.
4. **fahniazz `cartoon-3d-short` (só RENDERING, modo PBR e `fx_gate`)**: prova que o `EffectComposer` do R3F funciona
   no ThreeCanvas em 1080×1920 e dá o **portão de QA** (versões únicas, A/B por efeito, primeiros quadros por aba). Com
   ele, "o efeito está mesmo lá e não cintila" vira verificação objetiva antes do render final.
5. **EnzeD `r3f-postprocessing`, junto com os princípios da scottstts `threejs-bloom`/`threejs-exposure-color-grading`**:
   as regras curtas e corretas do pmndrs (tone map no fim, bloom em HDR, quando usar seletivo, sem empilhar AA) mais a
   filosofia anti-poluição (hierarquia de luminância, nada de flare ou grão não pedido, um tone map só). Ressalva: a
   EnzeD não tem arquivo LICENSE, então use para inspirar e reescreva.

Para gerar modelos (placa da arquibancada, celular com bevel e AO assado), adicione a **EL4CTEO/blender-skills**
(`blender-hardsurface-modeling`, `blender-texture-baking`, `blender-export-pipelines`), que roda no Blender local do dono.

## O que é ÚNICO para a Somos Organizada (vale escrever como skill própria)

Nenhum repositório cobre os itens abaixo. São eles que dão identidade e harmonia:

1. **`somos-mosaico-arquibancada`**: arquibancada de placas que viram (card stunt / mosaico).
   - `InstancedMesh` de placas com material de duas faces (frente na cor da torcida, verso neutro ou escudo).
   - Mapa imagem → placa (cada pixel do escudo ou da palavra vira uma placa).
   - Atraso por instância com semente e função de onda (ola) que se propaga da câmera ou do centro.
   - Giro com overshoot pequeno.
   - Tudo função de `frame`, sem estado entre quadros.
   - Luz rasante dos refletores realçando a virada.
   - Limites de densidade para o celular não virar "mar de quadradinhos".
   - Testes de flicker em placas de borda (moiré em 1080 px).
2. **`somos-luz-de-estadio`**: bíblia de luz e grade da marca.
   - Refletores como fontes HDR com hierarquia (refletor > tela do celular > placas emissivas > resto).
   - Névoa e god rays dos refletores no máximo em um plano por vídeo.
   - Grade noturna de estádio (sombras frias, LED branco nas altas, sem sépia).
   - Tons da marca medidos por percentil, como no `measure.py` do michaelheina.
   - Bloom com limiar acima da arquibancada iluminada.
   - Grão de filme como `Effect` próprio com semente = quadro, intensidade baixa e conferido depois da compressão do Instagram.
3. **`somos-celular-3d`**: o `device-3d-stage` adaptado e congelado na nossa versão.
   - GLB do celular modelado uma vez.
   - Tela com telas reais do app (`NoColorSpace` + `toneMapped:false`).
   - Tabela de enquadramentos já medida para 1080×1920.
   - Regra "a câmera narra, sem legenda sobre o aparelho".
   - "UI saindo do vidro" para mostrar uma tela do painel (ex.: repasse de 8–10% por transação).
4. **`somos-harmonia-de-quadro`**: regras de composição anti-poluição. No máximo um elemento-herói por plano, um efeito
   "alto" por plano, área segura das legendas do Reels, fundo sempre mais escuro e desfocado que o herói (DOF em vez de
   fundos procedurais chamativos) e nada de slogan ou nome repetido em toda cena. Nenhuma skill pública trata isso para o
   nosso formato. A da scottstts tem os princípios, mas em WebGPU.
5. **`somos-fx-gate`**: QA de render baseado no `fx_gate` da fahniazz:
   - `npm ls` com versões únicas de remotion, @remotion/three, three, postprocessing e @react-three/postprocessing;
   - A/B de cada efeito;
   - tira de 10 quadros seguidos por plano para pegar cintilação;
   - re-render dos primeiros quadros com concorrência 1;
   - conferência depois de recomprimir como o Instagram.

## Observações de compatibilidade de versões
- Nossa pilha: three 0.186. A CloudAI-X mira r186 (casa). A EnzeD mira fiber 9.7 + `postprocessing` 6.39. A fahniazz
  roda `postprocessing` 6.36.6 com three 0.170. Antes de adotar o `@react-three/postprocessing`, confira se os peers
  aceitam three 0.186 e se fica uma única cópia de cada pacote.
- `@remotion/three` e `@remotion/media` precisam ter versão **igual** a `remotion` (4.0.535), senão o palco renderiza vazio (device-3d-stage).
- Render com `--gl=angle`, concorrência baixa (2–3) e supersample (`--scale=2` mais redução Lanczos) para cantos e linhas finas.
