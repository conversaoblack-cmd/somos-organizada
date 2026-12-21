# Copy · Sócio em dia (2026-12-21) · v6 · APROVADA pela mesa (r6: 9,35, todos ≥ 9) e pelo dono (21/12/2026, bloco 4 com artigos)

Objeção: **"Sócio para de pagar, e alguém da diretoria vai ter que cobrar."** Briefing em `01-briefing.md`.
Histórico: v1 r1 8,82 · v2 r2 9,05 (devolvida pelo dono: blocos 4, 5, 6) · v3 r3 8,93 · v4 r4 9,03 (todos 9,0, mas o
dono pediu mais em gancho, promessa e argumento) · v5 r5 9,18 (todos ≥ 9). Versões em `auditoria-copy/rodada-N/copy-vN.md`.

## Por que existe a v5 (dono, 21/12/2026)

A v4 passou (9,03), mas gancho, promessa e argumento travaram em 9,0 nas rodadas 2, 3 e 4 **pelos mesmos motivos**, que
as correções de clareza não atacaram. O dono pediu para subir esses três; o CTA fica como está.

| Bloco | v4 | v5 | O problema que se repetia (cadeiras, r2–r4) |
|---|---|---|---|
| 1 Gancho | "Trezentos sócios. Oitenta atrasados. Quem vai cobrar?" | "**Sócio atrasou.** Quem da **sua** diretoria vai cobrar?" | 1º 1,5 s neutro ("Trezentos sócios"), a dor só a ~3 s; sem "sua" (roteirista); "300" grande para torcida pequena e supõe base de sócios formada (marketing, estratégia, produto) |
| 2 Objeção | "Cobrar parceiro é o pior trabalho da diretoria." | "E cobrar parceiro é o pior trabalho da diretoria." | (liga ao gancho) |
| 3 Lembrete | "…pro sócio, e a carteirinha avisa o atraso." (13) | duas frases: "O lembrete vai sozinho pro sócio. A carteirinha avisa o atraso." | frase mais longa da peça, duas provas numa (marketing, roteirista) |
| 4 Benefício | "Atrasou, os benefícios de sócio pausam. Pagou no Pix, tudo volta na hora." | "Atrasou, **a carteirinha vence e o desconto no ingresso pausa**. Pagou no Pix, volta na hora." | "os benefícios" promete mais do que o sistema trava (só carteirinha e preço de sócio; a lista do plano segue com ✓); "tudo volta" absoluto (produto, marketing, estratégia). Responde também à dúvida do dono ("qual preço de sócio pausa?"): desconto **no ingresso**, não a mensalidade |
| 5 | "Ninguém da diretoria precisa mandar mensagem cobrando." | **sai** | dizia o mesmo que a virada logo depois; a virada perdia o efeito de revelação (estratégia, marketing, roteirista, torcida) |
| 6 Virada | "Quem cobra é o sistema. A diretoria continua parceira do sócio." | (igual) | agora é a primeira vez que alguém diz quem cobra |
| 7 CTA | (igual) | (igual) | dono: manter |

### Da v5 para a v6 (mesa r5: o que as cadeiras pediram em comum)

| Bloco | v5 | v6 | Quem pediu |
|---|---|---|---|
| 1 | "Sócio atrasou. Quem da sua diretoria vai cobrar?" | "Sócio atrasou **a mensalidade**. Quem da sua diretoria vai cobrar?" | roteirista: "Sócio atrasou." sozinho pode ser "chegou atrasado" (regra do dono) |
| 2 | "E cobrar parceiro…" | "Cobrar parceiro é o pior trabalho da diretoria." | roteirista: frase que começa com "E" depende da anterior |
| 3 | "O lembrete vai sozinho pro sócio. A carteirinha avisa o atraso." | "O lembrete vai sozinho pro sócio." | estratégia: a carteirinha aparecia duas vezes seguidas (bloco 4 já a mostra vencida) |
| 4 | "…Pagou no Pix, volta na hora." | "…Pagou no Pix, **carteirinha e desconto voltam** na hora." | as 5 cadeiras: "volta" sem sujeito (regra do dono) |

**Regra do dono que continua valendo:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação.

## A ideia em uma linha

