# Briefing · Sócio em dia (2026-12-21)

Pauta escolhida pelo dono: **sócio puro** (21/12/2026). A Caravana ficou guardada (fora de temporada; a marca está
começando e a conversa agora é sócio). Segunda peça da série curta (C1), na mesma sequência da Sócios (gancho com
número → objeção nomeada → prova do produto → virada → CTA com garantia) e com a inteligência editorial da referência.

**Ordem (Q3):** copy → mesa de copy até todos os critérios ≥ 9 → dono → direção visual → mesa visual (9 em tudo).

## A objeção

> **"Sócio entra empolgado e depois para de pagar. E aí alguém da diretoria vai ter que cobrar."**

É a objeção que vem logo depois da Sócios: a diretoria acredita que dá para ter sócio pelo celular, mas não quer virar
cobradora de parceiro de arquibancada (constrange, gera briga no grupo, e quem paga em dia se sente bobo). Em dezembro,
sem jogo, é quando a mensalidade mais atrasa. A Sócios disse "a mensalidade se cobra sozinha"; esta mostra **o que
acontece quando o sócio não paga**: ninguém precisa cobrar, o benefício faz isso.

- **Tipo:** F (aquisição) com D (educação).
- **Objetivo (1):** a diretoria entende que, com a Somos, o sócio atrasado é lembrado e cobrado pelo sistema, perde o
  preço de sócio enquanto não paga, regulariza sozinho pelo celular, e a diretoria só olha o painel.
- **Ação (1):** cadastrar a torcida (link na bio → `somosorganizada.com.br/cadastro`).
- **Público (1):** diretoria (presidente, tesoureiro, quem cuida dos sócios).
- **Hipótese (1):** tirar da diretoria o papel de cobradora (dor social, não técnica) converte mais que repetir "a
  mensalidade se cobra sozinha".
- **Indicador:** retenção 3 s ≥ 60%, média ≥ 50%, toques na bio ≥ 1% do alcance, cadastros em 7 dias; comparar com a
  Sócios no `desempenho/registro.md`.
- **Duração-alvo:** ≤ 30 s com voz sem pressa (≤ ~72 palavras, contadas por script).
- **Auditoria:** Completa · meta: todos os critérios ≥ 9.

## O que é verdade (conferido no código em 21/12/2026)

| Frase possível | Prova |
|---|---|
| Pix: cobrança gerada alguns dias antes do vencimento + lembrete por e-mail; último lembrete no dia do vencimento | `functions/src/api/agendados.ts` (renovação Pix, `avisarRenovacaoPix`) |
| Cartão salvo: cobra no vencimento e, se recusar, tenta de novo todo dia por até 15 dias | `agendados.ts` (1b) |
| Venceu → a carteirinha mostra "Sua mensalidade venceu" / "Mensalidade em atraso" com o botão "Pagar com Pix" | `web/src/modulos/conta/Carteirinha.tsx:686-700` |
| "A carteirinha volta a valer assim que o pagamento for confirmado — normalmente em segundos." | `Carteirinha.tsx:697` |
| Preço de sócio só para sócio ativo e com validade em dia (servidor); fora disso aparece "Sua associação não está em dia" | `functions/src/api/ingressos.ts:160,318`, `CheckoutIngresso.tsx:354` |
| Depois de 5 dias de carência o status vira "inadimplente" | `functions/src/config.ts` (`carenciaInadimplenciaDias: 5`), `agendados.ts` (2) |
| A diretoria vê no painel "Sócios" quem está ativo, inadimplente, suspenso | `web/src/modulos/admin/Socios.tsx:28` |
| Planos mensal e anual | `CheckoutSocio.tsx`, `admin/Planos.tsx` |

**Nunca:** prometer que todo mundo paga ou que acaba a inadimplência (o sistema lembra, cobra e pausa o benefício; quem
decide pagar é o sócio); "lucro"; preço de plano; clube ou torcida real; tratar sócio atrasado como caloteiro.
