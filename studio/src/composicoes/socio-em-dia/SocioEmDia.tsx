import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COR} from '../../marca/tokens';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {MundoEmDia} from './MundoEmDia';
import {AZUL_PLACA, CelularEmDia, PLACA_NO_QUADRO, vidroNoQuadro} from './Produto';
import {Rascunho} from './Rascunho';
import {MOMENTO, PLANO} from './tempos';

/**
 * SÓCIO EM DIA (2026-12-21/22): "a placa que apaga e reacende sozinha" (`campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md`).
 * 1080×1920, 30 fps. Tempos PROVISÓRIOS até a voz (`tempos.ts`). Determinístico: tudo é função do quadro.
 */
export const SocioEmDia: React.FC = () => {
  const f = useCurrentFrame();
  const frases = useMemo(() => montarFrases(FRASES), []);
  let cena: React.ReactNode = null;
  const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  if (f < PLANO.dor) cena = <MundoEmDia />;
  else if (f < PLANO.lembrete + 10) {
    // a câmera chegou NA placa: a arquibancada baixa em volta (fica em silhueta) e a placa é o rascunho; no fim, a placa
    // vira o vidro e o celular aparece por baixo
    const celular = interpolate(f, [PLANO.lembrete - 10, PLANO.lembrete + 4], [0, 1], c);
    cena = (
      <>
        {f < MOMENTO.morphAte ? <MundoEmDia quadro={PLANO.dor} /> : null}
        <Rascunho />
        {celular > 0 ? <CelularEmDia quadro={Math.max(f, PLANO.lembrete)} opacidade={celular} /> : null}
      </>
    );
  } else if (f < MOMENTO.telaApagaDe) cena = <CelularEmDia />;
  else if (f < MOMENTO.reacende + 4) {
    // o celular (tela já no azul da placa) VIRA a placa: o vidro muda de proporção e de canto até o retângulo da placa
    // herói no mundo, o aparelho some por trás dele e o mundo entra por baixo; a placa reacende em 606 (mesa r2: sem
    // dissolver, a mesma forma do começo ao fim)
    const fundo = 1 - interpolate(f, [MOMENTO.telaApagaDe, MOMENTO.viraPlaca], [0, 1], c);
    const corpo = 1 - interpolate(f, [MOMENTO.telaApagaAte, MOMENTO.viraPlaca], [0, 1], c);
    cena = (
      <>
        <MundoEmDia quadro={Math.max(f, PLANO.parceira)} />
        <CelularEmDia quadro={Math.min(f, MOMENTO.viraPlaca)} opacidade={corpo} fundo={fundo} />
        <VidroViraPlaca />
      </>
    );
  } else if (f < PLANO.assinatura) cena = <MundoEmDia />;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      {cena}
      <LegendaFrase frases={frases} />
    </AbsoluteFill>
  );
};

/** o vidro (no azul da placa) vira o retângulo da placa herói: proporção, canto e lugar; some quando a placa está embaixo */
const VidroViraPlaca: React.FC = () => {
  const f = useCurrentFrame();
  const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const de = MOMENTO.telaApagaAte - 2;
  if (f < de) return null;
  const v = vidroNoQuadro(Math.min(f, MOMENTO.viraPlaca));
  const P = PLACA_NO_QUADRO;
  const placa = {x: P.x - P.largura / 2, y: P.y - P.altura / 2, w: P.largura, h: P.altura, raio: 17};
  const t = interpolate(f, [de, MOMENTO.viraPlaca + 2], [0, 1], c);
  const m = t * t * (3 - 2 * t);
  const r = (k: 'x' | 'y' | 'w' | 'h' | 'raio') => v[k] + (placa[k] - v[k]) * m;
  const some = 1 - interpolate(f, [MOMENTO.viraPlaca + 2, MOMENTO.reacende + 2], [0, 1], c);
  const [cr, cg, cb] = AZUL_PLACA.map((x) => Math.round(x * 255));
  return (
    <div
      style={{
        position: 'absolute',
        left: r('x'),
        top: r('y'),
        width: r('w'),
        height: r('h'),
        borderRadius: r('raio'),
        opacity: some,
        backgroundColor: `rgb(${cr},${cg},${cb})`,
      }}
    />
  );
};