Sócio atrasou a mensalidade e ninguém da diretoria precisa cobrar: o lembrete vai sozinho, a carteirinha vence e o desconto no
ingresso pausa até ele pagar. Quem cobra é o sistema; a diretoria continua parceira do sócio.

## Narração e frases de tela (69 palavras, `contagem.txt` · ≈ 27–29 s com as pausas)

Frase de tela = a frase inteira com **UMA** palavra destacada (cor e tamanho). `·` separa frases em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Pal. | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|---|
| 1 | Gancho (dor + "sua") | "isso não é comigo" | Sócio atrasou a mensalidade. Quem da sua diretoria vai cobrar? | 10 | Sócio **atrasou** a mensalidade. · Quem da sua diretoria vai **cobrar?** | (pergunta; sem produto) |
| 2 | Objeção nomeada | "alguém tem que cobrar" | Cobrar parceiro é o pior trabalho da diretoria. | 8 | Cobrar parceiro · é o **pior** trabalho da diretoria. | (o jeito de hoje) |
| 3 | Prova 1: lembrete | "ninguém avisa" | O lembrete vai sozinho pro sócio. | 6 | O lembrete vai **sozinho** pro sócio. | Pix: cobrança antes + lembrete no vencimento (`agendados.ts`, `avisos.ts`); cartão tenta de novo; carteirinha "Mensalidade em atraso" (`Carteirinha.tsx:686`) |
| 4 | Prova 2: consequência justa e saída fácil | "atrasado e pagante dão no mesmo" | Atrasou, a carteirinha vence e o desconto no ingresso pausa. Pagou no Pix, a carteirinha e o desconto voltam na hora. | 21 | Atrasou, a carteirinha **vence**. · O desconto no ingresso **pausa**. · Pagou no Pix, a carteirinha e o desconto **voltam** na hora. | Carimbo "Vencida", QR trancado (`Carteirinha.tsx:46`); preço de sócio negado fora da validade (`ingressos.ts:160,318`, "Sua associação não está em dia"); pagou → ativo com validade nova (`processamento.ts:57,161`), "normalmente em segundos" |
| 5 | Virada (responde ao gancho) | — | Quem cobra é o sistema. A diretoria continua parceira do sócio. | 11 | Quem cobra é o **sistema**. · A diretoria continua **parceira** do sócio. | Blocos 3–4: nada no fluxo de atraso e volta exige a diretoria |
| 6 | CTA com garantia | "e se não der certo?" / "depois eu vejo" | Cadastre sua torcida antes da temporada. Você só paga quando estiver no ar. | 13 | Cadastre sua **torcida** antes da temporada. · Link na bio. · Você só paga quando estiver no ar. | `saas.ts` |

Contagem: 10 + 8 + 6 + 21 + 11 + 13 = **69**.

## Por que cada escolha

- **Gancho:** a dor ("Sócio atrasou") e a torcida do diretor ("sua diretoria") chegam no primeiro segundo. Vale para
  torcida de qualquer tamanho e para quem ainda vai abrir o programa de sócio. Troca o número por autorrelevância: é o
  risco desta versão (a Sócios perdeu nota por gancho sem número), e a mesa decide.
- **"Cobrar parceiro…"** nomeia a objeção: na arquibancada o sócio é parceiro; cobrar constrange.
- **Provas na ordem do tempo, uma ideia por frase:** antes (o lembrete vai sozinho) → no atraso (a carteirinha vence e
  o desconto no ingresso pausa) → a saída (pagou no Pix, a carteirinha e o desconto voltam na hora).
- **Virada sem repetição antes dela:** "Quem cobra é o sistema" é a primeira resposta ao "Quem vai cobrar?" e usa as
  mesmas palavras; "A diretoria continua parceira do sócio" diz o que ela ganha e fecha o "cobrar parceiro".
- **Sem promessa de adimplência total;** promessa do tamanho do produto (só o que o sistema trava).
- **CTA** igual (dono). Marca só no fechamento (H4).

## Mesa de copy

