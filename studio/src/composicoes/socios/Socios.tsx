import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {LegendaPalavra, palavrasProvisorias} from '../../biblioteca/LegendaPalavra';
import {MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura, Pedaco} from './AssinaturaA';
import {Fechamento} from './Fechamento';
import {MundoPlacas} from './MundoPlacas';
import {NumeroImpacto} from './NumeroImpacto';
import {Reservado} from './Reservado';
import {FALAS, MOMENTO, PLANO} from './tempos';

/**
 * SÓCIOS (2026-12-20): "a arquibancada acende". 1080×1920, 30 fps, ~34,5 s PROVISÓRIOS (sem voz ainda).
 * Só os planos do mundo da marca estão de verdade (1, 2, assinatura A, 9, 10, 11, 12). Os planos de produto (3 a 8)
 * são espaço reservado escuro: as telas reais estão sendo gravadas (H7) e entram na montagem no tempo da voz.
 *
 * Determinístico: tudo é função do quadro global e de sementes (`random('…')`), sem Math.random e sem relógio.
 */
const VAO_GRADE = 30;
const RAIO_GRADE = 44;
const FIM_ASSINATURA_1 = MOMENTO.assinatura1 + duracaoAssinatura('assinatura-1');
const FIM_ASSINATURA_2 = MOMENTO.assinatura2 + duracaoAssinatura('assinatura-2');

function planoDeProduto(f: number) {
  if (f < PLANO.p4) return 3;
  if (f < PLANO.p5) return 4;
  if (f < PLANO.p6) return 5;
  if (f < PLANO.p7) return 6;
  if (f < PLANO.p8) return 7;
  return 8;
}

/**
 * Vinheta baixa só no mundo aceso (planos 10–11), para a legenda ler sobre as placas acesas; some antes da 2ª
 * assinatura, para a arquibancada toda acesa aparecer inteira (e não "pular" quando as placas viram).
 */
function baseNoQuadro(f: number) {
  if (f < PLANO.p10) return 0;
  return interpolate(f, [PLANO.p10, PLANO.p10 + 8, PLANO.p11 + 2, MOMENTO.assinatura2 - 8], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
}

/** Névoa só no gancho (planos 1–2): o único plano da peça com névoa visível. */
function nevoaNoQuadro(f: number) {
  return f < PLANO.p3 ? 1 : 0;
}

export const Socios: React.FC = () => {
  const f = useCurrentFrame();
  const palavras = useMemo(() => palavrasProvisorias(FALAS), []);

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
        verso={(q) => (
          <Pedaco q={q}>
            <Reservado plano={3} />
          </Pedaco>
        )}
      />
    );
  } else if (f < PLANO.p9) {
    cena = <Reservado plano={planoDeProduto(f)} />;
  } else if (f < PLANO.p10) {
    cena = <NumeroImpacto />;
  } else if (f < MOMENTO.assinatura2) {
    cena = <MundoPlacas base={baseNoQuadro(f)} />;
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
    cena = <Fechamento inicio={FIM_ASSINATURA_2} vao={VAO_GRADE} raio={RAIO_GRADE} ctaEntra={MOMENTO.ctaEntra} />;
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#070A12'}}>
      {cena}
      <LegendaPalavra palavras={palavras} oculta={(q) => q >= PLANO.p9 && q < PLANO.p10} />
    </AbsoluteFill>
  );
};
