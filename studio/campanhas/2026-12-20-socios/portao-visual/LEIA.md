# Portão visual · Sócios (20/12/2026)

Feito pelos agentes 9, 10 e 11 (celular, luz, motion) sobre a direção de arte `../02-direcao-de-arte.md` e a copy v3
aprovada (`../03-copy.md`).

**3ª rodada (voz final + produto):** a peça agora segue a voz real. São 1309 quadros (43,6 s) e os tempos vêm de
`tempos.json`, `falas.json` e `legenda.json` (não editar à mão). O áudio da composição é
`staticFile('audio/socios/final.wav')`, com voz, trilha e SFX. Os planos de produto 3 a 8 foram montados com as
gravações reais e substituem os espaços reservados (`Reservado.tsx` foi apagado). Os stills de capítulo (2, 9, 10, 11 e
12) foram refeitos nos quadros novos.

Composição: `Socios` (pasta "Socios" no Studio), 1080×1920, 30 fps, 1309 quadros. O código fica em
`studio/src/composicoes/socios/`:
- `tempos.ts`: a tabela que dirige tudo;
- `telas.ts`: as gravações e os recortes de cada plano;
- `PlanosProduto.tsx`;
- `MacroTela.tsx`;
- `legenda.ts`.

O celular de marca está em `studio/src/biblioteca/CelularMarca.tsx` (a `Celular3D.tsx` da `Apresentacao` não mudou).

## Linha do tempo (quadros, pela voz)

O corte de cada plano cai no começo da fala dele e dentro de uma pausa medida no `voz.wav`.

| Plano | Início | O que é |
|---|---|---|
| 1 | 0 | arquibancada (gancho) |
| 2 | 97 | "E quantos são sócios?": luz da casa cai, sócios acendem de 116 a 150 |
| 3 | 162 | **1ª assinatura** (placas em 162, 164, 166, 168); o celular frontal sobe até 186; **toque em "Quero este plano" no 320** (a bolinha aparece no 317 e some no 336) |
| 4 | 333 | Z para dentro (sai do 321 no plano 3 e para no 350): "A mensalidade será cobrada automaticamente no cartão." |
| 5 | 426 | corte seco ↑ para a macro "Você está em dia" |
| 6 | 512 | celular girado (12° → 9° até o 552), ingresso "Sou sócio R$ 120 / Público R$ 150". **Sem toque.** |
| 7 | 678 | Z (sai do 666 no plano 6 e para no 690) até "Preço de sócio liberado", parado |
| 8 | 758 | corte seco ↑ para o card "Taxa de serviço (caixa)"; de 790 a 799 empurra até o valor |
| 9 | 830 | o painel escurece e sobe (até o 840); "8 A 10%" entra no 835 (na palavra "oito") |
| 10 | 968 | onda amarela (a partir do 970) |
| 11 | 1032 | arquibancada acesa (bandeirão a partir do 1018); **2ª assinatura no 1066** (placas em 1066, 1068, 1071, 1073) |
| 12 | 1091 | fechamento: o nome entra por volta do 1109 e o CTA no 1137 |

Silêncios medidos no `voz.wav` (quadros): 70–75, 83–99, 150–171, 262–278, 310–335, 484–514, 733–760, 814–833, 967–979,
1064–1091, 1129–1139, 1189–1199, 1256–1309.

## Arquivos

Cada PNG tem a versão `-zona`, com a zona essencial do `src/formatos.json` sobreposta em verde-limão.

| Arquivo | Quadro | O que mostra | Herói |
|---|---|---|---|
| `plano-02-placas-acendendo.png` | 145 | os sócios de hoje acesos em azul na arquibancada de concreto; a luz da casa está a 50% | as placas azuis |
| `plano-03-celular-frontal.png` | 300 | celular de marca de frente, com a tela `socio-planos` (plano mensal) na cor exata | o celular |
| `plano-03b-toque.png` | 322 | o toque em "Quero este plano" e o começo do Z | o botão |
| `plano-04-mensalidade.png` | 400 | macro sem moldura: "A mensalidade será cobrada automaticamente no cartão." | a frase |
| `plano-05-em-dia.png` | 470 | macro da carteirinha: "Você está em dia" | a frase |
| `plano-06-celular-girado.png` | 640 | celular girado, ingresso com "Sou sócio R$ 120 / Público R$ 150" | o celular |
| `plano-07-preco-de-socio.png` | 720 | macro do aviso "Preço de sócio liberado" | o aviso |
| `plano-08-card-caixa.png` | 780 | o card "Taxa de serviço (caixa)" inteiro, sem o cabeçalho com "Fatura" | o card |
| `plano-08b-valor.png` | 815 | o mesmo card empurrado até o valor | o valor |
| `plano-09-8-a-10.png` | 900 | "8 A / 10%" sozinho no escuro | o número |
| `plano-10-onda-amarela.png` | 1000 | a maré amarela subindo a arquibancada | a frente da onda |
| `plano-11-arquibancada-acesa.png` | 1060 | o bandeirão em faixas, logo antes da 2ª assinatura | a arquibancada acesa |
| `plano-12-fechamento.png` | 1230 | logo, "CADASTRE SUA **TORCIDA**" e a legenda da garantia | o logo |
| `previa-planos-3-a-5.mp4` | 300–469 | prévia sem áudio, 170 quadros (5,67 s), H.264 1080×1920: celular → toque → Z até a mensalidade → corte ↑ para "Você está em dia" | — |
| `previa-assinatura-a.mp4` | — | **Desatualizada:** segue a linha do tempo antiga (sem voz, com o verso ainda reservado). Refazer com o comando abaixo, se a mesa quiser. | — |

