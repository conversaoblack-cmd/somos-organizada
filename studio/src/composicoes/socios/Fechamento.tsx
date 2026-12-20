import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ENTRADA, FIRME} from '../../lib/movimento';
import {COR, FONTE, MARCA} from '../../marca/tokens';
import {QUARTOS} from './AssinaturaA';
import {MundoPlacas} from './MundoPlacas';

/**
 * Planos 11–12: depois da 2ª assinatura, as costas das 4 placas (as cores do logo) formam a grade 2×2 em quadro
 * inteiro, que encolhe (Z para trás: a chegada da marca) até o logo, ao lado de "Somos Organizada". Depois, uma linha:
 * (r9: a ação e a garantia são frases de cena em `frases.ts`) "CADASTRE SUA TORCIDA", a garantia escrita ("VOCÊ SÓ PAGA / QUANDO ESTIVER NO AR.", com a voz; mesa r2: só na voz ela
 * não pousava) e "LINK NA BIO" (mesa r2: o post manda para a bio e o vídeo não dizia). Tudo no eixo da legenda (x = 120).
 * Medidas animadas pelo tamanho real (largura/altura), nunca por `scale`.
 */
/** última palavra da voz ("ar") termina no quadro 1270 (`audio/socios/tempos.json`) */
const FIM_DA_VOZ = 980;
/** r7: com a garantia e o link escritos, o quadro parava em 32,6 s (1,4 s parado, QC); a deriva vai até 994 (pouso 0,8 s) */
const POUSO = FIM_DA_VOZ + 14;
export const LOGO = {x: 120, y: 560, tamanho: 160};
const NOME_PX = 84;
/** mesa r3/r4: o link era a linha mais fraca do bloco (34 px cinza; depois 44 px solto). Agora um botão centrado. */
// mesa r5 (produto, roteirista, estratégia, marketing): o pouso mostrava o caminho sem a ação; o botão diz as duas
const LINK = {y: 1190, px: 40};

const BotaoBio: React.FC<{de: number}> = ({de}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [de, de + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ENTRADA});
  return (
    <div
      style={{
        position: 'absolute',
        left: 540,
        top: LINK.y,
        transform: `translate(-50%, -50%) translateY(${(1 - p) * 16}px)`,
        opacity: p,
        padding: '22px 44px',
        borderRadius: 999,
        border: `4px solid ${COR.amarelo}`,
        fontFamily: FONTE.corpo,
        fontWeight: 800,
        fontSize: LINK.px,
        letterSpacing: '0.1em',
        color: COR.texto,
        whiteSpace: 'nowrap',
      }}
    >
      CADASTRE PELO LINK NA BIO
    </div>
  );
};

/** Geometria de cada quadrado do logo (proporções do icone.svg: quadrado 18, vão 4, canto 4, numa grade de 40). */
function quadradoDoLogo(i: number) {
  const vao = LOGO.tamanho * (4 / 40);
  const lado = (LOGO.tamanho - vao) / 2;
  const col = i % 2;
  const lin = Math.floor(i / 2);
  return {x: LOGO.x + col * (lado + vao), y: LOGO.y + lin * (lado + vao), w: lado, h: lado, r: lado * (4 / 18)};
}

const Linha: React.FC<{texto: React.ReactNode; de: number; style: React.CSSProperties}> = ({texto, de, style}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [de, de + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ENTRADA});
  return (
    <div style={{overflow: 'hidden', paddingTop: 6, marginTop: -6, paddingBottom: 6, marginBottom: -6}}>
      <div style={{...style, transform: `translateY(${(1 - p) * 105}%)`, whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  );
};

export const Fechamento: React.FC<{
  /** quadro global em que a grade (vão `vao`, canto `raio`) começa a encolher */
  inicio: number;
  vao: number;
  raio: number;
  linkEntra: number;
}> = ({inicio, vao, raio, linkEntra}) => {
  const frame = useCurrentFrame();
  const t = FIRME(interpolate(frame, [inicio, inicio + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const nomeDe = inicio + 22;
  // deriva: a marca sobe devagar até o fim da voz e pousa parada no último 1,3 s (pouso 0,6–1,4 s, barra B2)
  const sobe = -22 * interpolate(frame, [inicio + 30, POUSO], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const [nome1, nome2] = MARCA.nome.toUpperCase().split(' ');
  // mesa r1: o fechamento era um plano chapado com 75–87% do quadro vazio. A arquibancada acesa (o bandeirão) fica
  // atrás, desfocada e escura (2º plano, brilho médio ≤ ~25), aparece enquanto a grade encolhe e chega devagar (1,00 → 1,04)
  const fundo = interpolate(frame, [inicio + 6, inicio + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aproxima = 1 + 0.04 * interpolate(frame, [inicio, POUSO], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{opacity: fundo, filter: 'blur(22px) brightness(0.32) saturate(0.9)', transform: `scale(${aproxima})`}}>
        <MundoPlacas />
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${sobe}px)`}}>
      {QUARTOS.map((q, i) => {
        const de = {x: q.x + vao / 2, y: q.y + vao / 2, w: q.w - vao, h: q.h - vao, r: raio};
        const ate = quadradoDoLogo(i);
        const v = (k: keyof typeof de) => de[k] + (ate[k] - de[k]) * t;
        return (
          <div
            key={i}
            style={{position: 'absolute', left: v('x'), top: v('y'), width: v('w'), height: v('h'), borderRadius: v('r'), backgroundColor: MARCA.grade[i]}}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: LOGO.x + LOGO.tamanho + LOGO.tamanho * 0.26,
          top: LOGO.y + LOGO.tamanho / 2,
          transform: 'translateY(-50%)',
          fontFamily: FONTE.titulo,
          fontSize: NOME_PX,
          lineHeight: 0.92,
          letterSpacing: '-0.01em',
          color: COR.texto,
        }}
      >
        <Linha texto={nome1} de={nomeDe} style={{}} />
        <Linha texto={nome2} de={nomeDe + 3} style={{}} />
      </div>
      {/* mesa r4: o fechamento entra na linguagem nova. A ação e a garantia são frases de cena (`frases.ts`, centradas,
          uma palavra destacada) e "LINK NA BIO" é um botão (o que é para tocar tem cara de botão), 48 px */}
      <BotaoBio de={linkEntra} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
