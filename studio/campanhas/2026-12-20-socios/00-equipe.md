# Equipe da peça "Sócios": um agente por micro-etapa

Pedido do dono (20/12/2026): usar todas as skills (as que o estúdio já tinha, as da Anthropic, as instaladas da pesquisa
e as próprias), cada uma no que faz melhor, como um agente por micro-etapa. **A copy (narração e legenda) vem primeiro**;
depois as camadas visuais. Portões com o dono: copy → voz → portão visual → entrega.

| # | Agente (papel) | Skill(s) que ele usa | Micro-etapa | Entrega | Portão |
|---|---|---|---|---|---|
| 1 | Roteirista de copy | `roteirista` (mesa), `somos-direcao-reels` | 3 variantes de narração + legenda + frases de tela | `03-copy.md` | dono escolhe |
| 2 | Revisor de copy · marketing | `marketing-review` | promessa, gancho, CTA | parecer | antes do dono |
| 3 | Revisor de copy · torcida | `torcida-review` | linguagem de arquibancada, risco de imagem | parecer | antes do dono |
| 4 | Revisor de copy · produto | `produto-review` | verdade de cada frase (8–10%, cobrança, carteirinha) | parecer | antes do dono |
| 5 | Diretor de voz | `somos-legenda-e-voz` | `PARA-ELEVENLABS.md` (voz de narração, texto normalizado) | config + texto | dono gera a voz |
| 6 | Alinhador | `somos-legenda-e-voz` (`alinhar-take`, whisper) | cortes e tempo por palavra | `tempos.json`, palavras | — |
| 7 | Diretor de arte | `somos-direcao-reels`, `frontend-design` (Anthropic), `impeccable` | direção em 5 linhas, assinatura visual, layout por batida | `02-direcao-de-arte.md` | portão visual |
| 8 | Captura do produto | `somos-celular-e-telas`, `filming-software`, `photographing-software` | gravar as telas reais de sócio (site, adesão, cobrança, carteirinha, painel) | gravações fluida/nítida | — |
| 9 | Celular | `device-3d-stage`, `device-frames`, `threejs-*` | celular próprio, três planos (frontal, giro, macro) | componente | portão visual |
| 10 | Luz e acabamento | `somos-luz-e-acabamento`, `threejs-cinematic-scenes`, `threejs-lighting`, `threejs-postprocessing` | luz de estádio, pós determinístico, fx-gate | stills ligado/desligado | portão visual |
| 11 | Motion e transições | `remotion-markup`, `gsap-timeline`, `gsap-core` | montagem no tempo da voz, 2–3 transições, assinatura | composição | — |
| 12 | Legenda animada | `remotion-captions`, `somos-legenda-e-voz` | legenda palavra a palavra, sem caixa | componente | — |
| 13 | Som | `audio/` do estúdio, `remotion-markup` (sfx/audio) | trilha CC0, SFX em ação real, ducking, −14 LUFS | `final.wav` | dono ouve |
| 14 | Revisão medida | `somos-revisao` (crítico limpo) | barra medida + jurisprudência, antes da mesa | relatório | corte 9,5 |
| 15 | Mesa | `motion-review`, `marketing-review`, `produto-review`, `torcida-review`, `estrategia-review`, `roteirista` | auditoria Completa | `resultado.json` | ≥ 9,5 |

Render e entrega seguem `somos-organizada-creative-director` (QC, evidências, `entrega.md`, texto do post).
