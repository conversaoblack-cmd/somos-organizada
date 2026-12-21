# Copy · Sócio em dia (2026-12-21) · v4 · APROVADA pela mesa de copy (rodada 4: todos os critérios ≥ 9) · aguardando o dono

Objeção: **"Sócio para de pagar, e alguém da diretoria vai ter que cobrar."** Briefing em `01-briefing.md`.
Histórico: v1 (r1: 8,82) em `auditoria-copy/rodada-1/copy-v1.md`; v2 (r2: 9,05, aprovada pela mesa) em
`auditoria-copy/rodada-2/copy-v2.md`. **A v2 foi devolvida pelo dono** (21/12/2026) nos blocos 4, 5 e 6. v3 (r3: 8,93;
clareza 8,5 e linguagem 8,8 pela 2ª frase da virada) em `auditoria-copy/rodada-3/copy-v3.md`.

## O que mudou da v2 para a v3 (retorno do dono)

| Bloco | v2 | v3 | Fala do dono e o porquê |
|---|---|---|---|
| 3 | "**Agora** o lembrete vai sozinho…" | "O lembrete vai sozinho…" | a mesa já pedia (uma ideia por frase); devolve a folga que a v3 usa no bloco 4 |
| 4 | "Atrasou, o preço de sócio pausa. Pagou no Pix, volta na hora." | "Atrasou, os **benefícios de sócio** ficam pausados. Pagou no Pix, voltam na hora." | "não é tão claro… parece que o preço da mensalidade que pausou… melhor falar que pausa todo o benefício" |
| 5 | "E a diretoria só acompanha pelo painel." | "Tudo sem a diretoria mandar uma mensagem." | "parece que a diretoria tem que ficar acompanhando alguma coisa": o ganho é a diretoria NÃO fazer nada, dito de forma concreta (nenhuma mensagem no grupo) |
| 6 | "Quem cobra agora? Não é a diretoria. É o benefício." | "A cobrança fica com o sistema. A parceria fica com a torcida." | "não fez qualquer sentido… a galera não sabe diferenciar que depois do ponto muda o sentido": a virada agora são duas frases completas, cada uma faz sentido sozinha, sem depender de pontuação; responde ao "Quem vai cobrar?" e fecha o "Cobrar parceiro" do bloco 2 |

### Da v3 para a v4 (mesa r3, aplicando o critério do dono)

| Bloco | v3 | v4 | Quem pediu e por quê |
|---|---|---|---|
| 4 | "…ficam pausados. Pagou no Pix, voltam na hora." | "Atrasou, os benefícios de sócio pausam. Pagou no Pix, tudo volta na hora." | roteirista, marketing, torcida: "voltam" sozinho não diz o que volta |
| 5 | "Tudo sem a diretoria mandar uma mensagem." | "Ninguém da diretoria precisa mandar mensagem cobrando." | roteirista, torcida: "Tudo…" só se entende pelo que veio antes |
| 6 | "A cobrança fica com o sistema. A parceria fica com a torcida." | "Quem cobra é o sistema. A diretoria continua parceira do sócio." | roteirista, marketing, produto: "a parceria fica com a torcida" obriga a pensar que parceria é essa e com quem fica; agora a 1ª frase responde ao "Quem vai cobrar?" com as mesmas palavras e a 2ª diz quem continua parceiro de quem |

**Lição do dono (vale para a mesa):** frase que só faz sentido com a pontuação (pergunta → "Não é X." → "É Y.") não
funciona falada nem no mudo. Cada frase precisa se entender sozinha.

## A ideia em uma linha

Ninguém da diretoria precisa cobrar sócio: o lembrete vai sozinho, os benefícios pausam quando atrasa e tudo volta
quando paga. Quem cobra é o sistema; a diretoria continua parceira do sócio.

## Narração e frases de tela (71 palavras, `contagem.txt` · ≈ 28–30 s com as pausas)

Frase de tela = a frase inteira com **UMA** palavra destacada (cor e tamanho). `·` separa frases em sequência;
`~~x~~` = riscado.

