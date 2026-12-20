# Câmera na tela: entrar, segurar, passar do celular ao close e voltar

A câmera conta a história no lugar de setas, anéis e rótulos. Ela tem uma tarefa por vez: levar o olho ao detalhe que
a voz está dizendo e deixar ler (H1, H3). Tudo é função do quadro (keyframes); nada de ruído, mola com sobra ou tremor.

## 1. A câmera 2D do macro

O macro é a gravação nítida (ou o print) desenhada em 2D, com uma câmera de três números por quadro: `cx`, `cy` (o ponto
da captura, em px 3×, que fica no alvo do quadro) e `f` (px do quadro por px da captura).

- Desenhe o `<Video>`/`<Img>` com `width = 1170 × f`, `height = 2532 × f`, `left = Xalvo − cx × f`,
  `top = Yalvo − cy × f`, dentro de um contêiner com `overflow: hidden` do tamanho do recorte. É o mesmo princípio do
  `RecorteGravacao` (`ProvaCard.tsx`) e da conta do `zoom` de layout do `PageCam.tsx` (shotcraft): o navegador rasteriza
  no tamanho final. **Nunca** `transform: scale` para aproximar.
- Não arredonde `left`/`top` por quadro: num movimento lento o arredondamento vira degraus de 1 px.
- O recorte (a "janela" do herói) fica parado no quadro: 860–970 px de largura, acima da faixa da legenda. Quem se mexe
  é a câmera dentro dele. Mudar o tamanho da janela é mudar de plano.
- Sem perspectiva nem inclinação no macro: texto denso se lê de frente (shotcraft Q6). Inclinação só no giro do
  celular, que não é plano de leitura.

## 2. Entrar: curto e firme

- **Duração pela razão de aproximação** (não por número fixo de quadros): `t = 0,55 × |ln(f2/f1)| ÷ ln 2`, limitada
  a 0,30–0,94 s.

  | Razão | 1,25× | 1,5× | 1,75× (frontal → textura 1:1) | 2× | 2,3× |
  |---|---|---|---|---|---|
  | Duração | 0,30 s (9 q.) | 0,32 s (10 q.) | 0,44 s (13 q.) | 0,55 s (17 q.) | 0,66 s (20 q.) |

- **Curva:** `ENTRADA` (`src/lib/movimento.ts`: chega rápido e assenta curto). Deslocamento lateral dentro do macro:
  `FIRME`. Nada de mola com sobra ("passou e voltou") nem fim que continua deslizando.
- **Faixa permitida:** 1,25× a 2,3× por movimento. Abaixo de 1,25× parece tremido; acima de 2,3× a fonte não sustenta
  (troque a fonte, não force a câmera).
- **Quando:** a câmera chega ~5 quadros **antes** da palavra ou da ação que o plano ilustra (o olho já está lá quando a
  coisa acontece). O movimento começa na pausa da voz mais próxima **antes** disso (no máximo 0,8 s antes; nunca
  depois). Os instantes das palavras vêm dos tempos da narração (`somos-legenda-e-voz`); a voz manda (V1).
- **Uma coisa se mexe por vez:** se a gravação está rolando a página, a câmera fica parada; se a câmera está entrando, a
  interface não está rolando. Câmera e rolagem juntas enjoam.

## 3. Segurar para ler

- Parado de verdade: nenhum `pushIn`, deriva ou "respiro" de escala durante a leitura. O que se mexe é o produto (o
  valor entrando, o resultado aparecendo).
- Tempo mínimo: **palavras lidas × 0,3 s + 0,5 s** (um valor "R$ 143,00" conta 2 palavras) e **≥ 1,2 s depois que a
  ação termina**. Ex.: "Torcedor paga R$ 143,00" = 4 palavras → 1,7 s.
- A gravação, no trecho segurado, precisa ter material parado suficiente (por isso o roteiro de captura pede `pausa`
  ≥ 1,5 s depois de cada resultado).
- Um destaque (`Foco`) no máximo, dentro do recorte, entrando junto com a chegada da câmera e saindo antes do corte.

## 4. Passar do celular inteiro para o close

### A · Contínua (uma por peça, no momento mais importante)

