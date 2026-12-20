---
name: somos-legenda-e-voz
description: Narração ElevenLabs, alinhamento e legenda animada das peças de vídeo da Somos Organizada. Use ao escrever o texto falado e a configuração de voz que o dono gera na ElevenLabs (PARA-ELEVENLABS.md), ao importar e alinhar o take, ao montar a legenda palavra por palavra no Remotion e ao mixar voz, trilha e SFX de uma peça do estúdio. Não use para tela, texto ou animação do site e dos painéis do produto.
---

# Somos · legenda e voz

Skill própria do estúdio (`studio/`). Vale para toda peça com narração. As leis vêm de
`docs/jurisprudencia-do-dono.md` e vencem qualquer skill de terceiros (inclusive `remotion-captions`):

- **V1 voz primeiro:** o vídeo é montado no tempo da narração; nunca esticar, desacelerar nem acelerar a voz.
- **V2 voz de narração, não de anúncio:** brasileira, conversa de quem é da diretoria, ≈ 2,2–2,5 palavras/s; o dono gera
  na ElevenLabs com a configuração que o estúdio entrega.
- **V3 música:** percussão de torcida bem-vinda; trilha sem licença a pagar, com prova em `audio/LICENCAS.md`.
- **H5 legenda limpa:** sem caixa, 1 a 3 palavras por vez, grande, sempre no mesmo lugar, uma só cor de destaque, sincronizada
  por palavra (±2 quadros).

Por que esta skill existe: na apresentação de 16/10/2026 o dono reprovou a narração (voz "Excited, Constant and Cheerful",
rápida, que o estúdio desacelerou com rubberband em até 18%) e a legenda (faixa sólida com a frase inteira). Não repita
nenhum dos dois.

Referências desta skill (leia a que o passo pedir): `references/elevenlabs.md` (folha do dono, teste de vozes,
regravação, ritmo), `references/normalizacao-ptbr.md` (texto × legenda), `references/legenda.md` (geometria medida,
tempo, paginação, esboço de código, precisão por palavra), `references/som.md` (ducking, margem, master, SFX, licença).

## 1. Fluxo (voz primeiro)

| # | Passo | Quem | Ferramenta / arquivo |
|---|---|---|---|
| 1 | Roteiro aprovado → `audio/<peca>/narracao.json`: `texto` (o que a voz fala, normalizado) e `legenda` (o que a tela mostra) | estúdio | seção 2 desta skill |
| 2 | Gerar a folha para o dono | estúdio | `node audio/gerar-take.mjs <peca> --texto` → `audio/<peca>/take/PARA-ELEVENLABS.md` |
| 3 | Teste de vozes: 3 frases × 2–3 vozes candidatas, mesmos ajustes; o dono escolhe de ouvido | dono | `references/elevenlabs.md` |
| 4 | Take único da peça inteira (um bloco só, a voz fica igual do começo ao fim) | dono | site da ElevenLabs |
| 5 | Importar o arquivo como veio (sem cortar, sem editar) | estúdio | `node audio/gerar-take.mjs <peca> --manual <arquivo>` |
| 6 | Cortar nas pausas e tirar o tempo das palavras | estúdio | `node audio/alinhar-take.mjs <peca>` (whisper) → `falas.json` |
| 7 | Conferir pela transcrição e pelo ritmo | estúdio | seção 1.2 |
| 8 | Posicionar as falas, gerar `voz.wav`, `legenda.json`, `tempos.json` | estúdio | `node audio/narrar.mjs <peca>` |
| 9 | Montar as cenas **no tempo da fala** (os `frame` das falas definem o corte, não o contrário) | estúdio | composição em `src/composicoes/<peca>/` |
| 10 | Trilha, SFX, ducking e master | estúdio | `montar-trilha.mjs` + `references/som.md` |
| 11 | QC no MP4 final (loudness, true peak, transcrição do mix) | estúdio | `scripts/qc.mjs` + checklist |

### 1.1 Configuração de narração (o que vai no `voz` do `narracao.json` e sai no PARA-ELEVENLABS.md)

- **Modelo:** Eleven Multilingual v2 (estável em texto longo e aceita `<break time="0.8s" />` entre falas). Trocar de
  modelo, de voz ou de ajuste muda o timbre: refaça o teste de 3 frases antes do take inteiro.
- **Voz:** narração masculina (ou feminina, se o dono preferir), 30 a 45 anos, português do Brasil, timbre médio-grave, tom de
  conversa. Voice Library: Language Portuguese, Accent Brazilian, categoria Narrative & Story ou Conversational. Fuja de
  vozes marcadas Excited, Cheerful, Advertisement, Announcer, Energetic. Use voz da Library com ID anotado, não as "Default".
