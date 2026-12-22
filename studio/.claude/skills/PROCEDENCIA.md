# Procedência das skills do estúdio

Todas ficam em `studio/.claude/skills/` (e **não** na raiz), para não disputarem com as skills de UX do produto
(`somos-organizada-ux`, `impeccable` etc.). O Claude Code só as descobre quando a sessão mexe em arquivos de `studio/`.

Critério de adoção (prompt do estúdio, seção 5): repositório e licença lidos; fixado por commit; sem script executável
sem revisão; teste de ativação (dispara em pedido de vídeo, não em tela do produto); registro aqui com o porquê.

| Skill | Origem | Commit (data) | Licença | Por quê | Ajustes nossos |
|---|---|---|---|---|---|
| `remotion-best-practices` (roteador) | github.com/remotion-dev/skills `skills/remotion-best-practices` | `7ba4dcf8ebe1626b00baa41e1f2478113719b60b` (12/10/2026), versão 4.0.535 = a do Remotion instalado | Remotion License (a mesma do Remotion; ver "Licenças") | roteia para as demais; traz cópias de referência de cada uma | removidas as pastas `remotion-maps/` e `remotion-saas/` e as linhas que apontavam para elas |
| `remotion-markup` | idem `skills/remotion-markup` | idem | idem | regras de composição: `multi-scene-video.md`, `transitions.md`, `connected-compositions.md`, `3d.md`, `effects.md`, `motion-blur.md`, `audio.md`, `voiceover.md`, `sfx.md` | removida a subpasta `remotion-maps/` (tinha os únicos scripts executáveis do pacote: `prep-geo.mjs`, `prep-cesium-path.mjs`) |
| `remotion-captions` | idem | idem | idem | legenda por palavra (`Caption`) | nenhum |
| `remotion-render` | idem | idem | idem | render e parâmetros de saída | nenhum |
| `remotion-studio` | idem | idem | idem | prévia | nenhum |
| `remotion-docs` | idem | idem | idem | buscar API atual antes de implementar | nenhum |
| `remotion-multimedia` | idem | idem | idem | metadados de vídeo e áudio (Mediabunny) | nenhum |
| `remotion-interactivity` | idem | idem | idem | props editáveis no Studio | nenhum |
| `remotion-create` | idem | idem | idem | estrutura de composição nova | nenhum |
| `remotion-upgrade` | idem | idem | idem | subir todas as `@remotion/*` juntas | tirados `remotion-maps` e `remotion-saas` do comando `npx skills update` |
| `gsap-core` | github.com/greensock/gsap-skills `skills/gsap-core` | `aed9cfd3277740755f6bfc1155c7aa645403b760` (21/04/2026) | MIT (`LICENSE-gsap-skills`) | API de tween e easing | nota do estúdio no topo: só pela ponte determinística; não vale para `web/` |
| `gsap-timeline` | idem | idem | MIT | coreografia | idem |
| `gsap-plugins` | idem | idem | MIT | SplitText, CustomEase, MorphSVG para tipografia de cena | idem |
| `gsap-utils` | idem | idem | MIT | `mapRange`, `snap`, `interpolate` | idem |
| `gsap-performance` | idem | idem | MIT | transforms e custo por quadro | idem |
| `gsap-react` | idem | idem | MIT | refs e limpeza em React | idem |
| `gsap-frameworks` | idem | idem | MIT | completa o pacote oficial (o prompt pede) | idem |
| `device-frames`, `filming-software`, `photographing-software` | github.com/ibelick/skills `skills/<nome>` | `9cbc21ecaadc099e4ba6478b051b615cbe9d066a` (11/12/2026) | MIT (`LICENSE-ibelick-skills`) | celular com medidas reais; filmar software com um foco por vez e câmera com números; capturar no tamanho do aparelho (pesquisa 20/12/2026, pedido do dono) | nota do estúdio no topo (vertical, narração, sem tremor, tela real); as outras 12 skills do repositório não entraram |
| `threejs-*` (13: fundamentals, geometry, materials, lighting, textures, shaders, postprocessing, animation, loaders, asset-pipeline, performance, interaction, react-three-fiber) | github.com/CloudAI-X/threejs-skills `skills/` | `0e181866f095b5f06d005133876e926515390d95` (19/10/2026) | MIT (`LICENSE-threejs-skills`) | referência correta de three r18x e R3F v9 para a arquibancada, o celular e a luz | nota do estúdio no topo (render determinístico, sem `useFrame`/relógio/`Math.random` sem semente) |
| `device-3d-stage` | github.com/sub-level/marketing-videos `.claude/skills/device-3d-stage` | `696073f596079c137cb8dffa00c4bb56dc508308` (06/10/2026) | MIT (`LICENSE-marketing-videos`) | celular 3D no Remotion com a gravação real na tela, cor fiel, as causas de quadro preto | nota do estúdio: `@remotion/*` = 4.0.535, WebM VP9, `references/*.tsx` só como referência (revisados: sem rede, sem `eval`, fora do `tsconfig`) |
| `threejs-cinematic-scenes` | github.com/michaelheina/threejs-cinematic-skill-for-agents `skills/` | `97cabb3a2703d4793ac7ae94aba950fd8318267a` (10/12/2026) | MIT (`LICENSE-threejs-cinematic`) | acabamento de publicidade: cadeia de pós, grade de filme, câmera, cintilação | nota do estúdio: portar para `@react-three/postprocessing`, grão por quadro; o exemplo (`example/`) não entrou |
| `motion-design` | github.com/LottieFiles/motion-design-skill `skills/motion-design` | `d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb` (19/11/2026) | MIT (`LICENSE-lottiefiles-motion`) | princípios de animação (antecipação, ação secundária, camadas de movimento, tabelas de duração e curva) para subir motion e animação da "Sócio em dia" (pedido do dono, 22/12/2026) | só texto; removida a seção que sugere conectar o Creator MCP e o arquivo `reference/export-and-render.md`; nota do estúdio no topo |
| `soundexpert` | github.com/atomcut/soundexpert `skills/soundexpert` | `f08dfeb1cb01759caac228567479ff3cbd77ad95` (10/12/2026) | MIT (`LICENSE-soundexpert`) | desenho de som preso ao quadro: método, física de cada família, sincronia e medição (ok do dono, 22/12/2026) | nota no topo; fora: geradores com chave, bibliotecas, adaptadores de outros editores, `bin/`, `evals/`; `se.py` e `synth.py` revisados (só ffmpeg local, sem rede) |
| `motionboard` | github.com/krisyangdev/motionboard `skills/motionboard` | `c9bbe62473529adf0c346b231f41a233806c04d6` (07/12/2026) | MIT (`LICENSE-motionboard`) | receitas medidas de transição por forma, luz e câmera (ok do dono, 22/12/2026) | `SKILL.md` reescrito por nós; 34 de 120 receitas, só o texto; removidos os downloads, os projetos HyperFrames, `film/`, músicas e links |
| `threejs-ops` | github.com/0xDarkMatter/claude-mods `skills/threejs-ops` | `d15079fc3345d228f916de98cd7b9e1be68ce5f9` (23/12/2026) | MIT (`LICENSE-claude-mods`) | luz com volume, sombra suave, material procedural (ok do dono, 22/12/2026) | nota no topo e descrição nossa; 6 referências; fora: scripts, testes, `assets/` e o que é de jogo |

