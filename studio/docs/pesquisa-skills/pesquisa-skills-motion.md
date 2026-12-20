# Pesquisa de skills: motion, animação, transições, tipografia cinética, legendas e feitura de vídeo

Data: 20/12/2026. Estúdio: Remotion 4.0.535 + React Three Fiber + GSAP 3.15, 1080×1920 (Reels), render determinístico.
Nada foi instalado e nada foi escrito no repositório. Os repositórios foram clonados (`git clone --depth 1`) só para leitura em
`/tmp/claude-0/s/191308205529/scratchpad/repos/`. Nenhum script deles foi executado.

## Método e limites

- `gh api repos/...` (REST por repositório) está **bloqueado** nesta sessão (403 "access not enabled"); funcionam a busca
  (`search/repositories`, `search/code`) e o `git clone` público. Por isso estrelas, licença e último push vêm da busca e o
  conteúdo vem do clone (licença conferida no arquivo LICENSE, que às vezes difere do que o GitHub mostra).
- Buscas feitas: motion skill claude, remotion skills, kinetic typography skill, animated captions remotion, motion design agent
  skills, hyperframes, transitions skill, app mockup video skill, awesome claude skills, awesome agent skills + 3 buscas de
  código `filename:SKILL.md` (phone mockup, kinetic captions vertical, react-three-fiber remotion). Também li duas listas
  curadas: `zhuyansen/awesome-claude-video-skills` (CC0, 713 repos, com teste ponta a ponta de 16 skills) e
  `frankxai/awesome-motion-design-agent-skills` (CC0).
- ~40 repositórios abertos; SKILL.md lido em todos os relevantes, referências lidas nos principais.

## 1. O que já está instalado: há versão mais nova?

| Pacote | Instalado | Upstream hoje | O que mudou | Recomendação |
|---|---|---|---|---|
| `remotion-dev/skills` | commit `7ba4dcf`, v4.0.535 | commit `5aa7ec5` (14/12/2026), **v4.0.550** | 2 skills novas: `remotion-elements` (instala componentes prontos de "Element libraries" via `npx remotion elements use`) e `remotion-license`; em `remotion-markup` entraram `color-correction.md` (Levels, Curves, LUT .cube), `video-matting.md`, `arabic-text.md` e **saiu** `voiceover.md`; `transitions.md` reescrito (aponta para o `Chapter` do `remotion-interactivity`). A `remotion-license` cita uma página "5.0 changes" da licença. | Só atualizar junto com o Remotion (a versão da skill acompanha a do pacote): quando subir para 4.0.550 com `remotion-upgrade`. Guardar a nossa cópia de `voiceover.md` se ela for útil. `color-correction.md` vale para gravações de tela. |
| `greensock/gsap-skills` | commit `aed9cfd` (21/04/2026) | **mesmo commit** | nada novo; upstream tem `gsap-scrolltrigger` e `llms.txt`, que já foram pulados de propósito | nada a fazer |

## 2. Os melhores (até 12)

Nota de adequação 1 a 5 para o nosso caso (Reels 9:16, Remotion + R3F + GSAP, tela de app no celular, legenda, narração ElevenLabs).

