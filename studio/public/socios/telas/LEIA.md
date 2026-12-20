# Telas reais do fluxo de sócio (peça "Sócios", 20/12/2026)

Gravadas do **produto real** no ambiente local (emuladores + Pagar.me simulada do `testes-e2e`, build de produção
servido em `http://127.0.0.1:4173`), torcida fictícia **Guarda Violeta** (slug `brasil`, semente
`studio/scripts/semente-estudio.mjs`). Aparelho: 390×844 CSS a 3× (captura 1170×2532), pt-BR, fuso America/Bahia.
Sem faixa "Ambiente de teste" (oculta desde a 1ª pintura) e sem rótulo de demonstração (H4). Origem de cada arquivo
(H7) em `<fluxo>-origem.json`; roteiros em `campanhas/2026-12-20-socios/captura/`.

**Todos os tempos abaixo foram medidos nos `.webm` finais** (não nas marcas do roteiro), comparando cada quadro com o
print da mesma tela (diferença média < 2,5 em 0–255) e a mudança entre quadros. Coordenadas em **px da captura
1170×2532** (x, y = canto de cima à esquerda), salvo quando diz "no PNG".

## Arquivos e conversão

| Fluxo | Fluida (1×, ~30–60 q/s, para o aparelho) | Nítida (3×, ~9 q/s, para recorte) | Prints |
|---|---|---|---|
| 1 · planos → adesão | `socio-planos.webm` 14,40 s | `socio-planos-nitida.webm` 14,47 s | `planos-mensal`, `adesao-plano`, `adesao-conta` |
| 2 · adesão com cartão | `socio-adesao-cartao.webm` 27,23 s | `socio-adesao-cartao-nitida.webm` 27,23 s | `adesao-pronto-para-assinar`, `adesao-sucesso`, `adesao-sucesso-frase-6x`, `adesao-sucesso-bloco-4x` |
| 3 · carteirinha | `socio-carteirinha.webm` 16,93 s | `socio-carteirinha-nitida.webm` 16,87 s | `carteirinha`, `carteirinha-socio-oficial-6x`, `carteirinha-em-dia`, `carteirinha-em-dia-6x` |
| 4 · ingresso como sócio | `socio-ingresso.webm` 31,03 s | `socio-ingresso-nitida.webm` 31,07 s | `ingresso-preco-de-socio`, `ingresso-preco-de-socio-liberado-6x`, `ingresso-sou-socio-4x`, `ingresso-confirmado` |
| 5 · diretoria, caixa | `diretoria-caixa.webm` 12,37 s | `diretoria-caixa-nitida.webm` 12,37 s | `visao-geral-topo`, `visao-geral-caixa`, `card-caixa-6x` |

- Todos os `.webm`: VP9, 1170×2532, 30/1 fps, yuv420p, sem áudio (conferido com `ffprobe`: `vp9,1170,2532,30/1`).
- Prints de tela inteira: PNG 1170×2532. Prints de região (`-4x`, `-6x`): PNG na escala do nome (região CSS × escala).
- `<fluxo>-marcas.json`: retângulo de cada toque (px da captura) e instante `ms` em que o dedo toca. A tela reage
  0,2–0,6 s depois; use os instantes de "resultado" abaixo.
- Comando de conversão (de `gravacao.mp4` / `gravacao-nitida.mp4`, h264 30 fps saídos do `scripts/gravar-produto.mjs`):

```
ffmpeg -i gravacao.mp4 -c:v libvpx-vp9 -crf 18 -b:v 0 -deadline good -cpu-used 2 -row-mt 1 -pix_fmt yuv420p -an <fluxo>.webm
ffmpeg -i gravacao-nitida.mp4 -c:v libvpx-vp9 -crf 18 -b:v 0 -deadline good -cpu-used 2 -row-mt 1 -pix_fmt yuv420p -an <fluxo>-nitida.webm
```