**Puladas de propósito:**
- `remotion-maps`: mapas e voos geográficos não servem à marca;
- `remotion-saas`: Player, Lambda e render em servidor; o estúdio renderiza local;
- `gsap-scrolltrigger`: vídeo não tem rolagem.

**Scripts executáveis:** nenhum ficou. (`device-3d-stage/references/*.tsx|.ts` é código de referência React, revisado, fora do `tsconfig`; não roda sozinho.) Os arquivos `agents/openai.yaml` de cada skill são metadados para outro cliente
(não executam nada).

## Licenças

- **Skills do Remotion:** o repositório `remotion-dev/skills` é gerado a partir de `remotion-dev/remotion/packages/skills`,
  que segue a **Remotion License**: grátis para pessoa física e empresa com até 3 funcionários; acima disso, Company License.
  Confirmar a situação da Conversão Black com o dono (registrado em `studio/docs/instalacao.md`).
- **Skills do GSAP:** MIT (cópia em `LICENSE-gsap-skills`).
- **ibelick/skills, CloudAI-X/threejs-skills, sub-level/marketing-videos, michaelheina/threejs-cinematic-skill-for-agents:**
  MIT (cópias `LICENSE-*` nesta pasta).
- **Bibliotecas de referência** (não são skills ativas): motionmaxxing (Apache-2.0, com `NOTICE`) e motion-video-kit (MIT)
  em `studio/docs/referencias/` (ver o README de lá).

## Atualizar

1. Clonar de novo, comparar com esta pasta e reaplicar os ajustes da tabela.
2. Trocar o commit e a data aqui.
3. Refazer o teste de ativação (`studio/docs/testes-ativacao/`).

## Skills próprias (20/12/2026)

Escritas para o estúdio, com texto e código nossos; as referências de terceiros que inspiraram cada uma estão na seção
"Procedência" do próprio `SKILL.md` (repositório, commit, licença). Todas obedecem a `docs/jurisprudencia-do-dono.md`,
que vence qualquer skill de terceiros.

| Skill | Faz | Observação |
|---|---|---|
| `somos-direcao-reels` | formato de 15–25 s em 4 tempos, medidas de harmonia, transições, assinatura da marca | assinatura A/B/C aguarda o dono |
| `somos-celular-e-telas` | celular 3D, recorte das telas gravadas, captura do produto | |
| `somos-legenda-e-voz` | voz primeiro (ElevenLabs), normalização pt-BR, legenda por palavra, mix | legenda à esquerda (x = 120) vai ao portão visual |
| `somos-luz-e-acabamento` | luz, materiais, pós-processamento determinístico, fx-gate, render | `postprocessing` ≥ 6.39.5 (three 0.186) ainda **não** instalado; precisa de aval |
| `somos-revisao` | portão antes da mesa: barra medida B1–B12, conferência da jurisprudência, crítico limpo | corta em 9,5 |