| # | Repositório | ★ | Licença (arquivo) | Último push | O que tem | Scripts | Nota |
|---|---|---|---|---|---|---|---|
| 1 | Tejashmakwana/motionmaxxing | 2.326 | Apache-2.0 (+NOTICE: terceiros com licença própria) | 06/10/2026 | 1 skill + 14 referências (judgment, slop, layout, ui-demo, transitions, type, sound-sync...) + 53 "momentos" medidos | `look.py`, `lint.mjs` (gates), `voice.py` (ElevenLabs), `sync.mjs`, `brand.mjs`, `render.mjs`, `mix.py`... | 5 (doutrina) |
| 2 | heygen-com/hyperframes | 110.815 | Apache-2.0 | 20/12/2026 | `.claude/skills`: motion-doctrine, cut-the-curve, captions-overlay, oversized-cursor, seam-craft, changelog-video; `skills/hyperframes` + `references/types/vertical.md` | `seam-gate.mjs`, `seam-stamp.mjs`, `align-captions.mjs` (para HTML) | 4,5 (doutrina) |
| 3 | echris6/motion-video-kit | 1.535 | MIT | 14/10/2026 | `business-motion-film`: quality-bar, gauntlet (crítico independente), motion-grammar, launch-film-notes (28 filmes), audio, three-js-patterns | `frozen-time.sh`, `loudness.sh`, `contact-sheet.sh`, `backtime-music.py`, `solve-sfx-gains.py`, `sfx-candidates.py` | 4,5 |
| 4 | Vincentwei1021/video-shotcraft | 28.053 | Apache-2.0 | 20/12/2026 | 1 skill Remotion, 124 cartões de plano (typography 22, ui-entrance 21, transition 15, effects 15, interaction 11, opening 11, camera 10...), `aesthetic-rules.md` (regras com caso real), `final-review.md`, sound-design, beat-sync | Python (librosa, Freesound), `render-stills-fast.mjs`, workbench, export CapCut, **upload para redes** | 4,5 |
| 5 | dev-isaacmello/extreme-motion-design | 76 | MIT | 14/10/2026 | 1 skill **em português**, Remotion, template próprio, 17 referências (doctrine, direction, narration, qa, critic, blocks, técnicas) | `lint.py`, `layout.py` (texto cortado/pequeno/fora da área segura), `qa.py`, `score.py` (ElevenLabs frase a frase com timestamps), `tts.py --normalize-only` (pt-BR: "R$ 49,90", "14h30"), `beats.py`, `mix.py`, `contact_sheet.py`, `render.cjs` | 4,5 |
| 6 | digitalsamba/agent-video-toolkit (skill `synthetic-ui-demo`) | 3.095 | MIT | 20/12/2026 | Refaz as telas do app como React estático a partir do código-fonte e anima com cursor e câmera roteirizados no Remotion (`Stage`, `Cursor`, `typed`, `cursorAt`); recorte 9:16 que segue o cursor | componentes TS em `lib/components`; o kit inteiro tem muito mais (RunPod, LTX, Blender) | 4,5 (para "tela de app") |
| 7 | IskakovDamir/apple-motion | 28 | MIT | 29/09/2026 | Remotion: números medidos quadro a quadro em 6 recaps (ritmo, tamanho de letra, springs calibradas, transições: 92% corte seco); biblioteca `KineticText`, `DeviceFrame`, `Counter`, `Move`, `transitions.tsx` | `vo_cards.py` (cartões ancorados em palavras da narração via faster-whisper), `master.sh` (loudnorm), `check_render.py`, `synth_audio.py` | 4 |
| 8 | noamdorr/saas-product-demo-video | 100 | MIT | 07/11/2026 | Remotion: filme de produto com telas reais, um único ponto de aprovação (cena de abertura + 1ª cena de produto), lista do "visual de template", "o quadro do corte carrega uma imagem", modo guiado por narração | `detect-beats.py` (librosa), folhas de contato | 4 |
| 9 | liyupi/ai-promo-video-maker | 553 | MIT | 09/10/2026 | Remotion + ElevenLabs (em chinês): narração frase a frase com verificação por transcrição Scribe, checagem de nomes de marca, ducking, margem voz/música ≥ 8 dB, -14 LUFS, prints 4K reais | `elevenlabs.py vo/check-mix`, `mix.py`, `shot.py` (Playwright), `doctor.py` | 4 |
| 10 | Remocn/remocn | 2.271 | MIT | 14/12/2026 | Registro de 935 componentes Remotion (shadcn): transições (whip-pan, match cuts, morphs), tipografia, números, molduras de aparelho, cenas de app mobile, legendas | instala via `shadcn add`; catálogo e MCP remotos (remocn.dev) | 3,5 |
| 11 | Liamrjohnston/shotlist | 12 | MIT | 15/12/2026 | 34 planos Remotion **nativos 9:16**: `PhoneTurn`, `ExplodedView` (página em camadas com câmera), `FragmentSnap` (de um botão até a página inteira), `CostDrop`, `UsageBar` | projeto Remotion | 3,5 |
| 12 | charlie947/motion-graphics-skills | 1.076 | MIT | 11/10/2026 | 15 skills; `motion-effects` (16 receitas "uma coisa vira outra": botão→player, card→workspace, dashboard zoom...), `reel-export` (H.264, yuv420p, bt709, faixa limitada, faststart, ffprobe) | nenhum executável relevante (prompts e ffmpeg) | 3,5 |

