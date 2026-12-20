# Portão visual · Sócios (20/12/2026)

Feito pelos agentes 9, 10 e 11 (celular, luz, motion) sobre a direção de arte `../02-direcao-de-arte.md` e a copy v3
aprovada (`../03-copy.md`). **A peça ainda não tem voz:** todos os tempos são provisórios (`src/composicoes/socios/tempos.ts`)
e serão refeitos pelo `tempos.json` do take (V1).

Composição: `Socios` (pasta "Socios" no Studio), 1080×1920, 30 fps, 1035 quadros (34,5 s provisórios).
Código em `studio/src/composicoes/socios/`, a legenda nova em `studio/src/biblioteca/LegendaPalavra.tsx` e a
arquibancada em `studio/src/biblioteca/ArquibancadaTorcida.tsx`.

**2ª rodada (revisão do diretor):** o plano 2 lia como cadeira de cinema. A placa virou cartão erguido por torcedor
(mosaico de bandeirão) sobre uma arquibancada de concreto de verdade; o plano 11 virou bandeirão em faixas; o plano 10
ganhou contraste atrás da legenda. Planos 2, 10, 11, os `-zona` e a prévia foram refeitos. Os planos 9 e 12 são os
mesmos da 1ª rodada (conferido: diferença zero pixel a pixel).

## Arquivos

Cada PNG tem a versão `-zona` com a zona essencial do `src/formatos.json` sobreposta (mesmo filtro do
`scripts/evidencias.mjs`, verde-limão fora da paleta de propósito).

| Arquivo | Quadro (s) | O que mostra | Herói |
|---|---|---|---|
| `plano-02-placas-acendendo.png` | 113 (3,77 s) | A arquibancada de concreto (degraus, corredores com corrimão, mureta entre os dois anéis) com um cartão erguido por torcedor, todos de costas (`#20242D`). Refletor de cima, névoa. Na pergunta "E quantos são sócios?", a luz da casa cai à metade e os sócios de hoje (~3% das placas) acendem em azul, uma a uma, de dentro, sem virar. Legenda: "sócios?" em amarelo. | as placas azuis acesas |
| `plano-09-8-a-10.png` | 700 (23,3 s) | "8 A / 10%" em Archivo Black amarelo, sozinho no escuro, sem legenda. | o número |
| `plano-10-onda-amarela.png` | 796 (26,5 s) | A maré amarela subindo a arquibancada (os cartões viram de baixo para cima). Os sócios azuis continuam acesos. Vinheta baixa na faixa da legenda. Legenda: "agora é **receita**". | a frente da onda amarela |
| `plano-11-arquibancada-acesa.png` | 848 (28,3 s) | Extra (a direção pedia o 11 como styleframe): a arquibancada toda acesa formando um **bandeirão em faixas diagonais** azul e amarelo, que atravessa os dois anéis. É o "mais sócios" velado: a torcida inteira vira um mosaico só. | a arquibancada acesa |
| `plano-12-fechamento.png` | 985 (32,8 s) | Logo (grade 2×2 + "SOMOS ORGANIZADA") e "CADASTRE SUA **TORCIDA**" numa linha. Legenda da garantia: "quando estiver". | o logo |
| `previa-assinatura-a.mp4` | 92–201 (3,07–6,70 s) | Prévia sem áudio, 3,67 s, H.264 1080×1920 (abre no iPhone). Mostra as placas acendendo, depois a **assinatura A**: 4 placas grandes viram em rotateX, de baixo para cima, para o plano 3. | — |

O verso da 1ª assinatura é o **espaço reservado** do plano 3, escuro e com um texto de rascunho, porque as telas reais
estão sendo gravadas pelo agente 8 (H7). Por isso a segunda metade da virada aparece quase preta na prévia. Com o
celular no plano 3, o verso terá o herói.

## Medidas (no PNG final, 1080×1920)

Brilho = luminância média Rec.709 (0–255). Referência: o fundo `#070A12` mede ≈ 9,9.

| Plano | Herói | Brilho do fundo | Texto |
|---|---|---|---|
| 2 | ~17 cartões azuis (3% das placas), de ~20 a 85 px de largura (perspectiva), 1,2% da área. Brilho médio do cartão aceso: 80. | 21,4 (sem os cartões azuis nem a legenda); quadro inteiro: 22,7. A borda dos degraus chega a ~48 (p95 na frente), o resto fica em ~14 | legenda: borda esquerda do glifo em x = 123 (caixa em x = 120), topo do glifo em y = 1100 (caixa em 1090), Archivo 800 a 76 px |
| 9 | "8 A 10%": caixa-alta de **213 px** nas duas linhas (300 px de corpo, razão 0,71), bloco x 133–775 e y 669–1139 (642 px de largura, 59% do quadro). Dentro da zona: a 2ª linha, abaixo de y 840, termina em x = 775 (limite 780). | 10,1 | sem legenda (frase de impacto) |
| 10 | a onda amarela acima da legenda (y ≈ 450–1000), 10,7% do quadro em amarelo saturado. | quadro inteiro: 42,5 | **atrás da legenda: 21,8** (pixels de fundo na faixa y 1090–1180 do texto); ao lado do texto (x 680–960, y 1050–1200): média 22,3, máximo 28,5. Meta ≤ 60 |
| 11 | o bandeirão: faixas diagonais de ~5 fileiras, 16,7% do quadro em amarelo saturado | quadro inteiro: 62,3 | — |
| 12 | quadrado do logo 72 px (grade de 160 px), x 120–280 | 19,1 | "SOMOS": caixa-alta 59 px; nome até x = 937; CTA "CADASTRE SUA TORCIDA": caixa-alta ≈ 44 px (62 px × 0,71; o limiar da medida dá 43), x 123–958, y 780–822; legenda x 123–673, y 1100–1168 |

