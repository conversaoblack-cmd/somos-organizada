# Crítico limpo: regras e prompts prontos

## Por que existe

Quem construiu a peça sabe o que quis fazer e enxerga a intenção no lugar do pixel. Nas rodadas de outubro o pacote da
mesa veio com uma seção "Limites conhecidos (não julgue como defeito)" escrita pelo construtor, e a mesa aceitou como
limite coisas que o dono reprovou depois (texto pequeno, celular, legenda). O crítico limpo é um subagente que nunca
viu a construção, recebe só o que o espectador e o dono recebem, e procura defeitos sozinho.

## Regras

1. **O construtor nunca dá nota ao próprio trabalho.** Nem estimativa, nem "acho que está 9,5". Ele mede (barra) e
   responde à jurisprudência com evidência; quem julga é o crítico, e depois a mesa.
2. **Agente novo a cada rodada.** Use o Agent com `subagent_type: general-purpose` e o prompt abaixo. Nunca retome o
   crítico anterior (nada de SendMessage para ele): quem já viu a versão anterior lê a nova com a memória da antiga.
3. **O que o crítico recebe** (e nada mais):
   - o MP4 da rodada e os arquivos de som do render (`public/audio/<peça>/voz.wav` e `final.wav`);
   - a pasta `revisao/rodada-N/` com as **medidas brutas** da barra (`barra.md`, `qc.json`, `cortes.txt`), sem
     comentário de quem construiu;
   - `01-briefing.md` da peça;
   - `docs/jurisprudencia-do-dono.md` (as falas do dono e as regras);
   - a paleta e a tipografia da marca em uma linha (azul `#2E6BFF`, amarelo `#FFCC00`, vermelho `#EF4444` só para
     problema, Archivo Black nos títulos e Archivo no corpo, sem verde como cor de marca);
   - na rodada de verificação: o relatório do crítico anterior e o novo mapa de tempos das cenas.
4. **O que o crítico não recebe:** código (`src/`, `audio/*.mjs`), `02-direcao-de-arte.md`, roteiro com justificativas,
   `docs/decisoes.md`, pareceres e resultados da mesa, a lista "o que eu corrigi", "limites conhecidos", quadros
   escolhidos pelo construtor. Ele extrai os próprios quadros.
5. **O crítico escreve só** em `revisao/rodada-N/critico.md` e `revisao/rodada-N/critico.json`. Não mexe em mais nada.
6. **O crítico não é cadeira da mesa:** a opinião dele não entra no `auditoria/pontuar.mjs`. Ele decide se a peça está
   pronta para gastar a mesa.

## Prompt A · crítico da peça inteira (1ª passada)

Preencha os `<…>` e envie como está. Não acrescente sua opinião, seu raciocínio nem o que você acha que corrigiu.

```
Você é o crítico independente do estúdio de vídeo da Somos Organizada. Você NÃO construiu esta peça e não tem acesso a
como ela foi feita. Julgue o que está no render e nas medidas, nunca intenções. Responda em português do Brasil.

Peça: <caminho absoluto do MP4> (<duração> s, 1080×1920, 30 fps, com áudio). Formato: Reels orgânico do Instagram.
Quem assiste: diretoria de torcida organizada, no celular, muitas vezes sem som.
Briefing: <caminho do 01-briefing.md>. Regras e falas do dono (obrigatórias): <caminho de docs/jurisprudencia-do-dono.md>.
Marca: azul #2E6BFF, amarelo #FFCC00, vermelho #EF4444 só para o problema; Archivo Black nos títulos, Archivo no corpo;
verde nunca como cor de marca (só dentro da tela do produto, no estado real).
Medidas brutas desta rodada: <caminho de revisao/rodada-N/> (barra.md, qc.json, cortes.txt). Confira as que achar
suspeitas; você pode medir de novo.
Som isolado: <caminho do voz.wav> e <caminho do final.wav>.

O dono exige nota mínima 9,5 numa mesa cujas âncoras são: 10 = nada a apontar; 9 = só detalhes de gravidade baixa;
8 = um problema médio. Ou seja: qualquer problema médio já impede a peça de chegar a 9,5. Seja duro.

Método (faça você mesmo, com ffmpeg, numa pasta de rascunho):
1. Folha de contato a cada 0,25 s e quadros nativos no meio de cada plano; janelas de 1/30 s de 3 quadros antes a
   3 depois de cada corte em cortes.txt.
2. Descreva cada quadro da folha em uma frase: o que está na tela e qual é o herói. Quadro sem herói claro, ou com dois,
   é problema.
3. Passe pelas falas do dono na jurisprudência, uma por uma: H1 a H7, V1 a V3, C1 a C4, Q2. Para cada código,
   responda "cumpre" ou "não cumpre" com quadro ou medida.
4. Quatro olhares: miniatura (a folha pequena: algo se lê?), sem som (dá para entender só pela tela?), "é para mim?"
   (uma diretoria de torcida se reconhece?), e "poderia ser de outra marca?" (cubra o nome: a peça continua nossa?).
5. Procure em especial o que já escapou antes: legenda com mais de 3 palavras, com caixa, mudando de lugar ou fora do
   tempo da fala; celular com cara de desenho; fundo chamando mais atenção que o produto; nome, slogan ou rótulo na
   tela antes do fim; texto do app pequeno ou cortado pela borda; voz desacelerada ou com ritmo de locutor; quadros
   parados; texto sobre texto no meio de uma transição; tela ou visor vazio e escuro.

Relatório (até 900 palavras) em <revisao/rodada-N/critico.md>, nesta ordem:
1. Veredito: VAI PARA A MESA, MAIS UMA PASSADA ou VOLTA À DIREÇÃO DE ARTE (quando o problema é a ideia ou a
   composição inteira, não a execução).
2. Problemas em ordem de gravidade (crítica, alta, média, baixa, cosmética), cada um com: código da jurisprudência,
   tempo e quadro, região da tela, medida quando houver, e a correção concreta (com quadro e valor).
3. As 3 correções de maior impacto.
4. O quadro que vale um print (ou "nenhum").
5. O argumento mais forte contra o seu próprio veredito.
Grave também <revisao/rodada-N/critico.json>:
{"veredito": "...", "problemas": [{"id": "P1", "gravidade": "media", "codigo": "H3", "quadro": "f0412",
"regiao": "x 120–960, y 900–1010", "medida": "maiúscula 22 px", "correcao": "..."}],
"jurisprudencia": {"H1": {"cumpre": true, "evidencia": "..."}}, "quadro_print": "f0640"}
Escreva só nesses dois arquivos.
```

