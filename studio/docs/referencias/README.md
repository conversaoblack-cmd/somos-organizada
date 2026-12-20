# Bibliotecas de referência (não são skills ativas)

Material de terceiros que as skills **próprias** do estúdio consultam pelo princípio. Não fica em `.claude/skills/`
porque cada um traz um fluxo inteiro, com runtime próprio, que competiria com o processo do estúdio (Remotion + mesa).
Ficaram de fora runtime, instaladores e scripts. Origem, commit e licença em `.claude/skills/PROCEDENCIA.md`.

| Pasta | Origem | Licença | Para quê |
|---|---|---|---|
| `motionmaxxing/` (`references/`, `taste/`, `SKILL-original.md`) | Tejashmakwana/motionmaxxing `8c8ec0f` | Apache-2.0 (`LICENSE`, `NOTICE` mantidos) | doutrina de direção e lista do que nunca entregar: base de `somos-direcao-reels`. |
| `motion-video-kit/` (`references/`, `SKILL-original.md`) | echris6/motion-video-kit `e4b1c00` | MIT | barra de qualidade medida, "gauntlet" com crítico limpo, gramática de movimento: base de `somos-revisao`. |

Os `SKILL-original.md` citam scripts e templates que **não** foram copiados: o estúdio usa os próprios (`scripts/qc.mjs`,
`scripts/evidencias.mjs`, `audio/`).
