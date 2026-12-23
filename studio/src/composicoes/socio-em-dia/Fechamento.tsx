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
/** tudo dentro da zona essencial de cima (y 270–840, x 120–960): embaixo ficam os botões do Reels e a arquibancada acesa */
const LOGO = {x: 149, y: 276, tamanho: 156};
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** quem está em cima e à esquerda (mais perto do logo) parte primeiro: o vão só abre, nenhuma placa passa por cima da outra */
const ATRASO = [0, 0.5, 1, 1.5];

function quadradoDoLogo(i: number) {
  const vao = LOGO.tamanho * (4 / 40);
  const lado = (LOGO.tamanho - vao) / 2;
  return {x: LOGO.x + (i % 2) * (lado + vao), y: LOGO.y + Math.floor(i / 2) * (lado + vao), w: lado, h: lado, r: lado * (4 / 18)};
}

/** a luz do refletor no cartão: clara em cima, escura no pé, com o fio da borda (a placa da marca é feita do mesmo papel) */
export const LuzDaPlaca: React.FC<{raio: number; folga?: number; forca?: number}> = ({raio, folga = 0, forca = 1}) => (
  <div
    style={{
      position: 'absolute',
      inset: folga,
      borderRadius: raio,
      opacity: forca,
      backgroundImage: 'linear-gradient(176deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 42%, rgba(7,10,18,0.2) 100%)',
      boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.42), inset 0 0 0 2px rgba(255,255,255,0.14), inset 0 -5px 0 rgba(7,10,18,0.16)',
    }}
  />
);

const Linha: React.FC<{texto: string; de: number}> = ({texto, de}) => {
  const p = interpolate(useCurrentFrame(), [de, de + 12], [0, 1], {...c, easing: ENTRADA});
  return (
    <div style={{overflow: 'hidden', paddingTop: 6, marginTop: -6, paddingBottom: 6, marginBottom: -6}}>
      <div style={{transform: `translateY(${(1 - p) * 105}%)`, whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  );
};

/** uma placa encolhendo até o seu lugar no logo */
const Placa: React.FC<{i: number; inicio: number; vao: number; raio: number; luz?: number}> = ({i, inicio, vao, raio, luz}) => {
  const q = QUARTOS[i];
  const t = FIRME(interpolate(useCurrentFrame(), [inicio + ATRASO[i], inicio + ATRASO[i] + 13], [0, 1], c));
  const de = {x: q.x + vao / 2, y: q.y + vao / 2, w: q.w - vao, h: q.h - vao, r: raio};
  const ate = quadradoDoLogo(i);
  const v = (k: keyof typeof de) => de[k] + (ate[k] - de[k]) * t;
  return <div style={{position: 'absolute', left: v('x'), top: v('y'), width: v('w'), height: v('h'), borderRadius: v('r'), backgroundColor: luz === undefined ? MARCA.grade[i] : undefined}}>{luz === undefined ? null : <LuzDaPlaca raio={v('r')} forca={luz} />}</div>;
};

const ApagaLuz: React.FC<{inicio: number; vao: number; raio: number}> = (p) => {
  const luz = interpolate(useCurrentFrame(), [p.inicio, p.inicio + 4], [1, 0], c);
  return luz > 0 ? <>{QUARTOS.map((_, i) => <Placa key={i} i={i} luz={luz} {...p} />)}</> : null;
};

/**
 * As quatro placas com rastro. A soma borra só a FORMA (51 amostras: 255 / 51 = 5, a opacidade fecha exata em 8 bits) e a cor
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
        <Borrao transparente amostras={51} faixas={[[p.inicio + 2, p.inicio + 18]]}>
          <Placa i={i} {...p} />
        </Borrao>
      </AbsoluteFill>
    ))}
    {/* a luz do papel se despede enquanto a grade solta: o logo pousa na cor exata */}
    <ApagaLuz {...p} />
  </>
);

export const Fechamento: React.FC<{inicio: number; vao: number; raio: number; linkEntra: number; pouso: number}> = ({inicio, vao, raio, linkEntra, pouso}) => {
  const f = useCurrentFrame();
  const [nome1, nome2] = MARCA.nome.toUpperCase().split(' ');
  const fundo = interpolate(f, [inicio + 4, inicio + 26], [0, 1], c);
  const b = interpolate(f, [linkEntra, linkEntra + 12], [0, 1], {...c, easing: ENTRADA});
  // "no ar.": a casa acende atrás do texto (a onda do `mundo.ts`) e fica
  const acesa = interpolate(f, [MOMENTO.noArDe, MOMENTO.noArDe + 16, MOMENTO.noArDe + 40], [0, 1, 0.7], c);
  // em "torcida" a arquibancada aparece; em "no ar." ela acende inteira
  const torcida = interpolate(f, [757, 777], [0, 0.18], c);
  // o botão clareia uma vez, na palavra "ar": o convite, não um pisca
  const acende = interpolate(f, [pouso - 24, pouso - 14, pouso], [0, 1, 0.7], c);
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{opacity: fundo, filter: `blur(9px) brightness(${0.46 + torcida + 0.3 * acesa})`}}>
        <MundoEmDia />
      </AbsoluteFill>
      {/* o véu atrás do texto: a arquibancada acende embaixo, nunca atrás do que se lê (H2) */}
      <AbsoluteFill style={{opacity: fundo, backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0.9) 0px, rgba(7,10,18,0.86) 820px, rgba(7,10,18,0.3) 1120px, rgba(7,10,18,0) 1360px)'}} />
      <AbsoluteFill>
        <Grade inicio={inicio} vao={vao} raio={raio} />
        <div style={{position: 'absolute', left: LOGO.x + LOGO.tamanho * 1.26, top: LOGO.y + LOGO.tamanho / 2, transform: 'translateY(-50%)', fontFamily: FONTE.titulo, fontSize: 80, lineHeight: 0.92, letterSpacing: '-0.01em', color: COR.texto}}>
          <Linha texto={nome1} de={inicio + 14} />
          <Linha texto={nome2} de={inicio + 17} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 782,
            transform: `translate(-50%, -50%) translateY(${(1 - b) * 18}px)`,
            opacity: b,
            padding: '22px 40px',
            borderRadius: 26,
            backgroundColor: COR.azul,
            backgroundImage: `linear-gradient(180deg, rgba(255,255,255,${0.1 + 0.12 * acende}) 0%, rgba(255,255,255,0) 60%)`,
            boxShadow: `0 0 ${50 * acende}px rgba(46,107,255,${0.75 * acende}), inset 0 2px 0 rgba(255,255,255,0.3)`,
            fontFamily: FONTE.corpo,
            fontWeight: 800,
            fontSize: 48,
            letterSpacing: '0.01em',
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
