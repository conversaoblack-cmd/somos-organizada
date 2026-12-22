import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Borrao} from '../../biblioteca/Borrao';
import {ENTRADA, FIRME} from '../../lib/movimento';
import {COR, FONTE, MARCA} from '../../marca/tokens';
import {QUARTOS} from '../socios/AssinaturaA';
import {MundoEmDia} from './MundoEmDia';
import {MOMENTO} from './tempos';

/**
 * O fechamento da "Sócio em dia": as costas das 4 placas são as cores do logo; a grade encolhe até a marca, uma placa puxando a
 * outra (2 quadros de atraso), e a arquibancada acesa fica atrás, desfocada. A ação e a garantia são frases de cena; o botão diz
 * onde tocar. Mesma gramática da "Sócios" (a marca fecha sempre igual).
 */
const LOGO = {x: 128, y: 540, tamanho: 168};
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** a ordem em que as placas chegam: de baixo para cima, como a virada */
const ATRASO = [2, 4, 0, 1];

function quadradoDoLogo(i: number) {
  const vao = LOGO.tamanho * (4 / 40);
  const lado = (LOGO.tamanho - vao) / 2;
  return {x: LOGO.x + (i % 2) * (lado + vao), y: LOGO.y + Math.floor(i / 2) * (lado + vao), w: lado, h: lado, r: lado * (4 / 18)};
}

const Linha: React.FC<{texto: string; de: number}> = ({texto, de}) => {
  const p = interpolate(useCurrentFrame(), [de, de + 12], [0, 1], {...c, easing: ENTRADA});
  return (
    <div style={{overflow: 'hidden', paddingTop: 6, marginTop: -6, paddingBottom: 6, marginBottom: -6}}>
      <div style={{transform: `translateY(${(1 - p) * 105}%)`, whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  );
};

/** uma placa encolhendo até o seu lugar no logo */
const Placa: React.FC<{i: number; inicio: number; vao: number; raio: number}> = ({i, inicio, vao, raio}) => {
  const q = QUARTOS[i];
  const t = FIRME(interpolate(useCurrentFrame(), [inicio + ATRASO[i], inicio + ATRASO[i] + 16], [0, 1], c));
  const de = {x: q.x + vao / 2, y: q.y + vao / 2, w: q.w - vao, h: q.h - vao, r: raio};
  const ate = quadradoDoLogo(i);
  const v = (k: keyof typeof de) => de[k] + (ate[k] - de[k]) * t;
  return <div style={{position: 'absolute', left: v('x'), top: v('y'), width: v('w'), height: v('h'), borderRadius: v('r'), backgroundColor: MARCA.grade[i]}} />;
};

/**
 * As quatro placas com rastro. A soma borra só a FORMA (15 amostras: 255 / 15 = 17, a opacidade fecha exata em 8 bits) e a cor
 * entra depois, cheia: somando a cor em frações, o branco da marca puxava para o ciano.
 */
const Grade: React.FC<{inicio: number; vao: number; raio: number}> = (p) => (
  <>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      {MARCA.grade.map((cor, i) => (
        <filter key={i} id={`cor-placa-${i}`} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feFlood floodColor={cor} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      ))}
    </svg>
    {QUARTOS.map((_, i) => (
      <AbsoluteFill key={i} style={{filter: `url(#cor-placa-${i})`}}>
        <Borrao transparente amostras={15} faixas={[[p.inicio + 3, p.inicio + 21]]}>
          <Placa i={i} {...p} />
        </Borrao>
      </AbsoluteFill>
    ))}
  </>
);

export const Fechamento: React.FC<{inicio: number; vao: number; raio: number; linkEntra: number; pouso: number}> = ({inicio, vao, raio, linkEntra, pouso}) => {
  const f = useCurrentFrame();
  const [nome1, nome2] = MARCA.nome.toUpperCase().split(' ');
  const fundo = interpolate(f, [inicio + 4, inicio + 26], [0, 1], c);
  const sobe = -20 * interpolate(f, [inicio + 26, pouso], [0, 1], c);
  const b = interpolate(f, [linkEntra, linkEntra + 12], [0, 1], {...c, easing: ENTRADA});
  // "no ar.": a casa acende atrás do texto (a onda do `mundo.ts`) e fica
  const acesa = interpolate(f, [MOMENTO.noArDe, MOMENTO.noArDe + 16, MOMENTO.noArDe + 40], [0, 1, 0.7], c);
  // o botão respira uma vez, na palavra "ar": o convite, não um pisca
  const acende = interpolate(f, [pouso - 22, pouso - 12, pouso], [0, 1, 0.35], c);
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{opacity: fundo, filter: `blur(14px) brightness(${0.4 + 0.22 * acesa})`}}>
        <MundoEmDia />
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${sobe}px)`}}>
        <Grade inicio={inicio} vao={vao} raio={raio} />
        <div style={{position: 'absolute', left: LOGO.x + LOGO.tamanho * 1.26, top: LOGO.y + LOGO.tamanho / 2, transform: 'translateY(-50%)', fontFamily: FONTE.titulo, fontSize: 86, lineHeight: 0.92, letterSpacing: '-0.01em', color: COR.texto}}>
          <Linha texto={nome1} de={inicio + 14} />
          <Linha texto={nome2} de={inicio + 17} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 1180,
            transform: `translate(-50%, -50%) translateY(${(1 - b) * 18}px)`,
            opacity: b,
            padding: '24px 46px',
            borderRadius: 999,
            border: `4px solid ${COR.amarelo}`,
            backgroundColor: `rgba(255,204,0,${0.18 * acende})`,
            fontFamily: FONTE.corpo,
            fontWeight: 800,
            fontSize: 44,
            letterSpacing: '0.06em',
            color: COR.texto,
            whiteSpace: 'nowrap',
          }}
        >
          CADASTRE PELO LINK NA BIO
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
