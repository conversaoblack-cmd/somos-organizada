# Copy · Caravana (2026-12-21) · v2 · APROVADA pela mesa de copy (rodada 2: 9,04, todos os critérios ≥ 9) · GUARDADA pelo dono (fora de temporada; volta quando as caravanas começarem)

Objeção: **"A gente já vende caravana no Pix e na lista, e funciona."** Briefing em `01-briefing.md`.
v1 (rodada 1: 8,69, sete critérios abaixo de 9) em `auditoria-copy/rodada-1/copy-v1.md`.

## O que mudou da v1 para a v2 (pareceres da rodada 1)

| Onde | v1 | v2 | Quem pediu e por quê |
|---|---|---|---|
| Contagem | "72" | **71 palavras reais** | roteirista, marketing, torcida: a v1 tinha 74, não 72 (passava de 30 s) |
| Gancho | "Quarenta e quatro lugares." | "**Ônibus de** quarenta e quatro." | 4 cadeiras: "44 lugares" não dizia de quê; quem organiza caravana fala "ônibus de 44" |
| Objeção | "Caderno e Pix no celular **do tesoureiro**…" | "Lista no grupo, Pix no celular. Funciona…" | 5 cadeiras: apontava um cargo da diretoria e, com a frase 5, insinuava desvio; "lista no grupo" é o jeito de hoje que gera os 52 nomes |
| Tela da objeção | "Funciona… até a porta do ônibus." | a frase falada inteira, com sujeito | produto, marketing, roteirista: no mudo, parecia o sistema que funcionava só até a porta |
| Promessa | "a caravana vende pelo celular" | "o torcedor compra **sozinho**" | marketing: quem já vende no Pix acha que já vende pelo celular; o novo é ninguém conferir comprovante nem montar lista |
| Tela da segurança | "No nome de quem vai." | "Cada ingresso no **nome** de quem vai." | roteirista: sem sujeito no mudo |
| Virada | "44 vendidos. **44 entraram.**" | "44 pagaram. 44 **entraram**." | marketing: responde literalmente o "Quem pagou?" do gancho; roteirista: uma palavra de destaque |
| CTA na tela | "Cadastre sua torcida." | "Cadastre sua **torcida**: link na bio." | estratégia, produto: no mudo, ninguém sabia onde clicar |
| Post | — | capacidade definida pela diretoria, taxa de 10% às claras, teste grátis em modo demonstração, CPF conferido na entrada | produto, marketing, torcida, estratégia |

## A ideia em uma linha

A conta da caravana não fecha na lista do grupo (lugares, nomes, quem pagou); com a Somos ela fecha sozinha: quem pagou
é quem entrou.

## Narração e frases de tela (71 palavras faladas · alvo ≤ 30 s sem acelerar a voz)

Frase de tela = a frase inteira com **UMA** palavra destacada (cor e tamanho), a que muda o sentido. `·` separa frases
que entram uma depois da outra.

