import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COR} from '../../marca/tokens';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {MundoEmDia} from './MundoEmDia';
import {CelularEmDia} from './Produto';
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
  else if (f < PLANO.dor + 12) {
    // a câmera chegou NA placa: a arquibancada escurece em volta e a placa fica (o rascunho é ela)
    cena = (
      <>
        <MundoEmDia quadro={PLANO.dor} />
        <Rascunho />
      </>
    );
  } else if (f < PLANO.lembrete + 10) {
    // o rascunho; no fim, a placa vira o vidro e o celular aparece por baixo
    const celular = interpolate(f, [PLANO.lembrete - 10, PLANO.lembrete + 4], [0, 1], c);
    cena = (
      <>
        <Rascunho />
        {celular > 0 ? <CelularEmDia quadro={Math.max(f, PLANO.lembrete)} opacidade={celular} /> : null}
      </>
    );
  } else if (f < MOMENTO.telaApagaDe) cena = <CelularEmDia />;
  else if (f < MOMENTO.viraPlaca + 8) {
    // o celular (do tamanho da placa, tela já cinza) vira a placa apagada: o mundo entra por baixo, o aparelho some,
    // e a placa reacende no mundo (606)
    const fundo = 1 - interpolate(f, [MOMENTO.telaApagaDe, MOMENTO.viraPlaca], [0, 1], c);
    const some = 1 - interpolate(f, [MOMENTO.viraPlaca - 2, MOMENTO.viraPlaca + 8], [0, 1], c);
    cena = (
      <>
        <MundoEmDia quadro={Math.max(f, PLANO.parceira)} />
        <CelularEmDia quadro={Math.min(f, MOMENTO.viraPlaca)} opacidade={some} fundo={fundo} />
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
