# Som da peça "Sócios"

Saída: `public/audio/socios/final.wav` (48 kHz, 24 bits, estéreo, 1309 quadros = 43,633 s, começa no quadro 0 da composição).
Voz: `public/audio/socios/voz.wav` intocada (V1: nada de tempo, tom ou corte; a voz do mix cai amostra a amostra sobre a
original, com a latência do limitador compensada).

Refazer (determinístico, mesmo arquivo byte a byte):

```
node audio/gerar-sfx.mjs
node audio/gerar-trilha.mjs audio/socios/partitura.json audio/socios/trilha.wav
node audio/montar-batucada.mjs socios
node audio/montar-trilha.mjs socios
```

## Trilha (V3)

- **Gancho:** só a tensão sintetizada do estúdio (`partitura.json`: surdo abafado no 1 e no 3), entrando aos poucos.
- **Bateria:** a gravação CC0 de Felix Blume, mesmo trecho já ouvido na apresentação (39,493 → 83,150 s, 30 compassos 2/4 de
  acento a acento). Ela cai entre o quadro **163** (1º acento) e o **1272** (o acento seguinte vira o golpe final), com razão
  1,1810 (97,38 BPM, só a música). A tensão está na mesma grade.
- **Licença:** `audio/LICENCAS.md` (linha da Blume com "sócios"; linha nova para a tensão e os SFX `clique`, `toque` e `golpe`).

## Arco

| Quadros | Voz | Música (pré-master, LUFS momentâneo) |
|---|---|---|
| 0–150 | gancho | quase silêncio: tensão de −66 subindo a ~−38 |
| 151–172 | vão | 4 placas viram (162–168); **a bateria entra no 163** e abre a −22 |
| 173–960 | virada → ganho | cai para baixo da voz no "Agora"; do 190 em diante fica abafada (passa-baixa de 700 Hz) e baixa, a ~−33 |
| 962–1057 | virada do custo | abre (sem filtro) e sobe até ~−27/−30 |
| 1057–1090 | fim de "receita" → 2ª assinatura | incha a ~−19 no giro das placas e na chegada da marca |
| 1091–1268 | fechamento | cheia e aberta, ~−29 (4 LU acima do meio), ainda 10 dB abaixo da voz |
| 1272 | — | **golpe seco** (surdos + caixa), 4 quadros depois de "no ar." (a voz acaba no 1268); a bateria corta junto |
| 1294–1309 | — | silêncio |

O arco está em `mix.json` → `trilha.automacao`, porque os vãos entre as falas (0,26 a 0,77 s) fazem o ducking juntar tudo
num bloco só. O ducking (−6 dB) segue por cima e solta no vão 1066–1089 e depois da última palavra.

## SFX (só ação real)

| Quadro | SFX | Ação na imagem | Fonte do quadro |
|---|---|---|---|
| 117, 122, 128, 134, 139, 145 | `clique` (−12 a −17 dB) | placas acendendo em azul, uma a uma | `MOMENTO.sociosAcendemDe/Ate` (116–150) |
| 163, 165, 167, 169 | `virada` (−6 a −8) | 1ª assinatura A, as 4 placas | `MOMENTO.assinatura1` 162 + atrasos da semente "assinatura-1" (0/2/4/6) |
| 320 | `toque` (−8) | dedo em "Quero este plano" | `PRODUTO.toque3` |
| 1053, 1055, 1058, 1060 | `virada` (−13, −13, −8, −7) | 2ª assinatura A | `MOMENTO.assinatura2` 1052 + atrasos "assinatura-2" (0/2/5/7); as duas primeiras caem em "-ta" de "receita" (até o 1057) e por isso ficam 6 dB mais baixas |
| 1272 | `golpe` (−8) | acento final | fim da voz |

Sem whoosh e sem SFX em corte seco. O plano 6 não mostra dedo na composição, então não tem toque.

## Medidas (`mix-resultado.json`)

- **Master:** −14,0 LUFS integrado, true peak −1,5 dBTP no WAV, LRA 3,0 LU.
- **Margem voz × música** (integrado por fala; entre parênteses, a pior janela de 400 ms com palavra soando, voz > −23 LUFS):

| Fala | Quadros | Voz | Música | Margem | Pior janela / mediana |
|---|---|---|---|---|---|
| gancho | 0–152 | −18,6 | −36,9 | **18,3 dB** | 12,4 / 20,6 |
| virada | 169–316 | −20,0 | −33,0 | **13,0 dB** | 9,1 / 14,0 |
| adimplência | 333–492 | −18,8 | −33,4 | **14,6 dB** | 9,5 / 14,5 |
| benefícios | 512–739 | −18,3 | −33,1 | **14,8 dB** | 9,7 / 14,8 |
| ganho | 758–970 | −19,2 | −33,6 | **14,4 dB** | 9,6 / 14,8 |
| virada do custo | 977–1066 | −19,0 | −29,0 | **10,0 dB** (9,7 com SFX) | 6,6 / 10,6 |
| fechamento | 1089–1270 | −19,1 | −29,6 | **10,5 dB** | 6,3 / 11,1 |

As piores janelas abaixo de 8 dB caem na ponta de palavra, ao entrar ou sair de pausa ("receita", "torcida"), nunca no
meio de uma. **Transcrição do mix** (whisper small): igual à da voz isolada, palavra por palavra ("8 a 10%" sai em
algarismo).

## Pendências

- **QC no MP4:** medir com `scripts/qc.mjs` depois do render. O AAC pode subir o pico: se passar de −1 dBTP, refaça com
  `"truePeakDbtp": -1.5` no `alvo`.
- **Se o visual mudar** algum quadro de `src/composicoes/socios/tempos.ts` (acender das placas, `assinatura1`,
  `assinatura2`, `toque3`), mude os quadros dos SFX acima no `mix.json` e rode só o `montar-trilha`. Se mudar a
  `assinatura1`, mude também o `deFrame` da `batucada.json` e o início da tensão.
- **Dono:** ouvir o trecho da Blume (sem canto nem grito de puxador; mesma pendência da apresentação) e confirmar o plano
  comercial da ElevenLabs.
