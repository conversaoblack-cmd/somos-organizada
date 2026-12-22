# Telas reais · Sócio em dia (regravadas em 22/12/2026 com a Guarda Anil)

Gravadas do **produto real** no ambiente local (emuladores + Pagar.me simulada do `testes-e2e`, build de produção em
`http://127.0.0.1:4173`), torcida fictícia **Guarda Anil**, azul e branco no azul da marca (`#2E6BFF`; semente
`TORCIDA_ESTUDIO=anil node scripts/semente-estudio.mjs`, escudo `marca/demo/escudo-guarda-anil.svg`). Até 22/12/2026
eram da Guarda Violeta (#7C3AED): a mesa viu o violeta dominar 8–19 s e apagar o azul da marca na prova; decisão do
diretor: a carteirinha em dia fica azul como a "placa acesa" do 3D. A semente SEM a variável continua a Guarda Violeta
(a peça "Sócios" depende dela).

Sócio: **Bruno Almeida** (`socio5@exemplo.test`, Pix, plano Mensal R$ 30 + R$ 3 de taxa, matrícula 002295). Estado no
emulador (PATCH, antes de gravar): validade `2026-12-20T02:59:00Z` (19/12 23:59 na Bahia: vencida dentro da carência de
5 dias), status ativo. Adesão em 19/11/2026 21:08 (Bahia) na ficha (`socios/{uid}.criadoEm`: a carteirinha mostra
"SÓCIO DESDE nov/2026") e no pedido de adesão (`criadoEm`/`pagoEm`), pela própria semente com `TORCIDA_ESTUDIO=anil`
(seção 6 de `scripts/semente-estudio.mjs`). Aparelho 390×844 a 3×
(1170×2532), pt-BR, America/Bahia, sem a faixa "Ambiente de teste" (H4). Roteiros em
`campanhas/2026-12-21-socio-em-dia/captura/`; origem em `*-origem.json`.

Mesmos estados da gravação violeta (21/12, ~21h30 na Bahia), regravados em 22/12 ~17h15:
- `socio-vencida` e `socio-mensalidade-vencida` com `relogioFixo` na hora da gravação violeta (21/12 21:24 e 22:51,
  Bahia; só o `Date` do navegador): "vencida há 1 dia" igual. Ordem: véspera → vencida → mensalidade → Pix (o Pix tira
  o sócio do vencido; assim não foi preciso apagar o pedido de renovação).
- `socio-paga-pix` sem relógio fixo (o Pix expira pelo relógio real: "167h 59min"). O servidor gravou a validade nova =
  agora + 1 mês (22/01/2027); um vigia no emulador repôs, antes de a carteirinha abrir, `2027-01-22T00:27:00Z`
  (21/01/2027 21:27, Bahia), a mesma da gravação violeta: "Válida até 21/01/2027" e "faltam 31 dias" iguais.
- Layout conferido contra os prints violeta (bordas, blocos de 320 px): deslocamento 0 px em todos; regiões dos 4×/6×
  idênticas. Só mudam cor, escudo, nome e o rodapé de texto.

**"Sócio desde" (regravação de 22/12/2026, ~18h na Bahia).** A mesa de avaliadores viu "SÓCIO DESDE dez/2026" com
"VÁLIDA ATÉ 19/12/2026" num plano Mensal (a semente criava a ficha do Bruno no dia em que rodava). A semente agora data a
ficha na adesão e a carteirinha mostra **"SÓCIO DESDE nov/2026"**. Regravados (mesmos roteiros, relógios fixos, vigia e
ordem véspera → vencida → Pix; versão anterior guardada fora do Git, e no Git no commit 5c1f783):
`carteirinha-em-dia-vespera`, `carteirinha-vencida`, `carteirinha-venceu-aviso`, `carteirinha-voltou`,
`carteirinha-voltou-em-dia`, os recortes `carteirinha-vencida-carimbo-6x` e `carteirinha-voltou-em-dia-6x`, as derivadas,
os 4 `.webm` e os `*-marcas.json`. Os outros prints (Pix, confirmação, mensalidade, checkouts, e-mail) não mostram a data e
ficaram os da gravação anterior: na regravação saíram iguais (0 px diferente; a confirmação, 15 px com diferença ≤ 4/255).
- Conferência contra a versão anterior (bordas, blocos de 320 px, busca de ±8 px): **deslocamento 0 px em todos**. Muda
  só a caixa de "nov/2026" (x 447–613, y 2293–2323 na carteirinha; y 664–694 no `carteirinha-venceu-aviso`). Os recortes
  6× não mostram a data e saíram iguais ao bit.
- Na `carteirinha-voltou` e na `carteirinha-voltou-em-dia` o reflexo que passa no cartão em dia (`so-reflexo`, animação
  do produto, 5,5 s) ficou em outra fase: a faixa clara está ~80 px CSS à esquerda da anterior. Não é layout (texto e
  bordas no mesmo lugar); acertar a fase pediria sorte de milissegundos.
- A véspera saiu 2 vezes em cada 3 com a página rolada 80 px CSS (240 px da captura) sem nada no roteiro mandar (o
  "Pular" opcional do tour?): ficou a gravação sem rolagem, a mesma da versão anterior. Confira o enquadre ao regravar.

Firebase CLI: a global da nuvem virou 16.0.1 (exige Java 25; a nuvem tem 21). Use a 15.34.0 numa pasta à parte:
`npm i firebase-tools@15.34.0` e `PATH=<pasta>/node_modules/.bin:$PATH bash testes-e2e/dev-local.sh`.

| Arquivo | O que mostra | Instantes (s do .webm; do relógio do gravador, meça no arquivo antes de usar) |
|---|---|---|
| `socio-vencida.webm` (+ `-nitida`) 32,7 s | carteirinha com carimbo **VENCIDA** → rola até "Sua mensalidade venceu" + "Pagar com Pix · R$ 33,00" → Caravana para a Final → "Sou sócio" → **"Sua associação não está em dia"** (total no preço público, R$ 165,00) | carteirinha parada ~6,7–9,2; aviso ~13,0–14,8; toque "Sou sócio" 26,7; aviso do checkout parado ~29,5–32,7 |
| `socio-paga-pix.webm` (+ `-nitida`) 41,5 s | toque "Pagar com Pix" → Pix da mensalidade (QR, R$ 33,00) → pago na Pagar.me simulada → "Já paguei" → **"Pagamento confirmado!"** → "Ver minha carteirinha" → carteirinha **ATIVO**, válida até 21/01/2027 → **"Você está em dia"** → Caravana → **"Preço de sócio liberado"** (total R$ 132,00) | toque Pix 9,6; Pix parado ~10,4–12,2; "Já paguei" 14,6; confirmado ~15,2–17,0; carteirinha ~18,8–21,3; "Você está em dia" ~24,0–26,5; preço liberado ~38,0–41,5 |
| `email-renovacao-hoje.png` / `-antes.png` | o e-mail REAL do lembrete (`emailRenovacaoPix`, `functions/src/email/modelos.ts`) com a Guarda Anil: "Bruno, sua mensalidade vence hoje", vencimento 19/12/2026, R$ 33,00, "Pagar pelo Pix" | gerado por `TORCIDA_ESTUDIO=anil node scripts/render-email-produto.mjs` (HTML do build de `functions/`) e fotografado a 390 px × 3 |

## Nunca no quadro

- A **lista de benefícios do plano** (com check mesmo na vencida: `docs/dividas-do-produto.md`).
- "Bem-vindo! Sua carteirinha digital já está disponível" na confirmação de RENOVAÇÃO (texto de adesão; dívida anotada):
  na peça, só o título "Pagamento confirmado!".
- Login e cabeçalho "Olá, Bruno · Matrícula …" com e-mail; barra verde de validade só dentro da tela (C4: verde nunca
  como cor da marca).

## `carimbo-vencida-recorte.png` e `carteirinha-vencida-sem-carimbo.png` (derivadas, refeitas em 22/12/2026; de novo no mesmo dia para "nov/2026")

Não são estados do produto (o produto só mostra a carteirinha vencida COM o carimbo). Existem só para o carimbo que
descola na peça, para o carimbo sair ANTES de a cor e o selo ATIVO voltarem (mesa visual r2: produto, torcida e motion).
- Recorte: RGB do print real `carteirinha-vencida.png` (Guarda Anil), alfa = forma do carimbo (a mesma geometria CSS da
  versão violeta, conferida no print novo: deslocamento 0 px, luminância da borda 222 dentro / 67 fora).
- Sem carimbo: a `carteirinha-vencida.png` com a área do carimbo (alfa dilatado 6 px, junção suave de ~1 px) refeita a
  partir da `carteirinha-voltou.png` com a cor da vencida: transformação de cor quadrática em RGB + posição, ajustada no
  anel em volta do carimbo (sem a pílula ATIVO/VENCIDA), + correção do resíduo do anel espalhada para dentro. Erro medido
  numa faixa fora do ajuste: 1,4 de 255 em média. Conferida a 4× com contraste: sem fantasma do carimbo. Nada além dessa
  área (x 323–849, y 1533–1784) foi tocado.
- Refeitas para "nov/2026" (mesmo script, mesmo método): a `carteirinha-vencida.png` nova é igual à anterior pixel a
  pixel fora da caixa da data, mas a `carteirinha-voltou.png` nova tem o reflexo `so-reflexo` passando dentro da caixa do
  carimbo (a vencida não tem reflexo). Por isso a cor de referência veio da `carteirinha-voltou.png` da gravação
  anterior (mesmo produto, mesmo estado, reflexo fora da caixa). Resultado: a área do carimbo igual à anterior (erro de
  validação 1,4 de 255) e a data nova vinda do print novo; o recorte saiu igual ao bit (o carimbo não muda).

## Nome da torcida de demonstração

"Guarda Anil" é fictícia. Buscas na web em 22/12/2026: `"Guarda Anil"`, `"Guarda Anil" torcida`, `"Guarda Anil" torcida
organizada`, `Anil clube futebol azul e branco torcida`, `torcidas organizadas Vitória Alvianil Guarda`: nenhuma torcida,
clube ou grupo com esse nome. "Anil" aparece só como bairro do Rio, nome próprio e em apelidos de clube ("Alvianil",
Vitória-ES; "Negro Anil", Ypiranga-AP), sem "Guarda"; o único "Guarda" de torcida achado é a Guarda Popular
(Internacional), de outro nome e outras cores. O escudo não tem estrelas (estrelas em escudo azul e branco lembram clube
grande): chevron duplo, "GUARDA", "GA", 1990.

"Guarda Violeta" (a das peças anteriores) também é fictícia: busca na web em 22/12/2026 ("Guarda Violeta" torcida /
torcida organizada) não achou torcida real com esse nome (mesa visual r2, torcida-review).
