---
name: somos-revisao
description: Portão de qualidade medido e crítico independente que roda ANTES da mesa de avaliadores, para peças de vídeo da Somos Organizada (reel, anúncio, short do estúdio em studio/). Mede o render com números (parado > 0,6 s, herói 60–85%, texto do app ≥ 40 px, legenda ≤ 3 palavras e sincronizada, zona segura, loudness, voz acima da música, tela preta, cintilação), confere a jurisprudência do dono (H1–H7, V1–V3, C1–C4) com evidência e chama um crítico novo que não construiu a peça. Corte em 9,5. Use depois do render e antes de convocar a mesa. Não use para telas, CSS ou animação do site e dos painéis.
---

# Revisão antes da mesa (portão medido + crítico limpo)

A mesa da apresentação de outubro deu 8,16 e 8,49, e mesmo assim o dono reprovou depois cinco coisas que ela tinha
aprovado ou elogiado: a legenda, o celular, a poluição do quadro, o nome e o rótulo na tela e a voz. Esta skill existe
para que nada disso chegue de novo à mesa. Ela **antecede** a auditoria e **não a substitui**: o processo continua o
do `somos-organizada-creative-director` (passos 7 a 9), com a mesa, o `auditoria/pontuar.mjs` e a rubrica de
`auditoria/rubrica.md`.

Fonte das regras: `studio/docs/jurisprudencia-do-dono.md`, citada pelo código (H1, V2, C4, Q1…). Se este arquivo e a
jurisprudência divergirem, vale a jurisprudência.

## Onde entra

```
render → [1] barra medida → [2] jurisprudência → [3] crítico limpo → corrige → [3'] crítico NOVO verifica
       → (tudo passa) → pacote da mesa → mesa (creative-director, passo 8) → pontuar.mjs → corte 9,5 (Q1)
```

Use também no **portão visual** (passo 5 do creative-director): styleframes e prova de movimento passam pelo prompt C do
crítico (`references/critico-limpo.md`) antes de irem ao dono.

## Princípios

1. **Número antes de opinião.** O que pode ser medido é medido (com o comando escrito em `references/barra-medida.md`)
   e anotado; "parece ok" não é medida.
2. **Quem construiu não dá nota.** O construtor mede e responde à jurisprudência com evidência. Quem julga é um
   subagente que não viu a construção, e depois a mesa.
3. **Crítico novo a cada rodada.** Nunca retome o crítico anterior. O novo recebe o relatório anterior e confere item a
   item (CORRIGIDO, EM PARTE, CONTINUA).
4. **Sem desculpa no pacote.** Nada de "limites conhecidos, não julgue como defeito". O que é impossível de mudar vai
   ao dono como pergunta, não à mesa como isenção.
5. **Sem média.** Um item reprovado na barra ou um "não" na jurisprudência segura a peça, por melhor que seja o resto.
6. **O que só o ouvido julga é do dono.** Timbre, naturalidade e pronúncia não são "pendência de publicação": o dono ouve
   e aprova o take antes da montagem (V1, V2), com registro em `docs/decisoes.md`.

## Pasta da revisão

```
campanhas/<peça>/revisao/
  razao.md                      livro-razão: uma linha por rodada
  portao/critico.md             crítico do portão visual (prompt C)
  rodada-N/
    qc.json  cortes.txt  evidencias/  q/      medidas e quadros nativos
    barra.md                    B1–B12: limite, medida, passa?, evidência
    jurisprudencia.md           H1–H7, V1–V3, C1–C4, Q2: sim/não com evidência
    critico.md  critico.json    relatório do crítico desta rodada
```

`revisao/` é separada de `auditoria/` de propósito: a mesa não lê a revisão como parecer, e o crítico não lê a mesa.

## [1] Barra medida

Detalhe, comandos e o que anotar: `references/barra-medida.md`. Resumo:

| Item | Limite | Como medir |
|---|---|---|
| B1 QC técnico | `qc.json` com zero problemas (spec, duração, áudio, deriva) | `node scripts/qc.mjs` |
| B2 Parado | nenhum trecho > 0,6 s (exceto pouso final 0,6–1,4 s e respiro declarado ≤ 1,5 s); ≤ 1 s a cada 30 s | `freezedetect=d=0.6` |
| B3 Herói | 60–85% do quadro; recorte do produto em 80–90% da largura útil | quadro nativo + grade de 10% |
| B4 Texto do app | corpo ≥ 40 px (maiúscula ≥ 28 px) e tempo de leitura | recorte ampliado 4× com grade |
| B5 Legenda | ≤ 3 palavras, sem caixa, lugar fixo (± 4 px), 1 destaque, ± 2 quadros da voz | `legenda.json` + `silencedetect` + whisper + quadros do render |
| B6 Zona segura | nenhum texto essencial fora da zona | `folha-zona.png` + `src/formatos.json` |
| B7 Planos | plano ≥ 1,0 s; sem enquadramento igual > ~3,5 s; ≤ 3 transições de capítulo; fechamento ≤ 25% | `scdet` + janelas de 1/30 s nos cortes |
| B8 Loudness | −14 LUFS ± 1; true peak ≤ −1 dBTP | `qc.json` |
| B9 Voz × música | voz ≥ 8 LU acima da música em toda fala | subtração master − voz + `ebur128` por fala |
| B10 Preto | sem trecho preto; sem região escura vazia ≥ 10% do quadro por > 0,3 s; quadro 0 pronto | `blackdetect=d=0.1` + `signalstats` |
| B11 Cintilação | nenhum vaivém de brilho fora de corte; 3D determinístico | `signalstats` YAVG + `remotion still` 2× |
| B12 Fundo | movimento do fundo ≤ metade do herói; fundo neutro atrás de texto | `signalstats` YDIF/SATAVG por região |

