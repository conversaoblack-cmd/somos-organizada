import {Audio} from '@remotion/media';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {COR, MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura} from '../socios/AssinaturaA';
import {Fechamento} from './Fechamento';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {MundoEmDia} from './MundoEmDia';
import {CelularEmDia} from './Produto';
import {Rascunho} from './Rascunho';
import {MOMENTO, PLANO} from './tempos';

/**
 * SÓCIO EM DIA: "a placa que apaga e reacende sozinha" (`campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md`).
 * 1080×1920, 30 fps, no tempo da voz (`tempos.ts`). Quatro blocos e um gesto só, a VIRADA: a placa vira celular, o celular vira
 * placa, e a arquibancada inteira vira a marca. Determinístico: tudo é função do quadro.
 */
const SEMENTE = 'emdia-assina';
const VIRADA = 12;
const VAO = 30;
const RAIO = 44;
const FECHA = PLANO.assinatura + duracaoAssinatura(SEMENTE, VIRADA) - 1;

export const SocioEmDia: React.FC = () => {
  const f = useCurrentFrame();
  const frases = useMemo(() => montarFrases(FRASES), []);
  let cena: React.ReactNode;
  if (f < PLANO.lembrete)
    cena = (
      <>
        <MundoEmDia />
        {f >= MOMENTO.digitaDe - 6 ? <Rascunho /> : null}
      </>
    );
  else if (f < PLANO.parceira) cena = <CelularEmDia />;
  else if (f < PLANO.assinatura) cena = <MundoEmDia />;
  else if (f < FECHA)
    cena = (
      <AssinaturaA
        inicio={PLANO.assinatura}
        semente={SEMENTE}
        virada={VIRADA}
        vao={VAO}
        raio={RAIO}
        vaoFinal
        frente={(q) => <MundoEmDia recorte={q} />}
        verso={(_, i) => <AbsoluteFill style={{backgroundColor: MARCA.grade[i]}} />}
      />
    );
  else cena = <Fechamento inicio={FECHA} vao={VAO} raio={RAIO} linkEntra={796} pouso={862} />;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('audio/socio-em-dia/voz.wav')} />
      {cena}
      <LegendaFrase frases={frases} />
    </AbsoluteFill>
  );
};
