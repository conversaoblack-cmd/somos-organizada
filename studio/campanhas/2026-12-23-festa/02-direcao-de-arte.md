# Direção de arte · Festa (2026-12-23) · v1, REPROVADA pelo dono em 23/12/2026

Feita sobre a copy v10 aprovada pelo dono e o take 1 da voz (`audio/festa/take/take-1-lucas-z.mp3`). Lei: `docs/jurisprudencia-do-dono.md`.
**Reprovada:** "Tudo muito ridículo. Tem que pegar imagens reais, comprovantes reais." Vale a H8. Os tempos da voz continuam valendo.

## A imagem em uma frase

**A festa é a luz que vaza pela porta, e quem assiste está do lado de fora com os comprovantes na mão.**

A câmera É a diretoria. No gancho ela está parada na calçada fria e os comprovantes tapam a fresta. Na virada, a mesma porta, do mesmo
ponto, abre inteira e a câmera entra. Ninguém precisa explicar "sai da porta": quem assiste sai.

**Só desta peça (Q2):** a porta que abre e fecha a história; o som da festa abafado pela porta até a virada; a luz do Pix confirmado com o
mesmo dourado da festa.

## Direção em 5 linhas

- **Produto:** comprar o ingresso, o Pix confirmado, o QR, o leitor na mão de quem foi escalado. Tela real de cada passo (H7).
- **Caráter:** perder a própria festa por trabalho. Sem drama, sem culpa, sem insinuar golpe nem desvio.
- **Mundo:** a porta da sede à noite. Fora: azul frio e quieto. Dentro: dourado, varal de lâmpadas, bandeirinhas, bandeira, gente em contraluz.
- **Momentos:** porta no gancho e na objeção (1–2), produto no meio (3–5), porta na virada (6), marca no fim (7–8).
- **Som é metade da ideia:** batucada abafada (grave, atrás da porta) do quadro 0 até a virada; na virada ela abre junto com a porta.

## Luz e cor

| Uso | Cor | Regra |
|---|---|---|
| Fora | `#070A12` + luz `#8DB0FF` | calmo, quase parado |
| Dentro | `#FFC569` | é a recompensa: só aparece inteira na virada; no gancho, só pela fresta |
| Comprovante | papel `#F4F6FB` na luz fria | genérico: sem banco, sem aplicativo de terceiro |
| Destaque de texto | "perde" branco; `sistema` azul; `sai da porta` e o fechamento amarelos `#FFCC00` | uma palavra por frase |

Nunca: verde como cor da marca, luz de balada (magenta, estrobo), bebida, fumaça, sinalizador, rosto, capuz, tumulto, fila.

## Planos, no tempo da voz

Tempos do take medidos pelos silêncios reais. A voz não muda de velocidade (V1); entram só silêncios: +0,3 s depois da objeção, +0,2 s antes
da portaria, +0,5 s antes da virada, +0,7 s depois dela (a festa respira) e 1,0 s no fim. **Total ≈ 29,4 s.**

| # | Vídeo (s) | Fala | Herói (um só) | Movimento | Tela real |
|---|---|---|---|---|---|
| 1 | 0,0–4,7 | Sua diretoria **perde** a festa da torcida conferindo comprovante na porta. | a fresta | quadro 0 já com a porta e 1 comprovante; os outros 3 chegam em "conferindo", "comprovante" e "porta" e tapam a luz | — |
| 2 | 4,7–8,4 | Lista no grupo **não confere** o Pix. | o comprovante da frente | a câmera baixa até ele; a festa vira só um fio de luz | — |
| 3 | 8,4–12,9 | Agora o **sistema** vende, confere o Pix e libera o ingresso. | o celular | o comprovante vira o vidro do celular (mesmo retângulo); compra → Pix confirmado → ingresso com QR | compra do ingresso, "Pagamento confirmado!", ingresso |
| 4 | 12,9–16,1 | Você **escala** alguém pra ler o QR na porta. | o leitor | o QR do ingresso entra no leitor; antes, o convite da portaria | Portaria (convite) → leitor |
| 5 | 16,1–18,4 | Cada ingresso entra **uma vez só**. | o resultado da leitura | mesmo celular: Liberado → segunda leitura → "Já utilizado" | leitor |
| 6 | 18,4–22,7 | Sua diretoria **sai da porta** e curte a festa. | a porta | o celular sai para baixo; a porta do gancho abre em "sai"; a câmera atravessa em "curte" | — |
| 7 | 22,7–25,9 | Cadastre sua **torcida** antes da próxima festa. | a marca | a luz dourada fecha no preto da marca e o logo fica | — |
| 8 | 25,9–29,4 | Você só paga quando a torcida estiver **no ar**. | botão "Link na bio" | parado | — |

A virada não nasce da tela "Liberado" (condição da copy): entre as duas há corte e 0,5 s de silêncio.

## Costuras