- **Determinismo:** o mesmo quadro renderizado 2 vezes dá o mesmo MD5, inclusive no meio das viradas (1ª rodada: 113, 145 e 866;
  2ª rodada, com a arquibancada nova: 113 e 848).
  Nada usa `Math.random`, relógio ou `useFrame`. As placas, a ordem das viradas e o atraso entre as 4 placas da
  assinatura saem de `random('<semente>')`.
- **Assinatura A, medida:** 14 quadros por placa. Atraso de 2 a 3 quadros entre placas, pela semente: 2+2+2 na 1ª e
  2+3+2 na 2ª, então a 1ª dura 20 quadros (0,67 s). Ordem: baixo-esq., baixo-dir., cima-esq., cima-dir. Giro de 180°
  em rotateX com a parte de baixo vindo para a frente e subindo. Curva de saída quadrática, sem quique.
  A placa passa dos 90° no 4º quadro e chega devagar nos outros 10.
- **Render na nuvem (swangle):** still 3D ≈ 4–6 s. A prévia (110 quadros, 4 abas) levou 31 s.

## Conferência contra a jurisprudência e a §4 da `somos-direcao-reels`

| Regra | Situação |
|---|---|
| H1, um herói | Cumprida nos 5 stills. No plano 2, a luz da casa cai justamente para isso: com a casa acesa, os cartões apagados competiam com os azuis. |
| H2, fundo quieto | Não há plano de produto nos stills. Nos de capítulo, o 9 tem o fundo no token (10,1). |
| H4, sem rótulo | Nenhum nome, logo ou slogan antes da 2ª assinatura (quadro 856). As cores do logo nascem no verso das placas, e o nome entra no quadro 899. O texto "[rascunho] PLANO n…" dos espaços reservados é de trabalho e sai na montagem. |
| H5, legenda | Sem caixa, 1 a 3 palavras, x = 120 e topo em y = 1090 fixos, Archivo 800 a 76 px, só branco + amarelo. Tempos provisórios, repartidos pelo tamanho das palavras. |
| Zona segura | Todo texto dentro dela (ver os `-zona`). |
| Névoa | Só nos planos 1–2. |
| Verde | Nenhum. |
| Q2: "poderia ser de outra marca?" | A arquibancada que acende, a placa que vira e o amarelo do caixa só fazem sentido aqui. O bandeirão do plano 11 agora é coisa de torcida organizada. |

## Decisões tomadas aqui (a aprovar)

1. **A luz da casa cai na pergunta "E quantos são sócios?"**: chave, recorte, refletor e névoa vão a 50% em 1 s, e só
   os sócios brilham. Não estava na direção. Entrou porque, com a casa acesa, as placas apagadas competiam com as azuis
   (H1).
2. **Onda amarela = maré inteira** (todas as placas que não são sócios). Na primeira versão eram 46% aleatórias: virou
   ruído de pixel e a frente da onda não se lia.
3. *(Trocada na 2ª rodada pela decisão 9.)* **Plano 11: o azul se espalha a partir dos sócios de hoje**, em manchas
   que crescem de cada placa azul do gancho. É a forma de mostrar "mais sócios" sem a voz dizer.
4. **Curva da assinatura:** saída quadrática em vez da `ENTRADA` da marca. Com a `ENTRADA`, a placa passava dos 90° no
   2º quadro e o giro não se lia na folha de contato. A borda da placa pega a luz enquanto gira, numa linha fina de 2 px.
5. **"8 A 10%" em duas linhas.** Numa linha só, com caixa-alta de 213 px, o número teria ~1150 px de largura e não
   cabe no quadro.
6. **CTA com "TORCIDA" em amarelo**, seguindo o destaque da copy ("Cadastre sua **torcida**"). Todo o fechamento fica no
   mesmo eixo da legenda, x = 120.
7. **`Arquibancada3D` ganhou o modo `acende`** (a cor sobe de dentro, sem virar e sem clarão) e a prop `rugosidade`.
   Os dois são opcionais e o padrão é o comportamento antigo, então a `Apresentacao` não muda.
