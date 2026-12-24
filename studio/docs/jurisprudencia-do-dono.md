# Jurisprudência do dono

Fonte única das regras que o dono deu ao estúdio, com a fala de origem e como conferir. Toda skill própria do estúdio
(`somos-*`) e toda auditoria citam este arquivo pelo código (H1, M2…). Regra nova do dono entra aqui **antes** de
qualquer outra coisa, com data e fala. Quando uma regra daqui diverge de uma skill de terceiros, vale a daqui.

## Harmonia e composição (retorno de 16/10/2026 sobre a apresentação v2)

| Código | Regra | Fala do dono (essencial) | Como conferir |
|---|---|---|---|
| H1 | **Um foco por quadro.** Um herói por plano; tudo o mais apoia ou some. | "tá lá uma gravação de tela, um quadradão, embaixo tem um celular, atrás tem algo que chama muita atenção, vários quadradinhos, além da legenda… tem que ter uma harmonia" | Em cada quadro da folha de contato dá para apontar um único herói em 1 s. Nunca cartão + celular + fundo ativo ao mesmo tempo. |
| H2 | **O fundo não compete.** Nas cenas de produto o fundo é escuro, calmo, parado ou quase; sem grade, sem placas piscando, sem partículas. A arquitetura visual da marca (arquibancada/mosaico) aparece só em momentos de capítulo (abertura, virada, final). | idem | Contraste e movimento do fundo menores que os do herói; nenhum elemento de fundo com cor saturada atrás de texto. |
| H3 | **Produto grande e nítido.** A tela do sistema ocupa a maior parte do quadro quando é o assunto (recorte de 80–90% da largura útil); captura em 2–3× e câmera que entra no trecho que importa; texto do app ≥ 40 px no quadro final. | "Alguns mockups de recortes… ficou bom, mas pode ser melhor… Eu digo o tamanho mesmo." | Medir em pixels no quadro final (largura do recorte, altura do texto). |
| H4 | **Sem assinatura, nome, slogan ou rótulo na tela durante a peça.** Nada de "SOMOS ORGANIZADA" no canto, nada de "Torcida Brasil · dados de demonstração". A marca aparece só no fechamento. Dado fictício continua fictício e verossímil; o aviso de que é exemplo vai no **texto do post**, não no vídeo. | "não precisa ter nosso slogan, nosso nome, torcida Brasil, dados de demonstração. Isso foi… uma loucura total" | Nenhum desses textos em quadro algum antes do fechamento. |
| H5 | **Legenda limpa:** sem caixa, 1 a 3 palavras por vez, grande, sempre no mesmo lugar da zona segura, uma só cor de destaque para a palavra-chave, sincronizada com a voz por palavra. | "o legendado do vídeo não tá bom" | Sem fundo/caixa; ≤ 3 palavras na tela; posição constante; tempo de cada palavra = tempo da fala (±2 quadros). |
| H6 | **Mockup de celular bem acabado** (aparelho crível, luz de verdade) ou **sem moldura** quando a câmera entra na tela; nunca um retângulo com borda desenhada. | "O mockup do celular navegando não tá bom" | Aparelho com volume, borda e reflexo críveis; acima de ~2× de aproximação, sem moldura. |
| H7 | **Telas reais do sistema em uso**, gravadas do produto (portaria lendo QR, diretoria no menu criando evento etc.), nunca telas redesenhadas ou inventadas. | "tem que replicar exatamente com a nossa arquitetura" (15/10/2026) | Origem de toda tela em `public/**/…-origem.json`. |
| H8 | **Imagem real, não cena desenhada.** Pessoas, lugares, festa e objetos do mundo (comprovante, porta, salão) aparecem em filmagem ou foto reais; nada de boneco, silhueta desenhada ou papel montado. | "Não, tudo muito ridículo. Tem que pegar imagens reais, comprovantes reais." (23/12/2026, sobre a porta 3D da Festa) | Origem e licença de cada imagem em registro; comprovante verdadeiro, cedido pelo dono, com dados pessoais cobertos. |

## Voz e som

