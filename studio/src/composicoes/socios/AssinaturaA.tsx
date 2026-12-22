import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {COR} from '../../marca/tokens';
import type {Recorte} from './MundoPlacas';

/**
 * ASSINATURA A, "a placa que vira" (`somos-direcao-reels/references/assinatura-da-marca.md`).
 * O quadro se divide em 4 placas grandes (2×2, 540×960). Cada uma gira 180° em rotateX, a parte de baixo vindo para
 * a frente e subindo (a corrente da peça), em `virada` quadros; a face de trás já é o plano seguinte.
 * Atraso de 2–3 quadros entre as placas, com semente (o mosaico humano nunca vira em sincronia), de baixo para cima.
 * Quase todo o giro nos primeiros quadros e chegada longa, sem quique: saída quadrática (passa dos 90° no 4º quadro de
 * 14; a curva ENTRADA da marca passava dos 90° no 2º quadro e o giro não se lia, medido na folha de 20/12/2026).
 * A borda da placa pega o refletor enquanto gira (linha fina e clara), para o gesto ler mesmo com o verso escuro.
 * Luz: uma direção só (refletor de cima e da frente); a face que olha para o refletor clareia, a que olha para baixo
 * escurece. Sem motion blur (um só tipo de desfoque na peça: nenhum, por enquanto).
 */
export const QUARTOS: Recorte[] = [
  {x: 0, y: 0, w: 540, h: 960},
  {x: 540, y: 0, w: 540, h: 960},
  {x: 0, y: 960, w: 540, h: 960},
  {x: 540, y: 960, w: 540, h: 960},
];

/** Ordem de virada: de baixo para cima (esq., dir.), como a onda da arquibancada. */
const ORDEM = [2, 3, 0, 1];
export const VIRADA_QUADROS = 14;
const GIRO = Easing.out(Easing.quad);

export function atrasosAssinatura(semente: string): number[] {
  const atrasos = [0, 0, 0, 0];
  let t = 0;
  ORDEM.forEach((q, i) => {
    if (i > 0) t += 2 + Math.round(random(`${semente}-${i}`)); // 2 ou 3 quadros
    atrasos[q] = t;
  });
  return atrasos;
}

/** Quadro (relativo ao início) em que a última placa termina de virar. */
export function duracaoAssinatura(semente: string, virada = VIRADA_QUADROS) {
  return Math.max(...atrasosAssinatura(semente)) + virada;
}

/** Fator de luz da face (1 = parada de frente). Lambert simples com luz de cima e da frente. */
function luzDaFace(theta: number, verso: boolean) {
  const nl = (verso ? -1 : 1) * (0.8 * Math.sin(theta) + 0.6 * Math.cos(theta));
  return (0.35 + 0.65 * Math.max(0, nl)) / (0.35 + 0.65 * 0.6);
}

const Luz: React.FC<{fator: number}> = ({fator}) =>
  fator >= 1 ? (
    <AbsoluteFill style={{backgroundColor: `rgba(232,238,255,${Math.min(0.14, (fator - 1) * 0.4)})`}} />
  ) : (
    <AbsoluteFill style={{backgroundColor: `rgba(7,10,18,${Math.min(0.92, 1 - fator)})`}} />
  );

/** Borda da placa pegando a luz do refletor: só existe enquanto a placa está "solta" (forma > 0). */
const Borda: React.FC<{rr: number; forca: number}> = ({rr, forca}) =>
  forca > 0.01 ? (
    <AbsoluteFill style={{borderRadius: rr, boxShadow: `inset 0 0 0 2px rgba(232,238,255,${0.28 * forca})`}} />
  ) : null;

export type AssinaturaAProps = {
  /** quadro global em que a 1ª placa começa a virar */
  inicio: number;
  frente: (q: Recorte, i: number) => React.ReactNode;
  verso: (q: Recorte, i: number) => React.ReactNode;
  semente: string;
  virada?: number;
  /** vão entre as placas no meio do giro (px); com `vaoFinal`, o vão fica (a grade 2×2 do logo) */
  vao?: number;
  raio?: number;
  vaoFinal?: boolean;
  /** o mínimo de luz da face de trás (0..1): evita o branco da marca virar cinza no giro */
  luzMinimaVerso?: number;
  /** quadros antes de `inicio` em que o vão e o canto já se abrem (o quadro vira placas antes de girar) */
  soltaAntes?: number;
};

export const AssinaturaA: React.FC<AssinaturaAProps> = ({inicio, frente, verso, semente, virada = VIRADA_QUADROS, vao = 30, raio = 44, vaoFinal = false, luzMinimaVerso = 0, soltaAntes = 0}) => {
  const frame = useCurrentFrame();
  const atrasos = atrasosAssinatura(semente);
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo, perspective: 2300, perspectiveOrigin: '50% 50%'}}>
      {QUARTOS.map((q, i) => {
        const p = interpolate(frame, [inicio + atrasos[i], inicio + atrasos[i] + virada], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const e = GIRO(p);
        const theta = Math.PI * e;
        // o vão e o canto da placa aparecem com o giro (o quadro "se solta" em placas) e somem no fim, salvo vaoFinal
        const solta = soltaAntes > 0 ? interpolate(frame, [inicio - soltaAntes, inicio], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
        const forma = vaoFinal ? Math.max(solta, Math.min(1, e * 1.6)) : Math.sin(Math.PI * Math.min(1, e * 1.15));
        const g = vao * forma;
        const rr = raio * forma;
        const conteudo = (no: React.ReactNode) => (
          <div style={{position: 'absolute', left: -g / 2, top: -g / 2, width: q.w, height: q.h}}>{no}</div>
        );
        const face: React.CSSProperties = {
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          borderRadius: rr,
          boxSizing: 'border-box',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        };
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: q.x + g / 2,
              top: q.y + g / 2,
              width: q.w - g,
              height: q.h - g,
              transformStyle: 'preserve-3d',
              transform: `rotateX(${(theta * 180) / Math.PI}deg)`,
            }}
          >
            <div style={face}>
              {/* de costas (90° + a folga da perspectiva, ~23°) a frente não aparece: não desenha a cena 3D à toa */}
              {theta < 2.1 ? conteudo(frente(q, i)) : null}
              <Luz fator={luzDaFace(theta, false)} />
              <Borda rr={rr} forca={forma} />
            </div>
            <div style={{...face, transform: 'rotateX(180deg)'}}>
              {conteudo(verso(q, i))}
              <Luz fator={Math.max(luzMinimaVerso, luzDaFace(theta, true))} />
              <Borda rr={rr} forca={forma} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Mostra só o pedaço `q` de uma camada desenhada em tamanho de quadro inteiro (1080×1920). */
export const Pedaco: React.FC<{q: Recorte; children: React.ReactNode}> = ({q, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: q.w, height: q.h, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: -q.x, top: -q.y, width: 1080, height: 1920}}>{children}</div>
  </div>
);
