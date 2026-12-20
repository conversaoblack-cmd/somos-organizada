# Conferência da jurisprudência do dono (sim/não com evidência)

Fonte das regras: `studio/docs/jurisprudencia-do-dono.md`. Aqui cada regra vira perguntas fechadas. Todas estão
escritas para que **"sim" = passa**. Cada resposta leva evidência: quadro (`t012.5` da folha ou `fN` nativo), medida da
barra (`B3`, `B5`…) ou arquivo. Resposta sem evidência conta como "não". "Não se aplica" só quando a peça não tem o
elemento (ex.: sem celular na peça → H6 não se aplica), e isso também se escreve.

Registro em `campanhas/<peça>/revisao/rodada-N/jurisprudencia.md`:

| Código | Pergunta | Sim/Não | Evidência |
|---|---|---|---|

Se a regra mudar no arquivo do dono, vale o arquivo do dono; atualize as perguntas aqui.

## Harmonia e composição

**H1 · Um foco por quadro**
1. Em cada quadro da folha dá para apontar o herói em 1 segundo (escreva o herói em uma palavra por quadro)?
2. Nenhum quadro tem recorte de tela + celular + fundo ativo ao mesmo tempo?
3. Quando há dois objetos, um tem pelo menos o dobro da área do outro, ou a câmera vai de um ao outro?
4. A cena tem um só sistema de texto (legenda **ou** título de cena), nunca os dois brigando no mesmo quadro?
5. Nenhum elemento está ali só para encher (enfeite sem função na história do plano)?

**H2 · O fundo não compete**
1. Nas cenas de produto, o fundo é escuro e calmo, e a medida B12 passa (movimento do fundo ≤ metade do herói)?
2. Atrás do produto não há grade, placas piscando nem partículas?
3. Atrás de todo texto o fundo é quase neutro (B12, saturação baixa)?
4. A arquitetura da marca (arquibancada, mosaico) aparece só na abertura, nas viradas de capítulo e no final?

**H3 · Produto grande e nítido**
1. O recorte da tela ocupa 80–90% da largura útil quando é o assunto (B3)?
2. Toda linha do app que precisa ser lida tem maiúscula ≥ 28 px, ou seja, corpo ≥ 40 px (B4)?
3. A captura foi feita em 2–3× e o quadro está nítido (sem borrão de ampliação, sem degrau de compressão no texto)?
4. A câmera entra no trecho que importa, em vez de mostrar a tela inteira pequena?
5. Nada de texto cortado sem querer pela borda do recorte (palavra pela metade, campo sem a borda)?

**H4 · Sem assinatura, nome, slogan ou rótulo durante a peça**
1. Nenhum quadro antes do fechamento mostra "Somos Organizada", slogan, nome de peça, "Torcida Brasil", "dados de
   demonstração", "exemplo" ou parecidos? (Confira a folha inteira; no código, o construtor faz `grep` nos textos.)
2. Nenhum enfeite de interface sobre o filme: contador "01 /", rótulo de canto, barra de progresso, carimbo de tempo?
3. O dado fictício é verossímil (nomes e valores que uma torcida usaria, sem "Teste", "Fulano", "Lorem")?
4. O aviso de que os dados são de exemplo está no texto do post (`entrega.md`), e não no vídeo?

Atenção: a skill `somos-organizada-creative-director` (inegociável 4) e as cadeiras `produto-review` e `torcida-review`
ainda pedem o rótulo na tela. A decisão do dono de 16/10/2026 vale (`docs/decisoes.md`): o rótulo não aparece. Diga
isso no pacote da mesa.

**H5 · Legenda limpa** (todas medidas em B5)
1. Sem caixa ou fundo atrás das letras?
2. No máximo 3 palavras na tela por vez?
3. Sempre no mesmo lugar, dentro da zona segura (linha de base variando ≤ 4 px)?
4. Uma só cor de destaque, só na palavra-chave?
5. Cada palavra aparece entre 0 e 2 quadros antes de ser falada (± 2 quadros), conferido na voz real e no render?