### Fichas

**1. motionmaxxing** (Apache-2.0). Melhor texto de direção que encontrei. Lista "Never ship" que bate exatamente com as queixas do dono:
nome da marca ou do filme num canto, rótulos em caixa-alta espaçada, contadores "02 / ...", **slogan**, "card pequeno num vazio"
(objeto de 0,3 W), objeto fixo na mesma posição por 3+ planos, final em "rodapé de site" (logo + tagline + botão + URL) e cartão
final segurado mais de 1,4 s. Leis medidas: cortar em movimento; entrada desacelera (quase todo o trajeto nos 4 a 8 primeiros
quadros), saída acelera; mediana de movimento ~10 quadros; no máximo uma mola visível por filme; quase nada aparece por fade;
**1 herói por quadro (máx. 3)**; palavras a 2–12 quadros uma da outra; texto na tela 0–2 quadros antes de ser falado. Para tela de
app (layout.md R5.1b, R9.4): texto de UI ≥ 0,04 H e fragmento ≥ 0,55 W (ou cortado pela borda); ampliar com a câmera, não
aumentando a fonte; **celular com os cantos de cima fora do quadro** ("um celular inteiro é mockup; cortado é objeto na mão").
Riscos: runtime é HTML/HyperFrames (não Remotion); "vive dentro do FinalMotion" (produto comercial do autor); NOTICE avisa que
componentes de terceiros embutidos têm licença própria; `voice.py` lê a chave da ElevenLabs de `.env`/`~/.elevenlabs`.
Uso para nós: referências como base de uma skill própria; não instalar o runtime.

**2. hyperframes** (Apache-2.0, HeyGen). As skills de `.claude/skills/` estão marcadas `internal: true`, mas são o melhor material de
**transição** encontrado: "lei do vetor" (o jeito que a cena A sai define como a B entra: mesmo eixo, mesma direção, mesma velocidade,
corte no meio do movimento; em Z vale o sinal da escala), uma "corrente" de direção por filme, **2–3 transições por filme e repetir**,
"carregador" (objeto que atravessa o corte), proibido "wobble" ocioso (respirar/flutuar para encher tempo), pausa de 0,3–0,75 s antes
do clímax, desfoque de 10 px em texto e 18–20 px em tela cheia. `captions-overlay`: modelo **drop / rail / embed** (descarta muleta,
trilho de legenda limpa é o padrão, "embed" atrás do assunto é raro: ≤1 por frase) e "legenda é camada por cima, não faixa reservada".
`references/types/vertical.md`: zona livre de Reels/TikTok/Shorts em 1080×1920 = **y 288–1248, x 120–888** (estreita para 780 px
abaixo de 840 px por causa da coluna de botões do TikTok); quadro 0 é a miniatura e o gancho; título ~×1,35 maior que no 16:9; nada
legível abaixo de 28 px; planos de 1–2 s, batida nova a cada 2–4 s. `oversized-cursor`: cursor grande (≈7% da largura) como
protagonista que leva o olho e "clica" a próxima ação. Riscos: o CLI manda "usage note" (telemetria) e consulta plano pago; os
scripts `seam-gate` só valem para HTML. Uso: portar a doutrina para Remotion (TransitionSeries + GSAP), não instalar.

**3. motion-video-kit** (MIT). Barra de qualidade mensurável: tempo congelado ≤ ~1 s por 30 s, nenhuma pausa > 0,6 s salvo CTA;
-14 LUFS (peças com energia) ou ~-16 (calmas), pico ≤ -1 dBTP; efeitos ~+4 dB na própria banda sobre a música; contraste AA;
**assunto principal ocupa 60–85% do quadro**; quadro 0 já composto; sem colisão de textos durante transições; espaçamento igual.
"Gauntlet": quem fez não aprova; crítico novo a cada rodada verifica a lista da anterior. Lista de rejeições reais de clientes
("muito espaço desperdiçado", "fica tempo demais", "efeitos sonoros amadores"). Scripts curtos e legíveis (só ffmpeg/numpy). Foco
16:9 e HTML/GSAP para o filme, mas regras e scripts servem para Remotion. Risco baixo.

