# Assinatura visual da marca: propostas para o dono escolher

A assinatura é **um** detalhe que só a Somos Organizada teria, repetido do mesmo jeito em todas as peças, para o
espectador reconhecer a marca antes de ver o logo. Ela não é enfeite fixo na tela (isso seria rótulo, H4): é um gesto
que acontece nos momentos de capítulo e que traz a marca no fim.

**Status: escolha pendente do dono.** Até a escolha, use a proposta A e registre a pendência no briefing da peça.

Valores em quadros a 30 fps. Corrente proposta para todas: **para cima** (a placa erguida na arquibancada).

## A. A placa que vira (recomendada)

- **Ideia:** na arquibancada, a torcida ergue placas e forma o bandeirão. O logo já é uma grade 2×2 de placas (azul,
  amarelo, amarelo, branco-gelo). A transição divide o quadro em 4 placas grandes (2×2, cada uma 540×960) que viram no
  eixo horizontal; a face de trás de cada placa já é o plano seguinte.
- **Mecânica:** cada placa gira 180° em `rotateX` em 10–14 quadros, a parte de baixo vindo para frente e subindo (a
  corrente). Atraso entre placas de 2–3 quadros, com pequena variação por semente (o mosaico humano nunca vira em
  sincronia perfeita), como já faz `src/biblioteca/Mosaico.tsx`. Quase todo o giro nos primeiros quadros e chegada longa,
  sem quique. Um só tipo de desfoque de movimento na peça inteira.
- **No fechamento:** as 4 placas viram pela última vez e as costas são as cores do logo: o quadro inteiro **vira a
  grade 2×2**, que encolhe até o tamanho do logo ao lado do nome. A marca chega por causa, não por cartão.
- **Onde usar:** no máximo 2 vezes: a virada para a prova (capítulo) e o fechamento.
- **Por que é nossa:** nasce do logo e do gesto mais típico da torcida organizada; já existe no estúdio
  (`src/biblioteca/transicoes.tsx`, "virada de placa").
- **Riscos:** virar como "flip de apresentação" se as placas forem pequenas ou muitas (use só 4, grandes); 4 objetos em
  movimento disputam o olhar, por isso dura ≤ 0,5 s e nunca tem texto por cima.

## B. O picote do ingresso

- **Ideia:** a linha picotada que separa o canhoto do ingresso.
- **Mecânica:** uma linha pontilhada atravessa o quadro na horizontal (y ~ 960) em 4–6 quadros; a metade de cima do
  plano A se solta pela linha e sobe (a corrente), já revelando o plano B atrás, em 8–12 quadros. Bordas do rasgo com
  o serrilhado do picote, sem papel de textura falsa.
- **No fechamento:** o canhoto que sobrou leva a grade 2×2 e o nome.
- **Melhor para:** peças de ingresso, caravana e portaria. Para sócios, a carteirinha não tem picote: liga menos.
- **Riscos:** virar "wipe" de apresentação se a linha for reta e lisa; precisa do serrilhado e do movimento de rasgar.

## C. O giro da catraca

- **Ideia:** o braço da catraca que libera a entrada.
- **Mecânica:** um braço escuro, em primeiro plano e desfocado, passa pela frente da câmera em 6–8 quadros; atrás
  dele já está o plano seguinte.
- **Melhor para:** peças de portaria ("cada QR entra uma vez só").
- **Riscos:** fora da portaria vira wipe sem sentido; objeto 3D novo para modelar; se lido como "portaria funciona
  sozinha" pode sugerir o que o produto não faz (a validação precisa de internet).

## Recomendação do estúdio

**A** como assinatura de todas as peças (serve a qualquer tópico e termina no logo). **B** e **C** podem aparecer como
gesto interno de uma peça de ingresso ou portaria, **sem** substituir a assinatura e contando no limite de 2–3
transições.

## Perguntas para o dono

1. Qual assinatura: A, B ou C?
2. A corrente "para cima" serve como sentido padrão de todas as peças?
3. No fechamento, a linha de ação é "Cadastre sua torcida" e o endereço fica só no texto do post?
