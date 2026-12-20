# Copy · Sócios (2026-12-20) · versão 3 · APROVADA pelo dono (20/12/2026)

Escrita pelo diretor. A v1 (dor do "cobrar no grupo") foi aprovada como clara e objetiva, mas o dono pediu mais:

> "Imagine que grupos e marcas de todo mundo vão querer patrocinar a nossa empresa e ser parceiros justamente por essa
> copy, pela nossa estratégia, pelo nosso profissionalismo."

O que mudou da v1 para a v2:

- **Gancho que serve para qualquer torcida.** Há torcida que não cobra no grupo nem em lugar nenhum. A pergunta agora
  é sobre o tamanho da oportunidade: quantos torcedores ela tem e quantos são sócios.
- **Promessa do novo,** com as objeções quebradas uma a uma.
- **Lucro como oferta irresistível:** o que era custo agora é receita.
- **Objetivo velado:** a torcida ganha muito mais sócios. Nunca dizemos "mais sócios", mas tudo leva a isso.

Público: a diretoria de torcida organizada, das grandes às pequenas. Também fala com quem avalia a empresa (parceiros,
patrocinadores, imprensa), que precisa ver um projeto sério.

## A ideia em uma linha

A torcida tem milhares de torcedores e poucos sócios. Agora qualquer um vira sócio pelo celular, a mensalidade se cobra
sozinha, o sócio ganha benefícios e cada pagamento deixa de 8 a 10% no caixa da torcida. O que era custo virou receita.

## Narração e legenda (84 palavras · ≈ 33–35 s com a voz de narração)

| # | Batida | Objeção que derruba | Narração (texto exato para a voz) | Legenda (**destaque**) | Prova real que sustenta |
|---|---|---|---|---|---|
| 1 | Gancho | "Isso não é pra minha torcida" | Quantos torcedores a sua torcida tem? … E quantos são sócios? | Quantos **torcedores** a sua torcida tem? · E quantos são **sócios**? | (pergunta; sem produto) |
| 2 | Promessa | "Dá trabalho se associar" / "só associa quem vai à sede" | Agora, qualquer torcedor vira sócio pelo celular, de qualquer lugar. | Agora, qualquer torcedor · vira **sócio** pelo celular, · de qualquer lugar. | Página da torcida, planos de sócio (`PaginaTorcida.tsx`, `CheckoutSocio.tsx`) |
| 3 | Adimplência | "O sócio entra e depois para de pagar" / "Alguém tem que cobrar" | A mensalidade se cobra sozinha, todo mês. Sem ninguém correr atrás. | A mensalidade se cobra **sozinha**, · todo mês. · Sem ninguém correr atrás. | Cartão recorrente; Pix com lembrete por e-mail na geração e no vencimento (`avisos.ts`) |
| 4 | Benefício do sócio | "Por que o torcedor pagaria?" / "gerir lista de CPF é um inferno" | E o sócio paga preço de sócio em todo evento e caravana, direto no celular. Acabou a lista de CPF. | E o sócio paga · **preço de sócio** · em todo evento e caravana, · direto no celular. · Acabou a lista de **CPF**. | "Preço de sócio: desconto em todos os eventos e caravanas, direto no checkout" (`PaginaTorcida.tsx:341`); "Preço de sócio liberado" (`CheckoutIngresso.tsx`) |
| 5 | Oferta | "O que a torcida ganha com isso?" | E cada pagamento deixa de oito a dez por cento no caixa da torcida. | E cada pagamento deixa · **8 a 10%** · no caixa da **torcida**. | Taxa de serviço de 10% que fica com a torcida, já sem as tarifas (`config.ts`, card "Taxa de serviço (caixa)") |
| 6 | Virada do custo | "Sistema é despesa" | O que era custo, agora é receita. | O que era custo, · agora é **receita**. | Mesma taxa: ela paga as tarifas e a sobra vira caixa |
| 7 | CTA | "E se não der certo? Vou pagar à toa?" | Somos Organizada. Cadastre sua torcida: você só paga quando estiver no ar. | Cadastre sua **torcida**. · Você só paga · quando estiver no ar. | "Só paga depois de publicar" (`saas.ts`, `Landing.tsx`) |

## Por que cada escolha

