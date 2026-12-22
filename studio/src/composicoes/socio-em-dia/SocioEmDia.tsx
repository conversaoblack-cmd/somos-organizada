import {Audio} from '@remotion/media';
import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Borrao, type Faixa} from '../../biblioteca/Borrao';
import {COR, MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura} from '../socios/AssinaturaA';
import {Fechamento, LuzDaPlaca} from './Fechamento';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {MundoEmDia, type Recorte} from './MundoEmDia';
import {CelularEmDia} from './Produto';
import {Rascunho} from './Rascunho';
import {MOMENTO, PLANO} from './tempos';

/**
 * SÓCIO EM DIA: "a placa que apaga e reacende sozinha" (`campanhas/2026-12-21-socio-em-dia/02-direcao-de-arte.md`).
 * 1080×1920, 30 fps, no tempo da voz (`tempos.ts`). Quatro blocos e um gesto só, a VIRADA: a placa vira celular, o celular vira
 * placa, e a arquibancada inteira vira a marca. Determinístico: tudo é função do quadro.
 */
const SEMENTE = 'emdia-assina';
const VIRADA = 10;
const VAO = 30;
const RAIO = 44;
/** a arquibancada acende no azul da placa (de baixo para cima) antes de girar: quem vira são quatro PLACAS, não recortes da tela */
const ACENDE = 4;
const GIRA = PLANO.assinatura + ACENDE;
const FECHA = GIRA + duracaoAssinatura(SEMENTE, VIRADA) - 1;
const FrentePlaca: React.FC<{q: Recorte; i: number}> = ({q, i}) => {
  const de = PLANO.assinatura + [1, 1.5, 0, 0.5][i];
  const azul = interpolate(useCurrentFrame(), [de, de + 2.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      {azul < 1 ? <MundoEmDia recorte={q} /> : null}
      <AbsoluteFill style={{backgroundColor: COR.azul, opacity: azul}}>
        <LuzDaPlaca raio={RAIO} folga={VAO / 2} />
      </AbsoluteFill>
    </>
  );
};

/** onde o gesto é rápido demais para um instante só: as duas viradas e o carimbo caindo (a troca de página borra na própria tela) */
const BORRAO: Record<'placa' | 'celular' | 'volta', Faixa[]> = {
  placa: [[PLANO.lembrete - 6, PLANO.lembrete - 1, 15]],
  celular: [
    [PLANO.lembrete, PLANO.lembrete + 3, 15],
    [PLANO.lembrete + 4, PLANO.lembrete + 7, 15],
    [MOMENTO.carimboBate - 4, MOMENTO.carimboBate - 1],
    [PLANO.parceira - 7, PLANO.parceira - 1, 15],
  ],
  volta: [[PLANO.parceira, PLANO.parceira + 6]],
};

export const SocioEmDia: React.FC = () => {
  const f = useCurrentFrame();
  const frases = useMemo(() => montarFrases(FRASES), []);
  let cena: React.ReactNode;
  if (f < PLANO.lembrete)
    cena = (
      <Borrao faixas={BORRAO.placa}>
        <MundoEmDia />
        {f >= MOMENTO.digitaDe - 6 ? <Rascunho /> : null}
      </Borrao>
    );
  else if (f < PLANO.parceira) cena = (
      <Borrao faixas={BORRAO.celular}>
        <CelularEmDia />
      </Borrao>
    );
  else if (f < PLANO.assinatura) cena = (
      <Borrao faixas={BORRAO.volta}>
        <MundoEmDia />
      </Borrao>
    );
  else if (f < FECHA)
    cena = (
      <Borrao faixas={[[GIRA + 1, FECHA - 1, 15]]}>
      <AssinaturaA
        inicio={GIRA}
        soltaAntes={3}
        semente={SEMENTE}
        virada={VIRADA}
        vao={VAO}
        raio={RAIO}
        vaoFinal
        luzMinimaVerso={0.75}
        frente={(q, i) => <FrentePlaca q={q} i={i} />}
        verso={(_, i) => (
          <AbsoluteFill style={{backgroundColor: MARCA.grade[i]}}>
            <LuzDaPlaca raio={RAIO} folga={VAO / 2} />
          </AbsoluteFill>
        )}
      />
      </Borrao>
    );
  else cena = <Fechamento inicio={FECHA} vao={VAO} raio={RAIO} linkEntra={808} pouso={884} />;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('audio/socio-em-dia/final.wav')} />
      {cena}
      <LegendaFrase frases={frases} />
    </AbsoluteFill>
  );
};
