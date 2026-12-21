# Copy · Sócio em dia (2026-12-21) · v1 (para a mesa de copy, rodada 1)

Objeção: **"Sócio para de pagar, e alguém da diretoria vai ter que cobrar."** Briefing em `01-briefing.md`.

## A ideia em uma linha

Ninguém da diretoria precisa cobrar sócio: o lembrete chega sozinho, o preço de sócio pausa quando atrasa e volta quando
paga. Quem cobra é o benefício.

## Narração e frases de tela

Frase de tela = a frase inteira com **UMA** palavra destacada (cor e tamanho). `·` separa frases que entram em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (número + tensão) | "isso não é comigo" | Trezentos sócios. Oitenta atrasados. Quem vai cobrar? | 300 sócios. · 80 atrasados. · Quem vai **cobrar?** | (pergunta; sem produto) |
| 2 | Objeção nomeada | "alguém tem que cobrar" | Cobrar parceiro no grupo é o pior trabalho da diretoria. | Cobrar parceiro no grupo · é o **pior** trabalho da diretoria. | (o jeito de hoje) |
| 3 | Prova 1: lembrete | "ninguém avisa" | Agora o lembrete chega sozinho, e a carteirinha mostra o atraso. | O lembrete chega **sozinho**. · A carteirinha mostra o **atraso**. | Pix: cobrança antes + lembrete no vencimento; cartão tenta de novo; carteirinha "Mensalidade em atraso" |
| 4 | Prova 2: benefício | "atrasado e pagante dão no mesmo" | Atrasou, o preço de sócio para. Pagou no Pix, volta em segundos. | Atrasou, o preço de sócio **para**. · Pagou no Pix, **volta**. | Preço de sócio só em dia (`ingressos.ts:160`); "volta a valer… normalmente em segundos" |
| 5 | Controle | "não sei quem está em dia" | E a diretoria vê no painel quem está em dia. | A diretoria vê quem está **em dia**. | Painel Sócios (status) |
| 6 | Virada | — | Ninguém precisa cobrar. Quem cobra é o benefício. | Ninguém precisa ~~cobrar~~. · Quem cobra é o **benefício**. | Mesma regra do preço de sócio |
| 7 | CTA com garantia | "e se não der certo?" | Cadastre sua torcida. Você só paga quando estiver no ar. | Cadastre sua **torcida**: link na bio. · Você só paga quando estiver no ar. | `saas.ts` |

Contagem por script (`contagem.txt`): 7 + 10 + 11 + 12 + 10 + 8 + 10 = **68 palavras** (≈ 28–30 s com as pausas).

## Por que cada escolha

- **Gancho com número e uma pergunta de diretoria:** 300 e 80 dão a escala do problema (quase um em quatro atrasado em
  dezembro, sem jogo) e "Quem vai cobrar?" põe o dedo na dor social, não na técnica.
- **"Cobrar parceiro"**: na arquibancada o sócio é parceiro; cobrar no grupo constrange e vira briga. A frase dá razão
  à diretoria e não chama ninguém de caloteiro.
- **Provas em sequência de tempo:** antes (lembrete) → no atraso (carteirinha mostra) → consequência justa (preço de
  sócio para) → saída fácil (paga no Pix, volta) → controle (painel).
- **Virada:** "Quem cobra é o benefício" é a ideia nova da peça: o incentivo faz o trabalho que a diretoria não quer
  fazer. Palavra riscada "cobrar" (regra do "faturei → lucrei").
- **Sem promessa de adimplência total:** a peça diz o que o sistema faz, não que todo mundo vai pagar.
- **CTA da série**, com "link na bio" na tela. Marca só no fechamento (H4).

## Ficou fora (vai para o post)

Cartão que tenta de novo por até 15 dias; carência de 5 dias; plano anual; carteirinha que volta a valer sozinha.

## Texto do post (rascunho)

> 300 sócios, 80 atrasados. Quem vai cobrar?
>
> Cobrar parceiro no grupo é o pior trabalho da diretoria. Com a Somos Organizada, ninguém precisa: no Pix, a cobrança
> é gerada antes do vencimento e o lembrete chega por e-mail; no cartão, a mensalidade é cobrada sozinha e, se recusar,
> o sistema tenta de novo. Venceu, a carteirinha mostra o atraso e o preço de sócio fica pausado até o pagamento. Pagou
> no Pix, a carteirinha volta a valer em segundos. A diretoria acompanha no painel quem está em dia, sem planilha.
>
> Cadastre sua torcida: link na bio. Teste grátis em modo demonstração; mensalidade fixa, e você só paga quando estiver
> no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na sua torcida, quem cobra o sócio atrasado? 👇"
