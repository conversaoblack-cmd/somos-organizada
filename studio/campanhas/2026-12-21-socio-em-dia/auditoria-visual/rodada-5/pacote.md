# Mesa VISUAL · Sócio em dia · rodada 5 (EXTRA, pedida pelo dono: subir todos os critérios a 9)

Você avalia a **parte visual** de um Reels (motion, 3D, animação, efeitos, tipografia, mockups, ritmo, direção de
arte). A copy já foi aprovada (mesa 9,35 + dono) e **não está em julgamento**. O take da voz existe, mas o dono pediu
para NÃO ligar o áudio ainda: os tempos continuam provisórios (legenda a 2,6 palavras/s); julgue o ritmo visual, não a
sincronia com a voz. O fechamento (assinatura A → logo → CTA) é o da Sócios já publicada e está **fora desta rodada**.
Avaliação cega: não leia pareceres de outras cadeiras, nem os da rodada 3.

## Leia (nesta ordem)

1. `studio/auditoria/rubrica-visual.md` e `studio/auditoria/rubrica.md` (âncoras, bloqueios, formato do JSON). Rubrica
   numérica: `studio/auditoria/criterios-visual.json`.
2. `studio/campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md` (a direção) e `03-copy.md` (contexto).
3. Lei do dono: `studio/docs/jurisprudencia-do-dono.md` (H1–H7, V1, Q2) e
   `studio/campanhas/2026-12-20-socios/referencia-editorial.md` (regras editoriais 1–7).
4. Marca: `studio/marca/marca.md`; regras de quadro: `.claude/skills/somos-direcao-reels/SKILL.md`; luz e acabamento:
   `studio/.claude/skills/somos-luz-e-acabamento/SKILL.md`.
5. Telas reais: `studio/public/socio-em-dia/telas/LEIA.md`.
6. O que mudou desde a r3: `studio/docs/decisoes.md`, última seção ("melhorias grandes antes da r4"). Código, se
   precisar: `studio/src/composicoes/socio-em-dia/` e `studio/src/biblioteca/Atmosfera3D.tsx`.

## O que olhar (abra as imagens)

Em `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-5/evidencias/` (styleframes em 1080×1920;
`-zona` = com a zona essencial em verde-limão):

| Arquivo | O que é |
|---|---|
| `sf-a-gancho.png` | quadro 24 (0,8 s): a placa cinza já achável entre as azuis |
| `sf-a2-chegada.png` | quadro 118: o empurrão contínuo até a placa, "Quem da sua diretoria vai cobrar?" |
| `sf-b-rascunho.png` | quadro 172: o rascunho NA placa, em "pior" |
| `sf-c-vencida.png` | quadro 364: o carimbo VENCIDA assentado (luz azul atrás apagada) |
| `sf-g-aviso-pausado.png` | quadro 412: "Sua associação não está em dia" em destaque âmbar, o resto baixa |
| `sf-h-toque-pix.png` | quadro 438: o toque em "Pagar no Pix" no centro da zona |
| `sf-e-luz-do-qr.png` | quadro 472: a placa de luz nascida no QR, crescendo |
| `sf-e2-carimbo-descola.png` | quadro 478: o carimbo descolando (sobe e gira) |
| `sf-f-preco-liberado.png` | quadro 548: "Preço de sócio liberado" em destaque azul |
| `sf-d-onda.png` | quadro 672: a placa reacesa no azul da marca, inteira, e a onda em volta |
| `folha-peca-0-684.png` | a peça inteira, a cada 12 quadros (0,4 s) |
| `folha-gancho-rascunho-lembrete.png` | a cada 4 quadros (0–236) |
| `folha-email-carimbo-compra.png` | a cada 4 quadros (236–430) |
| `folha-4b-pix-a-cada-2-quadros.png` | a cada 2 quadros (430–530): toque → QR → luz → carimbo descola → ATIVO → compra |
| `folha-sistema-placa-onda.png` | a cada 4 quadros (530–683) |

As folhas são de um render de rascunho a 1/3 da escala (o texto pequeno da UI fica borrado nelas; nos styleframes, não).

## A pergunta do portão

*"Isto é padrão de publicidade profissional com linguagem própria, ou animação genérica de interface?"* E Q2: poderia
ser de outra marca?

## Meta

**Todos os critérios ≥ 9,0** (decisão do dono). Nota não sobe por esforço nem por ser rodada extra: só pelo que está no
quadro. Se não é 9, diga exatamente o que falta e o que mudar, concreto o bastante para executar. O dono também quer
saber se algo **não é alcançável com o código atual** (Remotion + R3F + postprocessing, render por software na nuvem):
se for o caso, diga qual critério, por quê e que tipo de recurso faltaria (asset 3D, técnica, ferramenta).

## Entregue

Escreva `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-5/pareceres/<sua-cadeira>.json` no formato
da `rubrica.md`, com `notas` SÓ nos critérios da sua competência em `criterios-visual.json`. Em cada problema, `correcao`
traz a mudança pronta para executar. `evidencias_usadas` = os arquivos que você abriu. Depois responda em até 8 linhas:
veredito, notas e as 3 correções mais importantes.

## Rodadas anteriores

r1 7,5 (2 vetos) → r2 7,97 → r3 8,27 → r4 8,69 (sem veto; fidelidade 9,03 e técnica 9,0; o resto entre 8,37 e 8,93).
A r4 pediu: herói achável no 1º segundo do gancho; um empurrão só até a placa (salto q124→128); luz do QR sem piscar;
carimbo que descola com física; botão do Pix no centro; lista do Pix baixando; destaque do aviso pausado igual ao do
liberado; placa reacesa no matiz da marca (saía ciano) e inteira no fim; onda radial sem sorteio; fantasma neutro;
"Sócio desde" coerente com o plano mensal; trocas de página. O que mudou está em `studio/docs/decisoes.md` e no
histórico do Git. NÃO feito de propósito (depende de ligar a voz, que o dono pediu para esperar): segurar "sistema."
≥ 1,2 s e os tempos de destaque de cada frase; os tempos continuam provisórios. Avalie do zero e por inteiro.
