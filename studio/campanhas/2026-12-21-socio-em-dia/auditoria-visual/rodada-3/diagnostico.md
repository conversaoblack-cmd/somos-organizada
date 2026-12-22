# Sócio em dia · portão visual · ABAIXO DA META (22/12/2026)

Três rodadas da mesa visual (6 cadeiras cegas, rubrica `auditoria/criterios-visual.json`, mínimo 9 em todo critério).
O limite de 2 rodadas de correção foi usado. Nenhuma nota foi inflada.

| Critério | r1 | r2 | r3 |
|---|---|---|---|
| direção de arte | 7,75 | 8,13 | 8,43 |
| composição | 7,5 | 7,63 | 8,13 |
| motion | 7,0 | 7,5 | 8,0 |
| 3D | 6,8 | 7,0 | 7,5 |
| animação | 7,33 | 7,83 | 8,43 |
| efeitos | 7,4 | 7,75 | 8,0 |
| tipografia | 8,0 | 8,67 | 8,47 |
| mockups | 7,5 | 8,0 | 8,33 |
| ritmo | 7,67 | 8,0 | 7,97 |
| fidelidade visual | 8,17 | 8,83 | 8,93 |
| técnica | 7,8 | 9,5 | 9,65 |
| **nota** | **7,5 (2 vetos)** | **7,97** | **8,27** |

Nenhum veto desde a r2. Todas as cadeiras: "aprova com condição".

## Por que não chegou a 9: estrutural (não se resolve polindo o render)

1. **O ritmo do bloco 4b depende da voz.** São 8 acontecimentos em ~4 s (toque, Pix, QR, luz, carimbo sai, ATIVO, compra,
   aviso) com tempos provisórios a 2,6 palavras/s. Roteirista e motion: QR ≥ 0,5 s, ATIVO ≥ 0,9 s, e a virada "Quem cobra
   é o sistema." ≥ 2 s (hoje 1,47 s). Só cabe com pausas no take (≈ 0,3 s depois de "Pix," e ≥ 0,6 s depois de
   "sistema."), sem mudar a copy. Sem o take, ritmo fica perto de 8.
2. **O violeta da torcida de demonstração domina 8–19 s.** Marketing, estratégia e torcida: o azul da marca some justo onde
   está a prova (a luz azul atrás do celular não aparece com a tela cheia). Saída: regravar as telas com uma torcida de
   demonstração de cor próxima do azul (o ambiente local precisa subir de novo), ou aceitar o violeta como "a cor da
   torcida do cliente" e tirar a promessa da direção.
3. **3D com acabamento de apresentação (7,5).** Falta profundidade de campo, feixe de refletor e névoa com volume. Exige
   pós-processamento no mundo 3D (biblioteca nova no estúdio), não só ajuste de valor.

## Execução (o render resolve; cada item com quadro e valor nos pareceres r3)

- Título do e-mail cortado pelo céu no macro (276–304): parar a descida ~120 px antes.
- Faixas brancas verticais na borda direita da carteirinha: estão no PRÓPRIO print. Conferir num iPhone real se é do
  produto (→ `docs/dividas-do-produto.md`) ou da captura (→ regravar com GPU).
- Luz do QR: com a forma e o azul da placa, borda nítida, e o carimbo descolando quando o anel passa por ele.
- "Pagamento confirmado!" real (`pix-pagamento-confirmado.png`) entre o QR e a carteirinha (produto).
- Fim: crista ≤ 1,3×, placa reacesa ~3×, câmera abrindo só até ~5 fileiras (herói ≥ 200 px).
- Frase revelada por linha, não por palavra (linhas tortas enquanto se monta).
- Zoom de cartão inteiro → macro em 4 quadros (308→316, 384→392): ≥ 15 quadros ou já na escala final.
- "Preço de sócio liberado" como herói da volta (estratégia).
