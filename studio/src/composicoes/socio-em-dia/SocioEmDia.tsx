import {Audio} from '@remotion/media';
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Borrao, type Faixa} from '../../biblioteca/Borrao';
import {COR, MARCA} from '../../marca/tokens';
import {AssinaturaA, duracaoAssinatura, QUARTOS} from '../socios/AssinaturaA';
import {Fechamento, LuzDaPlaca} from './Fechamento';
import {FRASES} from './frases';
import {LegendaFrase, montarFrases} from './LegendaFrase';
import {cartaoNoQuadro, HEROI} from './mundo';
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
const VIRADA = 8;
const VAO = 30;
const RAIO = 44;
/** quatro placas DA ARQUIBANCADA (a reacesa e três vizinhas) crescem até a grade 2×2 e só então giram: a marca nasce da torcida */
const CRESCE = 6;
const GIRA = PLANO.assinatura + CRESCE;
const FECHA = GIRA + duracaoAssinatura(SEMENTE, VIRADA) - 1;
const DE_ONDE = [[HEROI.c, HEROI.l], [HEROI.c + 1, HEROI.l], [HEROI.c, HEROI.l - 1], [HEROI.c + 1, HEROI.l - 1]] as const;
const SOLTA = Easing.bezier(0.45, 0, 0.2, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PlacasCrescendo: React.FC<{luz?: boolean}> = ({luz}) => {
  const f = useCurrentFrame();
  const t = SOLTA(interpolate(f, [PLANO.assinatura - 1, GIRA], [0, 1], clamp));
  const origem = useMemo(() => DE_ONDE.map(([c, l]) => cartaoNoQuadro(c, l, PLANO.assinatura - 1)), []);
  return (
    <>
      {QUARTOS.map((q, i) => {
        const o = origem[i];
        const v = (a: number, b: number) => a + (b - a) * t;
        const w = v(o.w, q.w - VAO);
        const h = v(o.h, q.h - VAO);
        const raio = v(0.04 * o.w, RAIO);
        return (
          <div key={i} style={{position: 'absolute', left: v(o.x, q.x + q.w / 2) - w / 2, top: v(o.y, q.y + q.h / 2) - h / 2, width: w, height: h, borderRadius: raio, transform: `rotate(${v(o.giro, 0)}rad)`, backgroundColor: luz ? undefined : COR.azul}}>
            {luz ? <LuzDaPlaca raio={raio} forca={t} /> : null}
          </div>
        );
      })}
    </>
  );
};
/** grão fixo de ~1 nível: quebra as faixas do degradê nas placas grandes */
const Grao: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.05, mixBlendMode: 'overlay'}}>
    <filter id="grao-placa" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={7} />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width={1080} height={1920} filter="url(#grao-placa)" />
  </svg>
);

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
  else if (f < GIRA)
    cena = (
      <>
        <MundoEmDia />
        <AbsoluteFill style={{backgroundColor: COR.fundo, opacity: interpolate(f, [PLANO.assinatura, GIRA - 1], [0, 1], clamp)}} />
        {/* a soma borra só a FORMA (51 amostras: 255 / 51 fecha exato) e a cor entra depois, cheia, como na `Grade` do fechamento */}
        <svg width={0} height={0} style={{position: 'absolute'}}>
          <filter id="azul-placa" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feFlood floodColor={COR.azul} />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </svg>
        <AbsoluteFill style={{filter: 'url(#azul-placa)'}}>
          <Borrao transparente amostras={51} faixas={[[PLANO.assinatura, GIRA - 1]]}>
            <PlacasCrescendo />
          </Borrao>
        </AbsoluteFill>
        <PlacasCrescendo luz />
        <Grao />
      </>
    );
  else if (f < FECHA)
    cena = (
      <>
      <Borrao faixas={[[GIRA, FECHA - 1, 24]]}>
      <AssinaturaA
        inicio={GIRA}
        soltaAntes={1}
        semente={SEMENTE}
        virada={VIRADA}
        vao={VAO}
        raio={RAIO}
        vaoFinal
        luzMinimaVerso={0.98}
        frente={() => (
          <AbsoluteFill style={{backgroundColor: COR.azul}}>
            <LuzDaPlaca raio={RAIO} folga={VAO / 2} />
          </AbsoluteFill>
        )}
        verso={(_, i) => (
          <AbsoluteFill style={{backgroundColor: MARCA.grade[i]}}>
            <LuzDaPlaca raio={RAIO} folga={VAO / 2} />
          </AbsoluteFill>
        )}
      />
      </Borrao>
      <Grao />
      </>
    );
  else cena = <Fechamento inicio={FECHA} vao={VAO} raio={RAIO} linkEntra={813} pouso={889} />;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('audio/socio-em-dia/final.wav')} />
      {cena}
      <LegendaFrase frases={frases} />
    </AbsoluteFill>
  );
};