- A **nítida** fica parada durante as rolagens suaves (a captura 3× travava o compositor e a fluida caía para ~10 q/s) e
  salta para a posição final no fim delas: rolagem é assunto da fluida; parado e texto, da nítida.
- A fluida descarta os quadros tortos do screencast (canto ampliado, tela reduzida, borrado e os da hora do print de
  região); o quadro anterior cobre o buraco. Contagem em `origem.json` → `quadrosDaFluida`.

## Trechos que NÃO podem ir para a peça

| Arquivo | Trecho | Motivo |
|---|---|---|
| `socio-adesao-cartao*` | 0–5,6 s | login e "Minha conta" com o e-mail `…@exemplo.test` |
| `socio-carteirinha.webm` | 0–2,7 s | quadro segurado (entrada descartada); a nítida mostra o carregamento até 1,6 s |
| `socio-ingresso*` | 0–5,5 s | login, carteirinha e carregamento |
| `socio-ingresso*` | 19,0–20,4 s | passo "Titulares" mostra o e-mail `…@exemplo.test` |
| `diretoria-caixa*` | 0–1,6 s | login com o e-mail `diretoria@brasil.test` e o "Primeiros passos" |
| `diretoria-caixa*` | 1,6–7,1 s (topo da tela, y < 1770 em `visao-geral-topo`) | pendências "Pagar.me em modo de teste" e "1 evento aguardando aprovação" (estado do ambiente local) |
| todas as nítidas | 0–0,6 s | carregamento do app |

## Instantes (medidos nos .webm)

### 1 · `socio-planos` (sem login)
- Página da torcida parada: 0,6–3,7 s.
- **Toque** aba "Seja sócio": 3,72 s · caixa x585 y501 w522 h144. **Resultado** (seção de planos): 4,20 s fluida / 3,93 s nítida.
- Rolagem suave até o Sócio Mensal: fluida 6,37–7,60 s (nítida salta em 7,67 s).
- Planos parados (`planos-mensal.png`): fluida 7,60–10,03 s · nítida 7,67–9,90 s.
- **Toque** "Quero este plano": 9,68 s · x123 y1307 w924 h156. **Resultado** passo 1 de 4 (`adesao-plano.png`): fluida 10,17–12,37 s · nítida 10,20–12,17 s.
- **Toque** "Continuar": 12,05 s · x48 y2120 w1074 h168. **Resultado** "Crie seu acesso" (`adesao-conta.png`): fluida 12,40–14,37 s · nítida 12,33–14,43 s.

### 2 · `socio-adesao-cartao` (Gabriel Ferreira Santos, cartão 4000 0000 0000 0010)
- Passo 1 (plano): fluida 5,67 s / nítida 5,60 s. **Toque** "Continuar": 7,69 s → dados pessoais 8,33 s / 7,97 s (preenchidos rápido; não são assunto).
- **Toque** "Ir para pagamento": 10,39 s → passo 4 em 10,63 s / 10,80 s. **Toque** "Cartão de crédito": 11,56 s · x255 y926 w720 h72 → formulário 12,40 s / 11,73 s.
- Digitação letra a letra (atividade medida na nítida): número do cartão 12,8–14,65 s (campo y≈1392–1548); nome 14,95–16,4 s (y≈1656–1800); validade 16,8–17,0 s; CVV 17,4–17,55 s; CEP 18,0–18,6 s (endereço aparece 18,73 s); número 19,97–20,07 s.
- **Toque** aceite do estatuto: 20,80 s · x123 y1175 w999 h180 → `adesao-pronto-para-assinar.png`: fluida 21,20–22,33 s · nítida 20,83–22,20 s.
- **Toque** "Assinar · R$ 33,00": 22,10 s · x318 y1415 w804 h168.
- **Resultado / frase** "Agora você é sócio!" + "A mensalidade será cobrada automaticamente no cartão." (`adesao-sucesso.png`): **fluida 22,83–27,20 s · nítida 22,77–27,20 s** (4,4 s parados).

