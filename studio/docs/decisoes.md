# Decisões do estúdio (memória entre sessões)

Registre aqui decisão, mudança de arquitetura, risco aceito e conclusão de fase. Não registre conversa nem código.

## 15/10/2026 · Montagem do estúdio (fase 1 concluída; nenhuma peça produzida)

**Estado:** estúdio montado e testado na nuvem; aguardando respostas do dono às perguntas "a definir" e a chave da
ElevenLabs. Nenhuma peça começa antes disso.

**Decidido:**
- **Branch:** o trabalho foi feito em `claude/peaceful-shannon-e5byzc` (a branch que esta sessão da nuvem recebeu), a
  partir do mesmo commit de `claude/firebase-access-oxibba` (`974ac11`). Não foi enviado para a `firebase-access-oxibba`
  para não disputar com a sessão do produto sem o dono pedir. Juntar = um merge (só toca `studio/`, `.claude/agents/`, a
  skill do diretor e 1 linha do `CLAUDE.md`).
- **Stack fixada:** Remotion 4.0.535 (todas as `@remotion/*` iguais), R3F 9.8.2, three 0.186.1, GSAP 3.15.0, React 19.2.0,
  TS 5.9.3, playwright-core 1.56.1 (casa com o Chromium 1194 da nuvem). `@remotion/fonts` entrou para carregar a Archivo local.
- **Vídeo como textura 3D:** `@remotion/media` `<Video headless>` + `advance()` (o `useOffthreadVideoTexture` do prompt
  foi descontinuado).
- **Determinismo:** concorrência 1 + codificação não paralela + regras "sem `scale` animado sobre sombra" e "GSAP sem
  translate3d". Na nuvem, 2D com texto pode variar ±1 em poucos pixels (PSNR ≥ 75 dB): aceito como "ruído de raster";
  o teste reprova só o que passa disso. 3D: idêntico.
- **Áudio fora do Remotion:** mix, ducking e loudness em Node + ffmpeg (`montar-trilha.mjs`), byte a byte reproduzível;
  ducking por curva calculada dos tempos reais das falas (não sidechain). Limitador a 192 kHz: −14,1 LUFS / −1,5 dBTP no teste.
- **Take da ElevenLabs vai para o Git** (`audio/<peca>/take/take-elevenlabs.mp3`, ~1 MB): regerar custa crédito e muda a voz.
  Voz guia e falas cortadas não vão (são refeitas).
- **Zona essencial e rubrica em JSON** (`src/formatos.json`, `auditoria/criterios.json`): fonte única para código, scripts e docs.
- **Entrega:** MP4 final renderizado no Mac e salvo no Drive pelo dono (conector do Drive só aguenta arquivo minúsculo).
  Pasta criada: "Somos Organizada · Motion" (Drive do dono).
- **Mesa:** 6 agentes em `.claude/agents/` com `tools: Read, Glob, Grep, Write` (escrevem só o próprio parecer).
- **Componentes que se protegem sozinhos:** `AnelAlvo` derruba o render com gesto < 1,5 s; `RecorteApp` derruba se a
  dimensão declarada da captura não bater com a real.

**Descartado:** `remotion-maps`, `remotion-saas`, `gsap-scrolltrigger` (fora do escopo); `--gl=swiftshader` e Chrome em
processo único (não resolvem o ruído); esperar "networkidle" na captura (nunca chega).

**Números medidos:** render 2D 180 quadros ≈ 50 s; 3D ≈ 0,4 s/quadro; still 3D ≈ 6 s; build do whisper ≈ 70 s;
pipeline de áudio de teste (3 falas) ≈ 12 s.

**Em aberto (perguntar ao dono):** ver a resposta da sessão de 15/10/2026 (público da 1ª peça, voz, música, perfil do
Instagram, licença do Remotion, frase da taxa de 10%, pessoas filmadas, referências visuais, área de respiro do logo,
semântica completa das cores).

## 15/10/2026 · Apresentação: do roteiro ao portão visual (rodada 2)

**Estado:** peça `campanhas/2026-10-15-apresentacao/` inteira em código (1350 quadros, 45 s). O roteiro passou pela mesa
(rodada 0: todos aprovaram com condição; condições aplicadas). Portão visual: rodada 1 vetada pela motion-review; a
direção de arte das cenas de produto foi refeita (v2) e está na rodada 2 (1ª das 2 correções permitidas).

**Decidido pelo dono:** voz da ElevenLabs só no fim (o dono gera à mão a partir do texto que o estúdio entrega:
`node audio/gerar-take.mjs apresentacao --texto`); Remotion grátis (2 pessoas); a taxa de 10% pode aparecer. Frase:
"A taxa de 10% vira caixa da torcida. O ingresso só precisa pagar o evento."

**Decidido pelo diretor:**
- **Território:** arquibancada 3D de placas que viram (mosaico) e uma câmera global contínua; o 2×2 da marca nasce das
  placas na virada (252). Cor semântica vira luz: vermelho = problema, azul = ação, amarelo = o que entra.
- **v2 das cenas de produto** (aceito o veto "animação de interface"): o celular fica dentro do 3D, posicionado a partir
  da câmera (`pontoNaTela`), com luz pontual na cor da cena acendendo as placas em volta. A prova é o recorte exato da
  captura real (`provas.ts`, regiões medidas em pixel, nunca no olho), num andar fixo, ligada ao celular por um feixe.
  Andares: assinatura 270–335 · frase 350–570 · prova 545–1080 · legenda 1095–1250 (caixa sólida) · celular abaixo.
- **CTA:** câmera calculada por projeção (script de mínimos quadrados sobre a geometria do `Palco`), não por tentativa:
  abaixo da 1ª fileira, olhando para cima, a arquibancada enche o quadro até embaixo. Um eixo (x 120), um CTA (rótulo
  real do site), linhas legais a 44 px com quebra escolhida à mão.
- **Trilha:** leito antes da virada ~11 dB abaixo do pós-virada, com impacto no 252 (a virada precisa soar como chegada).
- **Desvio aceito pelo diretor (levado à mesa):** a linha "Taxa de serviço (10%)" fica com ~38 px, não 44; com a tela
  real, mais que isso só falseando o layout.

**Aprendizados:**
- Medir região de captura em pixel (script), nunca pela imagem exibida no chat: ela vem reduzida e o erro passou de 30 px.
- Sobre `git pull`: usar `git pull --no-rebase` (ou `--rebase=merges`) nesta branch; rebase linear desfazia merges.
- O QC num trecho curto acusa loudness fora do alvo quando o trecho é só a parte cheia; vale a medida da mix inteira.

**Resultado do portão (rodada 2):** motion-review derrubou o veto (APROVA COM CONDIÇÃO; gancho 7,5, visual 8,0,
fidelidade 7,5, técnica 7,5) e torcida-review APROVA COM CONDIÇÃO (fidelidade 9,0, objetivo 8,0). Aplicado antes de
mandar ao dono: frase da cena 2 "A torcida cresceu, o caderno não." (a falha é da ferramenta, não da torcida); barrado
com a grade a 30% e anel vermelho; celular e feixe no eixo x 450; sócio inteiro; foco da taxa mais leve. Fica para a
produção: torres cortadas no gancho, eixo único na cena da taxa, luz de borda do celular mais forte, "mensalidade" com
dois sentidos (opção "Plano mensal fixo"), prévias do produto e do mergulho do CTA em movimento. A "queda" de áudio em
211–216 é o vão entre batidas do surdo de tensão, não emenda. Mix inteira: −14,1 LUFS, −1,3 dBTP.

## 15/10/2026 · Apresentação: telas do produto GRAVADAS em uso e bateria gravada (pedido do dono)

**Pedido do dono (após aprovar a direção):** as telas não pareciam o sistema; mostrar a portaria com o leitor de QR e o QR
dando "já utilizado", e o painel da diretoria com a pessoa abrindo o menu e criando o evento. A percussão sintetizada
"pode não ficar tão boa": buscar música/percussão sem licença a pagar. Perfil: @somosorganizada.

**Decidido:**
- **Fluxos gravados do produto real** (`captura/portaria-camera.json`, `diretoria-evento.json`, `ingresso.json`) no
  **build de produção apontado para os emuladores** (`vite build/preview --mode emulador`, porta 4173, como o
  `testes-e2e/navegador.sh`). No modo de desenvolvimento o StrictMode monta o leitor duas vezes e a câmera não chega ao vídeo.