Fonte única de verdade: **a câmera 2D** (`cx`, `cy`, `f`) descreve a aproximação inteira, do frontal até a região. O 3D
segue a câmera 2D enquanto aparece:

1. Comece no **frontal**, yaw/pitch/roll 0 (a projeção só é exata assim). Se vier do giro, o giro termina em 0 antes.
2. Para cada quadro, calcule a pose 3D a partir da câmera 2D (fov 30, aparelho centrado em `(Px, Py)`):
   - `S = f × 1170 ÷ 1,8634` (px por unidade) e `d = 3582,7 ÷ S`;
   - ponto mirado no mundo: `Xw = Px + (cx ÷ 1170 − 0,5) × 1,8634`, `Yw = Py + (0,5 − cy ÷ 2532) × 4,0326`;
   - câmera em `(Xw − (Xalvo − 540) ÷ S, Yw + (Yalvo − 960) ÷ S, d)` olhando reto para −z.
3. A camada 2D (a nítida, mesmo instante da gravação que está na tela do aparelho) é desenhada a cada quadro exatamente
   sobre a tela projetada (`screen-projection.ts` do `device-3d-stage`), com o raio do canto da tela × S. Ela entra em
   **dissolve de 4–6 quadros** entre f ≈ 0,7 e f ≈ 0,85, antes de a textura 3D começar a ser ampliada (f = 1).
4. Depois do dissolve a aproximação continua só com a câmera 2D; o 3D segue por baixo até a moldura sair do quadro e
   então é desligado. Do frontal (f 0,57) a um macro com f 1,0–1,2: razão 1,75–2,1 → 0,44–0,59 s.
5. A tela do aparelho e a camada 2D mostram o **mesmo instante** da gravação (a fluida na tela enquanto a interface se
   mexe; a nítida na camada). Confira os dois quadros de cada lado do dissolve: nada pode "pular".

### B · Corte seco (padrão)

- Frontal ou giro → corte para o macro, **na ação** (o toque, o resultado aparecendo) ou numa pausa da voz.
- O macro pode entrar com o fim de um movimento (os últimos ~20% de uma `ENTRADA`, assentando em ≤ 8 quadros): o corte
  acontece em movimento e o segurar vem logo depois.
- A mudança grande de escala é o que faz o corte ler como edição. Dois planos seguidos da mesma escala e do mesmo
  ângulo parecem salto: não faça.

## 5. Voltar

- **Padrão:** corte seco do macro para o frontal ou para o giro (do outro lado do giro anterior).
- **Afastar** (a passagem A ao contrário) só uma vez, para fechar o assunto, e só se houver ≥ 1,5 s até o próximo
  foco. Entre dois focos próximos no tempo, nunca "afasta e aproxima de novo": vá de um ao outro no próprio macro
  (deslocamento com `FIRME`) se estiverem perto na tela, ou corte se estiverem longe.
- Dois alvos em cantos opostos da tela, um logo depois do outro: corte, ou tire o mais fraco. Atravessar a tela na
  diagonal é o movimento que mais enjoa.

## 6. Tempo da gravação

- 1× sempre que a interação é lida (digitação, valor sendo calculado, resultado da portaria).
- 1,2–1,5× só em espera ou carregamento. Mais que isso parece avanço rápido.
- No 2D, `playbackRate` do `<Video>`; na textura do 3D, calcule o quadro da gravação na mão.
- Nenhum trecho começa nos quadros logo antes de uma mudança da própria gravação: comece ≥ 1 quadro depois dela (senão
  o estado anterior pisca no começo do plano).
- O resultado (LIBERADO, "Evento publicado!", o total) cai no quadro planejado ± 1: ajuste o `recDe`, nunca a voz.

## 7. O que reprova

- Câmera que treme, respira ou desliza durante a leitura.
- "Afasta, aproxima, afasta" entre focos próximos.
- Aproximação por `transform: scale` (texto borrado) ou além do que a fonte aguenta.
- Celular e recorte do mesmo conteúdo juntos fora do dissolve da passagem (H1).
- Movimento da câmera junto com rolagem da página.
- Seta, anel colorido, feixe ou rótulo apontando o que a câmera já está mostrando.
