# Briefing · Caravana (2026-12-21)

Segunda peça da série curta (C1: um tópico por peça), depois da "Sócios" (publicada). Mesma sequência da Sócios
(gancho com pergunta → objeção derrubada com prova do produto → resultado → virada → CTA com garantia) e a mesma
inteligência editorial (`campanhas/2026-12-20-socios/referencia-editorial.md`).

**Ordem nova (dono, 21/12/2026):** copy → mesa de copy até **todos os critérios ≥ 9** → dono → direção visual → mesa
visual até 9 em tudo → produção. A copy não chega ao dono sem passar pela mesa.

## A objeção

> **"Pra que sistema? A gente já vende caravana no Pix e na lista, e funciona."**

É a objeção do status quo, a que mais segura o cadastro: a diretoria não sente falta de nada até o dia da saída. A
Sócios derrubou "sistema é custo" (o caixa); esta derruba "o meu jeito já funciona" mostrando onde ele quebra: lista
maior que o ônibus, ninguém sabe quem pagou, comprovante em print, dinheiro no celular de alguém.

Por que esta e não outra: é a dor que o próprio site já usa ("Caravana vendida no boca a boca", "Ingresso que vira
print"), vale para torcida grande e pequena (toda torcida faz caravana), e o produto prova tudo com tela real
(evento, compra, ingresso nominal com QR, portaria com "Vendidos" e "Entraram"). Ficam para outras peças: subsede que
repassa quando pode, confiança na plataforma, facilidade de começar.

- **Tipo:** F (aquisição) com D (educação).
- **Objetivo (1):** o diretor entende que a caravana pode ser vendida e conferida pelo sistema, sem lista: o torcedor
  compra pelo celular, a venda fecha quando lota, cada ingresso tem nome e QR de uso único, o dinheiro cai na conta da
  torcida e, na porta do ônibus, o número de quem entrou bate com o de quem pagou.
- **Ação (1):** cadastrar a torcida (link na bio → `somosorganizada.com.br/cadastro`).
- **Público (1):** diretoria de torcida organizada (presidente, tesoureiro, diretor de caravana).
- **Hipótese (1):** mostrar a conta que não fecha na lista (lugares × nomes × quem pagou) e fechá-la no fim (vendidos =
  entraram) converte mais que listar funções.
- **Indicador e como medir:** retenção nos 3 s ≥ 60%, retenção média ≥ 50%, toques no link da bio ≥ 1% do alcance,
  cadastros de torcida em 7 dias ("como conheceu"). Comparar com a Sócios no `desempenho/registro.md`.
- **Duração-alvo:** ≤ 30 s com voz de narração sem pressa (a Sócios ficou com fala rápida a Speed 1,11): ≤ ~72 palavras.
- **Nível de auditoria:** Completa. **Meta: todos os critérios ≥ 9,0** (copy e, depois, visual).

## O que é verdade e pode ser dito (conferido no código em 21/12/2026)

| Frase possível | Prova |
|---|---|
| Venda de caravana pelo celular, Pix ou cartão | `publico/PaginaEvento.tsx`, `CheckoutIngresso.tsx` |
| Lotou, a venda fecha (capacidade opcional do evento; nunca vende acima; "Últimos N lugares", "Esgotado") | `functions/src/api/ingressos.ts:178-214`, `PaginaEvento.tsx:164`, `admin/Eventos.tsx:634` |
| Ingresso nominal e intransferível (nome e CPF do titular, conferidos com documento) | `CheckoutIngresso.tsx:412` |
| Cada QR entra uma vez só; o segundo é barrado ("JÁ UTILIZADO", "Entrou às HH:MM") | `portaria/Portaria.tsx:341`, `functions/src/api/ingressos.ts:438-509` |
| Portaria mostra "Liberei agora", "Entraram", "Vendidos" | `portaria/Portaria.tsx:639-647` |
| Dinheiro direto na conta da torcida (Pagar.me), a Somos não intermedia | `verdade-do-produto.md` |
| Painel "Pedidos e ingressos" com nome, CPF, Pix/cartão, situação; planilha | `admin/Pedidos.tsx` |
| Você só paga quando estiver no ar | `functions/src/api/saas.ts`, `Landing.tsx` |

**Nunca:** "a portaria funciona sem internet" (o QR no celular do torcedor funciona; a leitura precisa de rede);
"print é barrado" sem contexto (print de QR não usado entra uma vez); preço de plano; "lucro"; clube ou torcida real.
