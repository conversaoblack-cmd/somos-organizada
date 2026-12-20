# Pesquisa de skills: design, direção de arte, composição, tipografia, cor, marca, mockup de celular, criativos de anúncio e Reels

Data: 20/12/2026. Frente: **design / direção de arte** (motion e transições são de outra frente; só cito o que toca nesta).
Contexto: estúdio vertical 1080×1920 da Somos Organizada (Remotion + React Three Fiber + GSAP). Reprovações do dono que
guiaram o julgamento: tela poluída (gravação em cartão + celular embaixo + fundo de quadradinhos + legenda em caixa),
mockup de celular fraco, legenda fraca, assinatura e rótulos desnecessários ("Torcida Brasil · dados de demonstração").
Ele quer harmonia, um foco por vez, recortes grandes e nítidos do app, padrão de publicidade e algo único da marca.

## Como foi feito

- Busca de repositórios e de código pelo `gh api` REST (cerca de 20 buscas de repositório e 5 de código com
  `filename:SKILL.md`). O endpoint `repos/.../contents` está bloqueado nesta sessão (403 por repositório), então cada
  candidato foi **clonado raso** (`git clone --depth 1`) em `/tmp/claude-0/s/191308205529/scratchpad/repos/` e lido
  ali. Nada foi executado, instalado ou escrito no repositório do projeto.
- Para cada candidato abri o SKILL.md e as referências principais e julguei se a instrução é concreta e aplicável a
  vídeo vertical ou texto genérico de IA. Estrelas, licença e último push vêm da API de busca do GitHub em 20/12/2026.
- Nota de adequação: 5 = adotar quase como está; 4 = adotar com adaptação ou extrair referência forte; 3 = extrair
  trechos; 2 = só ideia; 1 = não serve.

## O que já está instalado (versões novas?)