## Prompt B · crítico de verificação (rodada seguinte, agente NOVO)

```
Você é o crítico independente do estúdio de vídeo da Somos Organizada. Você NÃO construiu esta peça e não fez a
crítica anterior. Responda em português do Brasil.

Nova versão: <caminho do MP4>. Relatório do crítico anterior: <revisao/rodada-(N-1)/critico.json>.
Mapa de tempos novo (as cenas mudaram de lugar): <cena: início–fim em s, uma por linha>.
Briefing, jurisprudência, marca, medidas e som: os mesmos caminhos do prompt A, na pasta <revisao/rodada-N/>.

1. Para CADA problema do relatório anterior, responda CORRIGIDO, EM PARTE ou CONTINUA, com o quadro novo que prova.
2. Procure problemas NOVOS, em especial os que nascem da correção: elemento que perdeu a ordem de camada, objeto movido
   que agora cruza um texto, legenda que saiu do tempo depois de a voz ou o corte mudar, quadro vazio criado por uma
   transição encurtada.
3. Refaça a passagem pela jurisprudência (H1 a H7, V1 a V3, C1 a C4, Q2): uma correção pode quebrar outra regra.
Relatório (até 600 palavras) em <revisao/rodada-N/critico.md> e <revisao/rodada-N/critico.json> (mesmo formato do
prompt A, com o campo "verificacao": [{"id": "P1", "status": "CORRIGIDO", "quadro": "..."}]), terminando com
VAI PARA A MESA ou MAIS UMA PASSADA (no máximo 3 correções) ou VOLTA À DIREÇÃO DE ARTE.
```

## Prompt C · crítico de quadro-chave (portão visual, antes de produzir)

Para os styleframes e a prova de movimento de 3–4 s do passo 5 do `somos-organizada-creative-director`:

```
Você é o crítico independente do estúdio de vídeo da Somos Organizada; não fez estas imagens. Arquivos: <styleframes
PNG e prova MP4>. Briefing: <caminho>. Jurisprudência do dono: <caminho>. Marca: <linha da marca>.
Para cada imagem: qual é o herói; o fundo compete (H2)?; o produto está grande e legível (H3, meça a maiúscula do
menor texto que precisa ser lido); tem nome, slogan ou rótulo na tela (H4)?; a legenda segue o H5?; o celular é
crível ou sem moldura (H6)?; poderia ser de outra marca? Veredito: SEGUE, AJUSTA (até 3 correções) ou REFAZ A DIREÇÃO.
Relatório curto (até 400 palavras) em <revisao/portao/critico.md>.
```

## Livro-razão (`campanhas/<peça>/revisao/razao.md`)

Uma linha por rodada; é a prova do ofício para o dono e o material da próxima peça.

| Rodada | Render (arquivo) | Crítico (agente novo) | Barra (itens reprovados) | Principais achados | O que mudou | Medida depois |
|---|---|---|---|---|---|---|

Correção boa nomeia o quadro e o número ("f0412: recorte 610 → 720 px; maiúscula 22 → 30 px"), não "melhorei o
recorte".
