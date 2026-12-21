# Copy · Sócio em dia (2026-12-21) · v2 (para a mesa de copy, rodada 2)

Objeção: **"Sócio para de pagar, e alguém da diretoria vai ter que cobrar."** Briefing em `01-briefing.md`.
v1 (rodada 1: 8,82; abaixo de 9 em objetivo, argumento, clareza e CTA) em `auditoria-copy/rodada-1/copy-v1.md`.

## O que mudou da v1 para a v2 (pareceres da rodada 1)

| Onde | v1 | v2 | Quem pediu e por quê |
|---|---|---|---|
| Objeção | "Cobrar parceiro **no grupo**…" | "Cobrar parceiro é o pior trabalho da diretoria." | marketing: nem toda torcida cobra no grupo (mesmo corte que o dono fez na Sócios v1) |
| Lembrete | "o lembrete chega sozinho, e a carteirinha **mostra** o atraso" | "o lembrete vai sozinho **pro sócio**, e a carteirinha **avisa** o atraso" | produto: dizer quem recebe; torcida: "mostra" soava como exposição do atrasado |
| Benefício | "o preço de sócio **para**" · "volta em segundos" | "o preço de sócio **pausa**" · "volta na hora" | roteirista, marketing, produto: "para" se lê como preposição; "pausa" diz que volta; "em segundos" sem o "normalmente" do produto |
| Controle | "a diretoria vê no painel quem está em dia" | "a diretoria **só acompanha** pelo painel" | roteirista, estratégia, torcida: a frase sugeria a diretoria conferindo a lista para cobrar, contra a virada; o painel não tem selo "Em dia" |
| Virada | "Ninguém precisa ~~cobrar~~. Quem cobra é o benefício." | "Quem cobra agora? Não é a diretoria. É o benefício." | marketing, roteirista: riscar "cobrar" numa negativa virava "Ninguém precisa ___" no mudo; agora a virada responde ao "Quem vai cobrar?" do gancho |
| CTA | "Cadastre sua torcida." | "Cadastre sua torcida **antes da temporada**." | estratégia: dá o motivo de agir agora, em dezembro, e compensa o benefício que pesa menos sem jogo |
| Post e comentário | — | "normalmente em segundos", cartão "por até 15 dias", sem "sem planilha", endereço do cadastro; comentário sem convite a deboche | produto, torcida, estratégia |

## A ideia em uma linha

Ninguém da diretoria precisa cobrar sócio: o lembrete vai sozinho, o preço de sócio pausa quando atrasa e volta quando
paga. Quem cobra é o benefício.

## Narração e frases de tela (70 palavras, `contagem.txt` · ≈ 28–30 s com as pausas)

Frase de tela = a frase inteira com **UMA** palavra destacada (cor e tamanho). `·` separa frases em sequência;
`~~x~~` = riscado.

| # | Batida | O que derruba | Narração (texto exato da voz) | Pal. | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|---|
| 1 | Gancho (número + tensão) | "isso não é comigo" | Trezentos sócios. Oitenta atrasados. Quem vai cobrar? | 7 | 300 sócios. **80** atrasados. (juntas, desde o 1º quadro) · Quem vai **cobrar?** | (pergunta; sem produto) |
| 2 | Objeção nomeada | "alguém tem que cobrar" | Cobrar parceiro é o pior trabalho da diretoria. | 8 | Cobrar parceiro · é o **pior** trabalho da diretoria. | (o jeito de hoje) |
| 3 | Prova 1: lembrete | "ninguém avisa" | Agora o lembrete vai sozinho pro sócio, e a carteirinha avisa o atraso. | 13 | O lembrete vai **sozinho** pro sócio. · A carteirinha **avisa** o atraso. | Pix: cobrança antes + lembrete no vencimento (`agendados.ts`); cartão tenta de novo; carteirinha "Mensalidade em atraso" (`Carteirinha.tsx:686`) |
| 4 | Prova 2: benefício | "atrasado e pagante dão no mesmo" | Atrasou, o preço de sócio pausa. Pagou no Pix, volta na hora. | 12 | Atrasou, o preço de sócio **pausa**. · Pagou no Pix, **volta**. | Preço de sócio só com validade em dia (`ingressos.ts:160`); "volta a valer… normalmente em segundos" (`Carteirinha.tsx:697`) |
| 5 | Controle sem cobrança | "vou ter que conferir lista" | E a diretoria só acompanha pelo painel. | 7 | A diretoria só **acompanha**. | Painel Sócios: "Ativo", "Inadimplente", "Válido até" (`admin/Socios.tsx`) |
| 6 | Virada (responde o gancho) | — | Quem cobra agora? Não é a diretoria. É o benefício. | 10 | Quem cobra? · ~~A diretoria.~~ · O **benefício**. | Mesma regra do preço de sócio |
| 7 | CTA com garantia | "e se não der certo?" / "depois eu vejo" | Cadastre sua torcida antes da temporada. Você só paga quando estiver no ar. | 13 | Cadastre sua **torcida**: link na bio. · Você só paga quando estiver no ar. | `saas.ts` |

