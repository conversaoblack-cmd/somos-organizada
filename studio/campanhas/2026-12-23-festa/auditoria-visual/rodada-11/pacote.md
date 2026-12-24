# Mesa VISUAL · Festa · rodada 11 (prévia completa, com voz e som)

Você avalia a **parte visual** de um Reels de 27,9 s. A copy está aprovada pelo dono e **não está em julgamento** (se algo nela
atrapalhar a imagem, registre em `riscos`). Avaliação cega: não leia pareceres de outras cadeiras nem a pasta de outra rodada.

## Leia (nesta ordem)

1. `studio/auditoria/rubrica-visual.md` e `studio/auditoria/rubrica.md` (âncoras, bloqueios, formato do JSON); competências em
   `studio/auditoria/criterios-visual.json`.
2. `studio/campanhas/2026-12-23-festa/02-direcao-de-arte.md` (vale a **v3**; o que vem antes foi reprovado) e `03-copy.md`.
3. Lei do dono: `studio/docs/jurisprudencia-do-dono.md`.
4. Marca: `studio/marca/marca.md`; quadro: `studio/.claude/skills/somos-direcao-reels/SKILL.md`.
5. Se precisar: `studio/src/composicoes/festa/Festa.tsx`, `studio/scripts/compor-porta-festa.py`, `studio/scripts/compor-celular-festa.py`, `studio/audio/festa/efeitos.mjs`,
   `studio/public/festa/LICENCAS.md`.

## O que olhar (abra as imagens)

Em `studio/campanhas/2026-12-23-festa/auditoria-visual/rodada-11/`:

| Arquivo | O que é |
|---|---|
| `evidencias/sf-<quadro>.jpg` | styleframes 1080×1920 (quadros 0, 45, 105, 130, 200, 225, 255, 285, 325, 350, 370, 393, 412, 435, 465, 485, 526, 541, 556, 571, 606, 628, 641, 681, 781) |
| `evidencias/folha-peca.jpg` | a peça inteira, a cada 12 quadros |
| `evidencias/folha-gancho.jpg` | 0–207, a cada 8 |
| `evidencias/folha-sistema.jpg` | 204–356, a cada 6 (Pix, aviso de copiado, confirmado, ingresso) |
| `evidencias/folha-trocas.jpg`, `folha-trocas-2.jpg` | convite, toque em enviar e leitor (328–404, a cada 4); a festa se fecha e vira a marca (623–636, quadro a quadro) |
| `evidencias/folha-portaria.jpg` | 390–520, a cada 6 |
| `evidencias/folha-virada.jpg` | 517–641, a cada 5 (a câmera atravessa a porta → a festa abre) |
| `evidencias/folha-fechamento.jpg` | 621–836, a cada 9 |
| `evidencias/onda.png`; na raiz da rodada: `sincronia.md`, `qc.json` | som, quadro de cada palavra e de cada efeito, controle técnico |

## Contexto que muda o julgamento

- **Filmagem real de banco, não 3D** (decisão do dono, H8). O critério `tres_d` se aplica à matéria, luz, profundidade e câmera da
  imagem filmada e composta (a porta com a festa atrás, a janela em perspectiva). Se achar que não dá para julgar, use `null`.
- Primeira cena: homem real em silhueta, lido como de costas (no clipe bruto ele está de frente, mas o contraluz não mostra rosto nenhum), com o
  lado de fora trocado por uma festa real desfocada. Julgue o que se lê no quadro.
- Mão no celular (3,95–6,9 s): clipe real de uma mão rolando um celular de tela verde; a tela recebeu uma conversa de grupo **inventada** (nomes fictícios, sem
  marca de aplicativo) e o jardim de trás virou a festa desfocada. O comprovante aparece só como anexo fechado: decisão do dono é que nenhum dado de
  recebedor apareça, nem parcial. Não haverá comprovante aberto.
- Telas do sistema: prints reais do produto. Compra, convite, liberação e recusa gravados no ambiente de demonstração, com a festa marcada para 20 de março; a tela vazia do leitor é de gravação anterior (a data dela fica fora do recorte). No leitor, o QR é o print real do ingresso; o corpo do celular em volta dele, o foco e a luz da câmera são compostos. O contorno tracejado em volta do QR é o do leitor do produto (mesma forma e cor), redesenhado.
- A frase fica inteira na tela desde o corte, apagada, e cada palavra acende quando a voz a diz.
- Som: a bateria toca abafada (fora da festa) até 18,9 s e abre inteira no impacto; efeitos presos à ação da tela (`sincronia.md`).
- A virada é uma tomada só: a câmera atravessa a porta e segue dentro da festa, sem corte (520–622).
- O nome da torcida fictícia (Guarda Anil) aparece no ingresso porque o ingresso real do produto o traz.
- Festa: o público de costas, a bandeira ao longe e os bandeirões são três filmagens reais de banco, compostas numa luz só. Os bandeirões (uma bandeira num mastro) entram
  em silhueta, sem desenho nem cor; o refletor meio escondido atrás do bandeirão de trás é composto. Não existe filmagem de torcida sem escudo disponível, nem virá do dono.
- Procuramos bateria de torcida em banco livre: só há djembê e bateria de rock, que soariam "de fora".
- Verde e laranja do leitor e o verde do WhatsApp são do produto, não da marca.

## A pergunta do portão

*"Isto é padrão de publicidade profissional com linguagem própria, ou vídeo genérico de banco com interface por cima?"* Poderia ser de
outra marca (Q2)?

## Meta

Todos os critérios ≥ 9,0 (decisão do dono). A nota sai só do que está no quadro; não sobe para bater meta. Se não é 9, diga o que falta e
o que mudar, com quadro e valor. Se algo **não for alcançável** com o material disponível, diga o que seria preciso.

## Entregue

Escreva `studio/campanhas/2026-12-23-festa/auditoria-visual/rodada-11/pareceres/<sua-cadeira>.json` no formato da `rubrica.md`, com
`notas` SÓ nos critérios da sua competência em `criterios-visual.json`. Em cada problema, `correcao` traz a mudança pronta para executar.
Depois responda em até 8 linhas: veredito, notas e as 3 correções mais importantes.
