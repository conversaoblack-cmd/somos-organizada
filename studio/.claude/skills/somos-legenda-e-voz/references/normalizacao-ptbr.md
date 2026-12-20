# Texto para a voz × texto da tela (pt-BR)

Cada fala do `narracao.json` tem dois campos:
- `texto`: o que a voz fala, escrito para o ouvido (vai para a ElevenLabs e para o alinhamento);
- `legenda`: o que a tela mostra, na grafia normal (`**palavra**{amarelo}` marca a palavra-chave; `legenda: ""` quando a cena
  já escreve a frase em tipo grande).

Regra de sincronia: a legenda segue a fala **palavra por palavra**. A única diferença permitida é a forma escrita do mesmo
conteúdo (número, sigla, símbolo). Legenda que resume a fala perde a sincronia (o `alinhar-take` avisa "a legenda tem N
palavras e a fala M") e reprova H5.

## Números

| Tela (`legenda`) | Voz (`texto`) | Observação |
|---|---|---|
| 8 a 10% | de oito a dez por cento | um token só na tela (não quebra); C2: redação final pendente do dono |
| 10% | dez por cento | |
| R$ 49,90 | quarenta e nove reais e noventa centavos | nunca "quarenta e nove e noventa" |
| R$ 1.200 | mil e duzentos reais | |
| 2x | duas vezes | gênero concorda com o substantivo |
| 1º | primeiro | |
| 14h30 | duas e meia da tarde / catorze e trinta | escolha uma e mantenha na peça |
| 7 dias | sete dias | |
| 2026 | dois mil e vinte e seis | |

Concordância de gênero: "duas vezes", "duas horas", "um ingresso", "uma sub-sede". A voz lê numeral em algarismo de forma
irregular (às vezes em inglês, às vezes sem concordância): por isso sempre por extenso no `texto`.

## Siglas, marcas e palavras que a voz erra

| Tela | Voz | Por quê |
|---|---|---|
| QR | quê-érre | sem isso sai "kiú-ar" |
| Pix | Pix | normalmente certo; se sair estranho, "píks" |
| subsede | sub-sede | sem hífen a voz/transcrição deu "subsídio" (16/10/2026) |
| CNPJ | cê-ene-pê-jota | |
| PDF | pê-dê-éfe | |
| app | aplicativo | "ápi" soa estrangeiro; prefira a palavra |
| e-mail | e-mail | normalmente certo |
| Somos Organizada | Somos Organizada | marca só no fechamento (H4) |
| site | site | |

Termo do produto vem de `conhecimento/verdade-do-produto.md` (ex.: "caixa da torcida" × "caixa da diretoria": voz e tela
dizem a mesma coisa).

Palavra nova suspeita: gere a frase no teste de vozes e confira pela transcrição antes do take inteiro. A grafia fonética
vale só no `texto`; o whisper vai transcrever a forma normal, e o alinhamento compara pela forma normalizada
(`normalizar` em `audio/lib/comum.mjs`): confira que a palavra fonética casa com a transcrição ou registre a exceção.

## Pontuação é direção de voz

- Vírgula: respiro curto. Ponto: pausa e queda de entonação. Ponto de interrogação: sobe no fim (o gancho pode ser pergunta).
- Frase curta = ênfase. Para separar "uma vez só", use ponto antes ("Cada quê-érre entra. Uma vez só.") só se a direção pedir.
- Entre falas: `<break time="0.8s" />` (o `gerar-take` põe sozinho no v2). Dentro da fala, nada de `<break>`: deixe a
  pontuação trabalhar.
- Evite: reticências (pausa imprevisível), travessão em série, parênteses, aspas, caixa alta para ênfase, emoji, ponto
  de exclamação em série (vira voz de anúncio).

## Conferência antes de gerar

1. Leia o `texto` em voz alta no ritmo de 2,3 palavras/s: soa como conversa?
2. Todo número, sigla e símbolo do `texto` está por extenso ou fonético?
3. A `legenda` tem as mesmas palavras, na mesma ordem, só com a grafia escrita?
4. No máximo uma palavra `{amarelo}` por fala, e só onde importa.
5. Frase do dinheiro (C2) confirmada pelo dono?
