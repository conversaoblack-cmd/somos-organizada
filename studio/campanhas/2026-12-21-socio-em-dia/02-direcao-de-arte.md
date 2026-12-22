# Direção de arte · Sócio em dia (2026-12-22)

Feita sobre a copy v6 aprovada pela mesa (r6 9,35) e pelo dono (`03-copy.md`). Lei: `docs/jurisprudencia-do-dono.md`
(H1–H7, V1, Q2), referência editorial do dono (`campanhas/2026-12-20-socios/referencia-editorial.md`, regras 1–7) e as
regras de quadro da `somos-direcao-reels`. Rubrica da mesa visual: `auditoria/criterios-visual.json` (todos ≥ 9).

**Os tempos são provisórios** (V1): a voz ainda não foi gravada. A montagem usa uma legenda provisória a 2,6 palavras/s
com as pausas do `PARA-ELEVENLABS.md`; quando o take chegar, `tempos.ts` e `legenda.json` são refeitos dele e nada é
acelerado.

## A imagem em uma frase

**A placa que apaga e reacende sozinha.** O mesmo mundo da Sócios (a arquibancada de placas, já publicada): agora quase
todas estão acesas em azul, porque são sócios. Uma apaga. Ninguém da diretoria vai até ela; o sistema cobra, o sócio paga
no Pix, e ela reacende no meio das outras. No fim, a arquibancada inteira passa uma onda de luz por cima dela: a
diretoria continua parceira.

Q2 (poderia ser de outra marca?): a placa que apaga, a carteirinha com o carimbo que vem e vai e a onda na arquibancada
só existem no mundo da Somos.

## Direção em 5 linhas

- **Produto:** a mensalidade do sócio cobrada pelo sistema: o lembrete, a carteirinha que vence, o desconto que pausa, o
  Pix que devolve tudo na hora. Nunca "cobrança automática" abstrata: a tela real de cada passo.
- **Caráter:** o constrangimento de cobrar parceiro, dito com respeito. Nada de sócio "caloteiro", nada de humilhação.
- **Mundo:** a noite de jogo da Sócios (fundo `#070A12`, refletor de cima e de trás). O "problema" é UMA placa cinza no
  meio do azul.
- **Momentos:** o mundo aparece com matéria só no gancho e na volta (bloco 5). Entre eles, o produto sozinho e grande
  no celular, sobre fundo quieto (H2), e a cena clara do e-mail.
- **Assinatura:** **A, a placa que vira** (aprovada na Sócios). 1 vez só, no fechamento (as placas viram e formam a
  grade do logo). A entrada no produto agora é pela câmera entrando na placa (regra editorial 3), não pela assinatura.

## A simetria que sustenta a peça

O bloco 4 é um espelho, no MESMO celular, na mesma posição:

| 4a "Atrasou…" | respiro 0,4 s | 4b "Pagou no Pix…" |
|---|---|---|
| carteirinha em dia → o carimbo **VENCIDA** chega | corte seco (pontuação) | toque em "Pagar com Pix" → o QR |
| a página sobe → "Sua associação não está em dia" | | o QR clareia → a carteirinha **sem** o carimbo |
| | | a página sobe → "Preço de sócio liberado" |

Os dois estados da carteirinha são prints reais da mesma tela, na mesma rolagem (`public/socio-em-dia/telas/`): o carimbo,
o selo e a linha "Sócio em dia / Vencida" mudam; o resto fica parado. Quem assiste vê só o que mudou (regra editorial 1:
destacar o que muda o sentido).

## Paleta e luz

| Uso | Cor | Regra |
|---|---|---|
| Fundo | `#070A12` | brilho médio ≤ ~40 nas cenas de produto |
| Placa de sócio (acesa) | azul `#2E6BFF` | a cor do mundo nesta peça (a Sócios era cinza; esta é azul) |
| Placa que apaga | concreto `#20242D` | apaga "de dentro" em 12 quadros, sem virar e sem clarão |
| Texto | `#F1F4FA` | frase de cena |
| Destaque | azul (sócio, sistema, parceira), amarelo `#FFCC00` só no fechamento (torcida, no ar) | uma palavra por frase |
| Alerta do produto | o âmbar e o roxo da tela real | só dentro da tela; nunca como cor da marca |

