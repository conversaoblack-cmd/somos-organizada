# Rubrica da mesa visual

Fonte em código: `auditoria/criterios-visual.json`. Portão 2 do processo do dono (Q3): depois da copy aprovada, a parte
visual só vai ao dono com **todos os critérios ≥ 9**. Abaixo disso o diretor corrige e a mesa julga de novo.

| Critério | Peso | O que mede | Conferir com |
|---|---|---|---|
| direcao_de_arte | 14% | uma imagem-conceito própria; "poderia ser de outra marca?" = não passa de 8; continuidade da série | Q2, `02-direcao-de-arte.md` |
| composicao | 10% | um herói por quadro, fundo que não compete, hierarquia, zona segura do Reels, texto nunca sobre o conteúdo lido | H1, H2, folha com zona |
| motion | 12% | curvas e física críveis, câmera com intenção, cada cena nasce da anterior, corrente única, sem vaivém | referência editorial §3, livro de costuras |
| tres_d | 9% | matéria, luz, profundidade e câmera virtual com acabamento publicitário (nada de "3D de apresentação") | `somos-luz-e-acabamento` |
| animacao | 10% | animar o caminho, não a palavra; ações reais nas telas (toques, estados); micro-animações com função | referência editorial §2 |
| efeitos | 7% | luz, brilho, desfoque, névoa e pós com função; sem excesso, sem banding, sem efeito de enfeite | Q2 |
| tipografia | 10% | frase inteira com UMA palavra destacada; Archivo; tamanho e contraste legíveis no celular; entra com a voz | H5, referência §1 |
| mockups | 10% | celular crível ou sem moldura; tela real grande e nítida (texto ≥ 40 px no quadro); origem registrada | H3, H6, H7 |
| ritmo | 8% | velocidade e tempo de leitura; plano ≥ 2 s; respiro antes do resultado; casa com a fala (hipótese: retenção) | V1, tempos |
| fidelidade_visual | 6% | marca (paleta sem verde, Archivo, semântica de cor) e verdade (nada na tela desmente a fala nem o produto) | C4, `verdade-do-produto.md` |
| tecnica | 4% | QC automático + leitura técnica (nitidez, aliasing, cor, quadros) | `scripts/qc.mjs` |

No render final entra também **som** (voz, trilha, SFX com função, mixagem).

## Quem pontua o quê

| Cadeira | Critérios |
|---|---|
| motion-review | todos |
| roteirista | composição, tipografia, ritmo, animação |
| marketing-review | direção de arte, composição, tipografia, ritmo, mockups |
| produto-review | mockups, animação, fidelidade visual |
| torcida-review | direção de arte, fidelidade visual, efeitos |
| estrategia-review | direção de arte, composição |

Âncoras, bloqueios e formato do parecer: iguais a `rubrica.md`. Visual sem direção de arte aprovada no portão não
passa de 7. Meta: média ≥ 9,0 **e** todo critério ≥ 9,0; nota não sobe para bater meta.
