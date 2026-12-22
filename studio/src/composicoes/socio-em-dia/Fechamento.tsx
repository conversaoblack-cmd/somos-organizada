import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ENTRADA, FIRME} from '../../lib/movimento';
import {COR, FONTE, MARCA} from '../../marca/tokens';
import {QUARTOS} from '../socios/AssinaturaA';
import {MundoEmDia} from './MundoEmDia';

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

export const Fechamento: React.FC<{inicio: number; vao: number; raio: number; linkEntra: number; pouso: number}> = ({inicio, vao, raio, linkEntra, pouso}) => {
  const f = useCurrentFrame();
  const [nome1, nome2] = MARCA.nome.toUpperCase().split(' ');
  const fundo = interpolate(f, [inicio + 4, inicio + 26], [0, 1], c);
  const sobe = -20 * interpolate(f, [inicio + 26, pouso], [0, 1], c);
  const b = interpolate(f, [linkEntra, linkEntra + 12], [0, 1], {...c, easing: ENTRADA});
  // o botão respira uma vez, na palavra "ar": o convite, não um pisca
  const acende = interpolate(f, [pouso - 22, pouso - 12, pouso], [0, 1, 0.35], c);
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{opacity: fundo, filter: 'blur(16px) brightness(0.4)'}}>
        <MundoEmDia />
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${sobe}px)`}}>
        {QUARTOS.map((q, i) => {
          const t = FIRME(interpolate(f, [inicio + ATRASO[i], inicio + ATRASO[i] + 16], [0, 1], c));
          const de = {x: q.x + vao / 2, y: q.y + vao / 2, w: q.w - vao, h: q.h - vao, r: raio};
          const ate = quadradoDoLogo(i);
          const v = (k: keyof typeof de) => de[k] + (ate[k] - de[k]) * t;
          return <div key={i} style={{position: 'absolute', left: v('x'), top: v('y'), width: v('w'), height: v('h'), borderRadius: v('r'), backgroundColor: MARCA.grade[i]}} />;
        })}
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
