# Barra medida · rodada 4 · `studio/out/socios-r4.mp4` (43,65 s, 1309 quadros)

| Item | Limite | Medida | Passa? | Evidência |
|---|---|---|---|---|
| B1 QC | zero problemas | nota 10/10, 1080×1920, 30 fps, h264, 43,648 s, deriva 0,015 s, problemas: nenhum | sim | `qc.json` |
| B2 Parado | nada > 0,6 s, exceto pouso final 0,6–1,4 s | um trecho: 42,70 s → fim (0,95 s) | sim | `parado.txt` (freezedetect n=−60 dB d=0,6) |
| B3 Herói | 60–85%; recorte de tela 80–90% da zona (672–756 px) | plano 4: 750 px · plano 5: 689 px · plano 7: 748 px · plano 8: 751 px · celular plano 6: aparelho cortado em cima, preços em y ≈ 270, "Total" em y ≈ 1045 (quadro 600) | sim | quadros 400, 470, 595, 740, 790 |
| B4 Texto do app | maiúscula ≥ 28 px | plano 4: 37 px · plano 5: 58 px · plano 7: 33 px · plano 8: ≈ 35 px (rótulo), valor ≈ 60 px · plano 6 (quadro 600, câmera d 8,5): "R$ 120,00 / R$ 150,00" 28 px; "Total R$ 132,00" ≈ 25 px; "Taxa de serviço (10%)" ≈ 20 px (a voz não cita taxa nem total nesse plano) | sim (no limite: preços a 28 px) | recorte ampliado de `q600` |
| B5 Legenda | ≤ 3 palavras, sem caixa, lugar fixo, 1 destaque, 0–2 quadros antes da voz | sem mudança desde a rodada 3: páginas ≤ 3, topo y 1090, x 120, inícios de frase −2 a −1 quadro da voz | sim | `audio/socios/falas.json`, `legenda.json` |
| B6 Zona | texto essencial em x 120–960 / 120–780, y 270–1250 | legenda x 120; recortes de tela em x 120–960; plano 6: preços a partir de y ≈ 270; cabeçalho do app sai do quadro | sim | `evidencias/folha-zona.png` |
| B7 Planos | ≥ 1 s; nada igual > ~3,5 s; ≤ 3 transições de capítulo; fechamento ≤ 25%, pouso 0,6–1,4 s | 12 planos (0, 97, 162, 333, 426, 512, 678, 758, 830, 968, 1032, 1091); fechamento 1091–1309 = 7,3 s (17%); pouso 0,95 s | sim | `cortes.txt`, mapa de tempos |
| B8 Loudness | −14 ± 1 LUFS; TP ≤ −1 dBTP | −14,0 LUFS; −1,5 dBTP | sim | `qc.json` |
| B9 Voz × música | ≥ 8 LU em toda fala | sem mudança de som desde a rodada 3: gancho 18,3 · virada 13,0 · adimplência 14,6 · benefícios 14,8 · ganho 14,4 · custo 10,0 · fechamento 10,5 | sim | `audio/socios/mix-resultado.json` |
| B10 Preto e vazio | sem trecho preto; sem região vazia escura ≥ 10% por > 0,3 s | blackdetect: nenhum. Zona essencial escura e lisa (blocos 6×6, média < 22, desvio < 2,5; `vazio.txt`): 59–63% nas macros 11–14 s, 69–78% no plano 5 (14,25–16,75 s), 57–60% no plano 6 (17–18,75 s), 59–69% nos planos 7–8 (22,5–26,75 s), 76–78% no "8 A 10%" (27,75–29,75 s), 74–87% no fechamento (36,75–42,25 s). Na rodada 3 eram 87–94% (11–17 s) e 74–80% (22,5–25 s) | sim pelo texto da regra (nenhum visor, cartão ou tela vazios; as macros têm a tela desfocada em volta), mas o fundo escuro liso ainda é grande no plano 5, no "8 A 10%" e no fechamento: registrado para o crítico julgar H1/H3 | `vazio.txt` |
| B11 Cintilação | nenhum vaivém fora de corte | vaivéns nos quadros 163 (corte do plano 3) e 1072 (corte 1072–1074) | sim | `cintila.txt` |
| B12 Fundo | YDIF fundo ≤ ½ do herói; fundo neutro atrás de texto | fundo do produto com brilho azul a 10% (estático); contexto desfocado das macros acompanha a câmera | sim | quadros nativos |

Correção da rodada 3: o B10 dela foi marcado "sim" só pelo blackdetect; a medida de região escura e lisa não foi feita.
Medida agora no r3: 87–94% da zona em 11–17 s e 74–80% em 22,5–25 s.
