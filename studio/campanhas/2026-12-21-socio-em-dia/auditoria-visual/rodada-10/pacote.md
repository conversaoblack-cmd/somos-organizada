# Mesa VISUAL · Sócio em dia · rodada 10 (prévia com voz e som)

Você avalia a **parte visual** de um Reels de 29,97 s (motion, 3D, animação, efeitos, tipografia, mockups, ritmo, direção de
arte). A copy já foi aprovada (mesa + dono) e **não está em julgamento**. Nesta rodada a **voz está ligada**: os tempos e a
legenda saem do take, então o ritmo já pode ser julgado contra a fala. O **fechamento** (placas → logo → chamada) **entra**
na avaliação. Avaliação cega: não leia pareceres de outras cadeiras nem de rodadas anteriores.

## Leia (nesta ordem)

1. `studio/auditoria/rubrica-visual.md` e `studio/auditoria/rubrica.md` (âncoras, bloqueios, formato do JSON); pesos e
   competências em `studio/auditoria/criterios-visual.json`.
2. `studio/campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md` e `03-copy.md` (contexto).
3. Lei do dono: `studio/docs/jurisprudencia-do-dono.md` (H1–H7, V1, Q2) e
   `studio/campanhas/2026-12-20-socios/referencia-editorial.md` (regras 1–7).
4. Marca: `studio/marca/marca.md`; quadro: `studio/.claude/skills/somos-direcao-reels/SKILL.md`; luz:
   `studio/.claude/skills/somos-luz-e-acabamento/SKILL.md`.
5. Telas reais: `studio/public/socio-em-dia/telas/LEIA.md`.
6. Se precisar: `studio/docs/decisoes.md` (seções da "Sócio em dia"; ignore as que falam de notas, rodadas da mesa ou prévias) e o código em `studio/src/composicoes/socio-em-dia/`.

## O que olhar (abra as imagens)

Em `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-10/`:

| Arquivo | O que é |
|---|---|
| `evidencias/sf-<quadro>.jpg` | styleframes 1080×1920 nos quadros 0, 106, 172, 262, 348, 380, 443, 470, 521, 553, 593, 617, 667, 703, 785, 865 |
| `evidencias/folha-peca.jpg` | a peça inteira, a cada 12 quadros (0,4 s) |
| `evidencias/folha-gancho.jpg` | a cada 4 quadros (0–204) |
| `evidencias/folha-virada-celular.jpg` | quadro a quadro: a placa vira o celular (202–225) |
| `evidencias/folha-email-carimbo-compra.jpg` | a cada 3 quadros (284–384), com o carimbo quadro a quadro |
| `evidencias/folha-pix-ativo.jpg` | a cada 2 quadros (425–555): toque → QR → luz → ATIVO → compra |
| `evidencias/folha-volta-onda.jpg` | a volta para a placa quadro a quadro (571–621) e a onda (625–697, a cada 4) |
| `evidencias/folha-fechamento.jpg` | a virada para a marca quadro a quadro (697–739) e o fim (741–898) |
| `evidencias/onda.png` | forma de onda do áudio |
| `som.json` | medição do som: volume, picos, distância da voz para música e efeitos |
| `qc-previa.json` | controle técnico automático da prévia (não entra na conta: a meia resolução zera a nota dele) |
| `sincronia.md` | quadro de cada palavra da voz e de cada gesto |

Os styleframes estão em resolução cheia. As folhas saem da prévia em **meia resolução** (540×960): o texto pequeno da
interface fica mais mole nelas, e o `qc-previa.json` acusa a resolução por isso. A entrega será em 1080×1920.

## A pergunta do portão

*"Isto é padrão de publicidade profissional com linguagem própria, ou animação genérica de interface?"* E Q2: poderia
ser de outra marca?

## Meta

**Todos os critérios ≥ 9,0** (decisão do dono). A nota sai só do que está no quadro: nem por esforço, nem pelo número da
rodada. Se não é 9, diga exatamente o que falta e o que mudar, concreto o bastante para executar. Se algo **não for
alcançável com o código atual** (Remotion + R3F + postprocessing, render por software na nuvem), diga qual critério, por quê
e que recurso faltaria.

## Entregue

Escreva `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-10/pareceres/<sua-cadeira>.json` no formato da
`rubrica.md`, com `notas` SÓ nos critérios da sua competência em `criterios-visual.json`. Em cada problema, `correcao` traz
a mudança pronta para executar. `evidencias_usadas` = os arquivos que você abriu. Depois responda em até 8 linhas: veredito,
notas e as 3 correções mais importantes.
