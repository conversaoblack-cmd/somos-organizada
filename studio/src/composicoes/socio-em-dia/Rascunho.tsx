import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {COR, FONTE} from '../../marca/tokens';
import {placaNoQuadro} from './mundo';
import {MOMENTO, PLANO} from './tempos';

/**
 * O RASCUNHO (bloco 2, "Cobrar parceiro é o pior trabalho da diretoria"): a câmera chegou NA placa cinza do sócio que
 * atrasou e alguém escreve NELA: "Fala, parceiro…", hesita, "e a mensalidade?" e, em "pior", apaga tudo. A placa é a do
 * mundo 3D (r6); aqui só o texto, colado nela. Não é o WhatsApp: sem verde, sem balão, sem interface de terceiro.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const L1 = 'Fala, parceiro…';
const L2 = 'e a mensalidade?';
const TEXTO = `${L1}\n${L2}`;
/** mesa r2: o texto maior e no meio da placa (a placa inteira é o lugar onde se escreve, não um campo no topo) */
const PX = 64;
/** a largura da placa em que PX e MARGEM valem 1:1 (a câmera segue entrando e o texto cresce junto) */
const LARGURA_REF = 690;
const MARGEM = 56;
const ALTURA_TEXTO = 2 * PX * 1.28;

/** quantos caracteres estão escritos no quadro `f` (digitação humana: ritmo irregular e uma hesitação depois de "…") */
function escritos(f: number) {
  const n = TEXTO.length;
  let t = MOMENTO.digitaDe;
  const em: number[] = [];
  for (let i = 0; i < n; i++) {
    em.push(t);
    t += 0.68 + random(`rascunho-${i}`) * 0.42; // ~34 caracteres/s: inteiro ~0,85 s antes de "pior" (roteirista r7)
    if (TEXTO[i] === '…') t += 3;
  }
  let k = em.filter((q) => f >= q).length;
  if (f >= MOMENTO.apagaDe) {
    const p = interpolate(f, [MOMENTO.apagaDe, MOMENTO.apagaAte], [0, 1], clamp);
    k = Math.round(n * (1 - p * p));
  }
  return Math.max(0, Math.min(n, k));
}

export const Rascunho: React.FC = () => {
  const f = useCurrentFrame();
  const P = placaNoQuadro(f);
  const k = P.w / LARGURA_REF;
  const n = escritos(f);
  const [l1, l2] = TEXTO.slice(0, n).split('\n');
  const digitando = f >= MOMENTO.digitaDe && f < MOMENTO.apagaAte;
  const piscaOn = digitando || Math.floor((f - PLANO.dor) / 14) % 2 === 0;
  const op = interpolate(f, [MOMENTO.digitaDe - 6, MOMENTO.digitaDe, MOMENTO.apagaAte + 1, MOMENTO.viraDe], [0, 1, 1, 0], clamp);
  if (op <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: P.x - P.w / 2 + MARGEM * k,
        top: P.y - (ALTURA_TEXTO * k) / 2,
        width: P.w,
        fontFamily: FONTE.corpo,
        fontWeight: 700,
        fontSize: PX * k,
        lineHeight: 1.28,
        letterSpacing: '-0.015em',
        color: '#E3E7EF',
        opacity: op,
        whiteSpace: 'pre',
      }}
    >
      {l1}
      {l2 === undefined ? <Cursor on={piscaOn} /> : null}
      {l2 !== undefined ? (
        <>
          {'\n'}
          {l2}
          <Cursor on={piscaOn} />
        </>
      ) : null}
    </div>
  );
};

const Cursor: React.FC<{on: boolean}> = ({on}) => (
  <span
    style={{
      display: 'inline-block',
      width: 6,
      height: '1.02em',
      marginLeft: 4,
      verticalAlign: '-0.16em',
      borderRadius: 3,
      backgroundColor: COR.azul,
      opacity: on ? 1 : 0,
    }}
  />
);
