# Direção de arte · Sócios (2026-12-20)

Feita sobre a copy v3 aprovada (`03-copy.md`). Lei: `docs/jurisprudencia-do-dono.md`. Regras de quadro:
`somos-direcao-reels`. Os tempos abaixo são **provisórios**: a montagem segue a voz gravada (V1) e esta tabela é
refeita com os números do `tempos.json` depois do take.

## A imagem em uma frase

**A arquibancada acende.** Cada placa da arquibancada é um torcedor. No começo, quase todas estão apagadas: são os
torcedores que ainda não são sócios. A cada volta ao mundo da marca, mais placas acendem. No fim, a arquibancada
inteira acesa vira o logo.

Isso é o "mais sócios" velado que o dono pediu: a voz nunca diz, a imagem mostra.

## Direção em 5 linhas

- **Produto:** a estrutura de sócio-torcedor da torcida. Adesão pelo celular, cobrança sozinha, preço de sócio
  automático e dinheiro no caixa. Nunca "um site".
- **Caráter:** direto, de arquibancada, que presta contas. Diretoria falando com diretoria.
- **Mundo:** noite de jogo. Arquibancada de concreto com placas, refletor vindo de cima, preto `#070A12`. O "antes" é o
  escuro: a placa apagada.
- **Momentos:** só três vezes o mundo aparece com cor e matéria. No gancho, poucas placas acesas. Na virada do custo,
  uma onda amarela sobe. No fechamento, tudo aceso. Entre eles, o produto sozinho, grande, sobre fundo quieto (H2).
- **Assinatura:** **A, a placa que vira** (pendente de confirmação do dono; é a recomendada). Aparece 2 vezes: na
  entrada do produto e no fechamento, onde as placas viram e formam a grade 2×2 do logo.

Teste de troca: com o logo coberto, a arquibancada que acende, a placa que vira e o amarelo do caixa só podem ser nossos
(Q2).

## Paleta e luz

| Uso | Cor | Regra |
|---|---|---|
| Fundo de toda cena | `#070A12` | brilho médio ≤ ~40 nas cenas de produto |
| Placa apagada (torcedor) | concreto azulado `#20242D` | quase não se distingue do fundo |
| Placa acesa (sócio) | azul `#2E6BFF` | acende com uma luz de dentro, sem piscar |
| O que entra no caixa | amarelo `#FFCC00` | só em: "8 a 10%", a onda da virada do custo e o valor do caixa no painel |
| Texto | `#F1F4FA` | legenda e frase de impacto |

- **Luz de capítulo:** refletor frio vindo de cima e de trás (recorte), com névoa só no gancho (o único plano com névoa
  da peça; `somos-luz-e-acabamento` §1).
- **Luz de produto:** o celular é o ponto mais claro do quadro. A cor da tela é a do app, medida, sem tone mapping.
- **Verde:** nunca como cor da marca; só aparece dentro da tela do app, se houver status "pago".

## Tipografia de cena

- **Archivo Black** em caixa alta para números de impacto. O "8 A 10%" fica com 200–240 px de altura de caixa-alta,
  em amarelo.
- **Legenda:** a especificação da `somos-legenda-e-voz`:
  - Archivo 800, 76 px, até 2 linhas, sem caixa;
  - alinhada à esquerda em x = 120, topo fixo em y = 1090;
  - branco, com a palavra destacada em amarelo `#FFCC00`;
  - entra palavra por palavra junto com a voz.
  - **Novidade a aprovar no portão visual.**
- **Frase de impacto e legenda nunca ao mesmo tempo:** quando o "8 A 10%" está na tela, a legenda some.

## Torcida fictícia nas telas (H4)

O nome "Torcida Brasil" sai das gravações. Proposta: **Guarda Violeta**, nas cores roxo e branco que o estúdio já usa na
semente. A busca não achou nenhuma torcida com esse nome. "Maré Roxa" foi descartado por lembrar a Maré Vermelha, que
existe.

A troca é só no ambiente de demonstração local (`scripts/semente-estudio.mjs`), nunca em produção. O dado fictício não
leva rótulo na tela; o aviso vai no post.

