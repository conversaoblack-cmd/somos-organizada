# Pesquisa de skills · dezembro de 2026

Pedido do dono (20/12/2026): procurar skills em repositórios selecionados do GitHub, não só de motion (design,
animação, 3D, efeitos, transições), com boas estrelas e algo único para a Somos Organizada. Feita em três frentes
paralelas; os relatórios completos estão nesta pasta:

- `pesquisa-skills-motion.md` · motion, transições, legendas, narração, feitura de vídeo
- `pesquisa-skills-3d.md` · 3D, shaders, pós-processamento, luz, VFX
- `pesquisa-skills-design.md` · direção de arte, composição, tipografia, cor, mockup de celular, criativo de anúncio

Método: busca REST do GitHub + clone raso só para leitura (nenhum script de terceiros executado, nada instalado). Cada
SKILL.md foi lido e julgado pela qualidade real; licença conferida no arquivo LICENSE. Estrelas e datas de 20/12/2026.

## O que já temos

- **gsap-skills:** em dia (mesmo commit).
- **remotion-dev/skills:** upstream na 4.0.550 (o estúdio está na 4.0.535): novas `remotion-elements`, `remotion-license`
  e arquivos de correção de cor/matting. Só atualizar junto com o próprio Remotion (`remotion-upgrade`).
- **impeccable:** 4.5.1 → 4.13.16 disponível; é de tela do produto, não muda o vídeo.
- frontend-design, web-design-guidelines, react-best-practices: sem mudança relevante.

## Recomendação consolidada

### A. Adotar (instalar em `studio/.claude/skills/`, commit fixado, depois de revisar)

| Skill | Repositório | ★ | Licença | Resolve |
|---|---|---|---|---|
| `device-frames`, `filming-software`, `photographing-software` | ibelick/skills (`9cbc21e`) | 3,5k | MIT | celular com medidas reais; filmar software com "um foco por vez", câmera com números; captura no tamanho do aparelho. Só texto. |
| 13 skills de three.js/R3F | CloudAI-X/threejs-skills | 5,5k | MIT | referência correta para three r186 e R3F v9. Sem scripts. |
| `device-3d-stage` | sub-level/marketing-videos | 97 | MIT | celular 3D na nossa pilha (Remotion + R3F), cor fiel da tela; fixar na nossa versão 4.0.535. |
| `threejs-cinematic-scenes` | michaelheina/threejs-cinematic-skill-for-agents | 394 | MIT | acabamento de publicidade: cadeia de pós (DOF, bloom, lente, grão), grade de filme, linguagem de câmera, bugs de cintilação. Portar para `@react-three/postprocessing` com grão por quadro. |
| doutrina de direção | Tejashmakwana/motionmaxxing | 2,3k | Apache-2.0 | lista do que nunca entregar que bate com o retorno do dono (nome no canto, cartão pequeno no vazio, final de rodapé). Usar a doutrina, não o runtime HTML. |
| barra de qualidade medida + crítico | echris6/motion-video-kit | 1,5k | MIT | transforma "nota 9,5" em números (pausa ≤ 0,6 s, assunto em 60–85% do quadro, loudness) e crítico em subagente limpo. Scripts ffmpeg simples, revisar antes. |

### B. Só referência (traduzir/portar o princípio; não instalar)

- **heygen-com/hyperframes** (110k ★, Apache-2.0): doutrina de transições ("lei do vetor", 2–3 por filme), legenda
  drop/rail/embed, zona segura 9:16. Tem telemetria e runtime HTML.
- **Vincentwei1021/video-shotcraft** (28k ★, Apache-2.0): regras estéticas com caso real; Q2 = rasterizar UI a 2–4× e
  ampliar com `zoom`, não `scale` (texto nítido). Em chinês, foco 16:9.
- **dev-isaacmello/extreme-motion-design** (MIT, pt-BR): ElevenLabs com timestamps frase a frase, normalização pt-BR,
  limites de legenda. Scripts Python a revisar.
- **digitalsamba/agent-video-toolkit · `synthetic-ui-demo`** (MIT): refazer telas do app a partir do código-fonte.
- **alchaincyf/huashu-design** (MIT): orçamento de câmera (troca a cada ≥ 2,6 s, zoom 1,25–2,3×), sem moldura acima de 2×.
- **heydamir/unslop** (CC-BY-4.0): direção em 5 linhas (Produto, Caráter, Mundo, Momentos, Assinatura); escrever com
  palavras nossas.
- **fahniazz/claude-shorts-skills** (MIT): `fx_gate` (cada efeito ligado/desligado antes do render) na nossa pilha.
- **EL4CTEO/blender-skills** (MIT, 6,9k ★): só se formos modelar celular/placa no Blender.

### C. Descartados principais

Sem licença ou não comercial (vibe-motion, video-talkcraft, onetake, listas "awesome" sem LICENSE); genéricos que
obrigam grão, vinheta e malha em toda cena (o oposto do pedido do dono); servidores MCP que executam código arbitrário
(mcp-for-blender); mockups que redesenham a tela do app por IA (fere a regra de tela real); dependentes de API paga.

## O que é único: skills próprias da Somos Organizada (escrever, inspiradas nas acima, sem copiar texto)

1. **`somos-direcao-reels`** · jurisprudência do dono (H1 um foco por quadro; H2 fundo não compete; H3 recorte do app
   grande e nítido; H4 sem slogan, nome ou rótulo na tela, marca só no final; H5 legenda sem caixa, 1–3 palavras, uma
   cor de destaque; H6 orçamento de câmera e 2–3 transições), uma peça por tópico, números da taxa batendo com o produto.
2. **`somos-celular-e-telas`** · celular próprio em R3F com a geometria do `device-frames`, três planos fixos (frontal,
   giro ≤ 13°, macro sem moldura), telas reais capturadas a 2–4× com câmera ampliando o trecho que importa.
3. **`somos-legenda-e-voz`** · configuração única da ElevenLabs (site ou API), voz primeiro, alinhamento por palavra
   com o whisper.cpp, legenda em trilho, ducking e −14 LUFS.
4. **`somos-luz-e-acabamento`** · luz de estádio com hierarquia, pós determinístico (grão por quadro), `fx-gate`.
5. **`somos-revisao`** · barra medida + crítico limpo + corte em 9,5.
(+ opcional `somos-mosaico-arquibancada`, formalizando o que já existe.)