1→2 mesma câmera, desce · 2→3 comprovante vira celular (a troca que a copy conta) · 3→4→5 mesmo celular, só a página muda · 5→6 corte seco no
silêncio, com a batucada abafada de volta · 6→7 a luz da festa vira o fundo do fechamento. Um único corte seco na peça.

## Portão visual

1. Styleframes no código: `FestaPortaGancho` e `FestaPortaVirada` (`src/composicoes/festa/PortaFesta.tsx`).
2. Falta: gravar as telas, o quadro "comprovante vira celular" e a prévia de 3 a 4 s da porta abrindo com o som.
3. Mesa visual com todos os critérios ≥ 9, depois o dono.

## Pontos fracos conhecidos

- **Pessoas:** silhueta desenhada em código. Funciona pela fresta; com a porta aberta ainda parece recorte. Saídas: modelos de biblioteca só
  como sombra (Rocketbox, MIT; depende do dono) ou a câmera subir para as luzes e a bandeira.
- **Comprovantes:** 4 papéis ocupam metade do quadro; no quadro 0 só pode haver 1, senão somem a porta e a frase.

---

# Direção v3: filmagem real, APROVADA pelo dono (23/12/2026)

O dono escolheu "Usar banco de vídeos", aprovou a direção na prévia 1 e pediu: sem lâmpadas, homem de costas num portão na abertura
(sem rosto), mais efeitos sonoros e telas do sistema em movimento. Composição: `src/composicoes/festa/Festa.tsx` (id `Festa`).

**Ideia:** a festa está acesa do outro lado da porta. Ela se vê desfocada e se ouve abafada até a diretoria sair da porta; aí imagem e som abrem.

| Tempo (s) | Voz | Imagem | Som |
|---|---|---|---|
| 0–3,1 | Sua diretoria sempre perde a festa da torcida. | homem de costas no vão da entrada, festa quente e desfocada atrás | portão bate; bateria abafada |
| 3,1–3,95 | Fica na porta, | a mesma tomada, sem corte, a câmera chega perto | |
| 3,95–6,9 | conferindo lista do grupo e comprovante. | mão rolando a conversa do grupo: lista da festa → comprovantes (anexo fechado) | dedo na tela, a conversa rola |
| 6,9–11,8 | Agora o sistema vende, confere o Pix e libera | tela real numa janela só: copia o Pix (aviso real) → Pagamento confirmado → ingresso com QR | virada, toque, confirmação |
| 11,8–12,7 | Você escala alguém | janela real "Convidar porteiro" sobe | página |
| 12,7–14,8 | pra ler o QR na porta. | o leitor empurra o convite → o QR entra na mira → LIBERADO | bipe de liberado |
| 14,8–17,6 | Cada ingresso entra uma vez só. | o verde sai por cima, o mesmo QR volta → JÁ UTILIZADO, balança em recusa | zumbido de recusa |
| 17,6–19,2 | Sua diretoria sai da porta | a MESMA porta do gancho, sem ninguém preso nela; a câmera atravessa | portão, ar que sobe |
| 19,2–21,5 | e curte a festa. | público de braços para cima, a mesma luz dourada | **impacto, a bateria abre inteira** |
| 21,5–28,2 | Cadastre… / Você só paga… | o show escurecido; marca e botão "Link na bio" | bateria baixa; batida final |

**Comprovante:** não haverá comprovante aberto (decisão do dono: nenhum dado de recebedor, nem parcial). Não montamos comprovante.

**Depois da rodada 1 da mesa (23/12):** frase sempre em y 290, corpo 88, inteira na tela e acendendo com a voz; festa com uma luz só (âmbar);
sistema numa janela única, do Pix à recusa; festa da demonstração marcada para o dia da gravação (19:00) e portaria lida às 18:03.

**Depois da rodada 2 (23/12):** a virada é uma tomada só (17,6–21,5 s), da porta para dentro da festa; o convite termina com o toque em
"Enviar convite" (12,5 s) e LIBERADO cai em "porta" (13,95 s); frase no corpo 78, palavras à espera da voz a 45% (62% no gancho); no
fecho, a festa encolhe e vira o quadrado amarelo da marca. A mão no celular é outra, à noite, com luz âmbar.

**Depois da rodada 3 (23/12):** luz âmbar sem mudar de matiz (o clarão saía verde-oliva); os dois batentes aparecem no vão; a mão no
celular fica em contraluz numa grade, com a festa atrás; o convite e o leitor são dois celulares (sai um, entra o outro); frase da portaria em
duas linhas e janela mais alta (o toque sai da faixa do Reels); LIBERADO fica 1,1 s; a festa vira a marca no respiro antes de "Cadastre"
(21,07 s), que já nasce no escuro; a câmera deriva para a esquerda e tira do quadro uma mão que lembrava gesto ofensivo.