## Medidas (no PNG final, 1080×1920)

Brilho = luminância média Rec.709 (0–255). Referência: o fundo `#070A12` mede ≈ 9,9.

**Planos de produto:**

| Plano | Recorte (largura visível) | Texto citado (caixa-alta) | Fundo | Quadro inteiro |
|---|---|---|---|---|
| 3 | celular com 719 px de largura e ~1500 de altura (78%); tela de 675 px | — (botão) | 10,6–10,9 (p95 13) | 19,5 |
| 4 | janela de 940 px, 915 visíveis | "A" 43 px ("b" 46); "cobrada automaticamente" de x 215 a 940; linhas em y 474–710 | idem | 15,1 |
| 5 | 888 visíveis | "V" 49 px; "Você está em dia" de x 313 a 873, y 494–546 | idem | 17,2 |
| 6 | celular girado com 780 px | preços lidos na tela, sem macro | idem | 16,3 |
| 7 | 899 visíveis | "P" 42 px; título de x 127 a 763; linha 2 de x 126 a 949, y 533–661 | idem | 17,6 |
| 8 | card de 873 px | "T" 49 px; valor "R$" 63 px | idem | 18,6 |
| 8b | card ampliado | "T" 62 px; valor 79 px | idem | 21,4 |

**Planos de capítulo (quadro inteiro):** 2: 23,4 · 9: 20,9 · 10: 37,8 · 11: 30,9 · 12: 19,3. As medidas de herói e
de legenda da 2ª rodada continuam valendo: o desenho não mudou, só o quadro.

**Conferências:**
- **Zona:** todo texto citado fica em x 120–960 e y < 840. A legenda fica no seu lugar (x 120, topo em y 1090) e não
  cobre o texto citado.
- **Nada proibido na tela:** nenhum e-mail `.test`, "Titulares", "Pagar.me em modo de teste", "Fatura: 7 dias" nem
  quadro segurado visível nos stills.
- **Cor da tela:** no frontal, a diferença contra o `planos-mensal.png` é 0 por canal no fundo e no botão roxo. A tela
  vai como textura NoColorSpace em ShaderMaterial, sem tone mapping. A parte de baixo, sob a vinheta da legenda, é
  escurecida de propósito.
- **Prints contra a gravação:** diferença média ≤ 3,7. PNG de região contra o print: ≤ 1,6.
- **Determinismo:** os quadros 172, 300, 340, 640 e 677, renderizados duas vezes, deram o mesmo MD5.
- **Prévia:** sem quadro preto nem piscada (luma quadro a quadro). Câmera parada de verdade no plano 4: de 349 a 423, a
  diferença entre quadros seguidos é 0 no MP4 decodificado.
- **Ampliação:** só por tamanho (`MacroTela` põe cada PNG na largura final), nunca por `scale`. Para segurar, a nítida
  ou o PNG; para o movimento, a fluida (`telas.ts`).

## Decisões desta rodada (a aprovar)

1. **Celular de marca novo (`CelularMarca`):**
   - contorno com o canto medido do aparelho;
   - corpo grafite metálico;
   - ambiente de estádio próprio (refletor de cima, faixa azul atrás, faixa lateral);
   - vidro de cobertura quase invisível.
   Acima de ~2× não há moldura: os planos 4, 5, 7 e 8 são macros 2D da tela, numa janela com as bordas em degradê.
2. **Z cruzando o corte:** a câmera acelera no fim do plano A e desacelera no começo do plano B. O corte fica dentro do
   movimento e cai na pausa da voz.
3. **Corte seco ↑ (5 e 8):** o plano novo entra subindo 150 px (`ENTRADA`, 8 quadros) e o anterior sai subindo 130 px
   (`SAIDA`, 4 quadros).