- **Portaria com câmera de verdade:** `scripts/camera-falsa.mjs` gera um .y4m 1280×720 (o leitor pede ≥ 1024 px) do
  celular do torcedor com o QR REAL do ingresso, espelhado (o leitor espelha câmera sem lado; espelhado na origem aparece
  como na câmera traseira). O leitor real decodifica: LIBERADO; o mesmo QR depois de 5 s fora da câmera: JÁ UTILIZADO
  (a portaria ignora o mesmo QR enquanto ele não sai 3 s da câmera).
- **Gravador (`gravar-produto.mjs`):** duas gravações simultâneas, fluida (screencast, sempre 1×) e nítida (capturas 3×
  a ~9 quadros/s); prints por captura direta (o `page.screenshot` mexia na emulação e o screencast soltava quadros tortos);
  digitação letra por letra; pt-BR (`LANG` do processo: a data saía "11/07/2026, 01:00 PM"); corretor desligado.
- **Vídeo no Remotion em WebM VP9:** o Chromium daqui não decodifica H.264 pelo WebCodecs; o `@remotion/media` caía no
  `<OffthreadVideo>` (um `<Img>`), que quebra dentro do 3D.
- **Na peça:** cena 5 = a portaria gravada (câmera → LIBERADO no 561 → mesmo QR → JÁ UTILIZADO no 612, com as placas
  vermelhas); cena 7a = a diretoria digitando o valor e o sistema mostrando "Torcedor paga R$ 143,00 (inclui 10% de
  taxa)"; cena 7b = menu → "Novo evento" → "Evento publicado!". O celular na arquibancada toca a mesma gravação. Instantes
  medidos na gravação (cor da tela, mudança de quadro), nunca no olho.
- **Verde do LIBERADO:** é a cor real do produto nesse estado e o dono pediu a tela como ela é; entra dentro do cartão da
  prova e do celular. Anel, feixe e luz continuam brancos (verde segue fora da marca).
- **Bateria gravada CC0** (Felix Blume, "Batucada rehearsal in Chile", Freesound 411465): pulso medido 82,46 BPM, 30
  compassos 2/4 de acento a acento, acelerados 1,2127× sem mudar afinação (rubberband) para a grade de 100 BPM; acentos a
  ±25 ms da grade. Tensão sintetizada antes (−11,8 LUFS de contraste), bateria "lá fora" no breakdown (−9), corte seco
  no 1332 com impacto. `audio/montar-batucada.mjs` + `audio/apresentacao/batucada.json`.
- CTA: "Plano mensal fixo, sem % das vendas." (antes "Mensalidade fixa": "mensalidade" já é a do sócio no gancho).

**Descartado (música):** Wikimedia (CC-BY), discos comerciais com marcação de domínio público falsa, "Public Domain Mark"
sem renúncia formal (Cavro), Pixabay (sem garantia sobre Content ID), gravações com voz de rádio ou canto.

## 15/10/2026 · Apresentação: rodada 3 (peça completa) e a última correção

**Resultado da rodada 3:** 8,16 (meta 9,0), cobertura 100%, sem veto nem bloqueio. produto-review APROVA; motion,
roteirista, marketing, estratégia e torcida APROVA COM CONDIÇÃO. Correção aplicada = 2ª e última rodada permitida.

