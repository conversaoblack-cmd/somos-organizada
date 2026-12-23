import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame} from 'remotion';

/**
 * Borrão de movimento de verdade (o obturador da câmera): dentro de `faixas`, a cena é desenhada em `amostras` instantes do
 * mesmo quadro e a média vira a imagem. Fora delas, desenha uma vez só (nítido e barato). Cada faixa é [primeiro, último]
 * quadro, e os instantes nunca saem dela: a cena de um lado do corte não vaza para o outro.
 * Diferente do `CameraMotionBlur` da Remotion, o obturador é CENTRADO no quadro (a imagem não adianta em relação à voz) e a
 * média é em ÁRVORE (duas metades, cada uma já média da sua): a pilha simples (1, 1/2, 1/3…) arredondava para baixo a cada
 * camada, e com 7–45 amostras a cena escurecia ~6 níveis no 1º quadro do borrão (medido na prévia 4, quadro 204 → 205).
 */
const Media: React.FC<{itens: React.ReactNode[]}> = ({itens}) => {
  if (itens.length === 1) return <>{itens[0]}</>;
  const meio = Math.ceil(itens.length / 2);
  return (
    <>
      <AbsoluteFill style={{isolation: 'isolate'}}>
        <Media itens={itens.slice(0, meio)} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: (itens.length - meio) / itens.length}}>
        <Media itens={itens.slice(meio)} />
      </AbsoluteFill>
    </>
  );
};

/** [primeiro quadro, último quadro, amostras (se o gesto pedir mais que o padrão; o Chrome aguenta até 16 telas 3D)] */
export type Faixa = [number, number, number?];

export const Borrao: React.FC<{faixas: Faixa[]; amostras?: number; obturador?: number; /** o conteúdo tem fundo transparente: soma as frações em vez de empilhar */
  transparente?: boolean; children: React.ReactNode}> = ({faixas, transparente = false, amostras = 7, obturador = 0.6, children}) => {
  const f = useCurrentFrame();
  const faixa = faixas.find(([a, b]) => f >= a && f <= b);
  if (!faixa) return <>{children}</>;
  const n = faixa[2] ?? amostras;
  const instantes = Array.from({length: n}, (_, i) => {
    const t = f + obturador * ((i + 0.5) / n - 0.5);
    return (
      <AbsoluteFill key={i} style={transparente ? {opacity: 1 / n, mixBlendMode: 'plus-lighter'} : undefined}>
        <Freeze frame={Math.min(faixa[1] + 0.49, Math.max(faixa[0], t))}>{children}</Freeze>
      </AbsoluteFill>
    );
  });
  return <AbsoluteFill style={{isolation: 'isolate'}}>{transparente ? instantes : <Media itens={instantes} />}</AbsoluteFill>;
};