| # | Batida | O que derruba | Narração (texto exato da voz) | Pal. | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|---|
| 1 | Gancho (número + tensão) | "isso não é comigo" | Trezentos sócios. Oitenta atrasados. Quem vai cobrar? | 7 | 300 sócios. **80** atrasados. (juntas, desde o 1º quadro) · Quem vai **cobrar?** | (pergunta; sem produto) |
| 2 | Objeção nomeada | "alguém tem que cobrar" | Cobrar parceiro é o pior trabalho da diretoria. | 8 | Cobrar parceiro · é o **pior** trabalho da diretoria. | (o jeito de hoje) |
| 3 | Prova 1: lembrete | "ninguém avisa" | O lembrete vai sozinho pro sócio, e a carteirinha avisa o atraso. | 12 | O lembrete vai **sozinho** pro sócio. · A carteirinha **avisa** o atraso. | Pix: cobrança antes + lembrete no vencimento (`agendados.ts`); cartão tenta de novo; carteirinha "Mensalidade em atraso" (`Carteirinha.tsx:686`) |
| 4 | Prova 2: benefício | "atrasado e pagante dão no mesmo" | Atrasou, os benefícios de sócio pausam. Pagou no Pix, tudo volta na hora. | 13 | Atrasou, os benefícios de sócio **pausam**. · Pagou no Pix, tudo **volta** na hora. | Carteirinha "Vencida" / "Mensalidade em atraso" com os benefícios do plano (`Carteirinha.tsx:46,686,760`); preço de sócio negado fora da validade (`ingressos.ts:160,318`); "volta a valer… normalmente em segundos" (`Carteirinha.tsx:697`) |
| 5 | Zero trabalho da diretoria | "vou ter que mandar mensagem" | Ninguém da diretoria precisa mandar mensagem cobrando. | 7 | **Ninguém** da diretoria precisa mandar mensagem cobrando. | Lembrete, cobrança, aviso e volta são automáticos (`agendados.ts`, `avisos.ts`, `processamento.ts`) |
| 6 | Virada (responde o gancho e o bloco 2) | — | Quem cobra é o sistema. A diretoria continua parceira do sócio. | 11 | Quem cobra é o **sistema**. · A diretoria continua **parceira** do sócio. | Mesmas provas dos blocos 3–5 |
| 7 | CTA com garantia | "e se não der certo?" / "depois eu vejo" | Cadastre sua torcida antes da temporada. Você só paga quando estiver no ar. | 13 | Cadastre sua **torcida** antes da temporada. · Link na bio. · Você só paga quando estiver no ar. | `saas.ts` |

Contagem: 7 + 8 + 12 + 13 + 7 + 11 + 13 = **71**. Se o take passar de 30 s com Speed ≤ 1,0, o corte é "de sócio" no
bloco 4; a voz nunca é acelerada (V1).

## Por que cada escolha

- **Gancho com número e a pergunta da diretoria:** 300 e 80 dão a escala; "Quem vai cobrar?" põe o dedo na dor social.
- **"Cobrar parceiro"**: na arquibancada o sócio é parceiro; cobrar constrange. Não chama ninguém de caloteiro.
- **Provas na ordem do tempo:** antes (lembrete pro sócio) → no atraso (a carteirinha avisa ele) → consequência justa
  (os benefícios de sócio pausam; "benefícios", não "preço de sócio", para não soar como o preço da mensalidade)
  → saída fácil (paga no Pix, tudo volta) → ninguém da diretoria precisa mandar mensagem cobrando.
- **Virada em duas frases que se entendem sozinhas:** "Quem cobra é o sistema" responde ao "Quem vai cobrar?" do gancho
  com as mesmas palavras; "A diretoria continua parceira do sócio" diz o que a diretoria ganha ao não cobrar e fecha o
  "Cobrar parceiro" do bloco 2. Sem riscado e sem depender de pontuação.
- **Sem promessa de adimplência total:** a peça diz o que o sistema faz, não que todo mundo vai pagar.
- **"Antes da temporada"** dá o porquê de agora; a garantia tira o risco. Marca só no fechamento (H4).

## Mesa de copy