4. **Plano 9 sobre o plano 8:** o painel escurece e sobe 90 px, e o "8 A 10%" nasce em cima dele (`NumeroImpacto`
   ganhou `fundo={false}`).
5. **2ª assinatura no 1066** (pedido: no 1060 ou depois). O plano 11 começa no 1032, para "agora é receita" (amarelo)
   não cair sobre o bandeirão amarelo. A vinheta da legenda fica até a legenda sair, inclusive nas faces da frente
   durante a virada.
6. **Legenda pela voz (`legenda.ts`):**
   - lê o `legenda.json`;
   - cola a pontuação solta na palavra anterior;
   - destaca os `**…**` da narração;
   - quebra por fala (`QUEBRAS_LEGENDA`);
   - esconde a legenda sob o número (ganho, da 4ª palavra em diante) e sob o nome no fechamento (3 primeiras palavras).
7. **Plano 7 parado:** a voz não tem respiro de 0,4 s antes de "CPF" ("de" vai de 714 a 719 e "CPF" começa no 719).
   Por isso a câmera chega no 690 e fica parada até o corte.

As decisões 1 a 10 das rodadas anteriores (luz da casa caindo, maré inteira, curva da assinatura, "8 A 10%" em duas
linhas, CTA com "TORCIDA" em amarelo, arquibancada nova, bandeirão em faixas, vinheta do plano 10) continuam valendo.

## O que ficou fraco (honesto)

- **`legenda.json` desalinhada em três pontos** (quem corrige é o alinhador, regerando o arquivo; não editei à mão):
  - **Gancho:** "E" está no 83, mas a palavra começa no 98,6.
  - **Ganho:** "deixa" está no 819, mas a palavra termina por volta do 814. A pausa real vai de 814 a 833,5 e "oito"
    começa por volta do 836,5.
  - **Fechamento:** a voz diz:
    - "Somos Organizada" de 1091 a 1129;
    - "Cadastre sua torcida" de 1139 a 1188;
    - "você só paga…" de 1199 a 1267.

    A legenda põe "Cadastre" no 1091 e "Você" no 1164, de 35 a 48 quadros adiantada. A legenda da garantia sai fora de
    sincronia até o arquivo ser regerado.
- **Palavras cortadas nas bordas em degradê:** "rá" e "n" no plano 4; o mesmo efeito aparece de leve nos planos 5 e 7.
  É a entrada parcial na linha que foi pedida, mas o corte cai no meio de palavra.
- **Janelas em faixa:** as macros têm de 380 a 420 px de altura e não ocupam 60–85% da área útil. O texto ficou grande
  (≥ 42 px de caixa-alta), mas o quadro tem bastante escuro em cima e embaixo.
- **Celular:** o corpo ainda é escuro, com a borda discreta, e não tem a pílula da câmera. Em 780 px lê como aparelho,
  mas não brilha.
- **Vinheta da legenda** sobre a parte de baixo da tela do celular (planos 3 e 6).
- **Plano 9 longo (4,6 s)** e plano 8 curto (2,4 s), encadeados. Quem dita os dois é a voz.
- **Mac × nuvem:** os stills 3D saíram do WebGL por software (swangle). Conferir um still no Mac antes de confiar na luz.
- **Sem profundidade de campo nem motion blur** (`postprocessing` não aprovado).

## O que falta

1. Regerar a `legenda.json` (os três pontos acima) e conferir de novo os stills 2 e 12.
2. Reacertar o `mix.json` pelos quadros da tabela (2ª assinatura no 1066; toque no 320; sem toque no plano 6).
3. Aprovar no celular: macros em faixa, celular de marca e Z cruzando o corte.
4. fx-gate e folha de contato completa (`node scripts/evidencias.mjs`), e depois a mesa.

## Refazer

```bash
cd studio
npx tsc --noEmit
npx remotion still Socios campanhas/2026-12-20-socios/portao-visual/plano-03-celular-frontal.png --frame=300
#   03b: 322 · 04: 400 · 05: 470 · 06: 640 · 07: 720 · 08: 780 · 08b: 815
#   02: 145 · 09: 900 · 10: 1000 · 11: 1060 · 12: 1230
npx remotion render Socios campanhas/2026-12-20-socios/portao-visual/previa-planos-3-a-5.mp4 --frames=300-469 --muted --codec=h264 --concurrency=4
# versão -zona (mesmo filtro do scripts/evidencias.mjs):
ffmpeg -y -i plano-XX.png -vf "drawbox=x=120:y=270:w=840:h=570:color=0xC6FF00@0.9:t=3,drawbox=x=120:y=840:w=660:h=410:color=0xC6FF00@0.9:t=3" plano-XX-zona.png
```