**Depois da rodada 4 (23/12):** na travessia o público fica logo atrás da porta (não lê como telão), o piso escurece na soleira e a mão que lembrava
gesto ofensivo fica fora do quadro desde o primeiro quadro (na versão anterior ainda aparecia por ~1 s); a câmera acompanha o celular da mão, inteiro e com a tela acesa; o
fundo das telas é a própria porta, sem o homem, desfocada; o convite mostra o envio e o aviso reais; no leitor, o QR chega na tela de outro
celular, torto e fora de foco, e assenta; a festa clareia antes de virar o amarelo da marca.

**Depois da rodada 5 (23/12):** filmagem da festa trocada. Pela porta e no fecho se vê uma bandeira lisa balançando em contraluz; na virada, o público
está de costas em contraluz e uma mão aberta sobe quando a câmera entra e a música abre. No leitor, o celular de quem chega mostra o print real do ingresso; "Convite enviado" fica
mais tempo; a tela do celular da mão responde a cada toque; o fundo das telas é a própria porta, desfocada; as telas foram regravadas com a festa em 20 de março.

**Depois da rodada 6 (23/12):** a câmera entra na mesma festa que se via pela porta: palco e bandeira ao fundo, fora de foco, e o público de costas,
nítido, na frente; a bandeira abre no impacto da música. Pretos limpos, sem tarja no vão. No leitor, o ingresso se lê como outro celular e o QR
reconhecido ganha o contorno tracejado do produto. O fundo do fecho é marrom quente, sem oliva.

**Depois da rodada 7 (23/12):** na virada, uma só mão erguida, sempre aberta; a sombra atrás da frase se dissolve na luz da festa, sem linha; a bandeira
aparece maior. O ingresso fica parado mais tempo e o toque em "Enviar convite" vem depois de a voz começar "Você escala".

**Depois da prévia 11 (23/12), com o que existe em banco livre:** a mão agora rola a conversa do grupo, com a lista da festa e os comprovantes que a
voz cita. Decisão do dono: **nenhum dado de recebedor aparece, nem parcial**; por isso o comprovante é só o anexo fechado na conversa (inventada, nomes
fictícios). Bandeirões reais, em silhueta, aparecem pela porta, no gancho e na virada, em duas distâncias. O refletor do palco fica meio escondido
pela bandeira de trás: a luz tem origem, corta nas bandeiras, contorna os cabelos e cai do dourado ao laranja fundo. O Pix entra já no valor, com
botão e aviso mais altos; "Pagamento confirmado!" passa de 40 px.

**Depois da rodada 8 (24/12):** a festa abre mais clara no impacto e a luz tem origem visível à direita; o contorno de luz só aparece do lado de onde ela
vem. Gente em contraluz é opaca (nem mastro nem céu aparecem por dentro de cabelo e mão), a roupa clara do homem da frente vira silhueta e os
bandeirões têm beira lisa, balanço maior e ficam atrás da frase. Na chegada, o público está mais baixo e o piso o alcança: lê como porta, não como
telão. A conversa do grupo rola nas duas puxadas do polegar e tem cinzas e letra neutros, para não parecer tela nossa. No Pix, a janela se
fecha no "Pagamento confirmado!" antes de o ingresso subir. Saíram 0,3 s de silêncio antes de "Sua diretoria sai da porta"; a voz não foi acelerada.

**Depois da rodada 9 (24/12):** os bandeirões ficaram inteiros: a filmagem original cortava a barra do pano e o pé do mastro; agora o pano fecha em curva e a
haste é lisa e nasce no meio do público. Na porta, a festa está mais longe (nenhuma cabeça de lá é maior que a do homem) e a câmera dá um passo para
cima dele em "Fica na porta". Na virada, a câmera pula com a bateria depois do impacto, o céu escurece nas bordas e a luz fica junto do refletor; quem está
na frente é silhueta inteira. O convite sobe antes do toque e, enviado, mostra só o título e o aviso reais. A festa fecha primeiro na largura, passa por
laranja e só então vira o amarelo da marca, sem tom esverdeado.

**Depois da rodada 10 (24/12):** na volta à porta o público aparece pequeno, com várias cabeças no vão, e cresce junto com a câmera: a mesma festa que se via
do gancho. A sombra atrás da frase cai em curva, sem linha no céu, e o pano dos bandeirões corta a luz do refletor. Atrás do pescoço do homem na porta só há luz.
A folha "Convidar porteiro" fica inteira e parada até o toque, que cai na palavra "escala"; "Convite enviado" ocupa a janela com o aviso real por cima. O fundo
das telas deixa ver a porta. No fecho, a festa clareia em laranja, com as silhuetas ainda legíveis, e vira o amarelo da marca.

**Depois da rodada 11 (24/12):** a bandeira do gancho fica longe do homem (ele está fora da festa); na volta à porta as hastes nascem no público; dentro da festa o quadro
é mais aberto e a treliça do palco ainda se lê no alto, para ser noite de show e não pôr do sol; o fundo das telas é a porta acesa, reconhecível nas laterais; "Convite
enviado" é o print real inteiro, sem rearrumar; o ingresso apaga enquanto a folha do convite sobe.
