# Telas reais · Sócio em dia (21–22/12/2026)

Gravadas do **produto real** no ambiente local (emuladores + Pagar.me simulada do `testes-e2e`, build de produção em
`http://127.0.0.1:4173`), torcida fictícia **Guarda Violeta** (semente `scripts/semente-estudio.mjs`). Sócio: **Bruno
Almeida** (`socio5@exemplo.test`, Pix, plano Mensal R$ 30 + R$ 3 de taxa), com a validade posta em agora − 2 dias no
emulador (dentro da carência de 5 dias: situação "vencida"). Aparelho 390×844 a 3× (1170×2532), pt-BR, America/Bahia,
sem a faixa "Ambiente de teste" (H4). Roteiros em `campanhas/2026-12-21-socio-em-dia/captura/`. Origem em `*-origem.json`.

Firebase CLI: a global da nuvem virou 16.0.1 (exige Java 25; a nuvem tem 21). Use a 15.34.0 numa pasta à parte:
`npm i firebase-tools@15.34.0` e `PATH=<pasta>/node_modules/.bin:$PATH bash testes-e2e/dev-local.sh`.

| Arquivo | O que mostra | Instantes (s do .webm) |
|---|---|---|
| `socio-vencida.webm` (+ `-nitida`) 31,8 s | carteirinha com carimbo **VENCIDA** → rola até "Sua mensalidade venceu" + "Pagar com Pix · R$ 33,00" → Caravana para a Final → "Sou sócio" → **"Sua associação não está em dia"** (total no preço público, R$ 165,00) | carteirinha parada ~6–9; aviso ~13–15; toque "Sou sócio" 25,9; aviso do checkout parado ~28–31 |
| `socio-paga-pix.webm` (+ `-nitida`) 41,6 s | toque "Pagar com Pix" → Pix da mensalidade (QR, R$ 33,00) → pago na Pagar.me simulada → "Já paguei" → **"Pagamento confirmado!"** → "Ver minha carteirinha" → carteirinha **ATIVO**, válida até 21/01/2027 → **"Você está em dia"** → Caravana → **"Preço de sócio liberado"** (total R$ 132,00) | toque Pix 9,4; Pix parado ~10,5–12; "Já paguei" 14,5; confirmado ~16–17; carteirinha ~19–21,5; "Você está em dia" ~24–26; preço liberado ~38–40 |
| `email-renovacao-hoje.png` / `-antes.png` | o e-mail REAL do lembrete (`emailRenovacaoPix`, `functions/src/email/modelos.ts`) com a Guarda Violeta: "Bruno, sua mensalidade vence hoje", vencimento 19/12/2026, R$ 33,00, "Pagar pelo Pix" | gerado por `scripts/render-email-produto.mjs` (HTML do build de `functions/`) e fotografado a 390 px × 3 |

## Nunca no quadro

- A **lista de benefícios do plano** (com check mesmo na vencida: `docs/dividas-do-produto.md`).
- "Bem-vindo! Sua carteirinha digital já está disponível" na confirmação de RENOVAÇÃO (texto de adesão; dívida anotada):
  na peça, só o título "Pagamento confirmado!".
- Login e cabeçalho "Olá, Bruno · Matrícula …" com e-mail; barra verde de validade só dentro da tela (C4: verde nunca
  como cor da marca).

## `carteirinha-vencida-sem-carimbo.png` (derivada, 22/12/2026)

Não é um estado do produto (o produto só mostra a carteirinha vencida COM o carimbo). Existe só por baixo do carimbo que
descola na peça, para o carimbo sair ANTES de a cor e o selo ATIVO voltarem (mesa visual r2: produto, torcida e motion).
Feita dos dois prints reais: a `carteirinha-vencida.png`, com a área do carimbo (alfa de `carimbo-vencida-recorte.png`,
dilatado 6 px) refeita a partir da `carteirinha-voltou.png` com a cor da vencida (transformação de cor ajustada no anel em
volta do carimbo + correção do resíduo). Nada além dessa área foi tocado.

## Nome da torcida de demonstração

"Guarda Violeta" é fictícia. Busca na web em 22/12/2026 ("Guarda Violeta" torcida / torcida organizada) não achou torcida
real com esse nome (mesa visual r2, torcida-review).
