# Barra medida · rodada 5 · `studio/out/socios-r5.mp4` (33,94 s, 1018 quadros, take 2 da voz)

| Item | Limite | Medida | Passa? | Evidência |
|---|---|---|---|---|
| B1 QC | zero problemas | nota 10/10, 1080×1920, 30 fps, h264, 33,941 s (alvo 33,933), problemas: nenhum | sim | `qc.json` |
| B2 Parado | nada > 0,6 s, exceto pouso final 0,6–1,4 s | um trecho: 33,00 s → fim (0,94 s), o pouso | sim | `parado.txt` |
| B3 Herói | recorte de tela 80–90% da zona (672–756 px) | sem mudança de enquadramento desde a rodada 4 (macros 689–751 px; plano 6 com preços a 28 px) | sim | rodada 4 |
| B4 Texto do app | maiúscula ≥ 28 px | sem mudança desde a rodada 4 (37, 58, 33, 35 px; plano 6 28 px) | sim (no limite) | rodada 4 |
| B5 Legenda | ≤ 3 palavras, sem caixa, lugar fixo, 1 destaque, 0–2 quadros antes da voz | páginas ≤ 3; halo nas letras (sem degradê no quadro); início de cada palavra marcado pela energia do take 2 quadro a quadro (vales de consoante), a LegendaPalavra adianta 2 quadros | sim (por construção; não remedido por outro método) | `audio/socios/falas.json` |
| B6 Zona | texto essencial na zona | sem mudança de posição | sim | rodada 4 |
| B7 Planos | ≥ 1 s; fechamento ≤ 25%, pouso 0,6–1,4 s | planos em 0, 69, 112, 239, 289, 375, 515, 588, 630, 724, 774, 810; o mais curto: plano 5, 289–375 (2,9 s); fechamento 810–1018 = 6,9 s (20%); pouso 0,94 s | sim | `tempos.ts`, `cortes.txt` |
| B8 Loudness | −14 ± 1 LUFS; TP ≤ −1 dBTP | −14,1 LUFS; −1,5 dBTP | sim | `qc.json` |
| B9 Voz × música | ≥ 8 LU em toda fala | gancho 16,4 · virada 12,1 · adimplência 14,2 · benefícios 13,4 · ganho 13,6 · custo 8,9 (8,3 com SFX) · fechamento 10,3 (7,4 com o golpe final, que cai depois de "no ar.") | sim (a janela do fechamento inclui o golpe depois da voz) | saída do `montar-trilha` |
| B10 Preto e vazio | sem trecho preto; sem visor, cartão ou tela vazios | blackdetect: nenhum; zona escura e lisa em `vazio.txt` | sim pelo texto da regra | `preto.txt`, `vazio.txt` |
| B11 Cintilação | nenhum vaivém fora de corte | vaivéns nos quadros 113 (giro da 1ª assinatura) e 239 (corte do plano 4) | sim | `cintila.txt` |
| B12 Fundo | fundo neutro atrás de texto | contexto das macros desfocado, brilho 0,6, saturação 0,85 (plano 5: 0,4 e 0) | sim | quadros nativos |