- **Duas perguntas no gancho.** A primeira faz a diretoria pensar no tamanho da torcida (orgulho). A segunda, depois de
  uma pausa, mostra a distância entre torcedor e sócio (oportunidade). Vale para quem cobra no grupo, para quem cobra
  na sede e para quem nunca cobrou.
- **"Qualquer torcedor… pelo celular, de qualquer lugar":** derruba a barreira de adesão (hoje só associa quem vai à sede)
  e diz, sem falar, que a base de sócios vai crescer. Nunca "site": a Somos é estrutura, não página (dono, 20/12).
- **Frase 4 (dono, 20/12):** hoje o preço de sócio só vale para quem compra pessoalmente, e gerir os CPFs é uma
  complicação. A promessa é preço de sócio automático no celular, sem lista. "Em tudo" ficou "em todo evento e caravana"
  porque a camisa depende de loja, que ainda não existe no produto.
- **"Sem ninguém correr atrás":** a adimplência é a dor de toda tesouraria. A gente promete o resultado (sócio em dia),
  não a ferramenta.
- **Benefício real:** é o motivo para o torcedor virar sócio, e por isso o argumento velado de "mais sócios". A
  carteirinha ("Você está em dia") sai da voz e vira a imagem da frase 3 (adimplência).
- **"Deixa no caixa"** em vez de "a torcida lucra":
  - diz o mesmo ganho;
  - não dá margem a "a diretoria lucra em cima do sócio" nos comentários, já que o Reels também chega ao torcedor;
  - a palavra "lucro" também está na lista de "nunca" da marca (`marca/marca.md`).
  - O peso de oferta irresistível fica com a frase 6.
- **"O que era custo, agora é receita":** é a virada que o dono pediu. Curta, para ser a frase mais lembrada e a mais
  compartilhada por parceiros.
- **CTA com garantia:** "você só paga quando estiver no ar" tira o risco de quem decide; sem dizer "site" (o que fica no
  ar é a estrutura inteira, e quem quiser saber mais procura a gente). Isso é o que faz uma
  diretoria grande se cadastrar hoje e não "depois da reunião".
- **Marca só no fechamento** (H4). A voz diz "Somos Organizada" uma vez.

## Ficou fora, e por quê

- **Loja virtual com desconto de sócio e PDVs.** Não existem no produto hoje (não há módulo de loja nem de ponto de venda
  em `web/` ou `functions/`). Pela regra "futuro nunca vira promessa", não podem entrar. Quando forem lançados, viram
  uma peça própria ("o sócio também compra com desconto").
- **"Dinheiro direto na conta da torcida, a Somos não fica com porcentagem das vendas".** É verdadeiro e forte para
  parceiros, mas alongaria a peça. Vai no texto do post.
- Ingresso, portaria, eventos e subsedes ficam para outras peças (C1).

## Texto do post (rascunho)

> Quantos torcedores a sua torcida tem? E quantos são sócios?
>
> Com a Somos Organizada, a torcida ganha a estrutura completa de sócio-torcedor. O torcedor se associa pelo celular,
> a mensalidade se cobra sozinha (cartão todo mês, Pix com lembrete) e o sócio tem carteirinha digital e preço de sócio
> em todo evento e caravana, sem lista de CPF.
>
> A taxa de serviço de 10% é paga pelo torcedor, aparece antes de pagar e fica com a torcida: cobre as tarifas e o resto,
> de 8 a 10% de cada pagamento, vira caixa. O dinheiro cai direto na conta da torcida; a Somos não fica com porcentagem
> das vendas. Mensalidade fixa, e você só paga quando estiver no ar.
>
> Cadastre sua torcida: link na bio.
>
> *Telas reais do sistema com dados fictícios.*

Comentário fixado: "Sua torcida já tem quantos sócios? Conta aqui 👇"

## Duração

Com 84 palavras, a peça passa um pouco dos 25 s do molde (C1). Ela também é peça de posicionamento, por isso aceitei
≈ 33 s. Para chegar a ≈ 28 s, o corte é tirar a frase 4 (benefícios) e deixá-la para o post. Isso enfraquece o
argumento velado de "mais sócios", e por isso não é o que recomendo.

## Texto para a ElevenLabs (voz primeiro, V1)

Configuração e direção atualizadas em `audio/socios/take/PARA-ELEVENLABS.md`: voz de narração brasileira, Stability 60,
Similarity 75, Style 0–10, Speed 0,95.