## Planos (25–35 s, provisório)

| # | Tempo (s) | Fala | Compra: o espectador… | Herói (um só) | Câmera | Tela real (gravação) |
|---|---|---|---|---|---|---|
| 1 | 0,0–2,2 | Quantos torcedores a sua torcida tem? | "é a minha arquibancada" | a arquibancada de placas, quase toda apagada | sobe devagar, de baixo para o alto da arquibancada (corrente ↑) | — (mundo 3D) |
| 2 | 2,2–4,6 | … E quantos são sócios? | "são poucos" | as ~3% de placas que acendem em azul, espalhadas | segura; na pausa da voz, as placas acendem uma a uma | — |
| ↑ | 4,6 | (assinatura A) | | 4 placas grandes viram para cima; atrás está o celular | 12 quadros | |
| 3 | 4,6–8,4 | Agora, qualquer torcedor vira sócio pelo celular, de qualquer lugar. | "é fácil para o torcedor" | o celular, plano frontal, ~80% da altura útil | entra subindo e assenta; dentro da tela, o dedo toca em um plano de sócio | página da torcida → planos → toque no plano (`PaginaTorcida`, `CheckoutSocio`) |
| 4 | 8,4–11,2 | A mensalidade se cobra sozinha, todo mês. | "ninguém precisa cobrar" | a frase real "A mensalidade será cobrada automaticamente no cartão." | Z para dentro da tela (1,0× → 2,0×), sem moldura; segura na frase | tela de sucesso da adesão (`CheckoutSocio.tsx:329`) |
| 5 | 11,2–13,6 | Sem ninguém correr atrás. | "o sócio fica em dia" | carteirinha "Você está em dia" | corte seco subindo (↑); macro, sem moldura | carteirinha (`Carteirinha.tsx`) |
| 6 | 13,6–17,4 | E o sócio paga preço de sócio em todo evento e caravana, direto no celular. | "o desconto é automático" | celular girado 8–13°, compra do ingresso | corte seco ↑ para o celular girado; o dedo escolhe o ingresso | compra de ingresso com "Preço de sócio liberado" (`CheckoutIngresso.tsx:347`) |
| 7 | 17,4–19,6 | Acabou a lista de CPF. | "acabou o trabalho manual" | o aviso "Preço de sócio liberado" | Z para dentro (≈1,8×), segura parado; respiro de 0,4 s antes de "CPF" | mesma gravação |
| 8 | 19,6–21,6 | E cada pagamento deixa… | "a torcida recebe" | card "Taxa de serviço (caixa)" do painel da diretoria, recorte de 900 px | corte seco ↑; câmera vai até o valor | painel da diretoria (`VisaoGeral.tsx:333`) |
| 9 | 21,6–24,6 | …oito a dez por cento no caixa da torcida. | "é muito dinheiro" | **"8 A 10%"** em amarelo, 220 px, sozinho | o número sobe do valor do card e o painel escurece (H2) | — (frase de impacto; legenda some) |
| 10 | 24,6–27,4 | O que era custo, agora é receita. | "isso é ganho, não despesa" | a arquibancada: onda de placas que viram de apagado para amarelo, de baixo para cima | volta ao mundo subindo; segunda e última névoa: **não** (só o gancho tem) | — |
| 11 | 27,4–31,5 | Somos Organizada. Cadastre sua torcida… | "é dessa marca" | a arquibancada toda acesa (azul + amarelo) → **assinatura A**: 4 placas viram, formam a grade 2×2, que encolhe no logo ao lado de "Somos Organizada" | Z para trás (chegada da marca) | — |
| 12 | 31,5–34,5 | …você só paga quando estiver no ar. | "sei o próximo passo, sem risco" | logo + "CADASTRE SUA TORCIDA" (uma linha), legenda com a garantia | parado; segura 1,0 s depois da última palavra | — |