### 3 · `socio-carteirinha`
- Carteirinha (frente) parada, `carteirinha.png`: **fluida 2,73–11,37 s · nítida 2,80–12,70 s**. O reflexo da carteirinha passa a cada 5,5 s (é do produto).
- Rolagem suave: fluida 11,40–12,57 s (nítida salta em 12,73 s).
- "Você está em dia", `carteirinha-em-dia.png`: **fluida 12,57–16,90 s · nítida 12,73–16,83 s**.

### 4 · `socio-ingresso` (mesmo sócio, Caravana para a Final)
- Página da torcida: 5,63 s; rolagem suave até o evento 8,43–9,43 s.
- **Toque** "Caravana para a Final": 10,63 s · x339 y901 w732 h70 → página do evento 11,00 s / 11,27 s.
- **Toque** "Comprar ingresso": 12,58 s · x111 y1225 w948 h84 → passo 1 em 12,67 s / 12,73 s; rolagem suave 14,37–15,1 s.
- **Resultado / frase** "Sou sócio R$ 120,00 · Público R$ 150,00" + "Preço de sócio liberado" (`ingresso-preco-de-socio.png`): **fluida 15,13–19,00 s · nítida 15,20–18,97 s**.
- **Toque** "Continuar": 18,65 s (titulares, não usar) · "Ir para pagamento": 19,78 s · "Cartão de crédito": 20,92 s; digitação do cartão 21,2–26,5 s.
- **Toque** "Pagar R$ 132,00": 26,61 s · x381 y1183 w678 h168 → **"Pagamento confirmado!"** (`ingresso-confirmado.png`): **fluida 27,73–31,00 s · nítida 27,60–31,03 s**.

### 5 · `diretoria-caixa` (Marcos Oliveira, diretoria)
- Topo da Visão geral (`visao-geral-topo.png`): 1,60–7,13 s (ver "não usar").
- Rolagem suave: fluida 7,17–8,37 s (nítida salta em 8,53 s).
- **Resultado** cards de caixa (`visao-geral-caixa.png`): **fluida 8,37–12,33 s · nítida 8,53–12,33 s**. Valores: Ingressos (mês) R$ 9.410,00 · Sócios (mês) R$ 2.875,00 · **Taxa de serviço (caixa) R$ 1.228,50** · 87 ingressos vendidos.

## Regiões dos textos que a voz cita

"h" = altura da linha de texto medida em pixels claros (do acento/ascendente à descendente; linha sem descendente ≈ altura
das letras). Cada caixa vale para o quadro do instante indicado (a tela está parada nele). "Largura máx." = largura da
região de origem que ainda deixa essa linha com **40 px num recorte de 970 px** (H3).

