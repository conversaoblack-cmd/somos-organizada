# Mesa VISUAL · Sócio em dia · rodada 1 (portão visual)

Você avalia a **parte visual** de um Reels (motion, 3D, animação, efeitos, tipografia, mockups, ritmo, direção de
arte). A copy já foi aprovada (mesa 9,35 + dono) e **não está em julgamento**. A voz ainda não existe: os tempos são
provisórios (legenda a 2,6 palavras/s); julgue o ritmo visual, não a sincronia exata com a voz. O fechamento
(assinatura A → logo → CTA) é o da Sócios já publicada e ainda não foi montado nesta peça: **fora desta rodada**.
Avaliação cega: não leia pareceres de outras cadeiras.

## Leia (nesta ordem)

1. `studio/auditoria/rubrica-visual.md` (critérios e quem pontua o quê) e `studio/auditoria/rubrica.md` (âncoras de
   nota, bloqueios, gravidades, formato do JSON). Rubrica numérica: `studio/auditoria/criterios-visual.json`.
2. `studio/campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md` (a direção em julgamento) e `03-copy.md` (contexto).
3. Lei do dono: `studio/docs/jurisprudencia-do-dono.md` (H1–H7, V1, Q2) e
   `studio/campanhas/2026-12-20-socios/referencia-editorial.md` (regras editoriais 1–7).
4. Marca: `studio/marca/marca.md`; regras de quadro: `.claude/skills/somos-direcao-reels/SKILL.md`.
5. As telas reais e de onde vieram: `studio/public/socio-em-dia/telas/LEIA.md` e os roteiros em
   `studio/campanhas/2026-12-21-socio-em-dia/captura/`.
6. Código (se precisar conferir): `studio/src/composicoes/socio-em-dia/` (`tempos.ts`, `mundo.ts`, `MundoEmDia.tsx`,
   `Rascunho.tsx`, `Produto.tsx`, `telas.ts`, `frases.ts`).

## O que olhar (abra as imagens)

Em `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-1/evidencias/`:

| Arquivo | O que é |
|---|---|
| `sf-a-gancho.png` (+ `-zona`) | styleframe A, quadro 116: a placa cinza entre as azuis, "Quem da sua diretoria vai cobrar?" |
| `sf-b-rascunho.png` (+ `-zona`) | styleframe B, quadro 174: o rascunho "Fala, parceiro… e a mensalidade?" sendo apagado em "pior" |
| `sf-c-vencida.png` (+ `-zona`) | styleframe C, quadro 362: a carteirinha real com o carimbo VENCIDA no celular 3D |
| `sf-d-onda.png` (+ `-zona`) | styleframe D, quadro 652: a onda de luz na arquibancada, "A diretoria continua parceira" |
| `folha-previa-4b-a-cada-3-quadros.png` | a prévia de movimento (4,4 s, quadros 424–556) a cada 3 quadros: respiro → toque no Pix → QR → clarão → o carimbo sai → a compra com "Preço de sócio liberado" |
| `folha-peca-0-684.png` | a peça inteira até o fechamento, a cada 12 quadros (0,4 s) |
| `folha-gancho-rascunho-lembrete.png` | a cada 4 quadros: o Z na placa → o rascunho → o campo vira o celular |
| `folha-sistema-placa.png` | a cada 4 quadros: o celular recua e vira a placa reacesa → a onda |

(O MP4 da prévia está em `studio/campanhas/2026-12-21-socio-em-dia/portao-visual/previa-4b-pix.mp4`; se você não abre
vídeo, a folha a cada 3 quadros é o vídeo.) Zona essencial (verde-limão): `studio/src/formatos.json`.

## A pergunta do portão

*"Isto é padrão de publicidade profissional com linguagem própria, ou animação genérica de interface?"* E Q2: poderia
ser de outra marca?

## Meta

**Todos os critérios ≥ 9,0** (decisão do dono). Nota não sobe para bater meta: se não é 9, diga exatamente o que falta
e o que mudar (no quadro, no código ou na direção), concreto o bastante para executar.

## Entregue

Escreva `studio/campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-1/pareceres/<sua-cadeira>.json` no formato
da `rubrica.md`, com `notas` SÓ nos critérios da sua competência em `criterios-visual.json` (nota fora dela é
descartada). Em cada problema, `correcao` traz a mudança pronta para executar. `evidencias_usadas` = os arquivos que
você abriu. Depois responda em até 8 linhas: veredito, notas e as 3 correções mais importantes.
