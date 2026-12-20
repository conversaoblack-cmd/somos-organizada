import {Audio} from '@remotion/media';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {LegendaPalavra} from '../../biblioteca/LegendaPalavra';
import {MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura} from './AssinaturaA';
import {Fechamento} from './Fechamento';
import {palavrasDaVoz} from './legenda';
import {MundoPlacas} from './MundoPlacas';
import {NumeroImpacto} from './NumeroImpacto';
import {PlacaCorte} from './PlacaCorte';
import {Plano3, Plano4, Plano5, Plano6, Plano7, Plano8} from './PlanosProduto';
import {MOMENTO, PLANO, PRODUTO} from './tempos';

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

/**
 * Vinheta baixa só no mundo aceso (planos 10–11), para a legenda ler sobre as placas acesas. Com a voz, "agora é
 * receita" vai até a 2ª assinatura: a vinheta fica até a legenda sair e se desfaz durante a virada das placas (nas duas
 * faces da frente, para não "pular").
 */
/**
 * Halo da legenda: escurece só em volta das letras (raio ~1 palavra), para ler sobre as placas acesas e sobre o app.
 * Substitui o degradê que escurecia a metade de baixo do quadro (o dono viu como "sombra na metade da tela", 20/12).
 */
const HALO_LEGENDA =
  '0 0 3px rgba(7,10,18,1), 0 0 3px rgba(7,10,18,1), 0 0 8px rgba(7,10,18,0.95), 0 0 16px rgba(7,10,18,0.95), 0 0 30px rgba(7,10,18,0.85), 0 0 30px rgba(7,10,18,0.85), 0 0 56px rgba(7,10,18,0.7)';


/** Névoa só no gancho (planos 1–2): o único plano da peça com névoa visível. */
function nevoaNoQuadro(f: number) {
  return f < PLANO.p3 ? 1 : 0;
}

export const Socios: React.FC = () => {
  const f = useCurrentFrame();
  const palavras = useMemo(() => palavrasDaVoz(), []);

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
  } else if (f < PLANO.p5) {
    cena = <Plano4 />;
  } else if (f < PLANO.p6) {
    cena = <Plano5 />;
  } else if (f < PLANO.p7) {
    cena = <Plano6 />;
  } else if (f < PLANO.p8) {
    cena = <Plano7 />;
  } else if (f < PLANO.p9) {
    cena = <Plano8 />;
  } else if (f < PLANO.p10) {
    // o painel escurece e o valor sobe enquanto o "8 A 10%" chega (H2: depois, o número fica sozinho no escuro)
    cena = (
      <AbsoluteFill style={{backgroundColor: '#070A12'}}>
        {f < PRODUTO.escurece9Ate ? <Plano8 /> : null}
        <NumeroImpacto fundo={false} />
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
      {/* o gesto da marca nos cortes secos entre telas (4→5, 5→6, 7→8) */}
      <PlacaCorte cortes={[PLANO.p5, PLANO.p6, PLANO.p8]} />
      <LegendaPalavra palavras={palavras} oculta={(q) => q >= PLANO.p9 && q < PLANO.p10} sombra={HALO_LEGENDA} />
      <Audio src={staticFile('audio/socios/final.wav')} />
    </AbsoluteFill>
  );
};