**Rodada 6 (v6): 9,35, todos ≥ 9, sem veto nem condição.** Objetivo 9,4 · gancho 9,35 · argumento 9,43 · promessa 9,33 ·
clareza 9,37 · linguagem 9,2 · extensão 9,4 · fidelidade 9,45 · CTA 9,18. Histórico: r1 8,82 · r2 9,05 (devolvida) ·
r3 8,93 · r4 9,03 · r5 9,18 · r6 9,35.

Aplicado depois da r6 sem mudar a voz: destaque da tela do gancho em **atrasou** (a dor), pedido de roteirista e
marketing. Dono (21/12) aprovou a v6 **com artigos** no bloco 4. Notas da r6 para referência:
- Bloco 4 com artigos ("Pagou no Pix, a carteirinha e o desconto voltam na hora.", 69 palavras): roteirista e torcida
  dizem que leva linguagem a 9,5 (sem artigos soa telegráfico); marketing prefere encurtar.
- CTA só passa de 9,2 mexendo na voz que o dono quis manter (ex.: "Cadastre sua torcida antes da temporada e deixe a
  cobrança com o sistema."). Mantido.
- Na direção visual: bloco 4 em duas cenas (atraso / volta), com respiro antes de "Pagou no Pix" (~8 s, trecho mais
  longo); vigiar retenção entre 8 e 17 s.

## Condições para a gravação (vêm da mesa, valem na direção visual)

- O painel não tem selo "Em dia": usar os rótulos reais ("Ativo", "Inadimplente", "Válido até"). Nos 5 dias de
  carência, quem venceu ainda aparece "Ativo".
- Carteirinha em atraso e a volta dela com dado fictício real da semente (nada editado na tela).
- No bloco 4, "a carteirinha e o desconto voltam na hora" entra sobre a carteirinha saindo do cinza, com o QR destravando e o "Preço de sócio
  liberado" real.
- No bloco 4, "a carteirinha vence e o desconto no ingresso pausa" se prova com o carimbo "Vencida" da carteirinha (cinza, QR trancado) e o checkout negando
  o preço de sócio ("Sua associação não está em dia"); a volta com "Preço de sócio liberado". **A lista de benefícios do
  plano fica fora do quadro:** na carteirinha vencida ela continua com check (`Carteirinha.tsx:760-770`) e desmentiria a
  fala (anotado em `docs/dividas-do-produto.md`).
- "Sistema" é gíria de arquibancada para polícia/Estado: o contexto resolve, mas nada de imagem fria de máquina cobrando.
- Comentário fixado moderado (pode atrair nome de torcida real).

## Texto para a ElevenLabs (voz primeiro, V1)

Configuração e direção em `audio/socio-em-dia/take/PARA-ELEVENLABS.md`.

## Ficou fora (vai para o post)

Cartão que tenta de novo por até 15 dias; carência de 5 dias; plano anual; painel (no post).

## Texto do post (rascunho)

> Sócio atrasou a mensalidade. Quem da sua diretoria vai cobrar?
>
> Cobrar parceiro é o pior trabalho da diretoria. Com a Somos Organizada, ninguém precisa. Cada sócio se associa pelo
> celular, na página da torcida, e daí em diante: no Pix, a cobrança é gerada antes do vencimento e o sócio recebe o
> lembrete por e-mail; no cartão, a mensalidade é cobrada sozinha e, se o cartão recusar, o sócio é avisado e, quando a
> recusa é temporária, o sistema tenta de novo por até 15 dias. Venceu a mensalidade, a carteirinha fica vencida
> e o desconto de sócio no ingresso fica pausado até o pagamento. Pagou no Pix, a carteirinha volta a valer, normalmente em segundos. Quem cobra é o sistema, e a diretoria continua parceira do sócio: ninguém
> precisa mandar mensagem cobrando. Quando quiser conferir, o painel mostra a situação e a validade de cada sócio.
>
> Cadastre sua torcida antes da temporada: do cadastro à primeira venda são 4 passos. Aprovado o cadastro
> (normalmente em até 1 dia útil), você monta tudo em modo demonstração, de graça, antes de ligar a conta de recebimento. Link na bio (somosorganizada.com.br/cadastro). Mensalidade fixa, e você
> só paga quando estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na sua torcida, a mensalidade hoje é cobrada como: no grupo, na sede ou no automático? 👇"