- **Ajustes:** Stability **60%** · Similarity **75%** · Style **0 a 10%** · Speaker boost ligado · Speed **0,95**.
- **Download:** WAV se o plano permitir; senão MP3 44,1 kHz com 128 kbps ou mais.
- **Regravar uma frase só:** mesma voz, modelo e ajustes; gerar 2–3 versões só daquela frase (com a frase anterior junto,
  para a entonação sair encadeada; o estúdio corta) e mandar como `<id-da-fala>.mp3`. O estúdio emenda no silêncio do corte,
  iguala o volume (±1 LU) e roda `alinhar-take` de novo. Passo a passo em `references/elevenlabs.md`.

### 1.2 Conferência do take (antes de montar qualquer cena)

1. **Transcrição:** as falas do whisper batem com o `texto` (ordem e palavras). Palavra trocada que muda o sentido
   (número, "subsede" ouvida como "subsídio", nome da marca) = regravar aquela frase.
2. **Velocidade:** em `falas.json`, toda fala com `velocidade: 1`; `narracao.json` com `velocidade: 1` e nenhuma fala com
   `tempo`. O rubberband do `alinhar-take` existe por causa da peça antiga e é **proibido** pela V1.
3. **Ritmo por fala:** `palavrasFaladas / (duracaoMs / 1000)` em `tempos.json` (o `palavrasPorSegundo` geral do arquivo
   divide pela peça inteira, com as pausas, e sai baixo). Alvo 2,2–2,5.

| Ritmo medido | O que fazer (nunca mexer na velocidade do áudio) |
|---|---|
| 2,2–2,5 palavras/s | segue |
| 2,5–2,6 numa fala isolada | aceitável se o dono ouvir e aprovar |
| > 2,6, ou o take inteiro > 2,5 | dono regenera com Speed 0,90 (a fala ou o take); se persistir, **cortar texto** (menos palavras), nunca acelerar a imagem para "caber" |
| < 2,0 (arrastada) | Speed 1,0 (no máximo 1,05); pausas longas **entre** falas podem ser encurtadas no corte (é edição de silêncio, não de voz) |
| pausa interna > 0,6 s que quebra a frase | regravar a frase; não colar trechos de dentro da palavra |

## 2. Texto para a voz (normalização pt-BR)

O campo `texto` é escrito para o ouvido; o campo `legenda` mantém a grafia normal. Tabela completa em
`references/normalizacao-ptbr.md`. O essencial:

- **Números por extenso:** "8 a 10%" → "de oito a dez por cento"; "R$ 49,90" → "quarenta e nove reais e noventa centavos";
  "2x" → "duas vezes". A legenda mostra "8 a 10%", "R$ 49,90".
- **Siglas:** QR → "quê-érre"; CNPJ → "cê-ene-pê-jota"; "Pix" fica como está (se a voz errar, "píks").
- **Palavras que a voz erra:** "subsede" → "sub-sede" no texto (sem hífen a voz e o whisper ouviram "subsídio").
- **Pontuação é direção:** vírgula = respiro curto; ponto = pausa; frase curta = ênfase. Sem reticências, sem caixa alta para
  ênfase, sem emoji, sem aspas desnecessárias.
- **C2 (pendente):** a frase sobre a torcida ganhar "aproximadamente 8 a 10% de cada transação" só entra no texto depois que
  o dono confirmar a redação (ver `docs/jurisprudencia-do-dono.md`, C2).

## 3. Legenda nova (H5)

Especificação completa, algoritmo de páginas e esboço de código em `references/legenda.md`. Resumo das decisões:

| Item | Regra (quadro 1080×1920; outros formatos: multiplique por `escala(width)` e use a zona do formato) |
|---|---|
| Caixa / fundo | **nenhum** (sem `FaixaTexto`, sem pílula, sem tarja) |
| Palavras por vez | 1 a 3 ("página"); nova página em pontuação, em pausa ≥ 450 ms, na 3ª palavra ou se passar de 24 caracteres |
| Como aparece | palavra por palavra, cada uma no seu tempo de fala; a página é diagramada inteira desde o início (palavras ainda não ditas ficam invisíveis ocupando o lugar: nada pula nem muda de linha) |
| Entrada | 2 quadros antes do início da palavra (0–1 se o tempo vier só do whisper, que já adianta); 3 quadros de opacidade 0→1 e subida de 0,12 em → 0; **sem escala** |
| Saída | a página some quando a próxima entra ou 400 ms depois da última palavra (o que vier antes); corte seco ou 2 quadros |
| Posição | **fixa**, alinhada à **esquerda** na zona inferior do formato: x = 120, largura 660 px (até x = 780, antes do trilho de ícones); topo da 1ª linha em **y = 1090** (= base da zona inferior 1250 − 2 linhas). 1 linha: 1090–1170; 2 linhas: 1090–1250. Centralizar em x = 540 obrigaria 480 px de largura (não cabe "mensalidade" a 76 px) e faria as palavras andarem ao entrar |
| Tipo | Archivo **800**, **76 px** (altura de maiúscula ≈ 52 px, acima do mínimo de 44), entrelinha 1,05, tracking −0,01 em, caixa normal, até 2 linhas que caibam em 660 px (≈ 15 caracteres); palavra única mais larga que 660 px (ex.: "aproximadamente" = 687 px) reduz só aquela página, até 64 px |
| Cor | texto `#F1F4FA`; **uma** palavra-chave por frase em amarelo `#FFCC00` (`**palavra**{amarelo}`); azul e vermelho não entram na legenda |
| Leitura sobre qualquer fundo | sombra suave em camadas (`0 2px 4px` e `0 0 14px` na cor do fundo `#070A12`), nunca contorno duro nem caixa |
| Pontuação | sem vírgula e ponto final; mantém "?" e "%" |
| Número | uma unidade que não quebra ("8 a 10%", "R$ 49,90"): entra no início de "oito" e fica até o fim de "cento" |
| Leitura | ≤ 17 caracteres/s por página e no mínimo 0,5 s na tela; acima disso, junte com a vizinha |
| Fala sem legenda | `legenda: ""` quando a cena já escreve a frase em tipo grande (H1: um sistema de texto por cena) |
| Gancho | página que começa nos 3 primeiros quadros entra cheia, sem animação |

**Implementar com `remotion-captions`:** converter `legenda.json` (palavras com `startMs`/`endMs` reais) em `Caption[]`
com espaço inicial em cada palavra e `pageBreakAfter` nas quebras acima; paginar com `createTikTokStyleCaptions`
(`combineTokensWithinMilliseconds` alto, `breakOnSilenceAfterMilliseconds: 450`); converter ms em quadros com `Math.round`
uma vez, em `useMemo`; desenhar pelo `useCurrentFrame()`; medir palavra larga com `measureText` (`@remotion/layout-utils`, a instalar na 4.0.535). Função pura, sem relógio, sem `Math.random`, sem estado: o
mesmo quadro sai igual em qualquer render. Não use o elemento `BasicCaptions` nem array inline (a legenda é gerada por
`narrar.mjs`, nunca editada à mão). Voz e legenda sob o mesmo `<Sequence>` se a peça usar `from` ou `playbackRate`.

**Precisão por palavra (±2 quadros):** hoje o `alinhar-take` usa o whisper só para achar os cortes e reparte as palavras
pelo tamanho dentro do trecho falado. Isso serve para prévia, não para H5. Opções e pendência em `references/legenda.md`.

## 4. Som (V3 e mix)

Números, comandos de medida e regras de SFX em `references/som.md`.

- **Ducking por automação** (`montar-trilha.mjs`, `ducking` no `mix.json`): a trilha abaixa sob cada fala; vãos < 0,7 s
  continuam abaixados (sem "bombear"). **Voz ≥ 8 dB acima da música em toda fala** (medida por fala, não no geral).
- **Master:** −14 LUFS integrado (±1) e true peak ≤ −1 dBTP **medidos no MP4** (`scripts/qc.mjs`): o AAC pode subir os
  picos; se passar, refaça o master com folga (−1,5 dBTP).
- **SFX só em ação real** (toque, leitura do QR, dinheiro entrando, virada de capítulo); nunca em cima da palavra-chave.
- **Licença:** trilha, batucada e SFX com linha em `audio/LICENCAS.md` antes do render de entrega; voz da ElevenLabs só com
  plano de uso comercial (pendente do dono). Cântico ou gravação de torcida real: proibido.
- **Conferência final:** transcrever o mix (não só a voz): toda fala inteligível com a música; número e nome certos.

## 5. Checklist de verificação

Voz
- [ ] `PARA-ELEVENLABS.md` gerado do `narracao.json` atual, com modelo, voz, ajustes, formato e direção de voz.
- [ ] Teste de vozes feito e voz escolhida pelo dono; `voz.id` e ajustes numéricos gravados no `narracao.json`.
- [ ] Take importado com `--manual`, sem edição; `take.json` registra a origem.
- [ ] Transcrição confere com o `texto` (número, sigla, "subsede", marca).
- [ ] Nenhuma fala com `velocidade` ≠ 1 nem `tempo` (V1).
- [ ] Ritmo de cada fala entre 2,2 e 2,5 palavras/s (ou exceção aprovada de ouvido pelo dono).
- [ ] Cenas cortam na pausa antes da palavra; texto de tela entra 2 quadros antes dela.