| Código | Regra | Fala do dono | Como conferir |
|---|---|---|---|
| V1 | **Voz primeiro:** o vídeo é montado no tempo da narração; nunca esticar/desacelerar a voz para caber. | "a narração não ficou nada boa" (16/10/2026, voz de anúncio rápida e depois desacelerada) | Nenhum `tempo` ≠ 1 nas falas; cortes casados com a fala. |
| V2 | **Voz de narração, não de anúncio:** brasileira, tom de conversa de quem é da diretoria, sem pressa (≈ 2,2–2,5 palavras/s). O dono gera na ElevenLabs com a configuração que o estúdio entrega. | idem | Configuração em `audio/<peça>/take/PARA-ELEVENLABS.md`; ritmo medido em `tempos.json`. |
| V3 | **Música:** percussão de torcida bem-vinda; trilha sem licença a pagar (CC0/autoral), com prova arquivada. | "procurar uma música que não tem licença" (15/10/2026) | Linha em `audio/LICENCAS.md` + procedência. |

## Conteúdo e formato

| Código | Regra | Fala do dono | Como conferir |
|---|---|---|---|
| C1 | **Peças curtas, uma por tópico.** Nada de apresentação que passa por tudo. A primeira: **estrutura de sócios**. | "pode ser menos comprida, ficou muito grande, pode ser uma apresentação para cada tópico" (20/12/2026) | Um tópico por peça; duração-alvo definida no briefing (referência: 15–25 s). |
| C2 | **A torcida ganha com a operação: aproximadamente 8 a 10% de cada transação.** | "além da organizada ter lucro a partir dessa operação, ganhando aproximadamente 8 a 10% de cada transação" (20/12/2026) | **Frase final pendente de confirmação do dono** (a regra antiga proibia "lucro"); conferir com `conhecimento/verdade-do-produto.md` e `functions/src/dominio/split.ts` (na venda da sede principal as tarifas saem do total; na de subsede a taxa vai inteira). |
| C3 | O roteiro e o conteúdo da apresentação agradaram; o problema foi a forma. | "o conteúdo em si, o roteiro, me agrada" (16/10/2026) | Reaproveitar frases aprovadas quando o tópico bater. |
| C4 | Sem preço de plano da plataforma; sem verde como cor da marca; sem clube ou torcida reais; nunca dizer que a portaria valida sem internet. | decisões de 15/10/2026 | `conhecimento/verdade-do-produto.md`. |
| C5 | **Loja virtual, PDV e projeto completo são da Somos Organizada**, a mesma empresa do plano de entrada. No caso real, quem assina é a Somos Organizada. | "tem que dizer que foi feita pela Somos Organizada […] É a mesma empresa" (24/12/2026) | Nada de "mesma equipe"; a peça não promete loja nem PDV a quem só se cadastra pelo site (`conhecimento/verdade-do-produto.md`). |

## Qualidade

| Código | Regra | Fala do dono | Como conferir |
|---|---|---|---|
| Q1 | **Nota mínima 9,5** na mesa (acima da meta padrão de 9,0). | "Eu não aceito menos da nota. 9,5." (16/10/2026) | `auditoria/rodada-N/resultado.json`. |
| Q2 | **Padrão de publicidade profissional:** design, animação, 3D, efeitos e transições de alto nível, com algo único da marca. | "Tudo tem que ser muito profissional… algo também único, personalizado" (20/12/2026) | Pergunta da mesa: "poderia ser de outra marca?" = reprova. |
| Q3 | **Portões por critério, copy antes do visual.** A copy passa pela mesa de copy (`auditoria/criterios-copy.json`) e só chega ao dono com **todos os critérios ≥ 9**; abaixo disso o diretor revisa (gancho, argumento, extensão, promessa, CTA, linguagem, fidelidade, clareza, objetivo) e volta à mesa. Depois, direção visual e mesa visual, também com 9 em tudo. | "comece a construir a copy… antes de você decidir, você passa pela mesa… Bateu 9 tudo, aí você me manda. E aí depois disso a gente parte para direção visual" (21/12/2026) | `auditoria-copy/rodada-N/resultado.json` com `abaixo_do_minimo` vazio. |
