# Pacote · rodada 4 (EXTRA, autorizada pelo dono) · Sócios (Reels, 33,9 s)

Auditoria **Completa**. A rodada 3 deu **8,57** (ABAIXO DA META). O dono leu a entrega e disse que a nota está fiel ao
que foi entregue, e pediu mais uma volta: *"a gente precisa bater pelo menos 9"*. Esta 4ª rodada passa do limite de 2
correções **por decisão expressa do dono** (registrada em `docs/decisoes.md`). Meta desta rodada: **9,0** (a mínima
aceitável que o dono fixou). Valem as regras e a jurisprudência dos pacotes anteriores (`../rodada-1/`, `../rodada-2/`,
`../rodada-3/pacote.md`): voz e copy aprovadas, H4 sem rótulo na tela, tela inteira no celular (nada de janela sobre
desfoque).

## O que o dono pediu nesta correção

Ele mandou um reel de referência sobre direção de motion e pediu que a **inteligência editorial** dele fosse aplicada à
peça. A análise quadro a quadro, a transcrição e as 7 regras estão em
`campanhas/2026-12-20-socios/referencia-editorial.md` (leia antes de avaliar). Em resumo:

1. Texto = a frase, com UMA palavra destacada por cor e tamanho (a que muda o sentido); nada de legenda pulando palavra por palavra.
2. Anime o caminho, não a palavra ("falou em dinheiro, lá vem uma moeda girando" é o erro): quanto entrou, pra onde foi, quanto sobrou.
3. Continuidade: cada cena nasce dentro da anterior.
4. Escuro/claro alternando nas viradas.
5. SFX só nas mudanças importantes; uma pausa antes do resultado cria expectativa.
6. Texto e objeto não brigam.
7. Um herói por quadro.

**Não mudou:** voz (take 2), copy falada, assinatura A, arquibancada, fechamento, trilha (só a automação), batucada.

## O que mudou (r8 → r9)

| Quadros | Antes (r8) | Agora (r9) |
|---|---|---|
| peça toda | legenda palavra por palavra (1–3 palavras por página, embaixo) | **texto de cena por frase** (`LegendaFrase.tsx`, `frases.ts`): a frase centrada, Archivo 700 64 px, e **uma** palavra em Archivo Black até 136 px (azul, amarelo ou branco); cada palavra chega com a voz (foco 10 → 0 px, sobe 14 px em 5 quadros) e a frase sai inteira. Destaques: **torcedores**, **sócios?** (azul), **sócio** (azul), **sozinha**, **ninguém**, **preço de sócio** (amarelo), **CPF** riscado no fim da frase, **custo** riscado → **receita** na caixa amarela |
| 112–239 (3) | a página dos planos, câmera empurra | o **mesmo** celular: a tela começa logo abaixo do texto; em "pelo celular" a **página rola** (por baixo do cabeçalho fixo do app, como no aparelho) até "Quero este plano"; o dedo toca; Z para dentro do botão |
| 239–375 | 3 planos separados (sucesso / carteirinha / em dia), cortes com placa azul | **um plano contínuo no mesmo aparelho**: "Agora você é sócio!" → **toque em "Ver minha carteirinha"** (286) → a carteirinha inteira já no cartão (quadro real da gravação, 11,70 s) → a **rolagem real** da gravação (8 quadros) → "Você está em dia" → a página segue até o próximo evento → **toque em "Caravana para a Final"** (364) → Z para dentro do card |
| 375–588 | plano 6 + Z + plano 7 (o aviso de perto) | **um plano contínuo**: "SOU SÓCIO R$ 120,00 / PÚBLICO R$ 150,00" e "Preço de sócio liberado", tela inteira abaixo do texto; na pausa depois de "CPF" a **página rola até o resumo da compra** (Ingresso R$ 120,00 · Taxa de serviço (10%) R$ 12,00 · Total R$ 132,00) e a câmera chega no "R$ 12,00" |
| 588–724 | o painel da diretoria (card do caixa "R$ 1.228,50") e o "8 A 10%" sobre o painel escurecido | **o caminho do dinheiro, a cena CLARA da peça** (`CaminhoDinheiro.tsx`): a luz abre a partir do "R$ 12,00" da compra (as linhas do resumo continuam no mesmo lugar, agora em tinta escura); "cada pagamento" / **R$ 132,00** sobe e vira o herói; em "deixa" ele se divide: **R$ 120** (ingresso → evento) à esquerda e **R$ 12** (taxa de 10%) à direita; o ingresso sai apagando e "− tarifas" se solta da taxa; **pausa** (a trilha cai a −24 dB em 627–635); em "oito" bate **"8 a 10%"** na caixa amarela (SFX de impacto), "no caixa" / **"da torcida"** (azul) |
| 724–806 | legenda embaixo | "O que era **custo,**" (riscado em "agora") / "agora é **receita.**" (caixa amarela) sobre a arquibancada que vira amarela e azul |
| som | SFX: placas, assinatura, 1 toque, golpe final | + toque em 286 e 364 (toques reais), sopro na virada para a luz (589, −19 dB), impacto no resultado (636, −16 dB); silêncio da trilha antes do resultado. Mix: −14,1 LUFS, TP −1,5 dBTP, voz ≥ 10,2 dB acima de música + SFX em todas as falas |