**4. video-shotcraft** (Apache-2.0, em chinês). O mais completo em Remotion. `aesthetic-rules.md` traz regras com o caso que as
originou: R1 informação-chave segura ≥ 1 s; R2 velocidade vem de aceleração, nunca movimento uniforme; R3 "na dúvida, mais lento"
(abertura ≥ 3 s, interação na velocidade de um humano); R4 batida de música não sacode a tela: impacto na tela inteira no máximo 3
vezes no filme; Q1 tela real por captura (2x) e dados fictícios/sem cliente; **Q2 texto de UI em 3D borrado: rasterizar a 2–4x
e reduzir, usar CSS `zoom` em vez de `transform: scale`** (resolve "mockup ruim"). Cartões de plano por categoria com código-demo
calibrado; revisão final por subagente limpo com evidência por quadro. Riscos: foco em produto web 16:9; instrui a pedir menção ao
autor e a oferecer vitrine; tem fluxo de **publicação em redes** (não usar); 100 MB; músicas Mixkit com uma sem origem conferida.
Uso: ler cartões e regras como referência; copiar ideias, não o pacote.

**5. extreme-motion-design** (MIT, Isaac Mello, em português). Única encontrada em pt-BR e em Remotion com ElevenLabs. Regras
concretas: texto fica ≥ 1,5 s + 0,3 s por palavra, **≤ 17 caracteres/s em pt-BR**, no máximo 2 linhas de 32–42 caracteres;
em 9:16 texto entre y 360 e 1420; letra ≥ 28 px; uma ação primária por vez (secundárias ≤ 30% da amplitude, ambiente ≤ 5%);
stagger total ≤ 500 ms; saída ~75% da entrada; hold de 0,4–0,8 s após cada chegada; motion blur só em 1–3 batidas e nunca em texto
lido; "sem gradiente roxo, sem tudo em fade, sem glow genérico, sem tudo centralizado"; nenhum número inventado. Proíbe `useFrame()`
do R3F (coerente com o nosso render determinístico). `score.py` gera voz frase a frase pelo endpoint `with-timestamps` passando a
frase anterior e a seguinte (continuidade de entonação) e escreve a partitura `timeline.json`; `tts.py --normalize-only` mostra como
números e moeda serão lidos. Riscos: autor único, 76 ★; muitos scripts Python com `requests` (ler antes de rodar); template próprio
conflita com o nosso; orçamento de render e perguntas obrigatórias. Uso: a melhor base para a nossa skill de narração e legenda.

**6. synthetic-ui-demo** (MIT, Digital Samba). Resolve o problema da "gravação de tela num quadradão": em vez de gravar, refaz só as
telas que a cena mostra como React estático (nós temos o código de `web/`), com cursor, cliques (squash + ripple) e câmera em
keyframes de quadro; re-renderiza idêntico quando a narração muda; recorte 9:16 que segue o cursor. Risco: o repositório é um kit
grande (RunPod, LTX-2, Blender, moviepy); adotar só esta skill e os componentes `Stage/Cursor`, revisados.

**7. apple-motion** (MIT). Remotion puro, tudo medido: plano mediano 1,9 s; 92% cortes secos, 5% whip; tipografia é "pontuação"
(1–4 palavras, 1 linha em 84%); spring calibrada damping 15,35 / stiffness 115 / mass 1 (~2% de overshoot); texto entra 2 quadros
antes da palavra falada; voz ~3 palavras/s; -17,4 LUFS. `vo_cards.py` ancora cartões em palavras da narração. Riscos: imita a estética
da Apple (nossa marca precisa de linguagem própria), padrão 16:9, projeto pequeno. Uso: números e `KineticText`/`Move` como referência.

**8. saas-product-demo-video** (MIT). Remotion; um único checkpoint com o dono (abertura + primeira cena de produto, já com música),
todo o resto sem pedir aprovação de documento; "o visual de template é o inimigo" (glows, blobs, rótulo acima do título, dashboard
inventado); "o quadro do corte já carrega uma imagem composta"; mudanças atrás de chave para comparar. Útil para o processo com o dono.

