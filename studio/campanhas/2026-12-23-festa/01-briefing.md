# Briefing · Festa (2026-12-23)

Pauta: **festa da torcida**. O dono pediu "trabalhar em outra coisa, para não ficar citando o sócio novamente" (23/12/2026) e já tinha
limitado a pauta a "no máximo festas/eventos" (21/12/2026; loja virtual não existe no produto). Terceira peça da série curta (C1).

**Regra desta peça: a palavra "sócio" não aparece** na voz, na tela nem no post, e nenhuma tela gravada mostra preço de sócio.

**Ordem (Q3):** copy → mesa de copy até todos os critérios ≥ 9 → dono → direção visual → mesa visual.

## A objeção

> **"A festa a gente vende no Pix e na lista do grupo, e funciona."**

Funciona até a porta abrir. Na noite da festa, quem organizou fica na entrada procurando nome na lista e abrindo comprovante no
WhatsApp, enquanto a festa acontece lá dentro. A dor é de quem trabalha de graça pela torcida e não aproveita o que ela mesma fez.

- **Tipo:** F (aquisição) com D (educação).
- **Objetivo (1):** a diretoria entende que, com a Somos, a festa se vende e se confere pelo sistema, e ela não passa a noite na porta.
- **Ação (1):** cadastrar a torcida (link na bio → `somosorganizada.com.br/cadastro`).
- **Público (1):** diretoria (quem organiza a festa, tesouraria). **Hipótese (1):** a dor pessoal ("você na porta") converte mais que a
  dor de controle (número que não bate, usada na Caravana guardada).
- **Momento:** fim de ano sem jogo; aniversário da torcida, feijoada e festas de pré-temporada vêm em seguida. Não depende do calendário.
- **Indicador:** retenção 3 s ≥ 60%, média ≥ 50%, toques na bio ≥ 1% do alcance, cadastros em 7 dias.
- **Duração:** ≤ 30 s, voz sem pressa (≤ ~72 palavras, contadas por script). **Meta:** todos os critérios ≥ 9.

## O que é verdade (conferido no código em 23/12/2026)

| Frase possível | Prova |
|---|---|
| Festa é um evento como outro: "Caravana, festa, churrasco, jogo" | `web/src/modulos/admin/tours.ts:34`, `Eventos.tsx:233` |
| O torcedor compra pelo celular; Pix confirmado sem ninguém conferir comprovante ("Esta tela atualiza…", "Pagamento confirmado!") | `web/src/modulos/publico/PaginaPedido.tsx:93-130,278,335` |
| O ingresso aparece na conta, com QR, no nome do titular | `CheckoutIngresso.tsx:517`, `publico/IngressosDoPedido.tsx` |
| O porteiro lê o QR com a câmera do celular; é convidado por e-mail e só vê o leitor | `admin/PortariaEquipe.tsx:59-60`, `portaria/Leitor.tsx` |
| Cada ingresso entra uma vez só ("Já utilizado · Entrou às HH:MM"), mesmo com dois leitores | `functions/src/api/ingressos.ts:438-509`, `Portaria.tsx:294,341` |
| Não vende acima da capacidade, se a diretoria definir uma | `ingressos.ts:178-214` |
| O dinheiro cai direto na conta da torcida (evento de subsede: na conta dela, com a divisão ativa) | `functions/src/api/recebedores.ts`, `Landing.tsx` |
| Só paga depois de publicar | `functions/src/api/saas.ts` |

**Nunca:** dizer que a portaria valida sem internet; que print é barrado (diga "entra uma vez só"); que acaba a fila ou que não precisa
de ninguém na porta (alguém lê o QR); insinuar desvio da diretoria ou golpe do torcedor; "lucro"; preço de plano; torcida ou clube real;
bebida alcoólica como atrativo; sinalizador.
