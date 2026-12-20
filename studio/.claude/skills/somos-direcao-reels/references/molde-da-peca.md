# Molde da peça: tempos, planos, costuras e conferência

Complemento da `SKILL.md` (seções 1, 4 e 8). Preencha no `02-direcao-de-arte.md` da campanha, antes do roteiro final.

## 1. Os 4 tempos por duração

Voz a ~2,3 palavras/s (V2), descontando as pausas. Fechamento ≤ 25% da peça; prova ≥ 45%.

| Duração | Gancho | Problema / contexto | Prova no produto | Fechamento | Palavras de narração | Planos (máx.) |
|---|---|---|---|---|---|---|
| 15 s | 0–2 s | 2–4,5 s | 4,5–12 s | 12–15 s | ~28–32 | 5 |
| 20 s | 0–2 s | 2–6 s | 6–17 s | 17–20 s | ~38–44 | 6–7 |
| 25 s | 0–2 s | 2–7 s | 7–21 s | 21–25 s | ~48–55 | 8 |

"Planos (máx.)" já respeita as duas regras de câmera: ≥ 2,5 s por plano e ≤ 4–5 trocas em qualquer janela de 15 s.
Os tempos finais saem da **voz gravada** (V1): depois do take do dono, mova as fronteiras para as pausas reais da fala
e refaça esta tabela com os números medidos em `tempos.json`.

## 2. Planilha de planos

Uma linha por plano. Se uma coluna fica vazia, o plano não está pronto.

| # | Início–fim (s) | Tempo (1–4) | Compra: o espectador… | Herói (um só) | Fala (trecho) | Texto na tela | Câmera (escala, âncora) | Origem da tela (`…-origem.json`) |
|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–2,4 | 1 | | | | | | |

Regras de preenchimento:

- **Herói:** nome de um objeto ("recorte da lista de sócios", "celular na mão", "frase de impacto"), nunca "tela".
- **Câmera:** escala de partida e de chegada (ex.: 1,0× → 1,6×) e o que está no centro da chegada (a âncora). Sem
  âncora, sem movimento. Escala < 1,25× de diferença não vale a troca.
- **Texto na tela:** frase de impacto **ou** legenda naquele instante, nunca as duas.

## 3. Livro de costuras (antes de animar)

Uma linha por corte. É aqui que se conferem as 2–3 transições e a corrente única.

| Corte (s) | Plano A → B | Tipo (corte seco / assinatura / Z) | Vetor de saída de A | Vetor de entrada de B | Objeto que atravessa | Causa (se mudar de sentido) |
|---|---|---|---|---|---|---|
| 2,4 | 1 → 2 | corte seco | ↑ subindo, acelerando | ↑ já subindo, desacelerando | a frase do gancho | — |

Conferência:

- No máximo 3 valores distintos na coluna "Tipo"; a assinatura aparece no máximo 2 vezes (contando o fechamento).
- Saída e entrada com o **mesmo eixo e sentido**; em Z, o mesmo sinal de escala dos dois lados (afastando → afastando).
- Nenhuma linha começa ou termina parada: o corte cai no meio do movimento.
- Duas linhas seguidas com sentidos opostos = erro, a menos que a coluna "Causa" tenha um toque, um impacto ou a
  virada de capítulo.

## 4. Conferência por quadro (folha de contato)

Para cada quadro da folha (`node scripts/evidencias.mjs`), responda em uma linha e meça quando houver número:

1. Qual é o herói? (Se precisar de mais de 1 s para responder, falha H1.)
2. O herói ocupa 60–85% do quadro útil? Recorte do app com 860–970 px de largura?
3. Altura do texto do app no quadro ≥ 40 px?
4. O fundo está parado ou quase, mais escuro que o herói, sem nada saturado atrás do texto?
5. Algum texto ou detalhe essencial fora da zona segura (`src/formatos.json`: y 270–1250; x 120–960, ou 120–780 abaixo
   de y 840)?
6. Legenda no lugar de sempre, ≤ 3 palavras, sem caixa, uma cor de destaque?
7. Algum rótulo, nome, slogan, contador ou selo (H4)?
8. Se aparece celular: aparelho crível ou sem moldura (H6)?
9. A tela é gravação real com origem registrada (H7)?
10. Se cobrir o logo do fechamento, a peça ainda é claramente nossa (Q2)?

Erros encontrados aqui são corrigidos antes da mesa. Itens estruturais (conceito, assinatura, frase de C2) voltam
para o dono; execução (tamanho, posição, tempo) se resolve no render.

## 5. Esqueleto da primeira peça: estrutura de sócios

Só a forma; o texto é da cadeira `roteirista` e passa pela mesa. Tudo o que aparece aqui é "Comunicável: Sim", exceto
o item marcado como pendente. A copy em andamento está em `campanhas/2026-12-20-socios/03-copy.md` (usa "caixa" no
lugar de "lucro", com a troca à disposição do dono): confira-a contra esta tabela e contra a seção 7 da `SKILL.md`.

| Tempo | O que precisa comprar | Material comunicável disponível |
|---|---|---|
| 1. Gancho | a diretoria se reconhece no problema da mensalidade | "Quanto da mensalidade não entrou este mês?" (frase da v3, aprovada como conteúdo: C3) |
| 2. Problema | o controle de sócio no caderno e no grupo não fecha | "A torcida cresce. O controle continua no caderno e no grupo do WhatsApp." |
| 3. Prova | sócio assina sozinho e paga sozinho; a torcida recebe | planos mensal e anual; cartão recorrente; Pix com lembrete ("mensalidade que se cobra sozinha"); carteirinha digital com QR (identificação); dinheiro direto na conta da torcida e de cada subsede; taxa de 10% que fica com a torcida |
| 3. Prova (número) | quanto a torcida ganha | **PENDENTE (C2):** "aproximadamente 8 a 10% de cada transação", frase final a confirmar com o dono |
| 4. Fechamento | próximo passo claro | marca chega pela assinatura; uma linha de ação (ex.: "Cadastre sua torcida"); endereço e aviso de dados de exemplo no texto do post |