| Texto | Instante (nítida) | Caixa na captura 3× | h 3× | PNG de região · caixa no PNG | h no PNG | Largura máx. p/ 40 px |
|---|---|---|---|---|---|---|
| "Agora você é sócio!" | 22,77–27,20 s | x166–997 y466–548 | 82 | `adesao-sucesso-bloco-4x` x222–1329 y617–727 | 110 | 2668 (PNG 4×) |
| "Sua carteirinha digital já está disponível. A" | idem | x144–1028 y631–675 | 44 | `adesao-sucesso-frase-6x` x275–2044 y116–204 | 88 | 2134 (PNG 6×) |
| "mensalidade será cobrada automaticamente no" | idem | x84–1087 y703–738 | 36 | `adesao-sucesso-frase-6x` x156–2162 y260–331 | 71 | **1722 (a linha tem 2006)** |
| "cartão." | idem | x512–654 y776–810 | 35 | `adesao-sucesso-frase-6x` x1013–1297 y405–475 | 70 | 1698 |
| "GUARDA VIOLETA" (carteirinha) | 2,80–12,70 s | x260–715 y880–912 | 32 | `carteirinha-socio-oficial-6x` x376–1286 y105–169 | 64 | 1552 |
| "SÓCIO OFICIAL" | idem | x260–578 y940–964 | 24 | `carteirinha-socio-oficial-6x` x375–1011 y224–271 | 47 | **1140 (PNG tem 1362)** |
| "Você está em dia" | 12,73–16,83 s | x258–688 y912–951 | 40 | `carteirinha-em-dia-6x` x378–1238 y107–186 | 79 | **1916 (PNG tem 2064)** |
| "Preço de sócio liberado nos ingressos no / seu nome." | idem | x138–1013 y963–1022 · x258–448 y1048–1071 | 59 · 23 | `carteirinha-em-dia-6x` x139–1888 y210–328 · x379–758 y380–426 | 118 · 46 | 2862 · 1116 |
| "Preço de sócio liberado" (ingresso) | 15,20–18,97 s | x273–720 y758–796 | 38 | `ingresso-preco-de-socio-liberado-6x` x384–1279 y182–258 | 76 | **1843 (PNG tem 2016)** |
| "Seu ingresso sai por R$ 120,00." | idem | x172–852 y807–866 | 59 | idem x181–1542 y280–398 | 118 | 2862 |
| "Acompanhantes pagam o valor público." | idem | x270–1000 y878–916 | 38 | idem x379–1837 y422–498 | 76 | 1843 |
| "SOU SÓCIO R$ 120,00 / PÚBLICO R$ 150,00" | idem | x111–894 y408–636 (bloco) | — | `ingresso-sou-socio-4x` x40–1084 y38–342 | — | — |
| "Taxa de serviço (caixa)" | 8,53–12,33 s | x100–384 y693–731 · x102–223 y752–790 | 38 | `card-caixa-6x` x164–733 y188–264 · x168–410 y307–382 | 76 | 1843 (PNG tem 1158 ✓) |
| "R$ 1.228,50" | idem | x103–388 y837–886 | 48 | `card-caixa-6x` x170–740 y476–573 | 97 | 2352 ✓ |

Região de cada PNG na captura 3× (do `origem.json` → `prints[].regiaoNaCaptura3x`): frase-6x x6 y573 w1158 h300 ·
bloco-4x x0 y3 w1170 h1200 · socio-oficial-6x x72 y828 w681 h192 · em-dia-6x x69 y858 w1032 h272 ·
preco-de-socio-liberado-6x x81 y667 w1008 h342 · sou-socio-4x x81 y379 w1008 h1605 · card-caixa-6x x18 y599 w579 h482.

**Atenção (H3, medido):**
- A frase da mensalidade **não cabe inteira com 40 px**: a linha "mensalidade será cobrada automaticamente no" tem
  1002 px na captura 3× (2006 no PNG 6×); num recorte de 970 px com a linha inteira, as letras ficam com ~34–35 px.
  Para 40 px: recortar no máximo 873 px da captura 3× (ou 1722 do PNG 6×), isto é, entrar com a câmera em parte da
  linha ("cobrada automaticamente") ou passear pela linha. É o layout do produto (fonte 16 px CSS); não dá para
  mudar no estúdio.
- "SÓCIO OFICIAL", "Você está em dia" e "Preço de sócio liberado" passam de 40 px se o recorte não usar o PNG de região
  inteiro (larguras máximas na tabela). O card do caixa passa inteiro (64 px no rótulo, 81 px no valor).

## Dados na tela (fictícios, sem rótulo)

Torcida Guarda Violeta (escudo GV 1990, roxo e branco) · sócio **Gabriel Ferreira Santos**, matrícula 002328, Sócio
Mensal R$ 30,00 + R$ 3,00 de taxa, válida até 20/01/2027 · Caravana para a Final, ter. 29/12 13:00, sócio R$ 120,00,
público R$ 150,00 · diretoria: Marcos Oliveira, dezembro de 2026. Detalhe da carteirinha: as duas faixas claras na margem
direita são a "faixa da torcida" (cor secundária) do desenho do produto, não defeito.