B7 e B12 têm números de trabalho do estúdio (não do dono); estão marcados assim na referência.

## [2] Jurisprudência

`references/conferencia-jurisprudencia.md` transforma cada regra em perguntas fechadas, todas escritas para que "sim"
seja passar, cada uma com evidência (quadro ou medida). Pontos que já falharam e merecem atenção extra:

- **H1/H2:** escreva o herói de cada quadro da folha em uma palavra. Quadro com dois heróis, ou com fundo ativo atrás
  do produto, reprova.
- **H4:** varra a folha inteira atrás de nome, slogan, "Torcida Brasil", "dados de demonstração", contador, rótulo de
  canto. O inegociável 4 do creative-director e as cadeiras `produto-review` e `torcida-review` ainda pedem o rótulo:
  vale a decisão do dono de 16/10/2026, e o pacote da mesa precisa dizer isso.
- **V2:** sem registro de que o dono ouviu e aprovou o take, a resposta é "não".
- **C2:** a frase do ganho de 8 a 10% está pendente de confirmação do dono; sem ela, a peça não usa o número.

## [3] Crítico limpo

Regras, o que entregar e o que esconder, e os prompts prontos (A: peça inteira; B: verificação; C: portão visual):
`references/critico-limpo.md`.

- Lance com o Agent (`subagent_type: general-purpose`), um agente **novo** por rodada, com o prompt preenchido e sem
  nenhuma palavra sua a mais.
- Ele recebe só: o render (MP4, `voz.wav`, `final.wav`), as medidas brutas da rodada, o `01-briefing.md`, a
  jurisprudência e a linha da marca. Não recebe código, direção de arte, decisões, pareceres, "o que eu corrigi".
- Ele extrai os próprios quadros, responde a jurisprudência código a código e devolve: VAI PARA A MESA, MAIS UMA
  PASSADA ou VOLTA À DIREÇÃO DE ARTE, com problemas por gravidade, quadro, medida e correção.
- O parecer dele **não** entra no `pontuar.mjs`: ele decide se vale gastar a mesa.

## Correção entre rodadas do portão

1. Corrija primeiro o maior problema de sentido ou composição; depois tamanho e hierarquia; depois tempo; acabamento e
   som por último. Não afine easing com a composição errada.
2. Cada correção nomeia quadro e número no `razao.md` ("f0412: recorte 610 → 720 px").
3. Refaça a barra **inteira** (correção cria defeito novo) e chame um crítico **novo** com o prompt B.
4. Se o crítico disser VOLTA À DIREÇÃO DE ARTE, ou se a 3ª passada ainda tiver problema alto ou médio, o problema é
   estrutural: volte ao passo 3–5 do creative-director (direção de arte e portão visual), não continue polindo.

As passadas do portão não são as "rodadas de correção" da mesa (que continuam no máximo 2, regra do creative-director).

## O que a mesa deixou passar (resumo)

Detalhe com as falas da mesa e do dono: `references/licoes-da-mesa.md`.

| Escapou | O que a mesa disse | Como este portão pega |
|---|---|---|
| Legenda de até 6 palavras, em caixa, tempo por palavra estimado | ponto forte: "acompanha a fala… nunca passa de 2 linhas"; "legenda em caixa sólida" | B5 conta palavras, procura caixa, mede posição e sincronia na voz real |
| Celular pequeno e desenhado na arquibancada | ponto forte: "toca a mesma gravação em sincronia" | H6 (aparelho crível ou sem moldura) + H1 (dois heróis) |
| Fundo de placas chamando atenção atrás do produto | ponto forte: "território próprio… arquibancada-mosaico" | H1 herói por quadro, H2, B12 medido |
| "SOMOS ORGANIZADA" e "Torcida Brasil · dados de demonstração" de 12 s a 39 s | cinco cadeiras elogiaram o rótulo (as instruções mandavam) | H4 varre a folha; o pacote avisa que H4 vale |
| Voz de anúncio desacelerada com rubberband | ponto forte: "nenhum trecho corrido (máx. 2,59 p/s)" | V1 (`tempo` = 1), V2 (etiqueta da voz + dono ouviu) |
| Texto do produto a 30–35 px | média ou baixa, com desculpa no pacote | B3/B4 como limite duro |