Contagem: 7 + 8 + 13 + 12 + 7 + 10 + 13 = **70**. Se o take passar de 30 s com Speed ≤ 1,0, sai o "Agora" da batida 3
(a voz nunca é acelerada, V1).

## Por que cada escolha

- **Gancho com número e a pergunta da diretoria:** 300 e 80 dão a escala (quase um em quatro atrasado em dezembro, sem
  jogo); "Quem vai cobrar?" põe o dedo na dor social, não na técnica.
- **"Cobrar parceiro"**: na arquibancada o sócio é parceiro; cobrar constrange. A frase dá razão à diretoria e não chama
  ninguém de caloteiro.
- **Provas na ordem do tempo:** antes (lembrete pro sócio) → no atraso (a carteirinha avisa ele, não expõe) →
  consequência justa (o preço de sócio pausa) → saída fácil (paga no Pix, volta) → a diretoria só acompanha.
- **Virada que fecha o loop:** o gancho pergunta "Quem vai cobrar?", a virada responde "Não é a diretoria. É o
  benefício." Palavra riscada: "a diretoria" (regra do "faturei → lucrei").
- **Sem promessa de adimplência total:** a peça diz o que o sistema faz, não que todo mundo vai pagar.
- **"Antes da temporada"** dá o porquê de agora; a garantia tira o risco. Marca só no fechamento (H4).

## Condições para a gravação (vêm da mesa, valem na direção visual)

- O painel não tem selo "Em dia": usar os rótulos reais ("Ativo", "Inadimplente", "Válido até"). Nos 5 dias de
  carência, quem venceu ainda aparece "Ativo".
- Carteirinha em atraso e a volta dela com dado fictício real da semente (nada editado na tela).
- No gancho, "300 sócios." e "80 atrasados." juntas desde o primeiro quadro.

## Ficou fora (vai para o post)

Cartão que tenta de novo por até 15 dias; carência de 5 dias; plano anual.

## Texto do post (rascunho)

> 300 sócios, 80 atrasados. Quem vai cobrar?
>
> Cobrar parceiro é o pior trabalho da diretoria. Com a Somos Organizada, ninguém precisa: no Pix, a cobrança é gerada
> antes do vencimento e o sócio recebe o lembrete por e-mail; no cartão, a mensalidade é cobrada sozinha e, se o cartão
> recusar, o sistema tenta de novo por até 15 dias e avisa o sócio. Venceu, a carteirinha avisa o atraso e o preço de
> sócio fica pausado até o pagamento. Pagou no Pix, a carteirinha volta a valer, normalmente em segundos. A diretoria só
> acompanha pelo painel, sem correr atrás de ninguém.
>
> Cadastre sua torcida antes da temporada: link na bio (somosorganizada.com.br/cadastro). Teste grátis em modo
> demonstração; mensalidade fixa, e você só paga quando estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na sua torcida, a mensalidade hoje é cobrada como: no grupo, na sede ou no automático? 👇"