**9. ai-promo-video-maker** (MIT, em chinês). Melhor pipeline de narração ElevenLabs verificada: gera frase a frase, corta silêncio,
acelera levemente o que estoura o tempo, **transcreve com Scribe e compara com o texto** (nomes de marca incluídos), mede cauda de
frase; mix com ducking e margem voz ≥ 8 dB sobre a música; `check-mix` transcreve o master (≥ 0,97 de acerto). Risco: chinês, 15 MB,
scripts Python. Uso: copiar o método de verificação, não o pacote.

**10. remocn** (MIT). Biblioteca de componentes Remotion copiados para o projeto (você é dono do código). Tem molduras de aparelho,
cenas mobile, transições como `TransitionPresentation`. Riscos: catálogo e MCP remotos (remocn.dev); padrões visuais genéricos que
precisam ser re-skinados; fundo `gsh` exige WebGL (`--gl=angle`). Uso: fonte de componentes a revisar, um por um.

**11. shotlist** (MIT). Pequeno mas nativo 9:16; `PhoneTurn`, `ExplodedView` e `FragmentSnap` são exatamente os planos de "app no
celular" que faltam. Pouca adoção (12 ★). Uso: ler o código desses 3 planos como referência.

**12. motion-graphics-skills** (MIT). "Premium = um objeto mudando de forma"; "deixe um fantasma do estado inicial"; "8 s é lento
demais para corte de Reel: use o movimento ativo (~1,4 s)". `reel-export` dá o checklist de codificação que o Instagram aceita sem
lavar as cores. HTML, não Remotion.

### Também avaliados (úteis, abaixo do top 12)

| Repositório | ★ | Licença | Push | Por que não entrou | Nota |
|---|---|---|---|---|---|
| AbubakrChan/product-launch-motion | 635 | MIT | 21/10/2026 | Regras boas (uma forma nunca cortada, troca de conteúdo com blur curto, molas fechadas, motion blur por subquadros com `tmix`), mas preso ao gosto de um cliente ("Chan") e a HTML/Playwright | 3,5 |
| renthelautomations/app-launch-video | 19 | MIT | 24/11/2026 | Remotion, "componentes reais, nunca mockup de aparelho", sem crossfade; muito pequeno | 3,5 |
| NiazMorshed2007/reanimate | 4.144 | MIT | 31/10/2026 | Clona uma animação de referência quadro a quadro e prova com comparação. Útil **se** o dono trouxer um vídeo de referência | 3,5 |
| DojoCodingLabs/remotion-superpowers | 227 | MIT | 05/12/2026 | Remotion, delega ao oficial; legenda com zonas seguras e voz por cena. Mas depende de 4 MCPs de terceiros (Replicate, TwelveLabs, Pexels...) e sobe o vídeo para a TwelveLabs | 3 |
| iart-ai/motion-skills + kinetic-typography-skills | 3.418 / 60 | MIT | 08–09/12/2026 | Correto e organizado (personalidades de movimento, stagger 20–100 ms, máscara de linha), porém genérico e voltado para web | 3 |
| Ashad001/remotion-transitions | 74 | MIT | 12/03/2026 | Padrão correto de `TransitionPresentation` e 6 transições prontas; estilos "glitch/slam" barulhentos para a nossa marca | 3 |
| Jakubantalik/transitions.dev | 6.975 | licença própria (uso comercial livre, não redistribuir a coleção) | 20/12/2026 | 51 microtransições de UI em CSS: ótimas para o **produto** (`web/`), não para vídeo (CSS transition não é determinística no Remotion) | 3 (vídeo) |
| LottieFiles/motion-design-skill | 4.797 | MIT | 23/11/2026 | Princípios de UI motion, sugere MCP pago deles | 2,5 |

## 3. Descartados (com motivo)