**Aceito e feito:**
- Cenas 7a/7b na ordem real (roteirista, produto): 828–936 "A diretoria decide o preço" (menu → Eventos → "+ Novo
  evento" com foco → nome → valor) com a voz "O ingresso só precisa pagar o evento"; 936–1080 "10% vira caixa" com o
  close no "Torcedor paga R$ 143,00 (inclui 10% de taxa)" a ~40 px e contorno amarelo, voz da taxa. Mosaico e câmera
  seguem a nova virada (936); SFX de virada leve no 936.
- Fala do CTA no quadro 1176 (marketing, motion, estratégia, roteirista): na voz guia termina no 1343; o take final
  precisa terminar até 1320 (condição da voz).
- Prova da planilha: só o 1º lançamento, inteiro, a 0,78× (antes 0,6× e cortando "+ R$ 12,00 de taxa").
- "Contas prontas na planilha" (antes "abertas": lia-se como prestação de contas pública, que não existe).
- "Direto na conta de cada sede" (o cartão fala em subsede).
- Celular da cena do sócio só com a frente da carteirinha (a tela "em dia" trazia o preço do plano do sócio).
- Cena 8 sai inteira antes do mergulho do CTA (1150–1170).
- Vermelho do barrado apaga antes do amarelo (sem laranja de brasa).
- Sopro baixo no 84 para não deixar ~0,9 s de ar morto no fim do gancho.
- Procedência da bateria arquivada (`audio/biblioteca/*.PROCEDENCIA.md`): tags e descrição sem barra, hinchada,
  clube ou estádio; o dono ainda ouve o trecho.

**Recusado (com motivo):**
- "Teste grátis em modo demonstração" no cartão final (marketing): a 5ª linha sairia da zona (y > 1250) e a estratégia
  mostrou que prometer teste imediato frustra quem depois grava o vídeo de verificação. Vai no texto do post.
- Voz do CTA dizer "Cadastrar minha torcida" (roteirista): a voz convida ("Cadastre sua torcida"), o botão rotula.
- Igualar R$ 130 da Caravana da semifinal com os R$ 120 da planilha (roteirista): são eventos diferentes, ambos reais
  no ambiente de demonstração.
- Regravar a câmera da portaria com celular e mão de verdade (produto, risco): a entrega diz "leitor real, QR real,
  câmera simulada".
- Publicar evento e "Evento publicado!" saíram da peça (a ordem nova termina a 7a no valor; o aviso ficava ≤ 0,6 s).

## 16/10/2026 · Apresentação: voz final (take do dono)

- Take do dono: ElevenLabs, voz "Mário - Excited, Constant and Cheerful", Multilingual v2, speed 0,9, stability 50,
  similarity 75, style 15 (`audio/apresentacao/take/take-elevenlabs.mp3`, no Git: gerar de novo custa crédito e muda a voz).
  O dono gostou da voz. Cortes conferidos pela transcrição (whisper): as 10 falas certas.
- A voz é animada e rápida: 5 falas acima de 2,6 palavras/s (gancho e evento ~3,2). Cada uma desacelerada **só até
  2,6** (fator 0,81–0,95), com `rubberband` de formantes preservados no lugar do `atempo` (soa menos metálico).
  Resultado: todas entre 2,28 e 2,59 palavras/s. O dono precisa ouvir se o gancho e o evento (≈18% mais lentos) ficaram
  naturais; se não, a alternativa é gerar só essas duas falas de novo com speed menor.
- CTA no 1168 (termina no 1327, antes do impacto do 1332, que fica no fim da fala); prova no 1086 (respiro de 0,27 s
  antes do CTA). "Somos Organizada" ficou na voz.
- Mix final: −14,1 LUFS, true peak −1,5 dBTP.
- A transcrição ouviu "subsédio" em "Cada subsede recebe direto": o dono confere a pronúncia.

## 16/10/2026 · Apresentação: conferência final (rodada 4) e fechamento

**Resultado:** 8,49 (meta 9,0) · ABAIXO DA META, sem veto nem bloqueio. produto, marketing e roteirista APROVA; motion,
torcida e estratégia APROVA COM CONDIÇÃO, só de publicação. As 2 rodadas de correção foram usadas; nota sem inflar.
Por critério: objetivo 8,50 · clareza 8,83 · gancho 7,83 · visual 8,00 · fidelidade 8,75 · cta 8,75 · técnica 9,00.

**Para publicar (do dono):** ouvir a bateria (sem canto ou puxador), "subsede" (a transcrição ouviu "subsídio") e a
naturalidade do gancho e do evento desacelerados; confirmar a licença comercial da ElevenLabs; render no Mac com QC
igual e folha conferida (condição da motion). Texto do post corrigido: o teste em modo demonstração vem depois do vídeo
de verificação; o comentário fixado não diz mais "fica com tudo" (na sede principal as tarifas saem do total da torcida).

**Dívidas para a próxima peça (sem rodada para corrigir nesta):** recorte da 7a (828–936) cortando texto nas bordas;
planilha em ~32 px e sem o botão "Baixar planilha"; visor vazio no início da portaria; halo verde do LIBERADO nas
placas; anel de toque sobre o rótulo do botão; torres nas bordas do gancho; a tela mostra "caixa da diretoria" e a voz
diz "caixa da torcida" (termo do produto: avaliar em `dividas-do-produto.md`); valores intermediários da digitação a
~9 quadros/s (R$ 1,30 / R$ 1,43) visíveis numa pausa.

**Aprendizados para o processo:**
- Gravar o produto com duas gravações (fluida 1× para o aparelho, nítida 3× para recortes) e medir instantes no arquivo
  final (WebM), não nas marcas do roteiro (a nítida chega ~0,3 s depois).
- Recorte de gravação precisa de região conferida no quadro do instante usado: o layout rola com o foco do campo.
- Para recortes legíveis (≥ 40 px), a região não pode passar de ~840 px da captura 3×; plano de cena que precisa de texto
  pequeno do produto deve prever o close desde a captura.
- Voz animada da ElevenLabs sai acima de 2,6 palavras/s: pedir speed ~0,8 ao dono ou contar com rubberband até 2,6.
- Render completo na nuvem: ~40 min (3D por software + vídeo); para ajuste localizado, renderizar só o trecho e emendar
  quadro a quadro (conferido por PSNR ~50 dB fora do trecho).

## 16/10/2026 · Apresentação: retorno do dono sobre a versão 8,49 → nova versão (v3), meta 9,5

**O dono (verbatim no essencial):** a narração não ficou nada boa; a legenda não está boa; o mockup do celular navegando
não está bom; "não precisa ter nosso slogan, nosso nome, Torcida Brasil, dados de demonstração" (assinatura e rótulo
fora); alguns recortes do sistema ficaram bons, mas podem ser maiores; ficou poluído (gravação num quadradão, celular
embaixo, arquibancada de quadradinhos chamando atenção atrás, legenda): precisa de harmonia. O roteiro (conteúdo) agrada.
**Meta desta peça: 9,5** (decisão do dono, acima da meta padrão de 9,0).

**Decidido:**
- Nova versão da peça (v3), pedida pelo dono: as rodadas de correção da versão anterior não contam para esta.
- **Voz primeiro:** o dono gera a narração completa com a configuração nova (`audio/apresentacao/take/PARA-ELEVENLABS.md`)
  e o vídeo é montado em cima da voz (cortes no tempo da fala), sem desacelerar voz.
- **Sem assinatura "SOMOS ORGANIZADA" nas cenas e sem o rótulo "Torcida Brasil · dados de demonstração" na tela**
  (decisão do dono; muda a regra do estúdio de rotular na tela). O aviso de dados de exemplo fica só no texto do post.
- Direção de arte v3 (harmonia): um foco por vez; o produto grande e nítido; arquibancada calma nas cenas de produto;
  um só sistema de texto por cena. Detalhes em `02-direcao-de-arte.md` (seção v3) e portão visual antes de produzir.

## 20/12/2026 · Motion em STAND-BY e nova direção (decisão do dono)

- **Stand-by:** tudo o que foi feito de motion e vídeo (apresentação v1–v3, gravações, trilha, voz, mesa) fica parado
  como está no Git. "Não ficou ruim, mas tinha muita coisa para resolver." Nada é apagado.
- **Nova direção:** peças **mais curtas, uma por tópico**. A primeira foca **só na estrutura de sócios** que a Somos
  Organizada oferece, e em que a torcida organizada **tem lucro com a operação, ganhando aproximadamente 8 a 10% de cada
  transação** (fala do dono; isto muda a regra antiga de nunca dizer "lucro": conferir a frase final com o dono e com
  `conhecimento/verdade-do-produto.md` antes do roteiro).
- **Antes de produzir:** pesquisa de skills em repositórios do GitHub, não só de motion: design, animação, 3D, efeitos e
  transições, com boas estrelas e também algo único para a Somos Organizada. Critério de adoção continua o de
  `.claude/skills/PROCEDENCIA.md` (licença lida, commit fixado, script executável revisado, teste de ativação).

## 20/12/2026 · Sócios: copy v3, assinatura e torcida fictícia (dono)

- **Copy v3 aprovada** (`campanhas/2026-12-20-socios/03-copy.md`). Nunca vender como "site": a Somos é estrutura e
  ecossistema. O CTA fica "Cadastre sua torcida: você só paga quando estiver no ar". O benefício do sócio é o preço de
  sócio automático no celular, em todo evento e caravana, sem lista de CPF. Loja, camisa e PDV ficam fora: não existem
  no produto.
- **Assinatura visual da marca: A, a placa que vira.** Vale para todas as peças (`somos-direcao-reels` §3).
- **Torcida fictícia nas telas: "Guarda Violeta"** (roxo e branco), no lugar de "Torcida Brasil". Só no emulador local
  (`scripts/semente-estudio.mjs`); sem rótulo na tela, com o aviso no post.
- **Conceito da peça:** "a arquibancada acende" (`02-direcao-de-arte.md`).
- **Arquibancada aprovada pelo dono (20/12/2026):** cartões finos erguidos sobre degraus de concreto
  (`src/biblioteca/ArquibancadaTorcida.tsx`), onda amarela e bandeirão em faixas. A primeira versão, com cara de
  poltronas, foi reprovada pelo diretor antes de ir ao dono.
- **Voz final aprovada pelo dono (20/12/2026):** Lucas Z (Warm, Credible Narrator), Multilingual v2, Speed 0,95,
  Stability 50, Similarity 75, Style 4. As frases 5 e 6 saíram corridas e foram regravadas a Speed 0,88. A emenda está
  em `audio/socios/take/take-editado.wav`, aprovada de ouvido. A peça passa a ter 43,6 s no tempo da voz. Lição: frase de
  número e de oferta pede Speed menor e reticências antes do número.

## 20/12/2026 · Sócios: take 2 da voz, 33,9 s (dono)

- **Duração:** o crítico da rodada 3 e o da 4 reprovaram os 43,6 s (C1). O dono não quis cortar copy nem acelerar o
  take 1 por software (fiz versões de 30 e 32 s com rubberband para ele ouvir) e gerou a voz de novo: mesma voz, Speed
  1,11, pausas de 0,3 s, take único (`audio/socios/take/take2-elevenlabs.mp3`, 33,0 s). "33 segundos dá pra encaixar":
  a duração-alvo do briefing passou a ser até 34 s.
- **Lição:** encurtar se resolve na geração da voz (Speed e `<break>`), nunca esticando ou acelerando o take depois (V1).
  O ritmo fica igual em todas as frases, o que também resolveu a frase do "8 a 10%" mais lenta (V2).
- **Sombra na metade da tela (dono viu no celular):** era o degradê escuro atrás da legenda, que apagava a metade de baixo
  do quadro. A legenda agora tem só um halo nas letras (`HALO_LEGENDA` em `Socios.tsx`). Lição: contraste de legenda se
  resolve na letra, nunca escurecendo o quadro.
- **Crítico da rodada 4: VOLTA À DIREÇÃO DE ARTE** (mesa estimada 7,5–8). Abertos para a direção: carteirinha com QR,
  macros maiores (H3: o crítico lê "40 px" como maiúscula; a barra lia como corpo, pergunta ao dono), caixa subindo
  depois de um pagamento, placas azuis nas transições, "link na bio" no fechamento.

## 20/12/2026 · Sócios: mesa r1 8,07 · r2 8,21 · última rodada com a tela inteira no celular (dono)

- **Mesa r1 (8,07) → "foque só em visual e gancho" (dono).** Correção 1 (r6): a torcida ergue os cartões fileira por
  fileira desde o quadro 0, empurrão até o botão, closes com janela de cantos arredondados e pluma. Mesa r2: 8,21.
- **"Última rodada completa" (dono).** Ao ver a r6 no celular, o dono reprovou os closes: *"tá com blur, tá com uma caixa
  para mostrar só um quadradinho, sendo que poderia mostrar o print inteiro"*. **Decisão:** em peça de produto, a tela
  aparece INTEIRA e nítida dentro do celular 3D; a câmera se aproxima do trecho que importa (enquadre por âncora em
  `PlanosProduto.tsx`: ponto da captura → ponto do quadro, k px por px). Janela nítida sobre contexto desfocado
  (`MacroTela`) fica fora das peças até o dono pedir de volta. Rolagem do produto aparece como gravação real (pode ser
  acelerada com `velocidade` no trecho do celular), nunca como deslocamento sintético da imagem.
- **Legenda sobre tela inteira:** em cada plano o enquadre põe a faixa da legenda (y 1100–1155) num vão entre cards, e
  as páginas da legenda ficam numa linha só (2 linhas cobriam o conteúdo).
- **Gesto da marca nos cortes:** a placa azul da arquibancada atravessa o quadro nos cortes secos entre telas
  (`PlacaCorte.tsx`).
- **Fechamento:** garantia ("VOCÊ SÓ PAGA / QUANDO ESTIVER NO AR.") e "LINK NA BIO" escritos na tela; a legenda do
  fechamento fica oculta.
- **Take 3** (2 frases a Speed 1,0 para "benefícios" e "ganho", sem "direto no celular") pedido ao dono; não chegou a tempo
  da última rodada.
- **Mesa r3 (última): 8,57, ABAIXO DA META** (execução 8,51, previsão 8,65; sem veto). Visual 8,0 e gancho 8,3 seguram
  a nota: tela inteira em todos os closes deixa o miolo como "gravação de tela bem acabada" (falta luz e material da
  marca dentro dos planos de produto) e a pergunta do gancho não tem número nem perda. A r8 aplica só as condições para
  publicar (plano 4 dentro da zona, plano 8 sem o cabeçalho "Fatura: 7 dias", "LINK NA BIO" em branco). Lição: com a
  tela inteira, enquadrar sempre abaixo do cabeçalho do painel (a fatura da plataforma mora lá) e conferir a zona
  essencial a cada k novo.

## 20/12/2026 · Sócios: 4ª rodada EXTRA (dono) e a inteligência editorial da referência

- **Rodada extra autorizada pelo dono.** Lendo a entrega da r3 (8,57, ABAIXO DA META), o dono disse que a nota estava
  fiel e pediu *"a gente precisa bater pelo menos 9"*, mandando um reel de referência. Fica registrado: a 4ª rodada da mesa
  passa do limite de 2 correções por decisão expressa do dono, e a meta desta peça passa a **9,0** (a mínima aceitável que
  ele fixou). O limite de 2 continua valendo como regra; só o dono abre uma rodada além dele.
- **Inteligência editorial do dono, regra do estúdio daqui em diante** (análise em
  `campanhas/2026-12-20-socios/referencia-editorial.md`):
  1. texto de cena por FRASE, com UMA palavra destacada por cor e tamanho (a que muda o sentido); nada de legenda pulando
     palavra por palavra, nada de fonte cursiva (`LegendaFrase.tsx`, `frases.ts`);
  2. anime o CAMINHO (do dinheiro, do torcedor), nunca a palavra solta: quanto entrou, pra onde foi, quanto sobrou
     (`CaminhoDinheiro.tsx`);
  3. continuidade: cada cena nasce dentro da anterior (o mesmo celular do plano 3 à compra, com toques reais);
  4. claro/escuro alternando nas viradas (a única cena clara é o dinheiro);
  5. SFX só nas mudanças importantes e uma pausa (trilha a −24 dB) antes do resultado;
  6. texto e objeto não brigam: o texto fica em cima, a tela começa abaixo dele;
  7. um herói por quadro.
- **Rolagem sintética, com limites (revoga a regra da r7).** Para o trecho que importa caber abaixo do texto, a página
  rola por baixo do cabeçalho fixo real do app (`CelularMarca.rolagem/fixo`, medido nas capturas), em vez de a câmera
  subir com o cabeçalho passando atrás das letras. Só em print real, só abaixo do cabeçalho medido, num sentido só e curta;
  rolagem longa continua sendo a gravação. A mesa r4 julga a fidelidade.
- **Corte para a cena clara:** linhas redesenhadas por cima de uma tela 3D só DENTRO da luz que abre (clip), senão o
  texto sai dobrado (giro do aparelho ≠ projeção plana).
- **Fluxo de trabalho:** `npx remotion bundle` uma vez + `npx remotion still <bundle> …` em paralelo faz 20 quadros em
  ~30 s (sem empacotar a cada quadro).
- **Mesa r4: 8,78 BLOQUEADA (veto do produto).** O toque no card "Seu próximo evento" levava à compra, mas no produto
  esse card é o ingresso já comprado e abre o QR (`web/src/modulos/conta/Carteirinha.tsx:726`); a marketing aprovou o
  mesmo trecho sem conferir. **Lição:** todo toque mostrado na peça é conferido no código do produto (para onde o
  elemento leva) antes de ir à mesa; continuidade bonita não vale um caminho que o produto não faz.
- **Mesa r5 (r10): 9,07, na meta do dono (9,0)**, sem veto. A r11 aplica só as condições de publicação (o botão final
  diz "CADASTRE PELO LINK NA BIO"; rótulos da cena clara dentro da zona), sem nova rodada. O que segura abaixo de 9,5:
  gancho falado sem número (copy) e a fala rápida do take 2.
- **Conta na tela tem que fechar:** a cena do dinheiro partia do total (R$ 132) e "10%" não batia (12/132 = 9,1%).
  Número na tela é conferido como o tesoureiro confere.

## 21/12/2026 · Caravana: nova peça, copy pela mesa antes do dono (Q3)

- **Sócios publicada pelo dono** (r11). Próxima peça: objeção do status quo, "a gente já vende caravana no Pix e na
  lista, e funciona" (`campanhas/2026-12-21-caravana/`). Escolhida pelo diretor: é dor que o site já usa, vale para
  toda torcida e o produto prova com tela real (capacidade → "Esgotado", ingresso nominal, QR de uso único, portaria
  "Vendidos"/"Entraram", dinheiro na conta da torcida).
- **Ordem nova (dono):** copy → mesa de copy até todos os critérios ≥ 9 → dono → direção visual → mesa visual (9 em
  tudo). Rubrica da copy em `auditoria/criterios-copy.json` / `rubrica-copy.md` (objetivo, gancho, argumento,
  promessa, clareza, linguagem, extensão, fidelidade, CTA); `pontuar.mjs --criterios` e `minimo_por_criterio`.
- **Copy v1:** 72 palavras (≤ 30 s sem acelerar a voz, lição da Sócios), gancho com número ("44 lugares, 52 na lista,
  quem pagou?") e virada que fecha o loop ("44 vendidos, 44 entraram").
- **Mesa de copy r1: 8,69** (7 critérios < 9; contagem declarada errada, 74 em vez de 72: lição, conte com script).
  **r2 (v2): 9,04, todos ≥ 9**, sem veto. Ajustes de baixa gravidade só em tela e post. A copy vai ao dono; a voz e a
  direção visual só começam com o aceite dele.
- **Dono (21/12/2026): Caravana guardada.** Gostou da linguagem e achou as notas justas, mas a pauta não serve agora
  (fora de temporada, a marca está começando): "Agora é mais sobre sócio… e no máximo festas/eventos ou loja virtual".
  A copy aprovada fica em `campanhas/2026-12-21-caravana/` para quando as caravanas voltarem. Loja virtual não existe no
  produto (nenhum módulo em `web/` ou `functions/`): não pode virar pauta (futuro nunca vira promessa). Lição: a pauta
  passa pelo calendário da torcida e pelo momento da marca antes da copy.

## 21/12/2026 · Sócio em dia: pauta "sócio puro" (dono)

- Objeção: "sócio para de pagar, e alguém da diretoria vai ter que cobrar" (continuação da Sócios: o que acontece
  quando o sócio não paga). Conferido no código: lembrete Pix antes e no vencimento, cartão tenta de novo por até 15
  dias, carteirinha "Mensalidade em atraso" com "Pagar com Pix", preço de sócio só com validade em dia (servidor),
  carência de 5 dias para "inadimplente", painel Sócios por status.
- Copy v1: 68 palavras (contadas por script, `contagem.txt`), virada "Quem cobra é o benefício". Mesa de copy r1
  com cadeiras novas (peça nova, avaliação cega).
- **Mesa de copy r1: 8,82 · r2 (v2): 9,05, todos ≥ 9**, sem veto. Ajustes baixos só em tela e post (CTA com "antes da
  temporada" também na tela; virada sem riscado, que lembraria faixa de "fora diretoria"). Vai ao dono. Lição: palavra
  riscada sozinha no quadro é print fácil; riscar só objeto neutro (custo, lista), nunca pessoa ou cargo.
- **Dono devolveu a v2 (blocos 4, 5, 6).** "O preço de sócio pausa" soa como o preço da mensalidade (→ "os benefícios
  de sócio ficam pausados"); "a diretoria só acompanha pelo painel" parece trabalho (→ "Tudo sem a diretoria mandar uma
  mensagem"); "Quem cobra agora? Não é a diretoria. É o benefício." não faz sentido para quem ouve: *"a galera não sabe
  diferenciar que depois do ponto muda o sentido"* (→ "A cobrança fica com o sistema. A parceria fica com a torcida.").
  **Regra nova de copy:** cada frase se entende sozinha, falada e no mudo; nada que dependa de pontuação para virar o
  sentido. A mesa aprovou a v2 com 9 em clareza: a mesa também passa a aplicar essa regra (pacote r3).
- **Mesa r3 (v3): 8,93** (a 2ª frase da virada, "A parceria fica com a torcida", não se entendia sozinha). **r4 (v4):
  9,03, todos ≥ 9**, sem veto: "Quem cobra é o sistema. A diretoria continua parceira do sócio." Vai ao dono.
- Dono notou que a v4 passou "no limite" (gancho, promessa e argumento travados em 9,0 desde a r2, pelos mesmos
  motivos) e pediu para subir os três, mantendo o CTA. **Lição:** passar de 9 não basta; ler o "por que não é 10"
  acumulado das rodadas e atacar o que se repete. **v5 r5 9,18** (gancho com "sua" e a dor no 1º segundo; "a carteirinha
  vence e o desconto no ingresso pausa", do tamanho do produto; sem a batida repetida antes da virada). **v6 r6 9,35**
  (sujeito no "voltam", "a mensalidade" no gancho; post sem prometer modo demonstração antes da aprovação). Vai ao dono.

## 22/12/2026 · Sócio em dia: portão visual ABAIXO DA META (8,27)

- Direção "a placa que apaga e reacende sozinha"; telas reais gravadas no ambiente local (relógio fixo, Bruno da torcida
  fictícia Guarda Violeta); rubrica visual nova (11 critérios, mínimo 9).
- **Mesa visual r1 7,5 (vetos de motion e roteirista) → r2 7,97 (sem veto) → r3 8,27 (sem veto).** Limite de rodadas
  usado; diagnóstico em `campanhas/2026-12-21-socio-em-dia/auditoria-visual/rodada-3/diagnostico.md`.
- O que funcionou (citado por 3+ cadeiras): o arco placa → vidro do celular → placa reacesa; o carimbo recortado do print
  real; o céu opaco sob a frase; a cor do destaque seguindo a mensagem (dor em branco, solução em azul).
- **Lições:** (1) cena 3D da marca sem tone mapping (`flat`): com ACES o azul da marca vira lavanda/cinza; mais luz = o
  mesmo azul × brilho. (2) Nunca flash branco: luz nasce de um ponto e fica dentro do vidro. (3) Num bloco de produto com
  8 acontecimentos em 4 s, o ritmo não passa sem o take de voz com pausas: gravar a voz ANTES do portão visual da
  próxima peça. (4) A cor da torcida de demonstração ocupa a tela toda nos macros: escolher o tema da torcida de
  demonstração pela marca da peça antes de gravar as telas. (5) Estado que o produto não tem (VENCIDA + ATIVO juntos)
  aparece em troca por mistura: trocar camada a camada.

## 22/12/2026 · Sócio em dia: melhorias grandes antes da r4 (dono: "não renderize, não ligue o áudio")

- Take da voz recebido (`audio/socio-em-dia/take/take-1-lucas-z.mp3`, 27,17 s), **ainda não ligado** por pedido do dono.
- **Pós-processamento instalado** (decisão pedida pela skill `somos-luz-e-acabamento`): `postprocessing@6.39.5` e
  `@react-three/postprocessing@3.2.2`, versão exata; `npm ls` com uma cópia de three, postprocessing e fiber. Uso só no
  mundo 3D (`Acabamento` em `biblioteca/Atmosfera3D.tsx`): DOF no herói, bloom por luminância (limiar 1,05; a tela e as
  placas não florescem), vinheta leve. Nunca na tela do produto (o celular é outra camada). **Custo medido** (still do
  quadro 660, nuvem, cache quente): 5,3 s com o composer, 4,2 s sem (+~25%). O composer nasce depois do 1º `advance` do
  Remotion e o still saía preto: `DesenharComComposer` segura o render 4 quadros do navegador e desenha de novo.
- **Névoa visível**: só no gancho (o plano único de névoa da peça), azulada e atrás do herói. **Feixes de refletor
  testados e retirados**: no 9:16 com a frase em cima, só cabiam atrás do texto (H2).
- Onda: a placa sobe e inclina na passagem da crista (`crista`/`PULO` em `ArquibancadaTorcida`); onda mais lenta
  (espalha 420); câmera final mais perto (herói ≈ 210 px).
- Luz do QR em forma de placa (fio nítido azul, sem flash branco); o carimbo VENCIDA descola quando o fio passa por ele.
- Enquadres do produto com escala estável (0,88–1,0, sem salto para macro); o que se lê abaixo do céu e na zona
  essencial; destaque no aviso da compra (o resto baixa; "Preço de sócio liberado" com contorno azul).
- Frase: palavras pré-desenhadas a 20% ("fantasma") que acendem com a voz; sem blur animado.
- Rascunho digitado a ~27 caracteres/s (era 37).
- **Telas regravadas com a torcida fictícia "Guarda Anil"** (azul e branco, escudo próprio sem estrelas; buscas no
  `LEIA.md` das telas). Mesmo layout pixel a pixel. As faixas claras da carteirinha são a cor secundária da torcida
  (desenho do produto), não defeito.
- **Não feito, de propósito:** "Pagamento confirmado!" (o bloco já tem 8 acontecimentos em 4 s; o ATIVO é a
  confirmação). Segurar "Quem cobra é o sistema" ≥ 2 s depende da voz: fica para quando o dono liberar o áudio.
- **Mesa r4: 8,69** (sem veto; fidelidade 9,03, técnica 9,0). Correções para a r5: gancho num empurrão só em escala log
  (a placa cinza com ~200 px desde o 1º quadro; as vizinhas baixam a ~80%); placa reacesa clareada no matiz da marca
  (`matizFixo` em `ArquibancadaTorcida`: mistura em sRGB com #8FB0FF; multiplicar saturava em ciano e misturar com branco
  em espaço linear virava lavanda) e câmera final mais alta (herói inteiro); onda sem sorteio por placa, pulo 1,5×;
  luz do QR que nasce de um ponto e cresce sem piscar; carimbo que sobe 66 px e gira 8° ao descolar; botão do Pix no
  centro; lista do Pix e resumo da compra baixam; aviso pausado em âmbar (o do produto); luz azul atrás apagada na
  vencida; fantasma da frase neutro e 1ª palavra acesa no quadro 0; "Sócio desde nov/2026" (semente com `criadoEm`
  19/11/2026 e carteirinhas regravadas). **Lição:** clarear cor em three.js com `lerp` acontece em espaço linear; para
  manter o matiz, converter para sRGB antes de misturar.
- **Limites declarados pela mesa (r4):** 3D acima de ~9,3 com gente na arquibancada (silhuetas, braços) pede asset 3D de
  multidão com licença livre; ritmo não passa de ~8,5 sem ligar a voz (as seguras das palavras dependem do take).
- **Mesa r5: 8,79** (sem veto; tipografia 9,03, fidelidade 9,17; mockups 8,97, direção de arte 8,93, composição 8,88,
  efeitos 8,8, animação 8,83, técnica 8,8, motion 8,5, ritmo 8,5, 3D 8,3). Consenso de 3 cadeiras: a placa reacesa
  clareada com #8FB0FF lê pastel/lilás (nesta peça, placa de outra cor = "atrasou"): manter #2E6BFF/#3D7BFF e dar o
  destaque por emissão + halo + bloom. Outros pedidos: carimbo descolando em 16 quadros; trocas de página num movimento
  só na escala final (q308, q388, q450, q526); lista e botão do Pix a 30% durante a luz; resumo da compra (taxa 10%)
  a 20%; "voltam" junto com o ATIVO. Limites: ritmo ≥ 9 só com a voz ligada (as 3 cadeiras); 3D ≥ 9 pede material
  melhor nas placas (reflexo de ambiente, sombra de contato) e acima de ~9,3 um asset de multidão com licença livre.

### Sócio em dia · preparo da r6 (22/12/2026)

- **Ordem do dono:** todos os critérios acima de 9; voz só na prévia; sem render final antes do ok dele (`04-plano-r6.md`).
- **Voz:** take do Lucas Z sem acelerar nem esticar (V1); só silêncios alongados. `tempos.ts` e legenda saem do take.
- **Skills novas, com o ok do dono:** `soundexpert`, `motionboard`, `threejs-ops` (ver `PROCEDENCIA.md`).
- **Motion blur de verdade só onde há gesto rápido** (viradas, carimbo, logo): `biblioteca/Borrao.tsx`, 7 a 15 instantes por
  quadro com obturador centrado. As trocas de página borram dentro do vidro (uniform `rastro`). **Lição:** somar cor em
  frações arredonda em 8 bits e o branco vira ciano; com fundo transparente, some só a forma em 15 amostras (255 / 15 =
  17) e aplique a cor depois.
- **Som físico, nunca melódico:** acorde e nota subindo em mudança de interface soam a som de IA. A luz é disjuntor e reator de
  refletor (120 Hz = 2 × a rede de 60 Hz), o ATIVO é um encaixe, o varrer é ar que aperta até a chegada. Pico do sopro no
  quadro mais rápido; contato no quadro, nunca depois.
- **Fechamento:** estava parado por ~4 s. A câmera segue subindo e, em "no ar.", a arquibancada acende de novo em onda.
- **Render na nuvem:** a assinatura desenhava 4 cenas 3D ao mesmo tempo e estourava o tempo. A frente da placa que já está de
  costas não é mais desenhada, e a prévia sai em sequência de imagens por trecho (refaz só o que mudou).
- **Mesa r6 (prévia com voz): 8,46, com veto** da cadeira de motion. O número inclui o controle técnico zerado pela meia
  resolução da prévia (técnica 4,25). Direção de arte 8,9, fidelidade 8,97, motion 8,7, animação 8,7, efeitos 8,65, tipografia
  8,6, ritmo 8,57, mockups 8,5, composição 8,48, 3D 8,3. O fechamento entrou na avaliação pela 1ª vez e trouxe o veto: a
  chamada estava fora da zona essencial (abaixo de y 840 o limite é x 780).
- **Correções da r6 (prévia 2):** fechamento inteiro em y 270–840, botão azul cheio (igual ao "Pagar no Pix"), véu atrás do texto e
  a onda acesa embaixo; placas do logo com luz de papel e rastro de 51 amostras; +14 quadros de silêncio depois de "sócio." (peça
  com 29,53 s; a bateria espera os mesmos 14 quadros dentro do silêncio do carimbo); ATIVO e "Preço de sócio liberado" ~10 quadros
  antes; o carimbo sai por cima antes de o selo virar ATIVO; facho macio no lugar do fio de "scanner"; página do Pix apagada
  enquanto a luz abre; celular com a página inteira (total e "Continuar") e luz atrás, e a tela acende no azul da placa na virada.
- **Gente em superfície contínua** (`biblioteca/malhaSdf.ts`): mãos, mangas, ombros e cabeça saem de uma função de distância,
  sem emenda de peça. Malha fina só a até 2 lugares do herói; leve no resto. Malhas em cache por aba (o rastro monta a cena 15×).
- **Taxa de 10%:** aparece pequena no recuo do celular ("Taxa de serviço (10%) R$ 12,00"), porque é a tela real inteira. O dono
  já autorizou a taxa na comunicação; se ele preferir fora, voltar `fim` para 1300 em `Produto.tsx`.
- **Mesa r7 (prévia 2): 8,82, sem veto; ainda ABAIXO DA META.** Comparação justa (sem o zero automático da meia resolução): r5
  8,79 → r6 8,63 → r7 8,82. Direção de arte 8,85, composição 8,88, motion 8,7, 3D 8,3, animação 8,93, efeitos 8,8, tipografia
  9,03, mockups 8,8, ritmo 8,7, fidelidade 9,23, técnica 9,0. Abaixo da r5: direção de arte e mockups. O `qc.json` de prévia em
  meia resolução não entra mais na conta (fica como `qc-previa.json`).
- **Correções da r7 (prévia 3; ainda sem nota):** o corpo sobe junto com a placa na onda (a mão saía da manga); o brilho da placa
  herói foi para trás do corpo (o plano aditivo cortava os braços); vizinhas sem lilás; a câmera entra no selo ATIVO (~43 px,
  y 1035); a luz do QR abre lisa e só depois mostra o cartão; o carimbo sai por trás do céu; o quadro vira quatro placas azuis e
  só então gira, com rastro; +8 quadros depois de "sócio." (29,8 s).
- **Lição:** halo aditivo é um plano: na frente do corpo, ele apaga o que está atrás e "corta" o que está na frente.
- **Mesa r8 (prévia 3, 29,8 s): 8,85, sem veto; ainda ABAIXO DA META.** Direção de arte 8,98, composição 8,85, motion 8,6, 3D 8,5,
  animação 8,93, efeitos 8,75, tipografia 9,1, mockups 8,9, ritmo 8,77, fidelidade 9,23, técnica 8,7. Só tipografia e fidelidade
  passam de 9. Ganho de 0,03 sobre a r7: dentro da variação entre avaliadores, não prova melhora. Motion (8,7 → 8,6), efeitos
  (8,8 → 8,75), composição (8,88 → 8,85) e técnica (9,0 → 8,7) caíram.
- **O que a mesa pediu em comum:** "PLANO / Mensal" cortado no macro do ATIVO (5 das 6 cadeiras); o QR vira um
  retângulo azul liso (466–474; 5 das 6); as placas azuis entram por opacidade e se sobrepõem na queda para o logo (699–731); rascunho e
  frase disputam leitura (128–196); mãos e corpos em close.

### 23/12/2026 · Sócio em dia: prévia 4 (depois da mesa r8, ainda sem nota nova)

- **O que mudou:** selo ATIVO sem corte (a câmera assenta 4 quadros depois do selo, k 1,09); a luz do Pix nasce no contorno
  exato do QR; a assinatura nasce de quatro placas da arquibancada que crescem (6 quadros) e só então giram; rascunho
  inteiro legível do 151 ao 182; 5 quadros a mais de silêncio antes de "Pagou". Total 899 quadros (29,97 s; limite do dono: 30 s).
- **Causa do "amarelo mostarda" e do escurecimento na entrada do borrão:** a pilha de opacidades 1, 1/2, 1/3… arredonda para
  baixo a cada camada (~6 níveis com 15 amostras). O `Borrao` agora tira a média em árvore (medido: 1 a 3 níveis). Na soma
  (`transparente`), some só a FORMA com 51 amostras (255/51 exato) e aplique a cor depois.
- **Conferência que achou isso:** diferença média entre quadros vizinhos na prévia inteira, procurando picos isolados. Vale
  rodar em toda prévia: folha de contato não mostra salto de brilho.
- **Modelos 3D prontos (pesquisa; NADA instalado, depende do dono):** mãos do Godot XR Tools (CC0) e pessoas do Microsoft
  Rocketbox (MIT, guardar o aviso junto). Os rostos do Rocketbox partiram de fotos reais alteradas: nunca em close. Fora:
  capuz na cabeça, estampa, logotipo. Descartados por licença ou conta: Mixamo, Renderpeople, Ready Player Me, Sketchfab.
- **Mesa r9 (prévia 4, 29,97 s): 8,98, sem veto; ainda ABAIXO DA META por 3 critérios.** Direção de arte 9,0, composição 8,88,
  motion 9,1, 3D 8,6, animação 9,1, efeitos 9,0, tipografia 9,07, mockups 9,0, ritmo 8,8, fidelidade 9,27, técnica 9,0. Oito dos onze
  chegam a 9 (na r8 eram dois). Nenhum critério abaixo da r5; só tipografia caiu contra a r8 (9,10 → 9,07). Motion, 3D e
  técnica têm uma cadeira só: o número delas oscila mais. Cinco das seis cadeiras aprovam com condição; produto aprova sem.
- **O que falta para 9 em tudo:** composição (fechamento apertado: logo, frase e botão com peso parecido; céu preto corta o
  e-mail; fatia do avatar no ATIVO), ritmo ("sócio." some antes de a voz acabar, erro da prévia 4; VENCIDA, aviso e ATIVO pedem
  mais tempo parado) e 3D (mãos, punhos e corpos em close). Cuidado apontado: fixar a pele do trio do close, para a de quem
  atrasou não ser a mais escura por sorteio.

### 23/12/2026 · Sócio em dia: teste de mãos e pessoas de biblioteca (aguarda o dono)

- Dono: "Corrigir e testar 3D". Baixados só no ambiente de teste: mãos do Godot XR Tools (CC0) e duas pessoas do Microsoft
  Rocketbox (MIT, `Male_Adult_20` e `Male_Adult_04`). **Nenhum modelo está no Git**; o código do teste está (`scripts/assar-gente.mjs`,
  `src/biblioteca/genteReal.ts`, composições `TesteGenteReal` e `TesteGenteCodigo`). O vídeo continua com a torcida feita em código.
- Resultado: nos planos abertos (640, 675) o corpo deixa de ser um "ovo" (ombro, moletom, jeans); no close a mão ganha junta e unha.
  Pendente se entrar: mindinho atravessa o cartão em 616; licenças em `PROCEDENCIA.md`; versão leve para a torcida inteira.
- Defeito achado e corrigido: clarão branco de 1 quadro na quina da placa (quadro 640, também na prévia 4) era pixel inválido
  (NaN) espalhado pelo bloom; os três materiais da arquibancada agora zeram pixel inválido.
- Luz quente nas mãos também no gancho: testada e desfeita (manchava a placa de marrom).

### 23/12/2026 · Sócio em dia: rodada 10 (prévia 5), 8,95, abaixo da meta

- r9 → r10: direção de arte 9,0 → 9,0; composição 8,88 → **8,78**; motion 9,1 → 9,1; 3D 8,6 → 8,6; animação 9,1 → 9,13;
  efeitos 9,0 → **8,9**; tipografia 9,07 → 9,03; mockups 9,0 → **8,87**; ritmo 8,8 → 8,93; fidelidade 9,27 → 9,27; técnica 9,0 → **8,8**.
- O que derrubou: o novo enquadre do ATIVO (cartão de borda a borda, sem avatar, com a emenda serrilhada da captura embaixo: `sf-521`)
  e o contorno nítido solto do corpo borrado das 4 placas (`sf-703`, já existia). Ritmo subiu, mas não chegou a 9.
- Consenso para a prévia 6: `fim` da carteirinha em 2531, cartão menor com destaque no selo ATIVO; contorno das placas junto do
  borrão; topo do celular com respiro; toque e Pix 6 quadros antes; onda mais legível; frase da dor sai até 212.
- 3D: motion pede mãos de modelo, torcida pede corpo com roupa. É o que o teste das pessoas resolve; aguarda o ok do dono.

### 23/12/2026 · Sócio em dia: o dono fecha com a prévia 4

- "Não vamos insistir. Eu vou usar a prévia 4." Entregue em Full HD (`campanhas/2026-12-21-socio-em-dia/entrega.md`). O código atual da
  composição é o da prévia 5; o vídeo publicado sai do commit `61757ce` + guarda do clarão. O 3D das pessoas não foi adotado.

## 23/12/2026 · Festa: nova pauta sem "sócio", copy aprovada pela mesa

- Dono: "trabalha em outra coisa, para não ficar citando o sócio novamente". Pauta escolhida pelo diretor dentro do limite que ele deu em
  21/12 ("no máximo festas/eventos"): quem organiza a festa passa a noite na porta conferindo comprovante (`campanhas/2026-12-23-festa/`).
- Mesa de copy: r1 8,85 · r2 9,05 (clareza 8,8) · r3 9,08 (argumento 8,8) · **r4 9,15, todos ≥ 9**, cinco APROVA sem condição. Vai ao dono.
- **Lições:** "Ninguém confere X" sozinho soa a descontrole (use "ninguém precisa"); a prova diz a causa (o pagamento libera o ingresso), não
  só o efeito; "Agora o dinheiro cai na conta da torcida" insinua que antes não caía. A Caravana guardada usa frases parecidas: reescrever.

### Festa: o dono pediu 9,5 em tudo (23/12)

- Mais quatro rodadas: r5 9,02 (gancho em pergunta repetia a Sócio em dia e a virada prometia demais) · r6 9,34 · r7 9,32 · r8 9,33. Ver
  `auditoria-copy/rodada-8`. Da r6 à r8 a nota estabilizou: cada troca de frase resolve um ponto e abre outro do mesmo tamanho.
- Extensão e fidelidade chegam a 9,5. Objetivo, gancho, promessa e CTA: as cadeiras dizem que texto não move mais (imagem, retenção e
  cadastros reais). **Lição:** perguntar "resolve no texto?" a cada nota abaixo da meta, já na 1ª rodada, para saber quando parar.

### Festa: teste cego de ideias (r9, 23/12)

- Dono: "ainda dá para melhorar… o caminho é esse". Quatro roteiros às cegas, com a v8 misturada: v8 9,06 · "menos quem organizou" 9,06 ·
  "trezentos comprovantes" 8,85 · "200 pagaram, 230 entraram" 7,83 e **vetado** (insinua quem entrou sem pagar).
- **Lição:** a mesma v8 tirou 9,33 avaliada sozinha e 9,06 ao lado de outras. Nota isolada tem folga de uns 0,3; para escolher, compare
  às cegas com a versão atual no meio.
- A v8 ganha em argumento e fidelidade; a "surpresa" ganha em linguagem, gancho e extensão. A r10 testa três fusões.
- r10 (três fusões): "perda direta" vence por 5 a 0. "Só a sua diretoria não curtiu" caiu porque soa "não gostou"; "conferiu trezentos
  comprovantes" caiu por afirmar número hipotético como fato. A r11 testa a vencedora contra a mesma com as trocas que a mesa pediu.
- r11: a versão com as trocas vence por 5 a 0 (virada "sai da porta e curte a festa" em 1º para três cadeiras). A v9 aplica o que convergiu:
  "Lista no grupo não confere o Pix" (duas cadeiras escreveram a mesma frase) e "libera o ingresso". Vai à r12 para nota na régua normal.
- r12 (nota avulsa da v9): **9,36**, tudo ≥ 9,3; extensão e fidelidade 9,5; cinco aprovações sem condição. Contra a v8 (9,33) a diferença está
  dentro da folga da nota avulsa, e a v9 nunca foi comparada direto com a v8. Objetivo, gancho, promessa e CTA: todas as cadeiras que os
  pontuam dizem que **não sobem com texto** (retenção, imagem, cliques, cadastro). A v10 aplica dois ajustes da r12 ("Você escala alguém
  pra ler o QR na porta" e "quando a torcida estiver no ar"), **sem nova nota**. Aguarda o dono.
- **Copy v10 da Festa APROVADA pelo dono (23/12/2026).** Texto da voz em `audio/festa/take/PARA-ELEVENLABS.md` (Lucas Z, Speed 1,0).
  Próximo: o dono gera o take; depois, direção visual começando pela cena da porta.
- **Voz da Festa recebida (23/12):** Lucas Z, 27,1 s (fala até 26,7 s); transcrição local bate nas 8 frases. A frase mais corrida é a última
  (~7,4 sílabas/s; média 5,9). Direção de arte v1 em `02-direcao-de-arte.md`: a porta que abre e fecha a história, câmera = diretoria.
  Dois styleframes prontos, sem nota da mesa. **Aguarda o dono dizer se a ideia da porta segue.**
- **O dono reprovou a porta em 3D (23/12):** "Tudo muito ridículo. Tem que pegar imagens reais, comprovantes reais." Virou a H8. Busca em
  banco gratuito: Mixkit (licença varia por clipe; só `videoFree` serve, `videoRestricted` não) e Coverr (livre, mas mistura clipe de IA e
  "Premium"). As festas achadas são balada estrangeira, sem cara de torcida; de útil, só `mixkit 341` (mãos sob lâmpadas, sem rosto).
  Pexels e Pixabay recusam acesso automático daqui. Caminho: filmagem do dono + Pix de verdade com dados cobertos. O código da porta fica
  só como histórico.
- **Festa, direção v2 (23/12):** o dono escolheu banco de vídeos. Três clipes do Coverr e um do Mixkit (licenças em
  `public/festa/LICENCAS.md`); telas da festa gravadas de novo com o módulo de sócios desligado e o Pix confirmado pelo aviso
  da Pagar.me (`pagarPix` com `"aviso": true`). A cena 3D saiu do código (fica no histórico do Git).
- **Festa, prévia 1 (23/12):** 29,7 s, −14,2 LUFS, transcrição bate nas 8 frases. Enviada ao dono, **sem nota da mesa**. Pendente:
  comprovantes de Pix verdadeiros (gancho e bloco 2), termos gerais do Mixkit, e a mesa visual depois do ok do dono.
- **Festa, resposta do dono à prévia 1 (23/12):** direção com filmagem real **aprovada**; pediu para tirar as lâmpadas do fim, trocar
  algumas cenas, resolver a lentidão e acertar textos fora da voz e da cena. O que mudou na prévia 2:
  - **Sincronia:** o tempo por palavra do whisper (`-ml 1`) errava até 0,8 s dentro da frase. Agora `-dtw small -nfa`, em dois passes que
    concordam, preso ao começo real da fala. O resultado na tela (LIBERADO, JÁ UTILIZADO) cai na palavra que o explica.
  - **Tranco:** clipe de 24/25 q/s vira 30 q/s casando quadro com quadro (`setpts=N/30/TB`), nunca repetindo quadro. A subida do
    ingresso no leitor é refeita a 30 q/s sobre os prints reais (a gravação saía a ~7).
  - **Prévia leve:** prévia para o dono vai em 720p e poucos MB; Full HD só na entrega final.
- **Festa, resposta à prévia 2 (23/12):** só a primeira cena muda (nada de rosto: homem de costas, tipo segurança, num portão); o
  resto agrada, sincronia melhor; pediu mais som em cada movimento e gostou das telas do sistema. Prévia 3: homem de costas no vão
  com a festa acesa atrás, 28 efeitos presos à ação da tela (`audio/festa/efeitos.mjs`), dedo tocando no Pix, resultado que bate e recusa
  que balança.
- **Festa, copy v11 (23/12):** o dono apontou que "Lista no grupo não confere o Pix" custa entender e que o gancho tinha palavras demais.
  Aprovou: "Sua diretoria sempre perde a festa da torcida. Fica na porta, conferindo lista do grupo e comprovante." Voz: take 2 (só as
  duas frases) emendado no take 1 (mesma altura de voz, 117 × 118 Hz; +1,7 dB). A peça passa a 28,2 s. Mandou seguir para a mesa visual.
- **Festa, mesa visual, rodada 1 (23/12):** 7,32, bloqueada por dois vetos (motion e roteirista): texto na faixa que o Reels cobre e "sai da
  porta" visível por 0,33 s. Corrigido na rodada 2: porta refeita em camadas (o bloco preto ao lado do braço era a lixeira do clipe), travessia
  pela mesma porta na virada, luz âmbar única, frase que acende com a voz, convite de porteiro e aviso "Código Pix copiado" reais, horário da
  portaria coerente. Procuramos bateria de torcida em banco livre: só há djembê e bateria de rock; não usamos (soaria "de fora").
- **Festa, mesa visual, rodada 2 (23/12):** 8,20, sem veto (rodada 1: 7,32). Consenso: mão no celular parecia num jardim, público se dissolvia no
  piso na travessia, festa apagava logo depois de abrir, convite sem gesto, frase larga demais. Na rodada 3: mão no celular à noite (Coverr,
  `texting-at-twilight`); a câmera atravessa a porta e segue dentro da festa numa tomada só, com luz constante; convite gravado em janela baixa
  (`ALTURA_JANELA=480`) com toque em "Enviar convite"; telas sem a margem vazia (texto miúdo ~38 px); frase no corpo 78; a festa se fecha e
  vira o quadrado amarelo do logo. Bandeira lisa em banco livre não existe: teto de "é de torcida mesmo" depende de filmagem do dono.
- **Festa, mesa visual, rodada 3 (23/12):** 8,44, sem veto (7,32 → 8,20 → 8,44). Consenso: frase final nascia sobre rosto e mãos, clarão verde-oliva,
  toque em "Enviar convite" na faixa do Reels, mão do celular parecia de outra pessoa e lugar. Corrigido na rodada 4. **Lição:** limitar
  a alta luz canal por canal muda a cor (dourado vira oliva); limite pelo canal mais alto. **Teto sem material do dono:** três cadeiras
  dizem que direção de arte não chega a 9 sem festa de torcida filmada e comprovantes reais.
- **Festa, mesa visual, rodada 4 (23/12):** 8,69, sem veto (7,32 → 8,20 → 8,44 → 8,69); animação e tipografia em 9. Consenso: público acabava em
  linha reta (telão), fundo das telas genérico, QR chapado no leitor, celular da mão com borda quebrada. **Lição:** conferir gesto de
  mão em todos os quadros e em tamanho real; eu tinha dito ao dono que a mão quase não aparecia e ela ficava ~1,1 s.
- **Festa, mesa visual, rodada 5 (23/12):** 8,69, igual à rodada 4: ajuste fino parou de render, o limite era a filmagem do público. A mão com gesto
  ofensivo ainda aparecia no fecho e no gancho, embora eu tivesse dito ao dono que saíra (corrigido com o dono: não publicar a prévia 8). Na rodada 6
  o clipe de show saiu da peça inteira, entraram dois da Coverr (público de costas; bandeira lisa em contraluz) e as telas foram regravadas com a festa em
  20 de março. **Lição:** trocou ou recortou filmagem, confira gesto no vídeo inteiro, não só na cena mexida. Recortar a bandeira de um clipe e colar em
  outro ficou com cara de montagem: foi descartado.
- **Festa, mesa visual, rodada 6 (23/12):** 8,65, sem veto (8,69 na 5). Mockups e tipografia subiram; a virada nova derrubou efeitos (7,85) e técnica (8,9): tarja preta
  no vão, blocos de compressão e festa escurecendo depois do impacto. **Lição:** `Image.transform` pinta de preto o que está fora do clipe (estender a borda antes);
  compensar luz de clipe escuro levanta sombra e blocos (melhor ir e voltar no trecho aceso); recortar o público pela própria contraluz
  e pôr atrás a festa do gancho resolve continuidade e bandeira de uma vez.
- **Festa, mesa visual, rodada 7 (23/12):** 8,75, sem veto (8,65 na 6). Passam de 9 só tipografia e técnica. Consenso: sombra da frase com fim visível na virada e,
  de novo, gesto de mão (entre 20,0 e 20,9 s a mão erguida fechava um "OK"), embora eu tivesse dito ao dono que só havia mãos abertas (prévia 10). Corrigido
  na prévia 11, junto com os tempos do ingresso e do convite. **Lição:** a conferência de mão é ampliada, a cada 3 quadros e no clipe de origem; folha
  pequena não serve. As cadeiras estimam em 0,2 a 0,4 o peso, em direção de arte, da falta de torcida filmada e de comprovantes reais.
- **Festa, mesa visual, rodada 8 (24/12):** 8,80, sem veto (8,75 na 7). Motion, tipografia, fidelidade e técnica em 9 ou mais; faltam direção de arte 8,73,
  composição 8,82, profundidade e luz 8,20, animação 8,73, efeitos 8,35, mockups 8,90 e ritmo 8,87. Consenso: mastro serrilhado, mastro aparecendo por
  dentro do cabelo, chegada lendo como cinema, festa escura no auge, segunda puxada do polegar sem efeito. Corrigido para a rodada 9.
  Decisão do dono: não haverá filmagem de torcida nem comprovante dele; **nenhum dado de recebedor de Pix aparece, nem parcial**.
  **Lição:** recortar nítido e só depois desfocar; ao contrário, os dedos finos somem e a mão aberta parece um dedo levantado (pego antes de publicar).
- **Festa, mesa visual, rodada 9 (24/12):** 8,81, sem veto (8,80 na 8). Em 9 ou mais: animação, tipografia, fidelidade e técnica. Faltam direção de arte 8,67,
  composição 8,85, motion 8,70, profundidade e luz 8,20, efeitos 8,50, mockups 8,90 e ritmo 8,83. Quase tudo no trecho 17,3 a 20,8 s: a filmagem da bandeira
  acaba na borda do quadro original (pano de base reta, mastro solto) e, no gancho, uma cabeça da festa era maior que a do homem. Corrigido para a rodada 10.
  **Lição:** antes de recortar um elemento de um clipe, conferir se ele cabe inteiro no quadro de origem; se não couber, completar a forma na máscara.
- **Festa, mesa visual, rodada 10 (24/12):** 8,70, sem veto: **caiu** (8,81 na 9). Só fidelidade 9,07 e técnica 9,45 passam; direção de arte 8,73, composição 8,63,
  motion 8,60, profundidade e luz 8,10, animação 8,77, efeitos 8,25, tipografia 8,90, mockups 8,83 e ritmo 8,80. Duas causas foram mudanças da própria rodada:
  "Convite enviado" encolhido a uma tira (cinco cadeiras) e a sombra da frase desenhando uma faixa no céu (quatro). A terceira é antiga: cabeças grandes na volta à
  porta. Corrigido para a rodada 11. **Lição:** resolver "texto demais" cortando a tela esvazia o quadro; manter o tamanho da janela e esconder o que não se lê.
- **Festa, mesa visual, rodada 11 (24/12):** 8,78, sem veto, seis "aprova com condição". Passam tipografia 9,07, fidelidade 9,07 e técnica 9,35; animação 8,97,
  ritmo 8,93, motion 8,80, direção de arte 8,70, mockups 8,70, composição 8,63, efeitos 8,50, profundidade e luz 8,20. Queixas de consenso: haste no ar e tarja preta na
  volta à porta, aviso cortando "E-mail enviado", mastro saindo do ombro do homem no gancho, fundo marrom liso nas telas, céu de pôr do sol. Todas mexidas na prévia 16
  (QC 10/10), que **não passou pela mesa**. **Lição:** rearrumar um print real (apagar parágrafo, mover aviso) fere a H7; mostrar o print como ele é resolveu.
  Sete rodadas entre 8,65 e 8,81: profundidade e luz (8,1 a 8,2) e a energia da festa são limite do material de banco. Publicar ou seguir é decisão do dono.
- **Festa fechada (24/12):** o dono escolheu "Fechar em Full HD" com a prévia 16. Entrega, legenda e SHA em `campanhas/2026-12-23-festa/entrega.md`. Falta só o desempenho depois de publicar.