8. **Arquibancada nova (`ArquibancadaTorcida`, 2ª rodada):**
   - Cartão fino em 3:2 retrato (0,38 × 0,56 m, 1,8 cm de espessura, canto de 2 cm), erguido a 1,45 m do degrau, à
     frente de quem segura, inclinado ~9° para trás.
   - Variação pela semente: altura ±8 cm, giro ±4° em X e Z, ±3° em Y, deslocamento lateral ±5 cm.
   - Degraus: patamar 0,90 m e espelho 0,46 m, concreto escuro (patamar `#262A31`, espelho `#15181E`), 40 colunas ×
     30 fileiras.
   - Dois corredores de escada fora do centro (colunas 9 e 30), sem cartão, com corrimão.
   - Uma passarela com mureta separa o anel de baixo do de cima (fileira 13), com guarda-corpo.
   - Sem gente modelada.
   - Cartão apagado = costas em concreto-azul `#20242D`. Aceso = face `#2E6BFF` com emissão própria (0,45 no gancho, 0,22
     depois) e halo leve só no gancho.
   - A câmera subindo, o refletor de cima, a luz da casa caindo à metade e a névoa só no gancho continuam iguais.
9. **Plano 11 = bandeirão em faixas diagonais** (cada faixa tem ~5 fileiras de altura e ~8 colunas de largura), no
   lugar das manchas. A virada para o bandeirão corre de baixo para cima em 24 quadros, logo depois da maré.
10. **Plano 10: vinheta baixa mais forte e mais alta.** Vai de 0 em y ≈ 860 a 90% em y ≈ 1030 e fica em 90–92% até
    y ≈ 1230 (a faixa da legenda). A onda continua lendo acima da legenda. A vinheta some antes da 2ª assinatura, como
    antes.

## O que ficou fraco (honesto)

- **A prévia só prova a metade da frente da assinatura.** O verso é o espaço reservado escuro: a placa vira para o
  preto. A virada só vai ser julgada de verdade com o plano 3 gravado.
- **Arquibancada (2ª rodada), conferida com a pergunta "um diretor de torcida reconhece a arquibancada dele?":**
  - Sim no plano 2: degrau, corredor de escada e mureta leem, e os cartões são erguidos acima do degrau, tortos cada um a
    seu modo.
  - Pontos fracos:
    - Os cartões são todos do mesmo tamanho e a fileira da frente fica grande (mosaico visto de dentro, não de longe).
    - No anel de cima, longe, alguns cartões azuis parcialmente encobertos lembram bandeirinhas.
    - Sem gente, o mosaico flutua: é a regra (nada de pessoa modelada), mas pede a voz e o som da torcida para completar.
- **Plano 11:** em tamanho de celular as faixas diagonais leem como bandeirão. No PNG inteiro, a perspectiva quebra a
  diagonal no anel de cima, que lê mais como xadrez. Se a mesa quiser mais limpeza: faixas horizontais por fileira
  (leem iguais nos dois anéis) ou faixas mais largas.
- **Plano 10:** a vinheta escurece também a metade de baixo da onda. A maré lê na metade de cima do quadro, e a frente
  da onda passa atrás da legenda já escurecida.
- **"sócios?" em amarelo:** a copy aprovada destaca a palavra, mas a regra da marca guarda o amarelo para "o que é da
  torcida e entra". O dono decide.
- **Plano 9 sem legenda:** "…no caixa da torcida" fica só na voz, porque frase de impacto e legenda nunca dividem o
  quadro. A mesa decide se precisa.
- **Fechamento apertado na largura:** o CTA termina em x = 958 e o limite da zona é 960. Nome e grade são do tamanho
  máximo que cabe lado a lado (a direção pede "ao lado").
- **Sem profundidade de campo nem motion blur:** o `postprocessing` não foi aprovado. As fileiras da frente ficam tão
  nítidas quanto as do meio.
- **Escuro no H.264:** reduzido, o MP4 mostrou leve mancha de croma no verso preto das placas. O PNG é limpo. Conferir
  na recompressão do Instagram.
- **Mac × nuvem:** os stills saíram do WebGL por software (swangle). Conferir um still 3D no Mac (angle) antes de
  confiar na luz.

## O que falta

1. **Voz (V1):** take do dono → `tempos.json` → refazer `tempos.ts`, a legenda pelo `legenda.json` (precisão de ±2
   quadros por palavra) e os cortes.
2. **Planos 3–8 com as gravações reais** do agente 8 (`somos-celular-e-telas`), incluindo o verso da 1ª assinatura.
3. **Aprovar no celular:** a legenda à esquerda (pendência 3 da direção), a assinatura A (pendência 1) e a luz que cai
   no plano 2.
4. **Som:** clique das placas acendendo (plano 2), giro das placas (assinaturas) e a batucada.
5. **fx-gate e folha de contato completa** depois da montagem (`node scripts/evidencias.mjs`), e depois a mesa (meta 9,5).

## Refazer

```bash
cd studio
npx tsc --noEmit
npx remotion still Socios campanhas/2026-12-20-socios/portao-visual/plano-02-placas-acendendo.png --frame=113
#   09: --frame=700 · 10: --frame=796 · 11: --frame=848 · 12: --frame=985
npx remotion render Socios campanhas/2026-12-20-socios/portao-visual/previa-assinatura-a.mp4 --frames=92-201 --muted --concurrency=4
```