**H6 · Celular bem acabado ou sem moldura**
1. Quando o aparelho aparece inteiro, ele tem volume, borda e reflexo críveis (não é um retângulo arredondado com
   contorno desenhado)?
2. Acima de cerca de 2× de aproximação, a moldura sai e fica só a tela?
3. O celular não mostra a mesma coisa que um recorte ao lado ao mesmo tempo (conflito com H1)?
4. A tela no aparelho está nítida, com a cor fiel e sem cintilação (B11 na região da tela)?

**H7 · Telas reais do sistema em uso**
1. Toda tela da peça tem arquivo de origem em `public/**/…-origem.json`?
2. Nenhuma tela foi redesenhada ou inventada (comparar com o quadro de origem)?
3. Todo estado mostrado existe no produto (sem aviso, número ou botão que o produto não mostraria)?
4. A tela aparece **em uso** (alguém tocando, digitando, lendo um QR), e não como print parado?

## Voz e som

**V1 · Voz primeiro**
1. `audio/<peça>/narracao.json` tem `velocidade: 1` e nenhuma fala com `tempo` diferente de 1?
2. Nenhuma fala passou por desaceleração ou aceleração (rubberband, atempo) depois de gerada?
3. Os cortes de plano caem a ≤ 3 quadros de um início ou fim de fala, ou de uma palavra-chave (compare `R/cortes.txt`
   com `tempos.json`)?

**V2 · Voz de narração, não de anúncio**
1. Cada fala está entre 2,2 e 2,5 palavras/s (`palavrasFaladas` ÷ duração em `tempos.json`)?
2. A voz usada é de narração ou conversa (sem as etiquetas Excited, Cheerful, Advertisement, Announcer, Energetic),
   conferido em `audio/<peça>/take/PARA-ELEVENLABS.md` e no registro do take?
3. O dono ouviu o take e aprovou (registro com data em `docs/decisoes.md`)? Nem o estúdio nem o crítico julgam timbre:
   sem esse registro a resposta é "não".

**V3 · Música sem licença a pagar**
1. A trilha e cada SFX gravado têm linha em `audio/LICENCAS.md` e procedência arquivada?
2. A licença é CC0 ou autoral?
3. Não há cântico de torcida real nem gravação de torcida identificável?

## Conteúdo e formato

**C1 · Curta, um tópico**
1. A peça trata um tópico só (o do briefing)?
2. A duração está dentro do alvo do briefing (referência 15–25 s)?
3. Nenhuma cena serve a outro tópico?

**C2 · A torcida ganha com a operação (8 a 10%)**
1. Se a peça fala do ganho da torcida, a frase exata foi confirmada pelo dono (registro)? A regra ainda está pendente:
   sem confirmação, a resposta é "não".
2. O número bate com `conhecimento/verdade-do-produto.md` e `functions/src/dominio/split.ts` (sede principal: as
   tarifas saem do total; subsede: a taxa vai inteira)?
3. "Aproximadamente 8 a 10%" não virou promessa de número exato?

**C3 · O roteiro agradou**
1. Onde o tópico bate com a apresentação de outubro, as frases aprovadas foram reaproveitadas em vez de reescritas?

**C4 · Decisões de 15/10/2026**
1. Sem preço de plano da plataforma?
2. Sem verde como cor da marca (verde só dentro da tela do produto, no estado real)?
3. Sem clube, escudo ou torcida reais?
4. Nada que diga ou mostre a portaria validando sem internet?

## Qualidade

**Q2 · Padrão profissional e próprio**
1. Cobrindo o logo e as cores, a peça ainda é da Somos Organizada (a ideia não serviria a qualquer aplicativo)?
2. Há um quadro que vale um print (nomeie o quadro)?

Q1 (nota ≥ 9,5) não se confere aqui: é o corte da mesa, no fim do processo.