E de processo: desculpa no pacote vira limite aceito; a média esconde defeito; a meta da rubrica (9,0) é menor que a do
dono (9,5); a mesma cadeira reavalia com a memória da rodada anterior; folha a cada 0,5 s não vê sincronia nem
transição.

## Corte

1. **Vai para a mesa** só quando, na mesma rodada e no mesmo render:
   - a barra passa inteira (B1–B12, nenhum "não");
   - a jurisprudência passa inteira (nenhum "não"; "não se aplica" escrito com o motivo);
   - o crítico mais recente (novo) diz VAI PARA A MESA, sem problema crítico, alto ou médio em aberto. Pelas âncoras da
     rubrica, um problema médio já põe o critério em 8; quem quer 9,5 chega à mesa só com detalhes baixos isolados.
2. **Pacote da mesa** (formato do `auditoria-niveis.md`): aponte `revisao/rodada-N/` como evidência adicional, sem a
   seção de "limites conhecidos" que isenta defeito, e com a linha: "Vale a jurisprudência do dono; H4 proíbe rótulo e
   assinatura na tela".
3. **Depois da mesa:** nota do `pontuar.mjs` **< 9,5 = ainda não entrega** (Q1), mesmo que o resultado diga "ATINGE A
   META" (a meta do arquivo é 9,0). Nada de arredondar, reabrir parecer para subir nota ou trocar a cadeira que deu
   nota baixa. Esgotadas as 2 rodadas de correção da mesa, a entrega sai como "ABAIXO DA META (9,5)" com o diagnóstico.
4. **Registre** o resultado e o que o portão pegou em `docs/decisoes.md` antes de dizer que terminou.

## Nunca

- Dar nota, prever nota ou escrever "verificado" sobre o próprio trabalho.
- Passar ao crítico o código, o histórico, a direção de arte ou a lista do que foi corrigido.
- Retomar o crítico anterior em vez de chamar um novo.
- Chamar a mesa com item da barra reprovado "porque o resto está bom".
- Medir na folha reduzida o que precisa ser medido em pixel (texto, recorte, legenda): use o quadro nativo.
- Executar script de terceiros. A barra usa só `scripts/qc.mjs`, `scripts/evidencias.mjs`, `npx remotion still`, o
  whisper do estúdio e ffmpeg/ffprobe.

## Procedência

Skill própria do estúdio, escrita em 20/12/2026 com palavras nossas; nenhum trecho foi copiado. Princípios e números
tirados de:

- **echris6/motion-video-kit** (`e4b1c00`, MIT; cópia de referência em `docs/referencias/motion-video-kit/`):
  `quality-bar.md` (parado ≤ 0,6 s, assunto em 60–85% do quadro, −14 LUFS, "o que os críticos perderam e o cliente
  achou"), `gauntlet.md` (quem constrói não julga, crítico novo a cada rodada, verificação item a item, livro-razão),
  `critic-prompts.md` (formato dos prompts de peça inteira e de verificação; os nossos foram reescritos para a
  jurisprudência do dono).
- **Tejashmakwana/motionmaxxing** (`8c8ec0f`, Apache-2.0; cópia em `docs/referencias/motionmaxxing/`): lista do que
  nunca entregar e portões G0–G5 de `references/slop.md` e `tools.md` (prova legível, sem quadro vazio, pouso final
  0,6–1,4 s e fechamento ≤ 25%, um herói por quadro, sem enfeite de interface), e "nunca certificar o próprio filme".
- **creatify-ai/ad-creative-evaluator** (`b54c8f6`, MIT; lido em clone de pesquisa): a ideia de olhar o anúncio por
  dimensões separadas e por pessoas diferentes, que virou os "quatro olhares" do crítico (miniatura, sem som, "é para
  mim?", "poderia ser de outra marca?").
- **7ANV1R/Store-Screenshot-Studio** (`9b47739`, MIT; lido em clone de pesquisa): `design-taste.md`, a tabela
  evitar × preferir (um foco por quadro, nada para encher espaço, coisas reais parecendo reais, nada cortado sem querer
  pela borda), que virou perguntas de H1, H3 e H6.
- Do estúdio: `docs/jurisprudencia-do-dono.md`, `auditoria/rubrica.md` e `criterios.json`, `scripts/qc.mjs`,
  `scripts/evidencias.mjs`, os agentes da mesa em `.claude/agents/`, e o histórico real de
  `campanhas/2026-10-15-apresentacao/auditoria/` e `docs/decisoes.md` (15–16/10/2026).
- Relatórios da pesquisa: `docs/pesquisa-skills/` (README, motion e design).