Telas: todas são capturas REAIS do ambiente de demonstração (Guarda Violeta), as mesmas das rodadas anteriores; a
carteirinha usa um quadro da própria gravação (`public/socios/telas/carteirinha-rolada.png`, 11,70 s da fluida, parado
2 quadros na gravação). A rolagem extra (planos 420 px, "em dia" 300 px, resumo 560 px) é **sintética**: o print parado
anda por baixo do cabeçalho fixo que o app de fato tem (medido nas capturas: até y 162; na carteirinha, cabeçalho + abas
até y 440). Isso revoga, com motivo, a regra que o estúdio mesmo registrou na r7 ("rolagem só como gravação real"): sem
rolar, o trecho que importa só cabia abaixo do texto com a câmera subindo e o cabeçalho passando por trás das letras
(regra 6 da referência). Limites: só no print real, só abaixo do cabeçalho medido, num sentido só, curta. No "em dia", os
últimos ~70 px do quadro (y > 1850) mostram fundo liso onde a página real teria mais itens do plano. Julgue se isso fere
a fidelidade. O painel da diretoria saiu
da peça: o "8 a 10%" agora nasce da taxa de uma compra real do sócio.

## Evidências (relativas a `/home/user/somos-organizada/studio/`)

- Vídeo: `out/socios-r9.mp4`. Prefira as evidências.
- Quadros e folhas: `campanhas/2026-12-20-socios/revisao/rodada-9/evidencias/` (`frames/tNNN.N.png` = o instante NNN,N s,
  `folha.png`, `folha-zona.png`) e `revisao/rodada-9/evidencias/quadros/` (`folha-r9.png` + os momentos novos, quadro a quadro: `qNNN.png` = quadro NNN).
- Medidas: `campanhas/2026-12-20-socios/revisao/rodada-9/barra.md`, `qc.json`, `cortes.txt`, `cintila.txt`.
- Áudio: `audio/socios/mix.json`, `audio/socios/mix-resultado.json`. Referência do dono: `campanhas/2026-12-20-socios/referencia-editorial.md`.
- Código das cenas novas: `src/composicoes/socios/{LegendaFrase.tsx,frases.ts,PlanosProduto.tsx,CaminhoDinheiro.tsx}`.

## Instrução

Releia o seu parecer da rodada 3 (`../rodada-3/pareceres/<sua-cadeira>.json`) e a referência do dono. Diga, problema por
problema, se foi resolvido, em parte ou não, com o quadro que prova, e aponte o que a mudança nova piorou, se piorou.
Avalie também se a peça aplica as 7 regras da referência. Dê notas novas só nos critérios da sua competência, sem
inflar (a nota da rodada 3 foi reconhecida pelo dono como fiel), e grave em
`campanhas/2026-12-20-socios/auditoria/rodada-4/pareceres/<sua-cadeira>.json`, no mesmo formato.
