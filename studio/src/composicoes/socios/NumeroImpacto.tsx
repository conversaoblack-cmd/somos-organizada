import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ENTRADA, SAIDA} from '../../lib/movimento';
import {COR, FONTE} from '../../marca/tokens';
import {MOMENTO} from './tempos';

/**
 * Plano 9: "8 A 10%" sozinho, Archivo Black, amarelo, 200–240 px de altura de caixa-alta, sobre o fundo escuro.
 * Chega grande e desacelera subindo (corrente ↑), nunca cresce do zero; sai subindo para o corte seco na onda amarela.
 * Cada linha sobe de dentro de uma máscara (o número "sobe do valor", como a direção pede), 3 quadros de atraso.
 * Sem legenda neste plano (frase de impacto e legenda nunca ao mesmo tempo).
 */
export const CORPO_NUMERO = 300; // px; caixa-alta medida no still (ver portao-visual/LEIA.md)
const LINHAS = ['8 A', '10%'];
/** complemento na voz "no caixa da torcida": branco (o amarelo é só o dinheiro), Archivo Black, 2 linhas na zona */
const COMPLEMENTO = ['NO CAIXA', 'DA TORCIDA'];
const CORPO_COMPLEMENTO = 92;

/** `fundo={false}`: o número sobe por cima do painel que escurece (plano 8 → 9). */
export const NumeroImpacto: React.FC<{fundo?: boolean}> = ({fundo = true}) => {
  const frame = useCurrentFrame();
  const saida = interpolate(frame, [MOMENTO.numeroSai, MOMENTO.numeroSai + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: SAIDA});
  return (
    <AbsoluteFill style={{backgroundColor: fundo ? COR.fundo : undefined}}>
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 650,
          fontFamily: FONTE.titulo,
          fontSize: CORPO_NUMERO,
          lineHeight: 0.86,
          letterSpacing: '-0.045em',
          color: COR.amarelo,
          textTransform: 'uppercase',
          fontVariantNumeric: 'lining-nums',
          // deriva: o número continua subindo devagar enquanto a voz fala (nunca congela; barra B2)
          transform: `translateY(${-saida * 420 - 220 * ENTRADA(interpolate(frame, [MOMENTO.legendaVolta - 8, MOMENTO.legendaVolta + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) - 34 * interpolate(frame, [MOMENTO.numeroEntra, MOMENTO.numeroSai], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        }}
      >
        {LINHAS.map((t, i) => {
          const p = interpolate(frame, [MOMENTO.numeroEntra + i * 3, MOMENTO.numeroEntra + i * 3 + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: ENTRADA,
          });
          return (
            <div key={i} style={{overflow: 'hidden', paddingTop: 8, marginTop: -8}}>
              <div style={{transform: `translateY(${(1 - p) * 100}%)`, whiteSpace: 'nowrap'}}>{t}</div>
            </div>
          );
        })}
        {COMPLEMENTO.map((t, i) => {
          const p = interpolate(frame, [MOMENTO.legendaVolta + i * 3, MOMENTO.legendaVolta + i * 3 + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: ENTRADA,
          });
          return (
            <div key={`c${i}`} style={{overflow: 'hidden', paddingTop: 8, marginTop: i === 0 ? 40 : -8, fontSize: CORPO_COMPLEMENTO, lineHeight: 0.95, letterSpacing: '-0.01em', color: COR.texto}}>
              <div style={{transform: `translateY(${(1 - p) * 105}%)`, whiteSpace: 'nowrap'}}>{t}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