Conferência do molde: com ~34 s, a prova no produto (planos 3–9) ocupa ~59% da peça, acima dos 45%. O fechamento
(11–12) fica em ~21%, abaixo dos 25%. Nenhum plano tem menos de 2,0 s. Os de 2,0–2,4 s (2, 7, 8) são dentro da
mesma tela ou da mesma cena 3D, com troca de escala, sem nova moldura.

## Livro de costuras

| Corte (s) | A → B | Tipo | Saída de A | Entrada de B | Objeto que atravessa |
|---|---|---|---|---|---|
| 4,6 | 2 → 3 | assinatura A | placas viram ↑ | celular sobe e assenta ↑ | a placa azul acesa → a cor do botão do plano |
| 8,4 | 3 → 4 | Z | câmera entra na tela | já dentro, desacelerando | o toque no plano |
| 11,2 | 4 → 5 | corte seco | ↑ | ↑ | — |
| 13,6 | 5 → 6 | corte seco | ↑ | ↑ | — |
| 17,4 | 6 → 7 | Z | entra | já dentro | o dedo no ingresso |
| 19,6 | 7 → 8 | corte seco | ↑ | ↑ | — |
| 21,6 | 8 → 9 | dentro do plano | o valor sobe | vira o "8 A 10%" | o amarelo |
| 24,6 | 9 → 10 | corte seco | o número sobe ↑ | a onda amarela sobe ↑ | o amarelo |
| 27,4 | 10 → 11 | assinatura A (2ª e última) | placas viram | grade 2×2 → logo (Z para trás) | as placas |

São 3 tipos (corte seco, Z, assinatura), com a assinatura usada 2 vezes. A corrente é sempre para cima, e nenhum corte
volta no sentido contrário.

## Telas a gravar (agente 8, `somos-celular-e-telas`)

Ambiente local de demonstração com o build de produção (porta 4173). A torcida é a "Guarda Violeta", sem rótulo.

1. Página da torcida → seção de planos de sócio → toque no plano mensal → começo da adesão.
2. Adesão com cartão concluída → tela de sucesso com "A mensalidade será cobrada automaticamente no cartão."
3. Carteirinha do sócio: "Sócio oficial", "Você está em dia".
4. Compra de ingresso de evento ou caravana logada como sócio → "Preço de sócio liberado".
5. Painel da diretoria → Visão geral com o card "Taxa de serviço (caixa)" com valor.

Em todas: fluida + nítida, pt-BR, sem a faixa "Ambiente de teste da Pagar.me" no quadro, `origem.json` gravado.

## Som (agente 13)

- **Voz primeiro (V1):** nada é montado antes do take aprovado pelo dono.
- **Trilha:** a batucada CC0 (Felix Blume) já licenciada, baixa e só percussão. Ela entra cheia no gancho e no
  fechamento e cai para baixo da voz no meio. Margem voz × música ≥ 8 dB. Master em −14 LUFS.
- **SFX só em ação real:** o clique das placas acendendo (plano 2), o toque no celular (3, 6) e o giro das placas
  (assinatura). Nada de "whoosh" em corte seco.

## Agentes e ordem de trabalho

| Etapa | Agente | Começa quando |
|---|---|---|
| Gravar as 5 telas | 8 captura | já (não depende da voz) |
| Arquibancada de placas + assinatura A | 9 celular, 10 luz, 11 motion | já: styleframes dos planos 1, 2, 9, 11 |
| Portão visual (4 stills + prévia de 3–4 s da assinatura) | 7 diretor de arte, 14 revisão | stills prontos; vai para o dono no celular |
| Voz | dono (ElevenLabs) → 6 alinhador | dono gera com `audio/socios/take/PARA-ELEVENLABS.md` |
| Montagem no tempo da voz, legenda, som | 11, 12, 13 | take alinhado |
| Revisão medida → mesa Completa (meta 9,5) | 14, 15 | render completo |

## Pendências do dono

1. Assinatura: **A (placa que vira)**, B ou C? A produção segue com a A até ele responder.
2. Nome da torcida fictícia nas telas: **Guarda Violeta**?
3. Legenda alinhada à esquerda (fica fora dos botões do Reels): aprovar no portão visual.
