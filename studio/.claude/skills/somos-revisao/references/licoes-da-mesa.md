# O que a mesa deixou passar (apresentação de outubro de 2026) e como o portão pega

Fonte: `campanhas/2026-10-15-apresentacao/auditoria/` (rodada 3: 8,16; rodada 4: 8,49, ambas ABAIXO DA META, sem veto)
e `docs/decisoes.md` (15 e 16/10/2026). Depois da rodada 4 o dono reprovou cinco coisas que a mesa tinha aprovado ou
elogiado. Não foi falta de cadeira: foi falta de medida, de regra escrita e de distância de quem construiu.

## Item a item

### 1. Legenda

- **Na peça:** blocos de até 6 palavras em 2 linhas (`legenda.json`, bloco `problema-0`: "Cobrança no grupo, caravana
  no caderno,"); o tempo de cada palavra dentro da fala era distribuído pelo tamanho da palavra
  (`audio/alinhar-take.mjs`), uma estimativa.
- **Na mesa:** a `motion-review` (rodada 3) escreveu como ponto forte "a legenda acompanha a fala, entra um pouco antes
  da palavra e nunca passa de 2 linhas"; a `marketing-review` listou "legenda em caixa sólida" como acerto. A rodada 3
  julgou a legenda feita sobre a voz guia, e a rodada 4 não voltou ao assunto.
- **O dono:** "o legendado do vídeo não tá bom" (vira H5: sem caixa, 1 a 3 palavras, lugar fixo, sincronia por palavra).
- **Como o portão pega:** B5 conta palavras por bloco no arquivo, mede a posição em quadros nativos e mede a sincronia
  contra a voz real (silêncios + whisper + quadros do render). Caixa ou 4+ palavras reprovam sem discussão.

### 2. Mockup do celular

- **Na peça:** um celular inteiro, pequeno, na arquibancada, tocando a mesma gravação do recorte grande.
- **Na mesa:** ponto forte da `motion-review`: "o celular na arquibancada toca a mesma gravação em sincronia… liga
  aparelho e prova". Ninguém perguntou se o aparelho parecia de verdade.
- **O dono:** "o mockup do celular navegando não tá bom" (vira H6).
- **Como o portão pega:** H6 pergunta pelo acabamento do aparelho (volume, borda, reflexo) e manda tirar a moldura acima
  de ~2×; H1 reprova o celular mostrando o mesmo conteúdo do recorte ao lado (dois heróis).

### 3. Poluição: o fundo e os "quadradinhos"

- **Na peça:** gravação num cartão grande, celular embaixo, arquibancada de placas mudando de cor atrás, legenda.
- **Na mesa:** a `motion-review` elogiou o "território próprio sustentado do começo ao fim: a arquibancada-mosaico", e
  "cada mudança de capítulo é uma virada de placas". A régua da mesa perguntava "poderia ser de outra marca?" e a peça
  passava; ninguém perguntava "quantos focos tem este quadro?".
- **O dono:** "tá lá uma gravação de tela, um quadradão, embaixo tem um celular, atrás tem algo que chama muita
  atenção, vários quadradinhos, além da legenda… tem que ter uma harmonia" (vira H1 e H2).
- **Como o portão pega:** H1 exige o herói de cada quadro escrito em uma palavra; B12 mede o movimento e a saturação do
  fundo contra o herói; H2 limita o mosaico aos capítulos. Identidade forte não compensa quadro cheio.

### 4. Assinatura, nome e rótulo na tela

- **Na peça:** "SOMOS ORGANIZADA" grande na virada e a assinatura com "Torcida Brasil · dados de demonstração" de 12 s
  a 39 s.
- **Na mesa:** cinco cadeiras registraram o rótulo como acerto ("rótulo… em todas as telas", "segura o nome e o rótulo
  de 12 s a 39 s"). Não era descuido: as instruções da `produto-review`, da `torcida-review` e o inegociável 4 do
  `somos-organizada-creative-director` **mandavam** rotular. A única ressalva (motion-review) foi de gravidade baixa: o
  rótulo em opacidade cheia sobre o mergulho do CTA.
- **O dono:** "não precisa ter nosso slogan, nosso nome, torcida Brasil, dados de demonstração. Isso foi… uma loucura
  total" (vira H4).
- **Como o portão pega:** H4 varre a folha inteira atrás de qualquer nome, slogan, rótulo ou enfeite de interface antes
  do fechamento. Enquanto os arquivos das cadeiras não forem atualizados, o pacote da mesa precisa dizer que o H4 vale.

### 5. Voz

- **Na peça:** voz "Excited, Constant and Cheerful" (de anúncio), rápida; cinco falas desaceleradas com rubberband até
  2,6 palavras/s.
- **Na mesa:** o estúdio e a mesa não ouvem áudio; julgaram o ritmo pelo número. A `roteirista` escreveu como ponto
  forte "voz final sem nenhum trecho corrido (máximo 2,59 p/s)".
- **O dono:** "a narração não ficou nada boa" (vira V1 e V2: voz primeiro, sem esticar; voz de narração, 2,2–2,5 p/s).
- **Como o portão pega:** V1 confere `velocidade` e `tempo` iguais a 1 e nenhuma desaceleração; V2 confere a etiqueta da
  voz e exige o registro de que o **dono ouviu** o take. O portão não finge que julga timbre.

### 6. Tamanho do produto na tela

- **Na peça:** linha-chave da taxa a ~35 px e depois ~40 px; planilha a ~30–34 px; recorte cortando texto nas bordas.
- **Na mesa:** apontado, mas como gravidade média ou baixa, e o pacote já trazia a desculpa ("a largura da zona não
  deixa mais sem falsear a tela").
- **O dono:** "alguns mockups de recortes… ficou bom, mas pode ser melhor… Eu digo o tamanho mesmo" (vira H3).
- **Como o portão pega:** B3 e B4 são limites duros (recorte 80–90% da largura útil, maiúscula ≥ 28 px). Abaixo disso
  não é "detalhe": a peça não sai do portão.

## Lições de processo

1. **Desculpa no pacote vira limite aceito.** A seção "Limites conhecidos (não julgue como defeito)" fez a mesa julgar o
   que o construtor deixou julgar. O crítico limpo não recebe essa seção; se algo é mesmo impossível de mudar, o dono
   decide, não o pacote.
2. **Média compensa defeito.** Pontos fortes reais (prova do produto em uso, território próprio) puxaram a média e
   esconderam problemas que o dono via primeiro. O portão não faz média: um item reprovado segura a peça.
3. **Meta errada.** A rubrica da mesa mira 9,0 (`auditoria/criterios.json`); o dono exige 9,5 (Q1). O corte desta skill
   é 9,5, seja qual for o número no arquivo.
4. **Mesma cadeira, mesma memória.** Na rodada 4 cada cadeira conferiu as próprias condições da rodada 3; ninguém olhou
   a peça com olho novo. O crítico desta skill é sempre um agente novo.
5. **Quadro a cada 0,5 s não vê sincronia nem transição.** Legenda fora do tempo, texto sobre texto no meio de um
   cruzamento e cintilação acontecem entre os quadros da folha. A barra mede em janelas de 1/30 s e no som real.
6. **"Não dá para ouvir" não é "passou".** O que só o ouvido julga (timbre, naturalidade, pronúncia de "subsede") vai
   para o dono **antes** da mesa, com registro, e não vira pendência de publicação no fim.
