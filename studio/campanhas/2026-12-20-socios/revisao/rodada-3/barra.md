# Barra medida · rodada 3 · `studio/out/socios-r3.mp4` (43,65 s, 1309 quadros)

| Item | Limite | Medida | Passa? | Evidência |
|---|---|---|---|---|
| B1 QC | zero problemas | nota 10/10, 1080×1920, 30 fps, h264, 43,65 s, problemas: nenhum | sim | `qc.json` |
| B2 Parado | nada > 0,6 s, exceto pouso final 0,6–1,4 s | um trecho: 42,70 s → fim (0,95 s), o pouso do fechamento | sim | `parado.txt` (freezedetect n=−60 dB d=0,6) |
| B3 Herói | 60–85%; recorte de tela 80–90% da zona (672–756 px) | plano 4: 750 px · plano 5: 689 px · plano 7: 748 px · plano 8: 751 px · celular (planos 3 e 6): ≈ 77% da altura · "8 A 10%": 3 linhas de 300 e 92 px ocupando y ≈ 400–1060 | sim | quadros 400, 470, 740, 770 (`q/`) |
| B4 Texto do app | maiúscula ≥ 28 px | plano 4: 37 px · plano 5: 58 px · plano 7: 33 px (título) · plano 8: ≈ 35 px (rótulo), valor ≈ 60 px | sim | medidas pelo PNG 6× × escala da câmera |
| B5 Legenda | ≤ 3 palavras, sem caixa, lugar fixo, 1 destaque, 0–2 quadros antes da voz | páginas ≤ 3 (`MAX_PAL`); topo y 1090, x 120; início de frase × voz (energia do `voz.wav`): 0,10 s Quantos −3 (quadro 0, começo da peça) · 3,27 E −2 · 5,76 Agora −2 · 9,23 de −2 · 11,20 A −2 · 14,47 todo −2 · 17,13 E −2 · 22,51 Acabou −2 · 25,30 E −2 · 32,64 O −1 · 33,93 agora −1 · 37,96 Cadastre −2 · 39,98 Você −2 (quadros, com o LEAD de 2) | sim | `audio/socios/falas.json` (avisos), `legenda.json` |
| B6 Zona | texto essencial dentro de x 120–960 / 120–780, y 270–1250 | legenda x 120; recortes de tela dentro de x 120–960; fechamento x 120–760 | sim | `evidencias/folha-zona.png` |
| B7 Planos | ≥ 1 s; nada igual > ~3,5 s; ≤ 3 transições de capítulo; fechamento ≤ 25%, pouso 0,6–1,4 s | 12 planos (0, 97, 162, 333, 426, 512, 678, 758, 830, 968, 1032, 1091); o mais longo sem mudança: "8 A 10%" até 899 (2,3 s) e depois "NO CAIXA DA TORCIDA"; transições de capítulo: assinatura A (2) e onda; fechamento 1091–1309 = 7,3 s (17%); pouso 0,95 s | sim | `cortes.txt`, `tempos.ts` |
| B8 Loudness | −14 ± 1 LUFS; TP ≤ −1 dBTP | −14,0 LUFS; −1,5 dBTP | sim | `qc.json` |
| B9 Voz × música | ≥ 8 LU em toda fala | gancho 18,3 · virada 13,0 · adimplência 14,6 · benefícios 14,8 · ganho 14,4 · custo 10,0 · fechamento 10,5 | sim | `audio/socios/mix-resultado.json` |
| B10 Preto | sem trecho preto; sem região vazia escura ≥ 10% por > 0,3 s | blackdetect: nenhum | sim | `preto.txt` |
| B11 Cintilação | nenhum vaivém fora de corte; 3D determinístico | vaivéns nos quadros 163 (corte do plano 3) e 1072 (giro da 2ª assinatura, corte 1072–1074); quadro 60 renderizado 2× = PSNR ∞ | sim | `cintila.txt` |
| B12 Fundo | YDIF fundo ≤ ½ do herói; fundo neutro atrás de texto | plano 6: herói YDIF 1,80 / fundo 0,00; saturação 6,4 / 4,0; atrás da legenda na abertura: saturação 5,4 | sim | signalstats nas regiões |
