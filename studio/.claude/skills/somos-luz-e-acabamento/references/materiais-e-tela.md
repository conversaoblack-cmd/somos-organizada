# Materiais do celular e das placas, e cor fiel da tela

Complementa a seção 3 do `SKILL.md`. Valores de partida para a noite de estádio; o still decide.

## Ambiente de reflexo do estádio (nosso, sem HDRI)

Metal e vidro só parecem metal e vidro quando refletem alguma coisa. No escuro, sem ambiente, o corpo do celular fica
preto chapado e a borda some (o oposto do H6). Em vez de baixar um HDRI, monte um ambiente pequeno que **conta a marca**:

- caixa grande escura (`#070A12`, `side: BackSide`);
- uma faixa larga branco-frio no alto à frente (o refletor), emissiva ~3;
- uma faixa estreita azul `#2E6BFF` atrás de um lado (o recorte), emissiva ~1,5;
- opcional em capítulo de "entrada de dinheiro": um toque amarelo `#FFCC00` fraco embaixo, ~0,5.

Gere com `PMREMGenerator.fromScene(cenaDoAmbiente, 0.04)` **uma vez** (`useMemo`) e aplique como `scene.environment`
num `useLayoutEffect`; libere no desmonte. O resultado é o mesmo em todo render (é geometria, não relógio). Intensidade
geral do ambiente baixa à noite: `environmentIntensity` 0,35–0,6. O `RoomEnvironment` do three (em `three/addons`) é a
alternativa pronta para testes, mas é cinza de estúdio diurno: não é a nossa luz.

O ambiente reflete, não ilumina a cena inteira: as placas e o fundo continuam escuros. Se a arquibancada clarear ao
ligar o ambiente, abaixe `envMapIntensity` dos materiais dela (ou zere) em vez de baixar o do celular.

## Celular

| Peça | Material | Partida |
|---|---|---|
| Corpo (alumínio/titânio escuro) | `meshStandardMaterial` | cor `#1E222B`, `metalness` 0,9–1, `roughness` 0,3–0,42, `envMapIntensity` 0,8–1,2 |
| Aresta/bisel | o mesmo corpo; o bisel do `ExtrudeGeometry` (≥ 6 segmentos) pega a faixa do refletor | se a aresta cintilar em movimento: `roughness` +0,08 |
| Moldura preta da tela | `meshStandardMaterial` | `#05070C`, `metalness` 0, `roughness` 0,12–0,18 |
| Vidro de cobertura | `meshPhysicalMaterial`, camada fina 0,002 acima da tela | `transparent`, `opacity` 0,06–0,12, `roughness` 0,04–0,08, `clearcoat` 1, `clearcoatRoughness` 0,05, `transmission` 0, `depthWrite` false |
| Tela | `meshBasicMaterial` | textura sRGB, `toneMapped={false}`, cor = brilho ≤ 1 |

Regras:

- **Sem `transmission`** no vidro: abre um passe extra de render (caro no `swangle`) e refrata a tela. O efeito de vidro
  vem do reflexo do ambiente na camada fina.
- **O reflexo do vidro mora num canto vazio da UI** (faixa diagonal da faixa do refletor), nunca cruzando texto ou
  número. Perda de contraste da UI sob o reflexo ≤ ~5%. Em plano onde a leitura é o assunto, o vidro some (`opacity` 0).
- **Luz de borda** (recorte azul por trás + ponto de contraluz perto) é o que separa o aparelho do fundo escuro. Se a
  borda some no fundo, aumente o recorte antes de clarear o fundo.
- Sombra própria não é necessária no espaço vazio; contato com superfície (mão, mesa) pediria sombra suave, a decidir no plano.
- **Acima de ~2× de aproximação a moldura sai** (H6): a câmera "entra" na tela e o plano vira o recorte 2D da gravação
  (`RecorteApp`), sem vidro, sem pós, com texto do app ≥ 40 px no quadro final (H3).

## Cor fiel da tela

O que já funciona no estúdio (`Celular3D.tsx`): textura com `colorSpace = SRGBColorSpace`, material básico sem tone
mapping, multiplicador `brilhoTela` ≤ 1. No Chromium do render (Mac e nuvem) a ida e volta sRGB → linear → sRGB é
exata dentro do arredondamento de 8 bits. A receita da `device-3d-stage` (`NoColorSpace` + shader próprio) resolve um
problema do Safari do iPhone em tempo real; para render no Remotion não é obrigatória, mas também serve.

O que quebra a cor da tela (e está proibido no plano em que ela é lida):

- tone mapping global (renderer ACES com `toneMapped` ligado no material, ou `ToneMapping` no composer);
- bloom com limiar ≤ 1,0 (a UI branca floresce e o texto borra);
- vinheta sobre a tela, grão sobre a tela, grade de cor, DOF que pega parte da tela;
- luz colorida "lavando" a tela (a tela é emissiva; luz de cena não deve aparecer nela: só o reflexo controlado do vidro);
- `brilhoTela` > 1 (estoura o branco e muda o tom do azul do botão).

**Como conferir:** still com o celular de frente (`giro` 0) e só o pós do plano; recorte a região da tela e compare com
a captura original reduzida para o mesmo tamanho. Diferença média por canal ≤ ~2/255 fora do reflexo; o azul do botão
(`#2E6BFF`) e o amarelo (`#FFCC00`) medidos no still com no máximo ±4 por canal. Divergência maior = algum item da lista
acima está ligado.

## Placas da arquibancada

| Item | Partida |
|---|---|
| Placa (cartão plástico) | `meshStandardMaterial`, `roughness` 0,45–0,7, `metalness` 0–0,05, cor vinda da linha do tempo da placa |
| Placa acesa | brilho final ≤ ~0,85 linear: o `#FFCC00` lido no still continua amarelo-ouro, não amarelo-claro |
| Halo atrás da placa | sprite/plano aditivo, `toneMapped={false}`, intensidade 0,1–0,2 (o `intensidadeHalo` 0,16 atual) |
| "Flash" ao acender | ≤ +60% por ≤ 10 quadros (já é o que `Arquibancada3D` faz); nunca em plano de produto |
| Degraus/estrutura | `#0C1018`, `roughness` 0,9; quase invisíveis, só dão profundidade |

Em plano de produto (H2): placas apagadas (`#171A23`/azul muito rebaixado), sem halo, sem virada, sem pisca, fundo
escurecido (`escurecer` 0,4–0,6 no `Palco`) e desfocado. A arquibancada viva volta só em capítulo.

Cintilação típica das placas: bordas finas e chanfros em fileiras distantes fazem moiré a 1080 px. Se a tira de quadros
mostrar, aumente a rugosidade das placas distantes, deixe a névoa de distância engolir as últimas fileiras ou desfoque o fundo.
