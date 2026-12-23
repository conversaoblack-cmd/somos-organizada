# Mesa VISUAL · Festa · rodada 1 (prévia completa, com voz e som)

Você avalia a **parte visual** de um Reels de 28,2 s. A copy está aprovada pelo dono e **não está em julgamento** (se algo nela
atrapalhar a imagem, registre em `riscos`). Avaliação cega: não leia pareceres de outras cadeiras.

## Leia (nesta ordem)

1. `studio/auditoria/rubrica-visual.md` e `studio/auditoria/rubrica.md` (âncoras, bloqueios, formato do JSON); competências em
   `studio/auditoria/criterios-visual.json`.
2. `studio/campanhas/2026-12-23-festa/02-direcao-de-arte.md` (vale a **v3**; o que vem antes foi reprovado) e `03-copy.md`.
3. Lei do dono: `studio/docs/jurisprudencia-do-dono.md`.
4. Marca: `studio/marca/marca.md`; quadro: `studio/.claude/skills/somos-direcao-reels/SKILL.md`.
5. Se precisar: `studio/src/composicoes/festa/Festa.tsx`, `studio/scripts/compor-porta-festa.py`, `studio/audio/festa/efeitos.mjs`,
   `studio/public/festa/LICENCAS.md`.

## O que olhar (abra as imagens)

Em `studio/campanhas/2026-12-23-festa/auditoria-visual/rodada-1/`:

| Arquivo | O que é |
|---|---|
| `evidencias/sf-<quadro>.jpg` | styleframes 1080×1920 (quadros 0, 45, 100, 135, 185, 240, 266, 315, 380, 420, 480, 550, 582, 625, 700, 775, 835) |
| `evidencias/folha-peca.jpg` | a peça inteira, a cada 12 quadros |
| `evidencias/folha-gancho.jpg` | 0–207, a cada 8 |
| `evidencias/folha-sistema.jpg` | 204–356, a cada 6 (venda, Pix confirmado, ingresso) |
| `evidencias/folha-portaria.jpg` | 352–530, a cada 7 (leitor, LIBERADO, JÁ UTILIZADO) |
| `evidencias/folha-batidas.jpg`, `folha-recusa.jpg` | quadro a quadro: o resultado batendo na tela; a recusa balançando |
| `evidencias/folha-virada.jpg` | 526–650, a cada 5 (sai da porta → curte a festa) |
| `evidencias/folha-fechamento.jpg` | 640–845, a cada 9 |
| `evidencias/onda.png`, `sincronia.md`, `qc.json` | som, quadro de cada palavra e de cada efeito, controle técnico |

## Contexto que muda o julgamento

- **Filmagem real de banco, não 3D** (decisão do dono, H8). O critério `tres_d` se aplica à matéria, luz, profundidade e câmera da
  imagem filmada e composta (a porta com a festa atrás, a janela em perspectiva). Se achar que não dá para julgar, use `null`.
- Primeira cena: homem real de costas, com o fundo claro trocado por um show real desfocado.
- Telas do sistema: prints reais do produto. Só a subida do ingresso diante da câmera foi refeita sobre os prints.
- O dono pediu comprovantes de Pix verdadeiros e **ainda não os enviou**; não montamos comprovante falso. Diga quanto isso pesa.
- Verde e laranja do leitor e o verde do WhatsApp são do produto, não da marca.

## A pergunta do portão

*"Isto é padrão de publicidade profissional com linguagem própria, ou vídeo genérico de banco com interface por cima?"* Poderia ser de
outra marca (Q2)?

## Meta

Todos os critérios ≥ 9,0 (decisão do dono). A nota sai só do que está no quadro; não sobe para bater meta. Se não é 9, diga o que falta e
o que mudar, com quadro e valor. Se algo **não for alcançável** com o material disponível, diga o que seria preciso.

## Entregue

Escreva `studio/campanhas/2026-12-23-festa/auditoria-visual/rodada-1/pareceres/<sua-cadeira>.json` no formato da `rubrica.md`, com
`notas` SÓ nos critérios da sua competência em `criterios-visual.json`. Em cada problema, `correcao` traz a mudança pronta para executar.
Depois responda em até 8 linhas: veredito, notas e as 3 correções mais importantes.