Legenda
- [ ] Sem caixa, sem faixa, sem pílula em nenhum quadro.
- [ ] Nunca mais de 3 palavras na tela; no máximo 2 linhas, nenhuma passando de x = 780 (9:16).
- [ ] Posição constante (borda esquerda x = 120, topo da 1ª linha em y = 1090 no 9:16) e dentro da zona segura do formato.
- [ ] Só branco e amarelo; no máximo uma palavra amarela por frase.
- [ ] Início de cada palavra-chave conferido contra a forma de onda: legenda entra 0–2 quadros antes da fala.
- [ ] ≤ 17 caracteres/s e ≥ 0,5 s por página.
- [ ] Números inteiros numa página só ("8 a 10%" não quebra).
- [ ] Legenda não cobre o texto importante do produto (H1, H3); onde a tela já escreve a frase, legenda vazia.
- [ ] Render repetido do mesmo quadro sai idêntico (determinismo).

Som
- [ ] Voz ≥ 8 dB acima da música em cada fala.
- [ ] MP4: −14 LUFS ± 1 e true peak ≤ −1 dBTP (`scripts/qc.mjs`).
- [ ] SFX só em ação real; nenhum mascarando palavra.
- [ ] Toda trilha, batucada e SFX com linha em `audio/LICENCAS.md`; plano comercial da ElevenLabs registrado.
- [ ] Transcrição do mix final confere com o roteiro.

## 6. O que depende do dono

1. Escolher a voz no teste de 3 frases e gerar o take (e as regravações de frase).
2. Confirmar o plano da ElevenLabs com uso comercial (`audio/LICENCAS.md` ainda diz "a definir").
3. Confirmar a redação da frase de C2 ("aproximadamente 8 a 10% de cada transação") antes de gravar.
4. Se quiser precisão de alinhamento por API (alinhamento forçado da ElevenLabs), autorizar o uso da chave pelo ambiente
   (nunca colar no chat). Sem isso, o estúdio usa whisper + início real da voz.

## Procedência

Texto próprio do estúdio (20/12/2026), escrito a partir das regras do dono (`docs/jurisprudencia-do-dono.md`), das decisões de
16/10/2026 (`docs/decisoes.md`), do pipeline existente (`audio/*.mjs`, `src/biblioteca/Legenda.tsx`) e da pesquisa
`docs/pesquisa-skills/pesquisa-skills-motion.md`. Fatos curtos aproveitados de repositórios lidos (nada copiado; nenhum
script de terceiros executado):

| Fonte | Commit (data) | Licença | O que veio |
|---|---|---|---|
| github.com/dev-isaacmello/extreme-motion-design | `5ae5883` (14/10/2026) | MIT | limites de leitura (17 car/s, 2 linhas, 0,5 s), ritmo calmo pt-BR, "corte texto, não acelere a voz", normalização com campo falado × escrito, erro médio do whisper (~0,12 s, adianta), AAC subindo picos, aviso sobre vozes Default |
| github.com/heygen-com/hyperframes (`.claude/skills/captions-overlay`) | `9efb869` (20/12/2026) | Apache-2.0 | legenda como camada por cima (não faixa reservada); destaque raro, ≤ 1 por frase |
| github.com/gquthier/autonomous-shortform-facecam-editing | `a1defda` (27/08/2026) | MIT | páginas de 1–3 palavras, quebra em pausa de 0,45 s ou pontuação, número como unidade, monotonia do whisper; 68 px testado em 1080×1920 (com pílula; aqui sem) |
| github.com/liyupi/ai-promo-video-maker | `279ba51` (09/10/2026) | MIT | teste de vozes com 3 frases representativas, "trocar modelo ou ajuste = trocar voz", margem voz ≥ 8 dB por frase, transcrição do mix final |
| github.com/IskakovDamir/apple-motion | `d0a9c10` (29/09/2026) | MIT | texto de tela 2 quadros antes da palavra; corte de imagem na pausa antes dela |
| `remotion-captions` (skill instalada, Remotion 4.0.535) e `@remotion/captions` | ver `.claude/skills/PROCEDENCIA.md` | Remotion License | tipo `Caption`, `createTikTokStyleCaptions` (lido em `node_modules`: quebra só em palavra com espaço inicial; `pageBreakAfter`; `breakOnSilenceAfterMilliseconds`) |

Medida própria: larguras do Archivo 800 em `public/fontes/archivo.woff2` (instância wght 800, fontTools, 20/12/2026):
média 0,514 em por caractere; a 76 px, "uma vez só" ≈ 418 px, "caixa da torcida" ≈ 604 px, "mensalidade" ≈ 483 px,
"aproximadamente" ≈ 687 px. Detalhe em `references/legenda.md`.