| Skill instalada | Commit instalado | Upstream hoje | Há versão nova? |
|---|---|---|---|
| `frontend-design` (anthropics/skills) | `683bc88` | `c82f95b` (04/12/2026) | **Não**: SKILL.md idêntico ao upstream. |
| `impeccable` (pbakaus/impeccable, 128,7k ★, Apache-2.0) | versão 4.5.1 | **4.13.16** (`ba1ff6f`, 19/12/2026) | **Sim**. Referências mudaram (adapt, android, animate, critique...). É skill de tela do produto; continua com lançador que baixa binário (`scripts/impeccable`), então a regra de tirar `scripts/` continua valendo. Não muda nada para vídeo. |
| `web-design-guidelines` (vercel-labs/web-interface-guidelines) | `434b7f9` | `434b7f9` | Não. |
| `react-best-practices` (vercel-labs/agent-skills) | `063bee9` | `18e8440` (11/12/2026) | Só troca de `AGENTS.md` por `REFERENCE.md` (#388). Irrelevante. |

## Tabela dos melhores (até 12)

| # | Repositório | ★ | Licença | Último push / commit lido | Skills que importam | Scripts executáveis | Nota |
|---|---|---|---|---|---|---|---|
| 1 | **ibelick/skills** | 3,5k | MIT | 11/12/2026 · `9cbc21e` | `device-frames`, `filming-software`, `photographing-software` (+ `extract-taste`) | `extract-taste/measure.mjs`, `refine-taste/session.mjs`; as 3 principais são **só texto** | **5** |
| 2 | **Vincentwei1021/video-shotcraft** | 28k | Apache-2.0 | 20/12/2026 · `3401409` | `video-shotcraft` (124 cartões de plano, `aesthetic-rules.md`, `PageCam.tsx`, `radial-ripple-phone-chips`) | muitos: `sfx-source.py` (Freesound, rede), `capture-template.mjs`, `render-stills-fast.mjs`, workbench | **4,5** |
| 3 | **alchaincyf/huashu-design** | 32,6k | MIT | 10/12/2026 · `43dc901` | `huashu-design` (`ui-demo-animation.md`, `camera-language.md`, `modules/appstore.md`, `assets/ios_frame.jsx`, `typography.md`) | ~30 Python/Node; 7 usam rede (`gen_image.py`, `fetch_images.py`, `appstore_shots.py`...) | **4** |
| 4 | **heydamir/unslop** | 32,1k | CC-BY-4.0 (crédito obrigatório) | 18/12/2026 · `7b01aa9` | `unslop` (Direção em 5 linhas, "um elemento brilhante", "chrome quieto", passes, story video) | `snapshot.mjs`, `story.mjs` (Playwright + ffmpeg) | **4** |
| 5 | **coreyhaines31/marketingskills** | 67,3k | MIT | 17/12/2026 · `90606af` | `video` → `references/code-rendered-product-films.md`; `ad-creative` (ângulos); `social` (ganchos) | vários de ferramentas de marketing; os trechos úteis são texto | **4** (só os 3 arquivos) |
| 6 | **7ANV1R/Store-Screenshot-Studio** | 37 | MIT | 13/11/2026 · `9b47739` | `store-screenshot-studio` → `references/design-taste.md`, `composition.md`, `copywriting.md` | `studio.mjs` instala Playwright + three.js (~45 MB) em `$TMPDIR` na hora | **3,5** (referências) |
| 7 | **ParthJadhav/app-store-screenshots** | 8,3k | MIT (molduras Apple: licença da Apple) | 20/12/2026 · `ce4c9a6` | `app-store-screenshots` (`copy-ideas.md`, `style-prompts/_QUALITY`, regras de manchete) | editor Next.js inteiro + scripts | **3** |
| 8 | **meodai/skill.color-expert** | 711 | CC-BY-4.0 | 21/10/2026 · `5bf7c77` | `color-expert` (OKLCH, rampas, APCA, harmonia por "caráter", 60-30-10) | `scripts/stats.sh` (manutenção) | **3** |
| 9 | **iart-ai/ad-video-skills** | 30 | MIT | 08/12/2026 · `b4375b4` | `ad-creative-video`, `launch-video`, `testimonial-video` (Remotion) | 3 utilitários (CSV→props) | **3** |
| 10 | **creatify-ai/ad-creative-evaluator** | 35 | MIT | 03/03/2026 · `b54c8f6` | `ad-creative-evaluator` (rubrica de 8 dimensões, 3 personas) | `extract_video.py` (ffmpeg) | **3** |
| 11 | **gquthier/autonomous-shortform-facecam-editing** | 17 | MIT | 27/08/2026 · `a1defda` | skill única (pub 9:16; tamanhos de tipografia em 1080×1920; regras de legenda) | `build.py`, `prep.py`, `capture_site.mjs`, `npx hyperframes` | **3** (números) |
| 12 | **iart-ai/motion-design-skills** | 348 | MIT | 08/12/2026 · `1af5229` | `shot-composition`, `motion-art-direction`, `motion-background`, `color-motion` | poucos | **3** |

## Fichas

### 1. ibelick/skills (MIT, 3,5k ★) · nota 5

Autor: Julien Thibeaut (ibelick), designer de interface conhecido (mantém também ibelick/ui-skills, 12,5k ★, que é só
um catálogo/registro).

- **`device-frames`** (só texto): moldura de aparelho desenhada em vetor, em camadas separadas (corpo, bisel, vidro,
  botões, câmera) com a tela recortada pelo contorno real. Traz **medidas em milímetros** de iPhone 17, Air, 18 Pro,
  18 Pro Max, Duo, iPads e relógios (corpo, área ativa, centro e tamanho da Dynamic Island) e **perfis de canto**
  (pontos para canto contínuo). Regras que resolvem o "mockup fraco": escala uniforme do aparelho inteiro, nunca
  esticar mídia, metal e vidro com variação tonal contida, **sem logotipo do fabricante**, sem barra de status
  sintética se a captura já tem, medir a proporção da tela renderizada (1% de tolerância) antes de entregar.
- **`filming-software`** (só texto): "filme de software" com cortes secos, câmera de operador e checagem do arquivo.
  Aplicável direto: 1080×1920 para social; 15–30 s; uma linha por plano escrita antes; **abrir perto, não aberto**
  (o 1º quadro é o gancho: macro do texto); **a tela preenche o quadro** ("sem sala, bisel ou mesa, a não ser que
  peçam"); ritmo perto / aberto / perto; cada corte muda escala ou ângulo; tabela de movimentos com números (push-in
  −35 a −40% de distância, turn 13°, rack focus 0,8–1,5 s, macro a 0,3× da distância); rolagem a 150–350 px/s;
  sem dissolves, wipes, light leaks, flashes ou glitches por padrão; render quadro a quadro, nunca gravação em tempo
  real; checagem de luma nos cortes com ffmpeg; folha de contato.
- **`photographing-software`** (só texto): capturar no viewport real do aparelho a 2× com emulação de dispositivo
  (não redimensionar janela: o Chrome tem largura mínima e corta texto à direita), esperar fontes e animações, nunca
  esticar; profundidade de campo real em 3D (three.js) em vez de desfoque plano sobre mockup 2D.
- Risco: baixo. As três principais não têm script. Usam três.js genérico, o que casa com o R3F do estúdio. Sem
  vertical pronto para o nosso caso (o default é 16:9 e laptop), mas as regras valem.
- Para nós: é a melhor base encontrada para o **celular** e para o **"um foco por vez"** com recorte grande.

### 2. Vincentwei1021/video-shotcraft (Apache-2.0, 28k ★) · nota 4,5

- Remotion puro, feito para **promo de produto com páginas reais**. Texto em chinês.
- `references/aesthetic-rules.md`: regras em formato de **jurisprudência** (regra + fala do cliente + autoverificação),
  numeradas R/Q/S/C/P. As que batem com o feedback do dono: R1 (informação-chave para e respira; marca segura ≥ 1 s),
  R3 (na dúvida, mais devagar; arco do protagonista ≥ 3 s), Q1 (tela real por captura, nunca UI desenhada à mão; dado
  fictício quando houver risco), **Q2 (texto borrado em 3D: capture a 2–4×, amplie com CSS `zoom` e não
  `transform: scale`, porque o Chromium rasteriza a camada 3D na largura do layout)**, Q4 (brilho/varredura no máximo uma
  vez, no protagonista, recortado pelo arredondado), Q5 (abertura com **um** protagonista), Q6 (plano inclinado só onde o
  texto continua legível).
- `template/src/aifl/live/PageCam.tsx`: implementação do truque de nitidez (zoom de layout + troca para recorte 4× com
  6 quadros de fusão).
- Cartões úteis para vertical: `effects/radial-ripple-phone-chips` (celular central com feed rolando e chips dos dois
  lados), `opening/spotlight-hero-card`, `camera/graze-face-tour`, `outro/ui-strip-away-outro`.
- Risco: repositório grande; `sfx-source.py` consulta a API do Freesound; `ATTRIBUTION.md` admite que vários cartões
  foram estudados de vídeos comerciais sem licença ("só técnica, reimplementado"). Para nós: **tirar princípios e
  trechos de código, não adotar a skill inteira** (ela tem fluxo próprio de modos e pararia para perguntar).

### 3. alchaincyf/huashu-design (MIT, 32,6k ★) · nota 4

- Texto em chinês; base em HTML + GSAP (não Remotion), mas as referências são as mais fundamentadas sobre **mostrar UI
  real em vídeo**:
  - `ui-demo-animation.md`: duas leis ("o que importa sempre visível, com 8% de margem"; "a linguagem visual nasce do
    produto"); árvore de decisão **captura com câmera × reconstruir UI em HTML × misto** (misto: captura de fundo +
    só os elementos que mexem recortados e devolvidos ao lugar exato, com "remendo" da cor de fundo); kit de captura
    (página 2×, recortes 4× com fundo transparente, `layout.json` de coordenadas); "a moldura diz que é software real,
    mas acima de 2× de zoom ela já saiu do quadro: use o recorte sem moldura".
  - `camera-language.md`: **orçamento de câmera** com números (mudança de plano a cada ≥ 2,6–3 s; ≤ 4–5 mudanças em
    15 s; zoom mínimo 1,25×, máximo 2,3×; ≤ 6 planos por minuto).
  - `modules/appstore.md`: "só o real" (nada de prêmio, nota ou depoimento inventado; mesma fonte e cor do app); uma
    frase por quadro; tabela de técnicas medidas em ~30 finalistas do App Store Awards (quebrar a moldura, sem moldura,
    macro de um controle, uma cor do começo ao fim).
  - `assets/ios_frame.jsx` (Dynamic Island, status bar, home indicator), `typography.md`, `animation-pitfalls.md`.
- Risco: scripts com rede e geração de imagem; skill exige "3 direções" sempre e pede Python/Playwright. Adotar só
  as referências traduzidas.

### 4. heydamir/unslop (CC-BY-4.0, 32,1k ★) · nota 4

- Feita para interface web "com cara de IA", mas o **método de direção** é exatamente o que falta à peça reprovada:
  - **Direção em 5 linhas** antes de mexer: Produto (uma frase), Caráter (2–3 palavras concretas; proibidas "clean,
    modern, sleek, minimal, premium"), **Mundo** (o lugar ou material de onde o produto vem), **Momentos** (1–2 pontos
    ricos), **Assinatura** (um detalhe só deste produto, usado sempre).
  - "**Um elemento brilhante** por tela; **chrome quieto**; texto sobre espaço calmo; produto real com dado plausível."
  - Lista de proibidos: brilho, degradê de matiz, texto em degradê, sombra colorida, emoji, rótulo em caixa alta
    espaçada; "não troque decoração removida por decoração nova (vidro, grão, neon, bento)".
  - "Story video": antes/depois por CSS que interpola (ideia para peça de "organização").
- Risco: licença CC-BY exige crédito em cópias/adaptações (e o story video leva marca d'água "unslop by @heydamir").
  Usar como referência e escrever o nosso texto evita a obrigação na peça.

### 5. coreyhaines31/marketingskills (MIT, 67,3k ★) · nota 4 só nos trechos

- `skills/video/references/code-rendered-product-films.md` (≈1,4k palavras, adaptado do processo do Inbox Zero) é o
  texto mais próximo do nosso pipeline: **capturar a UI real como snapshot de DOM** de um app rodando com **banco
  semeado de dados fictícios** (elenco fixo), estados que faltam derivados do componente real, **auditoria de
  vazamento** (nome, e-mail, avatar, fuso) antes de commitar; `AGENTS.md` vivo onde **cada nota do revisor vira uma
  regra de uma linha**; regras de gosto iniciais (abertura chega ao produto em ~2 s; sem recapitulação; cartão final
  centrado com uma linha; texto ≥ 20 px a 1080p; nada de plano aberto ilegível por mais de ~1 s; legenda assentada
  ≥ 0,4 s antes do clique; sem fusões longas entre duas UIs cheias).
- `ad-creative`: ângulos (dor, resultado, prova, identidade, contrário...) e variações; `social`: ganchos e "sem
  marcas de IA" no texto.
- O resto (SEO, CRO, e-mail...) não serve. Não instalar o pacote: copiar a ideia para a nossa skill.

### 6. 7ANV1R/Store-Screenshot-Studio (MIT, 37 ★) · nota 3,5

- Poucas estrelas, mas `references/design-taste.md` nasceu de **11 rodadas reais com um cliente** e a tabela
  "Evitar × Preferir" é praticamente o feedback do dono: "muitos recortes de UI flutuando em volta do celular → no
  máximo um por quadro"; "perspectiva dramática que distorce o aparelho → giro suave ou plano"; "props para encher
  espaço → um com sentido ou nenhum"; "decoração genérica de IA: aurora, mesh, bokeh, brilhinhos → textura e objeto
  do conceito"; "elementos cortados sem querer pela borda"; "camadas mal resolvidas: lascas aparecendo"; "movimento
  em direções diferentes → uma direção que segue a história". Princípios: uma ideia por quadro, olhar antes de ler
  ("esconda todas as palavras: ainda dá para entender?"), contraste que se sente, tipo grande e confiante com uma
  palavra destacada, "o app é o herói".
- Risco: o motor baixa e instala Playwright e three.js em pasta temporária. Só as referências interessam.

### 7. ParthJadhav/app-store-screenshots (MIT, 8,3k ★) · nota 3

- Editor Next.js completo para telas de loja. Útil: regras de manchete ("uma ideia por manchete, nunca junte duas com
  'e'"; palavras curtas; 3–5 palavras por linha; legível em miniatura), `copy-ideas.md` (fórmulas por posição:
  herói, diferencial, função, prova, fechamento), `style-prompts/_QUALITY` (contraste e legibilidade).
- Risco: traz **molduras oficiais da Apple** (Apple Design Resources), licenciadas "para mockups de apps de
  plataformas Apple". O nosso é PWA web; usar a moldura da Apple num anúncio é zona cinzenta. Preferir moldura
  própria em vetor (ficha 1).

### 8. meodai/skill.color-expert (CC-BY-4.0, 711 ★) · nota 3

- Ciência de cor séria: quando usar OKLCH/OKLab, mapeamento de gama, APCA e WCAG com números, "harmonia por caráter
  funciona melhor que roda de matiz", "legibilidade = variação de luminosidade", 60-30-10, "significado da cor é por
  história, não tabela de simbolismo".
- Para nós: montar a rampa da marca e, principalmente, **aplicar a cor de cada torcida** (o app é temado por torcida)
  sem quebrar contraste da legenda e da marca. Crédito CC-BY se copiar texto.

### 9. iart-ai/ad-video-skills (MIT, 30 ★) · nota 3

- Remotion nativo. `ad-creative-video`: anatomia de anúncio de 15–30 s (gancho 0–3 s, contexto, solução, prova,
  CTA ≥ 2 s), "o gancho e o CTA são um par" (mesma promessa), uma variável por teste A/B, template orientado a dados
  (CSV → props). **Zonas seguras 9:16: topo ~14%, base 20–35%, laterais ~6%**; compor o essencial no quadrado
  central para sobreviver a 4:5 e 1:1. Genérico, mas correto e com números.

### 10. creatify-ai/ad-creative-evaluator (MIT, 35 ★) · nota 3

- Rubrica de 8 dimensões (gancho, clareza da mensagem, qualidade visual, público, CTA...) com faixas 1–10 descritas e
  três personas (performance, diretor de criação, consumidor). Pode virar uma das "cadeiras" da nossa auditoria
  (o dono exige nota ≥ 9,5), mas o texto é de marketing genérico; o nosso critério de harmonia visual precisa ser
  escrito por nós. O irmão `video-ad-generator` depende da API paga da Creatify (descartado).

### 11. gquthier/autonomous-shortform-facecam-editing (MIT, 17 ★) · nota 3

- Pub 9:16 a partir de vídeo de rosto (em francês; usa HyperFrames). Vale pelos **números testados em 1080×1920**:
  título 84 px, contagem 220 px, rótulo 44, detalhe 36, chips 44, legenda 68 px negrito com **no máximo 3 palavras**,
  troca de bloco a 0,45 s ou na pontuação, **uma legenda por vez, nunca sobre o rosto nem sobre o cartão**, palavras
  de dinheiro coloridas. Cuidado: a legenda dele é em pílula (caixa), justamente o que o dono reprovou.

### 12. iart-ai/motion-design-skills (MIT, 348 ★) · nota 3

- `shot-composition`: um ponto focal por quadro, hierarquia "tamanho > contraste > cor > posição", espaço negativo
  como ritmo, três camadas (fundo lento e desaturado, meio = assunto, frente rápida), **reempilhar em vez de cortar**
  ao passar para 9:16, uma câmera por batida. Bom checklist; parte genérica.

## Descartados (relevantes) e por quê

| Repositório | ★ / licença | Motivo |
|---|---|---|
| anthropics/skills `canvas-design` | 210k / Apache-2.0 (por skill) | Pôster "museu" a partir de manifesto poético; nada de vídeo, UI real ou marca existente. |
| anthropics/skills `brand-guidelines` | idem | São só as cores e fontes da Anthropic. Serve no máximo de **molde de formato** para a nossa. |
| anthropics/skills `theme-factory` | idem | 10 temas prontos genéricos ("Ocean Depths"...). Contrário de "único para a marca". |
| anthropics/skills `algorithmic-art` | idem | Arte generativa p5.js; o risco é exatamente o "fundo que chama atenção". |
| Nutlope/hallmark | 71,6k / MIT | Páginas web; sobrepõe `impeccable`/`frontend-design`; "Powered by Together AI" com geração de imagem; regras de CSS de site. |
| bergside/awesome-design-skills | 4,1k / MIT | 67 "estilos" do TypeUI (`npx typeui.sh pull`); predefinições genéricas. |
| Owl-Listener/designer-skills | 3,8k / MIT | 111 skills de checklist (leis de UX, crítica de composição) em texto genérico. |
| plugin87/ux-ui-agent-skills, dembrandt/dembrandt-skills, jaywilburn/refactoring-ui-skill, oil-oil/oil-ui | MIT | Sistema de design e UI web; já cobertos pela `impeccable`. |
| nexu-io/openmotion | 20,4k / Apache-2.0 | 415 "receitas" marcadas como **rascunho**, presas à plataforma OpenMotion e a geração de mídia por IA. Algumas tabelas de valores são boas (ex.: `caption-styling`), nada que justifique adoção. |
| trunghaiy/appshot | 55 / MIT | Remotion, mas o `PhoneFrame` é um retângulo CSS preto com sombra: o mesmo tipo de mockup que foi reprovado. |
| tudorjuravlea/showcase | 0 / MIT | CLI com three.js que põe gravação em aparelho; aparelho paramétrico simples. Só a ideia de "looks" (reference, hero-drift, close-up-pan) e a checagem de quadros. |
| adamlyttleapps/claude-skill-aso-appstore-screenshots, hypersocialinc/shots, ceorkm/aso-shots | 1,9k / 254 / 109 | Geram a imagem com Nano Banana / GPT Image: a IA redesenha a tela do app (proibido pela regra de "tela real"). |
| bitomule/Koubou | 226 / MIT | YAML para telas da App Store em iOS nativo. |
| fatihaydost/brand-identity-skill, kaankiziltug/logo-design-skill | 605 / 9,7k, MIT | Criam identidade e logo do zero; a marca já existe. A `brand-identity` tem bons auditores (contraste, licença de fonte), mas é pipeline Python inteiro. |
| iart-ai/kinetic-typography-skills, bangtutorial/bang-motion, iart-ai/motion-skills | MIT | Tipografia cinética e motion: frente de motion. Corretos e genéricos. |
| creatify-ai/video-ad-generator, vargHQ/skills (85 skills) | MIT | Dependem de API paga (Creatify, varg.ai). |
| social-media-skills/skills | 637 / MIT | 106 skills amarradas ao WoopSocial; `reels-script` tem boas regras de estratégia (gancho em 3 s, escrever a versão muda primeiro), mas não de design. |
| inematds/timesmkt3 `video-art-direction` | 16 / MIT | Em português, mas são 12 predefinições genéricas ("Neon Futurista", "Premium Minimal") com cor e efeito fixos: o oposto de marca própria. |
| ConardLi/garden-skills | 17k / MIT | Apresentação web 16:9 e geração de imagem GPT. |
| Jakubantalik/transitions.dev, naplesblue/apple-design-skill, Vincentwei1021/video-talkcraft | NOASSERTION | Licença não identificada: **não adotável**. |
| ComposioHQ/awesome-claude-skills, travisvn/awesome-claude-skills, BehiSecc/awesome-claude-skills, ali-abassi/remotion-templates | sem licença | Não adotável; as listas não trouxeram nada de design de vídeo melhor que o acima. |
| hesreallyhim/awesome-claude-code, sickn33/agentic-awesome-skills, LeoYeAI/agent-master-skills | listas | Catálogos. Foi pelo `sickn33` que achei o `device-frames` do ibelick (lá marcado "risk: critical" só por ser de comunidade). |

## Top 5 recomendado

1. **ibelick/skills: `device-frames` + `filming-software` + `photographing-software`** (MIT, sem scripts nas três).
   Resolvem os dois pontos mais criticados de forma concreta: celular em vetor com medidas reais (sem logotipo) e
   "a tela preenche o quadro, abra perto, um plano = uma ideia, corte seco". Adotar copiando as três pastas fixadas no
   commit `9cbc21e`, com nota no topo: vertical 1080×1920 é o padrão do estúdio; sem handheld (alinha com shotcraft
   Q3); som existe (o nosso tem narração).
2. **video-shotcraft, só como referência traduzida** (Apache-2.0): `aesthetic-rules.md` (R1, R3, Q1, Q2, Q4, Q5,
   Q6) e o truque de nitidez do `PageCam.tsx`. É a única fonte que é Remotion e promo de produto ao mesmo tempo.
   Trazer o formato "regra + fala do cliente + autoverificação" para as nossas regras.
3. **huashu-design, só referências** (MIT): `ui-demo-animation.md` (captura × reconstrução × misto, kit 2×/4× +
   `layout.json`, moldura sai acima de 2×) e `camera-language.md` (orçamento de câmera com números). Traduzir os
   trechos para a nossa skill; não instalar (rede, Python, fluxo de "3 direções").
4. **unslop: o método de Direção em 5 linhas** (CC-BY-4.0): Produto, Caráter, Mundo, Momentos, Assinatura; "um
   elemento brilhante, chrome quieto". Entra no `02-direcao-de-arte.md` do processo atual. Escrever com as nossas
   palavras (ou manter o crédito).
5. **marketingskills `code-rendered-product-films.md`** (MIT) + **Store-Screenshot-Studio `design-taste.md`** (MIT):
   o primeiro dá o pipeline de captura (app semeado com dado fictício, snapshot de DOM, auditoria de vazamento,
   regras vivas); o segundo dá a tabela "Evitar × Preferir" que bate com a reprovação. As duas viram referência da
   skill própria.

Complementos baratos: zonas seguras 9:16 do `iart-ai/ad-video-skills`; números de tipografia do `gquthier`;
rubrica do `ad-creative-evaluator` como mais uma cadeira na auditoria; `color-expert` para rampa da marca e cor da
torcida.

## O que é ÚNICO e vale escrevermos como skill própria

Nada encontrado é vertical + UI real + celular + marca brasileira de torcida. Proposta: **uma skill nova,
`somos-organizada-direcao-de-arte`** (em `studio/.claude/skills/`, ao lado da `somos-organizada-creative-director`,
que continua sendo o processo), com estas partes:

1. **Regras do dono em formato de jurisprudência** (modelo shotcraft): cada reprovação vira regra numerada com a fala
   do dono e a pergunta de autoverificação. Já dá para escrever hoje:
   - H1 "Um foco por vez": em cada quadro, **um** protagonista (o recorte do app **ou** o celular **ou** a frase).
     Proibido cartão de gravação + celular + fundo ativo + legenda ao mesmo tempo.
   - H2 "Fundo não compete": fundo liso ou de material da marca, parado ou quase; nada de padrão de quadradinhos,
     grade, partícula, aurora, bokeh.
   - H3 "Recorte grande e nítido": o recorte do app ocupa ≥ 80–90% da largura útil (≈ 900–970 px de 1080) ou vai a
     tela cheia sem moldura; captura a 2× do viewport do celular (emulação de dispositivo, não janela redimensionada),
     recorte de elemento a 4×; zoom de layout e não `scale` (shotcraft Q2); acima de 2× de aproximação, sem moldura.
   - H4 "Sem assinatura nem rótulo que ninguém pediu": nada de slogan, nome da marca em todo quadro, "Torcida Brasil",
     "dados de demonstração". A marca aparece no fim (cartão final de uma linha, segura ≥ 1 s) e, se fizer sentido, na
     abertura.
   - H5 "Legenda sem caixa": 1–3 palavras por vez, fonte da marca em peso alto com contorno/sombra suave (sem
     pílula), dentro da zona segura (fora dos 14% de cima e dos 20–35% de baixo), nunca por cima do elemento que está
     sendo mostrado, uma cor de destaque só para a palavra-chave (ex.: "8 a 10%"), sincronizada pelos tempos da
     ElevenLabs.
   - H6 "Câmera com orçamento": mudança de plano a cada ≥ 2,6 s, zoom entre 1,25× e 2,3×, um movimento por batida,
     sem tremor, cortes secos que mudam escala (ibelick + huashu).
2. **O celular da marca** (R3F, não CSS): geometria do `device-frames` (milímetros reais, canto contínuo, Dynamic
   Island, botões), material contido, **sem logotipo de fabricante**, iluminação de estúdio da marca. Um componente
   único reutilizável em todas as peças, com três "planos" fixos (frontal cheio, giro suave ≤ 13°, macro sem moldura).
   Isso é o que tornaria o mockup reconhecível como "da Somos Organizada".
3. **Kit de captura do app**: usar os emuladores + dado semeado que o projeto já tem (`testes-e2e/`) para tirar
   capturas 2× e recortes 4× com `layout.json` (huashu + marketingskills), com auditoria de vazamento. Elenco fictício
   **sem rótulo na tela**: o nome da torcida fictícia precisa ser verossímil e neutro, não "Torcida Brasil".
4. **Mundo e assinatura da marca** (método unslop, a decidir com o dono): o mundo da torcida organizada
   (arquibancada, bandeirão, faixa, catraca, ingresso picotado, carteirinha, bateria) vira **material e textura de
   cena** e não ícone decorativo; uma assinatura só, usada sempre (exemplos para o dono escolher: o "picote" de
   ingresso como transição; o QR da carteirinha como marca de fim; a faixa de arquibancada como base da tipografia).
   Lembrar as decisões vigentes: sem verde como cor de marca, sem preço na peça, sem clube ou torcida real.
5. **Ficha tipográfica e de cor para 1080×1920**: escala de tamanhos testada (partindo dos números do `gquthier`:
   título ~84 px, número de destaque ~200 px, legenda ~64–72 px), rampa OKLCH da marca e regra de como a cor de cada
   torcida entra sem quebrar contraste (color-expert).
6. **Cadeira de auditoria "harmonia"** com perguntas objetivas tiradas de H1–H6 e da tabela do Store-Screenshot-Studio
   (quantos focos neste quadro? algo cortado sem querer pela borda? algum elemento só para encher?), somada à rubrica
   de anúncio do `ad-creative-evaluator`.

**Conflito a resolver antes:** o inegociável 4 da skill atual `somos-organizada-creative-director` manda rotular dado
fictício com "Torcida Brasil · dados de demonstração". O dono reprovou exatamente isso. A regra precisa mudar (por
exemplo: dado fictício e verossímil, sem rótulo na tela; registro de que é fictício fica no `entrega.md`). É decisão
do dono, então fica como pergunta.

## Arquivos lidos (para conferência)

- `repos/ibelick_skills/skills/{device-frames,filming-software,photographing-software,extract-taste}/SKILL.md`
- `repos/Vincentwei1021_video-shotcraft/{SKILL.md,references/aesthetic-rules.md,references/shots/ATTRIBUTION.md,references/shots/effects/radial-ripple-phone-chips.md}`
- `repos/alchaincyf_huashu-design/{SKILL.md,references/ui-demo-animation.md,references/camera-language.md,references/modules/appstore.md}`
- `repos/heydamir_unslop/skills/unslop/SKILL.md`
- `repos/coreyhaines31_marketingskills/skills/{ad-creative,video,social}/SKILL.md`, `skills/video/references/code-rendered-product-films.md`
- `repos/7ANV1R_Store-Screenshot-Studio/skills/store-screenshot-studio/{SKILL.md,references/design-taste.md,references/engine.md}`
- `repos/ParthJadhav_app-store-screenshots/{README.md,skills/app-store-screenshots/SKILL.md}`
- `repos/meodai_skill.color-expert/SKILL.md`, `repos/iart-ai_ad-video-skills/skills/ad-creative-video/SKILL.md`,
  `repos/creatify-ai_ad-creative-evaluator/SKILL.md`, `repos/gquthier_autonomous-shortform-facecam-editing/SKILL.md`,
  `repos/iart-ai_motion-design-skills/skills/shot-composition/SKILL.md`, `repos/trunghaiy_appshot/.../PhoneFrame.tsx`,
  `repos/tudorjuravlea_showcase/skills/showcase/SKILL.md`, `repos/nexu-io_openmotion/library/skills/*` (amostra),
  `repos/anthropics_skills/skills/{canvas-design,brand-guidelines,theme-factory}/SKILL.md`, `repos/Nutlope_hallmark/skills/hallmark/SKILL.md`.