| # | Batida | O que derruba | Narração (texto exato da voz) | Palavras | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|---|
| 1 | Gancho (perda + número) | "isso não é comigo" | Ônibus de quarenta e quatro. Cinquenta e dois na lista. Quem pagou? | 12 | Ônibus de 44. · 52 na lista. · Quem **pagou?** | (conta que não fecha; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo, Pix no celular. Funciona… até a porta do ônibus. | 12 | Lista no grupo, Pix no celular. · Funciona… até a **porta** do ônibus. | (o jeito de hoje) |
| 3 | Promessa | "eu já vendo pelo celular" | Agora o torcedor compra sozinho. Lotou, a venda fecha. | 9 | Agora o torcedor compra **sozinho**, pelo celular. · Lotou, a venda **fecha**. | Página do evento → compra (Pix ou cartão) sem ninguém conferir comprovante; capacidade 44 → "Esgotado" (`ingressos.ts:178-214`, `PaginaEvento.tsx:164`) |
| 4 | Segurança | "e o print, o fura-fila?" | Cada ingresso no nome de quem vai. Cada QR entra uma vez só. | 13 | Cada ingresso no **nome** de quem vai. · Cada QR entra **uma vez só**. | Ingresso nominal (`CheckoutIngresso.tsx:412`); portaria "JÁ UTILIZADO" (`Portaria.tsx:341`) |
| 5 | Dinheiro | "e o dinheiro, fica com quem?" | O dinheiro cai na conta da torcida. | 7 | O dinheiro cai na conta da **torcida**. | Pagar.me da torcida; a Somos não intermedia |
| 6 | Virada (fecha o gancho) | — | Quarenta e quatro pagaram. Quarenta e quatro entraram. | 8 | 44 pagaram. · 44 **entraram**. | Portaria: "Vendidos" (= pagos) e "Entraram" (`Portaria.tsx:639-647`) |
| 7 | CTA com garantia | "e se não der certo?" | Cadastre sua torcida. Você só paga quando estiver no ar. | 10 | Cadastre sua **torcida**: link na bio. · Você só paga quando estiver no ar. | `saas.ts`: só paga depois de publicar |

Contagem (cada palavra separada por espaço, números por extenso): 12 + 12 + 9 + 13 + 7 + 8 + 10 = **71**. A 2,4–2,5
palavras/s, a fala dá 28–30 s mais as duas pausas (reticências da batida 2 e antes da virada). Se o take passar
de 30 s com Speed ≤ 1,0, sai o "Agora" da batida 3; a voz nunca é acelerada (V1).

## Por que cada escolha

- **Gancho com o objeto e o número:** "Ônibus de quarenta e quatro" é como quem organiza caravana fala; o ônibus chega
  no primeiro segundo. "Cinquenta e dois na lista" é a perda (de controle, não de ordem: nada de tumulto), e "Quem
  pagou?" é a pergunta que todo tesoureiro já ouviu na saída.
- **A objeção sem culpado:** "Lista no grupo, Pix no celular" é o jeito de hoje, sem apontar cargo. "Funciona… até a
  porta do ônibus" dá razão à diretoria antes de mostrar onde quebra.
- **"Compra sozinho"** é o que o Pix não faz: ninguém recebe comprovante, confere e copia nome para a lista. "Lotou, a
  venda fecha" é o que impede os 52 nomes para 44 lugares (o sistema nunca vende acima da capacidade).
- **As duas travas reais:** nominal (nome e CPF conferidos na entrada) e uso único. Não dizemos "print é barrado".
- **"O dinheiro cai na conta da torcida"** agora é só a resposta ao "e o dinheiro?", sem par acusatório.
- **Virada que fecha o loop:** o gancho pergunta "quem pagou?", a virada responde "44 pagaram, 44 entraram", com os
  números da própria portaria.
- **CTA da série** (igual à Sócios) com o gesto escrito na tela: "link na bio".
- **Marca só no fechamento, na tela** (H4).

## Mesa de copy

| Rodada | Nota | Abaixo de 9 | Arquivo |
|---|---|---|---|
| 1 (v1) | 8,69 | objetivo, gancho, argumento, clareza, linguagem, extensão, CTA | `auditoria-copy/rodada-1/resultado.json` |
| 2 (v2) | **9,04** | nenhum (objetivo 9,0 · gancho 9,1 · argumento 9,03 · promessa 9,0 · clareza 9,0 · linguagem 9,05 · extensão 9,0 · fidelidade 9,0 · CTA 9,17) | `auditoria-copy/rodada-2/resultado.json` |

Ajustes de baixa gravidade da rodada 2 já aplicados (só tela e post; a voz aprovada não mudou): destaque da batida 2 em
"porta" (o "ônibus" repetia o gancho), tela da batida 3 com "Agora… pelo celular" (marca a troca no mudo), post com
"ingressos vendidos" (é o que o contador conta) e a taxa que cobre as tarifas antes de virar caixa.

Não aplicados (mudariam a voz aprovada; ficam como opção do dono): "O torcedor compra a caravana sozinho" (torcida:
a palavra "caravana" não aparece na voz) e "Cadastre sua torcida no link da bio" (estratégia: +1 s).

## Condições para a gravação (vêm da mesa, valem na direção visual)

- O evento da gravação tem **Capacidade = 44** e mostra "Esgotado" / "Últimos N lugares" de verdade.
- Os contadores 44/44 vêm de **44 vendas pagas e 44 leituras reais** na portaria (semente), nunca de número editado;
  pagos no cartão ou Pix dentro da reserva (Pix confirmado depois da reserva vencida soma em "Vendidos" além da
  capacidade, `processamento.ts:135`); nenhum ingresso de sócio de R$ 0 entre os 44.
- A imagem tem de **provar a compra sem comprovante** (Pix confirmado sozinho → ingresso); sem isso o argumento cai
  (marketing).
- "Ônibus de 44." e "52 na lista." ficam juntas na tela até ~1,5 s (a tensão nasce na 2ª frase); "52 na lista" nunca
  vira tumulto na porta do ônibus (torcida).
- Na virada, a câmera entra no contador "Entraram" e a frase fica acima da tela, não por cima.
- Voz gerada com Speed ≤ 1,0; se o take passar de 30 s, sai o "Agora" da voz (a tela mantém).
- Comentário fixado pede moderação: vai atrair nome de torcida real e provocação a rival.

## Ficou fora (vai para o post)

Pix ou cartão, preço de sócio na caravana, painel de pedidos com planilha, QR que aparece sem internet no celular do
torcedor, taxa de 10%.

## Texto do post (rascunho)

> Ônibus de 44 lugares, 52 nomes na lista. Quem pagou?
>
> Lista no grupo e Pix no celular funcionam até o dia da saída. Com a Somos Organizada, o torcedor compra a caravana
> sozinho pelo celular (Pix ou cartão), sem ninguém conferir comprovante. Você define quantos lugares tem o ônibus e,
> quando lota, a venda fecha sozinha. Cada ingresso sai no nome de quem vai, com nome e CPF conferidos na entrada, e
> cada QR entra uma vez só. Na porta do ônibus, a portaria mostra quantos ingressos foram vendidos e quantos já entraram.
>
> O dinheiro cai direto na conta da torcida; a Somos não fica com porcentagem das vendas. A taxa de serviço de 10% é
> paga pelo torcedor, aparece antes de pagar e fica com a torcida: cobre as tarifas do Pix e do cartão, e o
> resto vira caixa.
>
> Cadastre sua torcida: link na bio. Teste grátis em modo demonstração; mensalidade fixa, e você só paga quando
> estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Quantos lugares tem o ônibus da próxima caravana da sua torcida? 👇"