- **Luz de capítulo** (`somos-luz-e-acabamento` §1): refletor frio de cima e de trás; névoa só no gancho.
- **Luz de produto:** o celular é o ponto mais claro do quadro; a tela sai como foi gravada (sem tone mapping).
- **Ritmo de luz (regra editorial 4):** escuro (gancho) → **claro** (o e-mail, tela branca: a virada "o sistema
  cobra") → escuro (carteirinha) → **claro** (o QR do Pix abre em luz: a virada "pagou") → escuro (arquibancada).
- **Verde:** nunca como cor da marca. A barra de validade (verde) da carteirinha fica fora do quadro.

## Tipografia de cena

A `LegendaFrase` da Sócios (aprovada pelo dono): a frase inteira, centrada, Archivo 700 a 64 px + UMA palavra em
Archivo Black (até 136 px) com cor. No mundo, centro em y ≈ 820; no produto, em cima (y ≈ 360) e o celular embaixo,
sem nunca cobrir o que se lê na tela. Palavras destacadas (as da copy aprovada): **atrasou**, **cobrar?**, **pior**,
**sozinho**, **vence**, **pausa**, **voltam**, **sistema**, **parceira**, **torcida**. Dispositivo novo: o
**rascunho** do bloco 2 (abaixo), o único texto que não é a voz.

## O rascunho (bloco 2): a objeção vira objeto

"Cobrar parceiro é o pior trabalho da diretoria." A câmera chega NA placa cinza (em pé, ~600 × 880 px); a arquibancada escurece em volta e a própria placa vira o lugar onde se escreve (o
mesmo cinza `#20242D`, cantos de placa, cursor azul). Durante "Cobrar parceiro", alguém digita, devagar:
**"Fala, parceiro… e a mensalidade?"**. Em "pior", apaga letra por letra até a placa ficar vazia. É o rascunho que
toda diretoria já escreveu e não mandou (o "caixa de prompt digitando" da referência do dono).

- **Não é o WhatsApp:** sem verde, sem balão, sem ícone, sem interface de terceiro. É a placa da marca com um cursor.
- Frase de cena em cima (y ≈ 360), rascunho no meio (y ≈ 900, Archivo 700, 60 px, cinza claro): o rascunho é menor que a
  palavra destacada, para a frase continuar sendo a voz.

## Planos (≈ 29 s, PROVISÓRIOS até a voz)

| # | Tempo (s) | Fala | Compra: o espectador… | Herói (um só) | Câmera / movimento | Tela real |
|---|---|---|---|---|---|---|
| 1 | 0,0–1,9 | Sócio atrasou a mensalidade. | "acontece na minha torcida" | a arquibancada azul; **uma placa apaga** em "atrasou" | sobe devagar desde o 1º quadro (corrente ↑), névoa | — (mundo 3D) |
| 2 | 1,9–4,3 | Quem da sua diretoria vai cobrar? | "ninguém quer" | a placa cinza, cada vez maior | empurra até a placa (1 placa ≈ 30% da largura no fim) | — |
| 3 | 4,3–7,7 | Cobrar parceiro é o pior trabalho da diretoria. | "é verdade" | o rascunho que digita e apaga | chega NA placa: a arquibancada some em volta e a placa fica | — (objeto da marca) |
| 4 | 7,7–10,3 | O lembrete vai sozinho pro sócio. | "não sou eu que cobro" | o celular com o e-mail real "Bruno, sua mensalidade vence hoje" (cena clara) | a placa vazia vira o vidro do celular; o celular assenta e desce até a data do vencimento | `email-renovacao-hoje.png` |
| 5 | 10,3–14,0 | Atrasou, a carteirinha vence e o desconto no ingresso pausa. | "o sistema não deixa passar" | a carteirinha: o carimbo **VENCIDA** chega → a página sobe → "Sua associação não está em dia" | a página sobe; o carimbo bate (camada recortada do print real: grande → assenta) e a cor cai por baixo; em "pausa", a câmera entra no aviso (macro, sem moldura) | `carteirinha-voltou.png` → `carteirinha-vencida.png` → `ingresso-nao-esta-em-dia.png` |
| — | 14,0–14,4 | (respiro) | | o aviso, parado | parado (pausa antes do resultado) | |
| 6 | 14,4–18,4 | Pagou no Pix, a carteirinha e o desconto voltam na hora. | "resolve sozinho, na hora" | toque em "Pagar com Pix" → QR → carteirinha **sem** carimbo → "Preço de sócio liberado" | corte seco no respiro; o QR clareia e abre a carteirinha; a página sobe até o preço | `socio-paga-pix.webm` 9,4 s (toque), `pix-mensalidade.png`, `carteirinha-voltou.png`, `ingresso-preco-liberado.png` |
| 7 | 18,4–20,2 | Quem cobra é o sistema. | "o sistema é o celular, não uma máquina" | o celular, ainda com "Preço de sócio liberado" | Z para trás: o celular encolhe e vira a placa | mesma tela |
| 8 | 20,2–23,0 | A diretoria continua parceira do sócio. | "a relação fica boa" | a arquibancada: a placa reacesa e a **onda** que passa por todas | o celular recua até o tamanho da placa, a tela apaga para o cinza dela, a placa reacende (mais luz que as vizinhas) e a onda NASCE dela, em anel; a câmera abre | — |
| 9 | 23,0–25,4 | Cadastre sua torcida antes da temporada. | "é dessa marca" | assinatura A: as placas viram e formam a grade → logo | Z para trás (chegada da marca) | — |
| 10 | 25,4–28,9 | Link na bio. Você só paga quando estiver no ar. | "sei o próximo passo, sem risco" | logo + "CADASTRE PELO LINK NA BIO" + a garantia | parado; segura 1,0 s depois da última palavra | — |

Conferência do molde (`somos-direcao-reels`): produto (planos 4–7) ≈ 10,7 s de 28,9 = **37%**; com o rascunho (plano 3,
a objeção mostrada como objeto, não mundo) = 49%. Fica abaixo dos 45% se contar só a tela do app: justificativa = o
bloco 2 é a dor (sem tela possível: a dor é o que a diretoria faz HOJE, fora do sistema) e o bloco 5 é a relação. A mesa
julga. Fechamento (9–10) ≈ 20%. Nenhum plano < 1,8 s; os de 1,8–2,0 s (1, 7) ficam dentro da mesma cena, com troca de
escala, sem moldura nova.

## Livro de costuras

| Corte (s) | A → B | Tipo | Objeto que atravessa |
|---|---|---|---|
| 1,9 | 1 → 2 | dentro do plano | a placa cinza (a câmera não corta, continua empurrando) |
| 4,3 | 2 → 3 | chegada | a câmera para NA placa; ela fica e o resto escurece |
| 7,7 | 3 → 4 | morph | a placa vazia vira o vidro do celular (mesmo retângulo de cantos redondos) |
| 10,3 | 4 → 5 | deslize | a câmera desce até "Vencimento 19/12/2026" e a página seguinte (a carteirinha) sobe dali (o match de data saiu na rodada 2: a data da carteirinha fica fora da zona essencial) |
| 12,1 | 5 (carteirinha → compra) | a página sobe ↑ | — (o mesmo celular) |
| 14,4 | 5 → 6 | corte seco no respiro | a pontuação da peça (o único corte seco) |
| 15,7 | 6 (QR → carteirinha) | luz | o QR branco clareia o vidro e abre a carteirinha em dia |
| 17,2 | 6 (carteirinha → compra) | a página sobe ↑ | — |
| 18,4 | 6 → 7 | dentro do plano | o celular |
| 20,2 | 7 → 8 | Z para trás | o celular vira a placa azul reacesa |
| 23,0 | 8 → 9 | assinatura A | as placas |

4 tipos (Z, morph/match, página que sobe, assinatura) e 1 corte seco, no respiro. Corrente sempre para cima.

## Telas gravadas (prontas, `public/socio-em-dia/telas/LEIA.md`)

Produto real no ambiente local (emuladores + Pagar.me simulada + build de produção), torcida fictícia Guarda Anil (azul e branco; até a r3, Guarda Violeta),
sócio Bruno Almeida vencido há 2 dias (dentro da carência). Duas gravações (fluida + nítida + prints a 3×, recortes a 4×
e 6×) e o e-mail real do lembrete gerado do modelo do produto. Nunca no quadro: a lista de benefícios com ✓ (dívida),
o "Bem-vindo!" da confirmação de renovação (dívida), cabeçalho com e-mail, faixa "Ambiente de teste".

## Som (depois da voz)

- **Voz primeiro (V1):** Lucas Z, `audio/socio-em-dia/take/PARA-ELEVENLABS.md`. Nada é acelerado.
- **Trilha:** a batucada CC0 da Sócios (confirmar com o dono), cheia no gancho e no fechamento, baixa no meio;
  voz × música ≥ 8 dB; −14 LUFS.
- **SFX só em mudança (regra editorial 5):** a placa apagando (um "tum" grave, baixo), o carimbo chegando, o toque no
  Pix, o carimbo saindo (o mesmo som, invertido/mais claro) e a onda. Silêncio no respiro de 0,4 s.

## Portão visual (agora, antes da voz)

1. Styleframes do código (`npx remotion still`): (A) gancho, a placa cinza entre as azuis; (B) o rascunho; (C) a
   carteirinha VENCIDA no celular com a frase; (D) a onda na arquibancada com a placa reacesa.
2. Prévia de movimento de 3–4 s do momento mais difícil: o bloco 4b (toque no Pix → QR → carimbo sai).
3. Mesa visual (6 cadeiras, `criterios-visual.json`) até todos ≥ 9; depois os PNG vão ao dono.

## Rodada 2 da mesa visual (22/12): o que mudou e por quê

A rodada 1 deu 7,5 com 2 vetos (motion e roteirista). Mudanças, cada uma pela evidência da mesa:

| Problema (rodada 1) | Mudança |
|---|---|
| A onda (#A9C2FF) saía cinza-lavanda: cinza aqui é "atrasou" | mundo **sem tone mapping** (`flat`): o azul sai puro; a crista é o MESMO azul com mais luz (`brilho` 2,1 na cor e no halo); a onda nasce da placa reacesa e corre em anel |
| A placa nunca era vista reacendendo (o celular dissolvia por cima) | a tela do celular apaga para o cinza da placa (586–596), o aparelho some (598–608) e a placa reacende em 606 com ~2× a luz das vizinhas |
| Provas ilegíveis (~25 px): "Sua associação não está em dia" e "Preço de sócio liberado" | a câmera entra nos avisos (k 1,1–1,15, sem moldura, centro em y ≈ 1050); um céu escuro em cima guarda a frase quando a tela passa por trás dela |
| Carimbo por mistura de página: chips VENCIDA/ATIVO sobrepostos | o carimbo é uma camada recortada do próprio print (alfa): bate grande e assenta; na volta, a cor volta por baixo dele e ele descola, cresce e some |
| Seguras curtas (VENCIDA 0,27 s, ATIVO 2 quadros, rascunho 0,27 s) | VENCIDA ~0,9 s, ATIVO ~0,5 s, rascunho inteiro ~0,6 s, QR ~0,3 s |
| Clarão cinza | sobe ao branco, segura 3 quadros, com halo fora do aparelho |
| Toque escorregava para "Pagar com cartão" | a bolinha some antes de a página andar |
| Rascunho = caixa de chat genérica | a própria placa, em pé, com a luz de cima na borda |
| "Pagou no Pix, / a carteirinha" sem verbo; "e o desconto voltam" parecia erro | um cartão só, 3 linhas: "Pagou no Pix, / a carteirinha e o desconto / **voltam** na hora." |
| Rodapé com "Somos Organizada" passava no quadro (H4) | as páginas "acabam" antes do rodapé (`fim`: repete um trecho vazio da própria página) |
| Aviso da carteirinha com lista de benefícios ✓ | o toque sai da aba Mensalidade (mesmo botão, sem a lista) |

## Rodada 3 da mesa visual (22/12): o que mudou e por quê

A rodada 2 deu 7,97, sem veto (técnica 9,5; o resto entre 7 e 8,8). Mudanças, cada uma pelo que 2 ou mais cadeiras pediram:

| Problema (rodada 2) | Mudança |
|---|---|
| O clarão do QR branqueava o quadro inteiro (o "flash branco" que a skill de reels proíbe) | a luz NASCE no QR (brilho só ali) e um anel de luz abre a carteirinha em círculo, por dentro do vidro; halo fora do aparelho ≤ 25% |
| A tela ia ao cinza sob "sistema." (lia "o sistema desligou") e o celular se DISSOLVIA na placa | a tela vai ao azul da placa acesa; o vidro muda de proporção e de canto até o retângulo da placa herói e só então o mundo assume; ela reacende com mais luz que todas |
| A onda não se lia e o quadro aberto era uma parede azul, sem herói | as vizinhas baixam a 40% antes da onda; a placa reacesa fica com 2,6× de luz até o fim; a crista (1,6×) corre devagar o bastante para o anel caber no quadro e deixa a torcida a 72%; a câmera segura perto até "parceira" e abre só até ~7 fileiras |
| Texto da tela aparecia esmaecido atrás da frase | o céu escuro em cima é OPACO até 560 px (degradê até 660) sempre que a tela passa por trás da frase |
| Carimbo VENCIDA junto com ATIVO / 21/01/2027 | o carimbo descola primeiro (por baixo, a vencida sem carimbo, derivada dos prints: `LEIA.md`); só depois a cor e o ATIVO voltam; na chegada, a cor cai junto com a batida |
| Provas pequenas (e-mail, botão, avisos) e avisos cortados na lateral | e-mail com o remetente à vista e depois em macro na data (~48 px); botão "Pagar no Pix" em k 1,05; avisos em k 1,18–1,2, centrados no texto |
| Seguras curtas (QR, ATIVA, "Preço de sócio liberado") | toque ~0,6 s; QR ~0,4 s; ATIVA ~0,65 s; aviso liberado ~0,9 s |
| E-mail sem remetente; histórico "Pago" na aba Mensalidade | o e-mail começa no escudo + "GUARDA VIOLETA"; a aba acaba no fim do card |
| A placa de frente competia com a cinza; placas chapadas | a luz vem de cima e de trás: as fileiras da frente ficam mais escuras; cartão com borda chanfrada e luz própria mais forte em cima |
| Rascunho = cartão escuro com texto no topo | a placa maior (~700 px), o texto a 66 px no meio dela, a arquibancada em silhueta em volta |
| A luz azul atrás do celular não contava a história | ela é a placa no produto: acesa em dia, apaga quando o carimbo bate, reacende com o QR |
| "A" / "a" sozinhos no quadro | artigo e preposição chegam junto com a palavra seguinte |