| Repositório | Motivo |
|---|---|
| Vincentwei1021/video-talkcraft (2.904 ★) | **PolyForm Noncommercial**: uso comercial exige autorização do autor. Não adotável (só como inspiração de ideia, sem copiar texto) |
| feitangyuan/onetake (5.284 ★) | **PolyForm Noncommercial** |
| vibe-motion/skills (2.958 ★) | **sem licença**; prévias CC BY-NC |
| appariciojunior/video-editor-skills | CC BY-NC 4.0 (e é DaVinci Resolve) |
| sakuraoxo-clio/weiyu-vibevideo-skills | CC BY-NC-SA, proíbe uso comercial |
| mrpaidsocial/mrpaidsocial-video-editor-agent, akramania/buat-video-motion-grafik, mackswendhell/motion-code | sem licença |
| ComposioHQ/awesome-claude-skills, travisvn/..., BehiSecc/... | listas sem licença e sem nada de vídeo que as outras listas não cubram |
| haidrrrry/claude-remotion-skill (1.906 ★, MIT) | genérico e **contrário ao que o dono pediu**: obriga 5 camadas em toda cena (malha de fundo, grade de cor, grão, vinheta), micro-movimento senoidal em tudo que fica > 2 s e "nunca > 90 quadros sem elemento novo" = a poluição criticada |
| OSideMedia/higgsfield-ai-prompt-skill | declarado sem manutenção; é de prompt para gerador de vídeo |
| AgriciDaniel/claude-shorts | corta vídeo longo em curtos (outro problema) |
| nateherkai/herk-edit-kit, Barty-Bart/motion-graphics, kurbaitaev/ghost-editor | MIT no arquivo, mas feitos para editar gravação de pessoa falando |
| zenstory-ai/drama-skills, mromidev/claude-animated-shorts, artemnovitckii/claude-animation-skills | curtas de história/personagem, fora do caso |
| bangtutorial/bang-motion (Indonésio), RajaskaJanuardani/motion-craft (Indonésio), azamjonismoilov/ui-concept-video (Uzbeque, 0 ★) | idioma + HTML; ideia útil do último (dedo como círculo branco + câmera em keyframes) já coberta pelo synthetic-ui-demo |
| diffusionstudio/lottie, vincentsch/explainroo, nexu-io/html-video, howseen-ai/claude-motion-design | outro motor de render (Skottie, motor próprio, HTML+Playwright); o último foi marcado CAUTION pela lista AgentSkillsHub (não aprofundei) |
| soundza/soundkit | exige conta e chave da Soundza (login Google); o repo diz "CC0" mas a skill fala em "Soundza Standard License": inconsistente |
| AThevon/genjutsu, oil-oil/oil-motion, iart-ai/web-animation-skills | animação de site/app interativo, não vídeo determinístico |
| JohnChow90/video-shotcraft, syklayou-glitch/video-shotcraft, kiki-lgtm-dot/cinematic-product-promo-skill, ChenShuo2004/cs-shotcraft-skill, kingselyjoe/video-shotcraft-dsh, dlazy-ai/ai-product-video | cópias/forks do video-shotcraft |
| anthropics/skills | nada de vídeo (só `slack-gif-creator`, `algorithmic-art`, `canvas-design`) |

Observação independente (lista AgentSkillsHub, teste de 11/10/2026 com Opus 5.5): todas as 16 skills e o Claude **sem skill** passaram
nas 4 checagens básicas; o oficial do Remotion "sai perto do padrão: traga sua direção de design". Ou seja: o que falta para nós não é
mais uma skill técnica, é **direção** e **verificação**.

## 4. Top 5 recomendado

1. **motionmaxxing** (doutrina + gates). Responde ponto a ponto às críticas do dono (nada de nome/slogan no canto, nada de card pequeno no
   vazio, um herói por quadro, celular cortado pela borda, UI ampliada pela câmera, final curto). Adotar as referências, não o runtime.
2. **hyperframes: motion-doctrine + cut-the-curve + captions-overlay + vertical.md**. A teoria de transição mais sólida (lei do vetor,
   2–3 transições por filme, cortar em movimento) e o modelo de legenda drop/rail/embed com a zona segura do 9:16 em pixels.
3. **extreme-motion-design**. Em português, Remotion, ElevenLabs com timestamps, normalização de texto pt-BR, limites de leitura
   (17 car/s, 2 linhas) e scripts de QA de layout. Base direta da nossa narração e legenda.
4. **motion-video-kit** (barra de qualidade + crítico independente + scripts ffmpeg). Transforma "nota 9,5" em números medidos
   (tempo congelado, LUFS, ocupação 60–85%, contraste) e num ciclo de revisão por subagente limpo.
5. **synthetic-ui-demo** (com a regra Q2 do video-shotcraft). Telas do nosso app refeitas a partir de `web/` com tokens reais,
   cursor/toque roteirizado e câmera; rasterização 2–4x para o texto nunca borrar. É o que conserta o "mockup do celular navegando".

