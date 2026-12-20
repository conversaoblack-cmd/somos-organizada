# Narração na ElevenLabs: o que o estúdio entrega e o que o dono faz

Leis: V1 e V2 (`docs/jurisprudencia-do-dono.md`). Fluxo padrão desde 15/10/2026: **o dono gera no site** com a folha que o
estúdio entrega; a API (`gerar-take.mjs --elevenlabs`) só com chave configurada no ambiente e custo aprovado.

## 1. A folha `PARA-ELEVENLABS.md`

Gerada por `node audio/gerar-take.mjs <peca> --texto` a partir de `audio/<peca>/narracao.json`:
- `voz.modelo` → linha "Modelo";
- `voz.nome` → descrição da voz a procurar;
- `voz.ajustesTexto` → linha "Ajustes" (o que o dono vê nos controles do site);
- `voz.direcao` → seção "Direção de voz" (markdown livre);
- o bloco de texto sai das falas, com `<break time="0.8s" />` entre elas no Multilingual v2 (no v3 o script usa linha em
  branco, porque o v3 não aceita `<break>`).

Nunca escreva a folha à mão: mude o `narracao.json` e gere de novo. A folha da apresentação
(`audio/apresentacao/take/PARA-ELEVENLABS.md`) é o modelo de forma.

### Configuração padrão do estúdio

| Controle | Valor | Por quê |
|---|---|---|
| Modelo | Eleven Multilingual v2 | estável em texto longo, aceita `<break>`; v3 varia mais entre gerações |
| Voz | narração brasileira, 30–45 anos, médio-grave, conversa | V2; a voz reprovada era "Excited, Constant and Cheerful" |
| Stability | 60% | constância do começo ao fim; abaixo de 50% oscila, acima de ~75% fica monótona |
| Similarity | 75% | fiel ao timbre sem realçar ruído da amostra |
| Style | 0–10% | style alto "atua" (cara de anúncio) e gera mais artefato |
| Speaker boost | ligado | presença |
| Speed | 0,95 | sem pressa; trabalhar entre 0,90 e 1,00 |
| Formato | WAV (se o plano der) ou MP3 44,1 kHz ≥ 128 kbps | o estúdio corta e trata; não reencode antes |

No `narracao.json`, além do texto para o dono, grave os números para a API e para o registro:
`"ajustes": {"stability": 0.6, "similarity_boost": 0.75, "style": 0.05, "use_speaker_boost": true, "speed": 0.95}`,
`"id": "<voice_id da Voice Library>"` e o nome da voz como aparece no site.

### Como achar a voz

Voice Library → Language: Portuguese → Accent: Brazilian → categorias Narrative & Story ou Conversational. Leia as
etiquetas: fuja de Excited, Cheerful, Advertisement, Announcer, Energetic, Hype. Prefira amostra falada em português (não
só a descrição). Use voz da Library e anote o ID; não use as vozes "Default" (a extreme-motion-design registra, pela
documentação da ElevenLabs, que expiram em 31/12/2026: conferir na página atual da ElevenLabs).

## 2. Teste de vozes candidatas (antes do take inteiro)

1. Escolha **3 frases representativas** do roteiro: a de abertura, a mais densa de informação e a do dinheiro (taxa / ganho
   da torcida). Ponha as três num bloco, com `<break time="0.8s" />` entre elas.
2. O dono gera o mesmo bloco com **2 ou 3 vozes**, mesmos modelo e ajustes, e baixa como `teste-<nome-da-voz>.mp3`.
3. O estúdio importa, nivela todos a −16 LUFS (comparar no mesmo volume; voz mais alta parece melhor) e mede para cada um:
   ritmo (palavras/s por frase), transcrição (QR, Pix, subsede, número) e se soou brasileiro.
4. Quem decide é o ouvido do dono. Pergunta-guia: "soa como alguém da diretoria explicando para outra diretoria, firme e
   sem sorriso de locutor?"
5. A escolhida vai para o `narracao.json` (ID, nome, ajustes). **Trocar modelo, ajuste ou voz depois = refazer o teste**:
   o timbre muda e todas as durações mudam.

## 3. O take

- Um bloco só, colado inteiro: a voz fica igual do começo ao fim (cada geração separada sai um pouco diferente).
- Vale gerar 2 takes completos e escolher; o dono manda o escolhido.
- O arquivo vem **como saiu** (sem cortar, sem normalizar, sem tirar silêncio): o estúdio corta nas pausas reais.
- Importar: `node audio/gerar-take.mjs <peca> --manual <caminho-do-arquivo>` → `take/take-elevenlabs.(mp3|wav)` e
  `take/take.json` (origem registrada).
- O take não vai para o Git se a política da peça for essa (a apresentação não versiona o MP3); a cópia fica com o dono.

## 4. Regravar uma frase só

Quando a transcrição ou o ouvido acusam uma frase (pronúncia, ênfase, pressa):
1. Mesmo modelo, mesma voz, mesmos ajustes. Não "consertar" com Speed diferente só nela, a não ser que o ritmo seja o problema.
2. Cole a frase anterior + a frase ruim (a entonação sai encadeada); o estúdio usa só a segunda.
3. Gere 2–3 versões; o dono escolhe e manda como `<id-da-fala>.mp3` (o `id` do `narracao.json`).
4. Estúdio: emenda no silêncio do corte entre falas (os cortes estão em `falas.json → cortes`), iguala o volume da fala nova ao
   das vizinhas (±1 LU), refaz `alinhar-take` e `narrar`, confere a emenda de ouvido. Registra a troca em `take.json`
   (campo novo, ex.: `"trocas": [{"fala": "...", "arquivo": "..."}]`) e em `docs/decisoes.md`.
   O `gerar-take.mjs` ainda não tem opção para trocar uma fala: é passo manual com ffmpeg até alguém automatizar.

## 5. Ritmo fora da faixa (2,2–2,5 palavras/s)

Medir por fala em `tempos.json`: `palavrasFaladas / (duracaoMs / 1000)`.

| Sintoma | Ação | Proibido |
|---|---|---|
| Rápida (> 2,6 numa fala ou > 2,5 no take) | Speed 0,90 e regravar (a fala ou o take); se continuar, cortar palavras do texto | rubberband/atempo, `velocidade`/`tempo` ≠ 1 |
| Lenta (< 2,0) | Speed 1,0 (máx. 1,05); encurtar pausas **entre** falas no corte | acelerar o áudio |
| Pausa interna longa que quebra a frase | regravar a frase; trocar vírgula por nada no texto | colar pedaços de palavra |
| Uma palavra engolida | regravar com a palavra mais isolada por pontuação ("Cada quê-érre. Entra uma vez só." vira ritmo de ênfase) | |
| Começo "sorrindo" | Style 0, Stability 65–70 e regravar | |

Aprendizado de 16/10/2026: voz animada saiu acima de 2,6 palavras/s; o estúdio desacelerou até 18% e o dono reprovou.

## 6. Licença e chave

- A voz entra na peça só com plano pago que dá uso comercial; o plano gratuito não dá. Registrar plano e data em
  `audio/LICENCAS.md` (seção Voz: hoje "a definir com o dono").
- Chave da API: só em `ELEVENLABS_API_KEY` no ambiente (o `gerar-take` lê de lá e não imprime cabeçalho). Nunca no chat,
  em arquivo versionado ou log. Antes de gerar pela API: dizer o número de caracteres do texto e pedir o sim do dono.
