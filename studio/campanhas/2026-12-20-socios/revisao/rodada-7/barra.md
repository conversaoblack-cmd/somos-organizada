# Barra medida · rodada 7 (correção 2, a última) · `out/socios-r7.mp4`

Medido em 20/12/2026. Quem mediu é quem construiu: isto é medida, não parecer.

| # | Item | Resultado | Medida |
|---|---|---|---|
| B1 | QC técnico | passa | `qc.json`: 10/10, 1080×1920, 30 fps, 33,94 s, −14,1 LUFS, TP −1,5 dBTP |
| B2 | nada parado > 0,6 s | passa | `parado.txt`: só o pouso final (33,03 s → fim, 0,9 s). Na 1ª versão da r7 o pouso tinha 1,4 s (QC 9/10): a deriva do fechamento foi até o quadro 994 |
| B3 | tela preta | passa | `preto.txt` vazio |
| B4 | cintilação | passa com nota | `cintila.txt`: vaivém em 113 (giro da 1ª assinatura, como na r6) e em 375 e 588: são os cortes 5→6 e 7→8, que agora acontecem por baixo da placa azul que atravessa o quadro (oscilação de ±4 de luma em 1 quadro, não pisca) |
| B5 | legenda sobre texto do app | passa nos planos 4–8 | plano 4: no escuro abaixo do botão (`t008.5`); 5: carteirinha com o nome e o Nº acima da legenda (`t010.0`), depois no vão entre os cards (`t012.0`); 7: vão entre "Quantidade" e o resumo (`t018.0`); 8: vão entre os cards e a "Receita" (`t020.0`–`t020.5`). Em 10,75–11,1 s (descida do enquadre durante a rolagem) a legenda passa pela borda de cima do card "Seu plano" |
| B6 | quadro vazio | `vazio.txt` | produto 8–21 s sem quadro vazio (tela inteira); continua alto no "8 A 10%" (21–23 s, número sozinho de propósito, H2) |
| B7 | gancho tem movimento no 1º segundo | passa | cartões subindo fileira a fileira desde o quadro 0; sócios da frente em azul fraco desde ~0,5 s (`t000.5`–`t003.5`) |
| B8 | closes sem "caixa" | passa | sem janela e sem desfoque: tela inteira no celular (decisão do dono) |
| B9 | maiúscula do texto citado | calculada pelo enquadre (captura × k) | parágrafo do plano 4 ≈ 31 px; "Você está em dia" ≈ 36 px; "Preço de sócio liberado" ≈ 34 px e "R$ 120,00" ≈ 40 px; "R$ 1.228,50" ≈ 36 px no painel e ≈ 60 px depois do empurrão |
| B10 | gesto da marca nos cortes | novo | placa azul atravessa os cortes 4→5, 5→6, 7→8 (`t019.5`) |
| B11 | fechamento | novo | "VOCÊ SÓ PAGA / QUANDO ESTIVER NO AR." (929, 947) e "LINK NA BIO" (952 → fim) escritos (`t031.5`, `t033.5`); legenda do fechamento oculta |

Não mudou: voz (take 2, o take 3 não chegou), copy falada, trilha, batucada, SFX.
