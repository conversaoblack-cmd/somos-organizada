import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COR} from '../../marca/tokens';

/**
 * O GESTO DA MARCA DENTRO DO PRODUTO (mesa r2: "sem um gesto da marca dentro das macros, o visual não passa de 8,5").
 * Nos cortes secos entre telas, uma placa da arquibancada (o cartão 3:2 em pé, azul da marca, canto quase reto) atravessa
 * o quadro de baixo para cima, sempre para cima (a corrente da peça), e o corte acontece atrás dela, no quadro em que ela
 * cobre o meio da tela. Tamanho por largura/altura reais (nunca `scale`); posição só por `top` (sem degrau).
 */
const W = 860;
const H = 1268; // 3:2 em pé, como o cartão da arquibancada (0,38 × 0,56)
const PASSA = 14; // quadros da travessia inteira
const ANGULO = -7; // graus: inclinada como quem ergue o cartão

export const PlacaCorte: React.FC<{cortes: readonly number[]}> = ({cortes}) => {
  const f = useCurrentFrame();
  const c = cortes.find((q) => f >= q - PASSA / 2 && f <= q + PASSA / 2);
  if (c === undefined) return null;
  // centro da placa: entra por baixo (y 1920 + H/2) e sai por cima (−H/2); no quadro do corte, centro no meio da tela
  const t = interpolate(f, [c - PASSA / 2, c + PASSA / 2], [0, 1]);
  const cy = 1920 + H / 2 + 60 - t * (1920 + H + 120);
  return (
    <div
      style={{
        position: 'absolute',
        left: 540 - W / 2,
        top: cy - H / 2,
        width: W,
        height: H,
        borderRadius: 28,
        backgroundColor: COR.azul,
        transform: `rotate(${ANGULO}deg)`,
        boxShadow: '0 30px 80px rgba(7,10,18,0.55)',
        pointerEvents: 'none',
      }}
    />
  );
};
