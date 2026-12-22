import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {ENTRADA, FIRME} from '../../lib/movimento';
import {COR, FONTE} from '../../marca/tokens';
import {PLACA_RASCUNHO} from './mundo';
import {vidroNoQuadro} from './Produto';
import {MOMENTO, PLANO} from './tempos';

/**
 * O RASCUNHO (bloco 2, "Cobrar parceiro é o pior trabalho da diretoria"): a câmera chegou NA placa cinza do sócio que
 * atrasou; a arquibancada some em volta e a PRÓPRIA placa (em pé, o mesmo cinza, os mesmos cantos, a luz de cima na
 * borda) vira o lugar onde alguém escreve: "Fala, parceiro…", hesita, "e a mensalidade?" e, em "pior", apaga tudo
 * (segurando o apagar: acelera). A placa vazia vira o vidro do celular. Não é o WhatsApp: sem verde, sem balão, sem
 * ícone, sem interface de terceiro (02-direcao-de-arte.md; mesa visual r1: "o rascunho vira a placa").
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const L1 = 'Fala, parceiro…';
const L2 = 'e a mensalidade?';
const TEXTO = `${L1}\n${L2}`;
const P = PLACA_RASCUNHO;
/** mesa r2: o texto maior e no meio da placa (a placa inteira é o lugar onde se escreve, não um campo no topo) */
const PX = 66;
const MARGEM = 56;
const ALTURA_TEXTO = 2 * PX * 1.28;

/** quantos caracteres estão escritos no quadro `f` (digitação humana: ritmo irregular e uma hesitação depois de "…") */
function escritos(f: number) {
  const n = TEXTO.length;
  let t = MOMENTO.digitaDe;
  const em: number[] = [];
  for (let i = 0; i < n; i++) {
    em.push(t);
    t += 0.85 + random(`rascunho-${i}`) * 0.5; // ~27 caracteres/s (mesa r3: 37/s corria demais)
    if (TEXTO[i] === '…') t += 5;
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
  // o escuro em volta: a arquibancada (por baixo, em `SocioEmDia`) baixa a ~18% em 12 quadros (a placa continua NA
  // arquibancada: as vizinhas em silhueta) e some de vez quando a placa vira o vidro
  const escuro = interpolate(f, [PLANO.dor, PLANO.dor + 12, MOMENTO.morphDe, MOMENTO.morphAte], [0, 0.82, 0.82, 1], clamp);
  // a placa vazia vira o vidro do celular (e clareia: o e-mail é a cena clara)
  const m = FIRME(interpolate(f, [MOMENTO.morphDe, MOMENTO.morphAte], [0, 1], clamp));
  const vidro = vidroNoQuadro(PLANO.lembrete);
  const r = (k: 'x' | 'y' | 'w' | 'h' | 'raio') => P[k] + (vidro[k] - P[k]) * m;
  const claro = interpolate(f, [MOMENTO.morphDe + 4, MOMENTO.morphAte - 6], [0, 1], clamp);
  const cinza = [34, 38, 47];
  const branco = [236, 238, 242];
  const cor = cinza.map((c, i) => Math.round(c + (branco[i] - c) * claro));
  // a luz de cima na placa (como no mundo): mais clara no topo, um fio de luz na borda
  const luz = 1 - claro;
  const n = escritos(f);
  const [l1, l2] = TEXTO.slice(0, n).split('\n');
  const digitando = f >= MOMENTO.digitaDe && f < MOMENTO.apagaAte;
  const piscaOn = digitando || Math.floor((f - PLANO.dor) / 14) % 2 === 0;
  const textoSome = interpolate(f, [MOMENTO.morphDe, MOMENTO.morphDe + 5], [1, 0], clamp);
  const entraTexto = ENTRADA(interpolate(f, [PLANO.dor + 2, PLANO.dor + 10], [0, 1], clamp));
  return (
    <AbsoluteFill style={{backgroundColor: `rgba(7,10,18,${escuro})`}}>
      <div
        style={{
          position: 'absolute',
          left: r('x'),
          top: r('y'),
          width: r('w'),
          height: r('h'),
          borderRadius: r('raio'),
          backgroundColor: `rgb(${cor.join(',')})`,
          backgroundImage: `linear-gradient(180deg, rgba(232,238,255,${0.09 * luz}) 0%, rgba(232,238,255,0) 38%, rgba(0,0,0,${0.18 * luz}) 100%)`,
          boxShadow: `inset 0 3px 0 rgba(232,238,255,${0.2 * luz}), inset 0 -2px 0 rgba(0,0,0,${0.35 * luz}), 0 40px 90px rgba(0,0,0,${0.55 * escuro})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: P.x + MARGEM,
          top: P.y + (P.h - ALTURA_TEXTO) / 2 - 10,
          width: P.w - 2 * MARGEM,
          fontFamily: FONTE.corpo,
          fontWeight: 700,
          fontSize: PX,
          lineHeight: 1.28,
          letterSpacing: '-0.015em',
          color: '#C9CED8',
          opacity: entraTexto * textoSome,
          whiteSpace: 'pre-wrap',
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
    </AbsoluteFill>
  );
};

const Cursor: React.FC<{on: boolean}> = ({on}) => (
  <span
    style={{
      display: 'inline-block',
      width: 6,
      height: PX * 1.02,
      marginLeft: 4,
      verticalAlign: '-0.16em',
      borderRadius: 3,
      backgroundColor: COR.azul,
      opacity: on ? 1 : 0,
    }}
  />
);