**Rodada 4 (v4): 9,03, todos ≥ 9** (objetivo 9,07 · gancho 9,0 · argumento 9,0 · promessa 9,0 · clareza 9,0 · linguagem 9,1 ·
extensão 9,0 · fidelidade 9,05 · CTA 9,0), sem veto. Histórico: r1 8,82 · r2 9,05 (devolvida pelo dono) · r3 8,93.
Ajustes baixos da r4 aplicados só no post (prazo sem garantia, "situação e validade" no painel) e nas condições de
gravação; voz da v4 sem mudança. Opção de voz (dono decide): bloco 3 em duas frases ("O lembrete vai sozinho pro sócio.
A carteirinha avisa o atraso."), 70 palavras.

| Rodada | Nota | Abaixo de 9 | Arquivo |
|---|---|---|---|
| 1 (v1) | 8,82 | objetivo, argumento, clareza, CTA | `auditoria-copy/rodada-1/resultado.json` |
| 2 (v2) | **9,05** | nenhum (objetivo 9,07 · gancho 9,0 · argumento 9,0 · promessa 9,0 · clareza 9,0 · linguagem 9,0 · extensão 9,0 · fidelidade 9,35 · CTA 9,0) | `auditoria-copy/rodada-2/resultado.json` |

Ajustes de baixa gravidade da rodada 2 já aplicados (só tela e post; a voz aprovada não mudou): "antes da temporada"
também na tela do CTA (condição da estratégia: no mudo se perdia o porquê de agora); virada sem riscado (torcida);
"ele volta" e "acompanha pelo painel" na tela (no mudo diziam pouco); post com recusa temporária do cartão (o código
para na recusa definitiva), "cada sócio se associa pelo celular" (o sistema não importa sócios antigos) e "números de
exemplo".

Opções que mudariam a voz aprovada (decisão do dono): tirar o "Agora" da batida 3 (roteirista, marketing, estratégia:
uma ideia por frase e folga para as pausas; vira o corte padrão se o take passar de 30 s); "E a diretoria acompanha tudo
pelo painel" (torcida: "só acompanha" pode soar ao torcedor como "a diretoria não faz nada").

## Condições para a gravação (vêm da mesa, valem na direção visual)

- O painel não tem selo "Em dia": usar os rótulos reais ("Ativo", "Inadimplente", "Válido até"). Nos 5 dias de
  carência, quem venceu ainda aparece "Ativo".
- Carteirinha em atraso e a volta dela com dado fictício real da semente (nada editado na tela).
- No gancho, "300 sócios." e "80 atrasados." juntas desde o primeiro quadro.
- No bloco 4, "tudo volta" entra sobre a carteirinha saindo do cinza, com o QR destravando e o "Preço de sócio liberado"
  real (o "tudo" precisa de objeto no mudo).
- No bloco 4, "benefícios pausam" se prova com o carimbo "Vencida" da carteirinha (cinza, QR trancado) e o checkout negando
  o preço de sócio ("Sua associação não está em dia"); a volta com "Preço de sócio liberado". **A lista de benefícios do
  plano fica fora do quadro:** na carteirinha vencida ela continua com check (`Carteirinha.tsx:760-770`) e desmentiria a
  fala (anotado em `docs/dividas-do-produto.md`).
- "Sistema" é gíria de arquibancada para polícia/Estado: o contexto resolve, mas nada de imagem fria de máquina cobrando.
- Comentário fixado moderado (pode atrair nome de torcida real).

## Ficou fora (vai para o post)

Cartão que tenta de novo por até 15 dias; carência de 5 dias; plano anual.

## Texto do post (rascunho)

> 300 sócios, 80 atrasados. Quem vai cobrar?
>
> Cobrar parceiro é o pior trabalho da diretoria. Com a Somos Organizada, ninguém precisa. Cada sócio se associa pelo
> celular, na página da torcida, e daí em diante: no Pix, a cobrança é gerada antes do vencimento e o sócio recebe o
> lembrete por e-mail; no cartão, a mensalidade é cobrada sozinha e, se o cartão recusar, o sócio é avisado e, quando a
> recusa é temporária, o sistema tenta de novo por até 15 dias. Venceu, a carteirinha avisa o atraso e o preço de
> sócio (e os benefícios da carteirinha) ficam pausados até o pagamento. Pagou no Pix, a carteirinha volta a valer,
> normalmente em segundos. Ninguém da diretoria precisa mandar mensagem cobrando: quem cobra é o sistema, e a diretoria
> continua parceira do sócio. Quando quiser conferir, o painel mostra a situação e a validade de cada sócio.
>
> Cadastre sua torcida antes da temporada: do cadastro à primeira venda são 4 passos, e enquanto a conta é aprovada você
> já monta tudo em modo demonstração, de graça. Link na bio (somosorganizada.com.br/cadastro). Mensalidade fixa, e você
> só paga quando estiver no ar.
>
> Telas reais do sistema com dados fictícios; 300 e 80 são números de exemplo.

Comentário fixado: "Na sua torcida, a mensalidade hoje é cobrada como: no grupo, na sede ou no automático? 👇"
