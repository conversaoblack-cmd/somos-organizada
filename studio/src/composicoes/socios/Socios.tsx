import {Audio} from '@remotion/media';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura} from './AssinaturaA';
import {Fechamento} from './Fechamento';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {MundoPlacas} from './MundoPlacas';
import {CaminhoDinheiro} from './CaminhoDinheiro';
import {Plano3, PlanoCompra, PlanoSocio} from './PlanosProduto';
import {MOMENTO, PLANO} from './tempos';

/**
 * SÓCIOS (2026-12-20): "a arquibancada acende". 1080×1920, 30 fps, 1018 quadros (33,9 s) NO TEMPO DA VOZ (V1):
 * `public/audio/socios/final.wav` (voz + trilha + SFX), tempos em `tempos.ts`, legenda pela `legenda.json`.
 * Capítulos (mundo da marca): 1, 2, assinatura A, 9, 10, 11, 12. Produto (telas reais, H7): 3 a 8 (`PlanosProduto.tsx`).
 *
 * Determinístico: tudo é função do quadro global e de sementes (`random('…')`), sem Math.random e sem relógio.
 */
const VAO_GRADE = 30;
const RAIO_GRADE = 44;
const FIM_ASSINATURA_1 = MOMENTO.assinatura1 + duracaoAssinatura('assinatura-1');
const FIM_ASSINATURA_2 = MOMENTO.assinatura2 + duracaoAssinatura('assinatura-2');

/** Névoa só no gancho (planos 1–2): o único plano da peça com névoa visível. */
function nevoaNoQuadro(f: number) {
  return f < PLANO.p3 ? 1 : 0;
}

export const Socios: React.FC = () => {
  const f = useCurrentFrame();
  const frases = useMemo(() => montarFrases(FRASES), []);

  let cena: React.ReactNode;
  if (f < MOMENTO.assinatura1) {
    cena = <MundoPlacas nevoa={nevoaNoQuadro(f)} />;
  } else if (f < FIM_ASSINATURA_1) {
    cena = (
      <AssinaturaA
        inicio={MOMENTO.assinatura1}
        semente="assinatura-1"
        vao={VAO_GRADE}
        raio={RAIO_GRADE}
        frente={(q) => <MundoPlacas recorte={q} nevoa={nevoaNoQuadro(f)} />}
        verso={(q) => <Plano3 recorte={q} />}
      />
    );
  } else if (f < PLANO.p4) {
    cena = <Plano3 />;
  } else if (f < PLANO.p6) {
    cena = <PlanoSocio />;
  } else if (f < PLANO.p8) {
    cena = <PlanoCompra />;
  } else if (f < PLANO.p10) {
    // o "R$ 12,00" da taxa sai da tela e vira o caminho do dinheiro (a cena clara)
    cena = (
      <AbsoluteFill style={{backgroundColor: '#070A12'}}>
        {f < PLANO.p8 + 14 ? <PlanoCompra ate={PLANO.p8 + 14} /> : null}
        <CaminhoDinheiro />
      </AbsoluteFill>
    );
  } else if (f < MOMENTO.assinatura2) {
    cena = <MundoPlacas />;
  } else if (f < FIM_ASSINATURA_2) {
    cena = (
      <AssinaturaA
        inicio={MOMENTO.assinatura2}
        semente="assinatura-2"
        vao={VAO_GRADE}
        raio={RAIO_GRADE}
        vaoFinal
        frente={(q) => <MundoPlacas recorte={q} />}
        verso={(_, i) => <AbsoluteFill style={{backgroundColor: MARCA.grade[i]}} />}
      />
    );
  } else {
    cena = <Fechamento inicio={FIM_ASSINATURA_2} vao={VAO_GRADE} raio={RAIO_GRADE} ctaEntra={MOMENTO.ctaEntra} garantiaEntra={MOMENTO.garantiaEntra} garantia2Entra={MOMENTO.garantia2Entra} linkEntra={MOMENTO.linkEntra} />;
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#070A12'}}>
      {cena}
      <LegendaFrase frases={frases} />
      <Audio src={staticFile('audio/socios/final.wav')} />
    </AbsoluteFill>
  );
};