Reservas: video-shotcraft (cartões de plano para consulta), apple-motion (números de ritmo/spring), ai-promo-video-maker (verificação
da narração), shotlist (PhoneTurn/ExplodedView/FragmentSnap), remocn (componentes a revisar um a um).

## 5. O que vale escrever como skill própria (único da Somos Organizada)

Nenhuma skill pública conhece a nossa marca, o nosso app, o português do torcedor nem o recorte "uma peça por tópico". Proposta de
4 skills curtas em `studio/.claude/skills/`, escritas por nós e inspiradas (sem copiar texto) nas acima:

1. **`so-direcao-reels`** (gateway, ler primeiro). Regras fixas da marca:
   - uma peça = um tópico (ex.: "estrutura de sócios"; "a organizada ganha cerca de 8 a 10% de cada transação"), 20–35 s;
   - **proibido**: nome/slogan/"Torcida Brasil" no canto, selo "dados de demonstração", rodapé de site, contador de cena, card pequeno
     no vazio, mais de 1 herói por quadro, fundo animado concorrendo com o assunto, idle wobble;
   - zona segura 9:16 (interseção conservadora das fontes): texto em y 360–1248, x 120–888; nada legível < 28 px;
   - assunto ocupa 60–85% do quadro; quadro 0 já é o gancho;
   - 2–3 transições por peça, sempre pela lei do vetor (uma direção dominante; Z com o mesmo sinal de escala);
   - tempos: entrada ≤ 0,8 s com quase todo o trajeto nos primeiros quadros, saída ~75% da entrada, hold 0,4–0,8 s, pausa
     0,3–0,75 s antes do clímax, impacto de tela inteira ≤ 3 por peça; uma só spring de marca;
   - verdade: números de taxa e regras citados no vídeo batem com os textos legais (`web/src/modulos/legal/conteudo.tsx`); dado de
     tela é de torcida fictícia, mas nenhuma afirmação de negócio é inventada.
2. **`so-tela-no-celular`**. Como mostrar o app: refazer a tela a partir dos componentes reais de `web/` com os tokens de
   `lib/tema.ts` e dados de uma torcida fictícia coerente; câmera amplia o fragmento (texto ≥ 0,04 H, fragmento ≥ 0,55 W); celular
   com cantos cortados pela borda (nunca "celular inteiro + gravação num quadrado + fundo cheio de quadradinhos"); toque como círculo
   discreto que "causa" a próxima ação; rasterizar 2–4x e usar `zoom` em vez de `scale` em perspectiva; R3F só no plano herói do
   aparelho, via `@remotion/three` sem `useFrame`.
3. **`so-legenda-e-narracao`**. Narração ElevenLabs feita pelo dono no site **ou** por script, com o mesmo arquivo de configuração:
   texto normalizado em pt-BR ("8 a 10 por cento", "R$", siglas), modelo, voz, estabilidade/similaridade/velocidade, pausas; depois
   alinhamento por palavra (o `whisper.cpp` já instalado, ou o endpoint `with-timestamps`) convertido para `Caption` do
   `@remotion/captions`; legenda no modelo drop/rail/embed: trilho limpo de 1–2 linhas (≤ 17 car/s, 32–42 car/linha), palavra entra
   0–2 quadros antes de ser falada, no máximo 1 destaque grande por frase; mix com ducking e voz ≥ 8 dB acima da música, master
   -14 LUFS / pico ≤ -1 dBTP; verificação: transcrever o master e comparar com o roteiro.
4. **`so-revisao`**. Ciclo de qualidade com nota: render de stills por cena + folha de contato, scripts `frozen-time`, `loudness`,
   checagem de área segura e tamanho de texto, e um **crítico em subagente limpo** que só vê o render, o briefing e esta lista;
   entrega só com nota ≥ 9,5 em rubrica escrita (gancho, um herói por quadro, legibilidade no celular, transições, som, verdade).

Para adotar qualquer peça de terceiros, seguir o critério já registrado em `studio/.claude/skills/PROCEDENCIA.md` (licença lida,
fixar commit, nenhum script sem revisão, teste de ativação, registro do porquê). Os scripts mais aproveitáveis e de baixo risco
(só ffmpeg) são `frozen-time.sh` e `loudness.sh` do motion-video-kit (MIT).
