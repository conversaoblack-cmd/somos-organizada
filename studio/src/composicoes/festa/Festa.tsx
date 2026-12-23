import React from 'react';
import {AbsoluteFill, Html5Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Logo} from '../../biblioteca/Logo';
import {ENTRADA, FIRME, progresso, pushIn} from '../../lib/movimento';
import {COR, FONTE} from '../../marca/tokens';

/**
 * "Festa" com FILMAGEM REAL (H8: nada de cena desenhada). Os cortes seguem a voz (take 1 do Lucas Z com as pausas da
 * direção). Filmagem de banco livre (origem e licença em `public/festa/LICENCAS.md`); telas gravadas do produto real
 * (roteiros em `campanhas/2026-12-23-festa/captura/`). Função pura do quadro.
 */
export const DURACAO_FESTA = 890;
const s = (seg: number) => Math.round(seg * 30);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const arq = (n: string) => staticFile(`festa/${n}`);

/** Cortes (s) nos tempos da voz já com as pausas. */
const T = {grupo: 4.68, sistema: 8.4, confere: 10.2, libera: 11.62, escala: 13.17, umaVez: 16.2, sai: 19.08, curte: 20.85, cadastre: 23.0, noAr: 26.25} as const;

const Filme: React.FC<{nome: string; dur: number; de?: number; ate?: number; apagado?: number; /** baixa a luz da própria filmagem (fixo), sem véu cinza */ luz?: number; origem?: string}> = ({nome, dur, de = 1, ate = 1.05, apagado = 0, luz = 1, origem = '50% 50%'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{transform: `scale(${pushIn(f, dur, de, ate)})`, transformOrigin: origem}}>
        <OffthreadVideo muted src={arq(`filmagem/${nome}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: luz < 1 ? `brightness(${luz})` : undefined}} />
      </AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: COR.fundo, opacity: apagado}} />
    </AbsoluteFill>
  );
};

/** Sombra só atrás da frase (em cima): a filmagem continua limpa no resto do quadro. */
const SombraDaFrase: React.FC<{forca?: number; embaixo?: boolean}> = ({forca = 0.78, embaixo}) => (
  <AbsoluteFill style={{backgroundImage: `linear-gradient(${embaixo ? 0 : 180}deg, rgba(7,10,18,${forca}) 0%, rgba(7,10,18,${forca * 0.92}) 26%, rgba(7,10,18,0) 48%)`}} />
);

type P = [texto: string, seg: number, destaque?: 'amarelo' | 'azul'];
/** A frase da copy, palavra por palavra no tempo da voz; a página já nasce diagramada (nada pula). `inicio` = corte. */
const Frase: React.FC<{linhas: P[][]; inicio: number; y?: number; corpo?: number}> = ({linhas, inicio, y = 290, corpo = 82}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: y, textAlign: 'center', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: corpo, lineHeight: 1.08, letterSpacing: '-0.02em', color: COR.texto, textShadow: '0 2px 18px rgba(7,10,18,0.75)'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{whiteSpace: 'nowrap'}}>
          {l.map(([t, seg, d], j) => {
            const de = Math.max(-4, s(seg - inicio) - 2);
            const p = progresso(f, de, de + 5);
            return (
              <span key={j} style={{display: 'inline-block', marginRight: j < l.length - 1 ? '0.24em' : 0, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, color: d ? COR[d] : undefined}}>
                {t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Recorte grande da tela real (sem moldura de celular, H6): largura 900, a tela inteira passa por trás da janela. */
const JANELA = {x: 90, y: 640, w: 900, h: 1060};
const ESC = JANELA.w / 1170;
const Janela: React.FC<{children: React.ReactNode}> = ({children}) => {
  const p = progresso(useCurrentFrame(), 0, 10);
  return (
    <div style={{position: 'absolute', left: JANELA.x, top: JANELA.y + (1 - p) * 90, width: JANELA.w, height: JANELA.h, borderRadius: 44, overflow: 'hidden', opacity: p, backgroundColor: COR.fundo, boxShadow: '0 0 0 2px rgba(241,244,250,0.16), 0 40px 90px rgba(0,0,0,0.6)'}}>
      {children}
    </div>
  );
};
const Tela: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <Img src={arq(`telas/${src}`)} style={{position: 'absolute', left: 0, top: -topo * ESC, width: JANELA.w}} />
);
const TelaVideo: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <OffthreadVideo muted src={arq(`telas/${src}`)} style={{position: 'absolute', left: 0, top: -topo * ESC, width: JANELA.w}} />
);

/** Agora o sistema vende (Pix na tela) → confere o Pix (confirmado sozinho) → libera o ingresso (QR). */
const Sistema: React.FC = () => {
  const f = useCurrentFrame();
  const confere = s(T.confere - T.sistema);
  const libera = s(T.libera - T.sistema);
  const desce = FIRME(interpolate(f, [libera - 6, libera + 12], [0, 1], c));
  return (
    <>
      <Filme nome="mao-luzes" dur={150} de={1.25} ate={1.3} apagado={0.72} origem="50% 20%" />
      <Janela>
        {f < confere ? <Tela src="pix.png" topo={262} /> : <Tela src="pix-confirmado.png" topo={262 + desce * 850} />}
      </Janela>
      <Frase inicio={T.sistema} linhas={[[['Agora', 8.48], ['o', 8.89], ['sistema', 9.0, 'amarelo']], [['vende,', 9.55], ['confere', 10.24], ['o', 10.99], ['Pix', 11.16]], [['e', 11.42], ['libera', 11.56], ['o', 12.17], ['ingresso.', 12.29]]]} />
    </>
  );
};

const Portaria: React.FC<{tela: string; inicio: number; linhas: P[][]}> = ({tela, inicio, linhas}) => (
  <>
    <Filme nome="mao-luzes" dur={100} de={1.3} ate={1.33} apagado={0.72} origem="50% 20%" />
    <Janela>
      <TelaVideo src={tela} topo={505} />
    </Janela>
    <Frase inicio={inicio} linhas={linhas} y={350} />
  </>
);

const Botao: React.FC<{de: number; y: number}> = ({de, y}) => {
  const p = progresso(useCurrentFrame(), de, de + 10);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y + (1 - p) * 40, display: 'flex', justifyContent: 'center', opacity: p}}>
      <div style={{backgroundColor: COR.azul, color: '#fff', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: 64, padding: '30px 72px', borderRadius: 999}}>Link na bio</div>
    </div>
  );
};

const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  const troca = s(T.noAr - T.cadastre);
  const logo = interpolate(f, [2, 14], [0, 1], {...c, easing: ENTRADA});
  return (
    <>
      <Filme nome="lampadas" dur={200} luz={0.3} />
      <SombraDaFrase forca={0.55} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', opacity: logo}}>
        <Logo altura={92} />
      </div>
      {f < troca ? (
        <Frase inicio={T.cadastre} y={560} corpo={92} linhas={[[['Cadastre', 22.98]], [['sua', 23.59], ['torcida', 23.88, 'amarelo']], [['antes', 24.38], ['da', 24.78]], [['próxima', 24.94], ['festa.', 25.53]]]} />
      ) : (
        <Sequence from={troca} layout="none">
          <Frase inicio={T.noAr} y={560} corpo={92} linhas={[[['Você', 26.27], ['só', 26.44], ['paga', 26.58]], [['quando', 26.86], ['a', 27.28], ['torcida', 27.35]], [['estiver', 27.84], ['no', 28.33, 'amarelo'], ['ar.', 28.45, 'amarelo']]]} />
        </Sequence>
      )}
      <Botao de={s(25.5 - T.cadastre)} y={1080} />
    </>
  );
};

const Bloco: React.FC<{de: number; ate: number; children: React.ReactNode}> = ({de, ate, children}) => (
  <Sequence from={s(de)} durationInFrames={s(ate) - s(de)}>{children}</Sequence>
);

export const Festa: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COR.fundo}}>
    <Bloco de={0} ate={T.grupo}>
      <Filme nome="mao-luzes" dur={s(T.grupo)} de={1.02} ate={1.12} origem="40% 45%" />
      <SombraDaFrase />
      <Frase inicio={0} linhas={[[['Sua', -1], ['diretoria', -1], ['perde', 0.81, 'amarelo']], [['a', 1.15], ['festa', 1.32], ['da', 1.57], ['torcida', 1.7]], [['conferindo', 2.24]], [['comprovante', 2.84], ['na', 3.58], ['porta.', 3.87]]]} />
    </Bloco>
    <Bloco de={T.grupo} ate={T.sistema}>
      <Filme nome="mao-tela" dur={s(T.sistema - T.grupo)} de={1.05} ate={1.16} origem="35% 42%" />
      <SombraDaFrase />
      <Frase inicio={T.grupo} linhas={[[['Lista', 4.72], ['no', 5.39], ['grupo', 5.67]], [['não', 6.39, 'amarelo'], ['confere', 6.82, 'amarelo']], [['o', 7.82], ['Pix.', 7.99]]]} />
    </Bloco>
    <Bloco de={T.sistema} ate={T.escala}><Sistema /></Bloco>
    <Bloco de={T.escala} ate={T.umaVez}>
      <Portaria tela="leitor-liberado.mp4" inicio={T.escala} linhas={[[['Você', 13.24], ['escala', 13.57, 'amarelo'], ['alguém', 14.06]], [['pra', 14.56], ['ler', 14.88], ['o', 15.13], ['QR', 15.21], ['na', 15.37], ['porta.', 15.53]]]} />
    </Bloco>
    <Bloco de={T.umaVez} ate={T.sai}>
      <Portaria tela="leitor-ja-utilizado.mp4" inicio={T.umaVez} linhas={[[['Cada', 16.24], ['ingresso', 16.65], ['entra', 17.56]], [['uma', 18.01, 'amarelo'], ['vez', 18.27, 'amarelo'], ['só.', 18.6, 'amarelo']]]} />
    </Bloco>
    <Bloco de={T.sai} ate={T.curte}>
      <Filme nome="publico-bandeiras" dur={s(T.curte - T.sai)} de={1.02} ate={1.16} origem="50% 40%" />
      <Frase inicio={T.sai} y={1090} corpo={104} linhas={[[['Sua', 19.12], ['diretoria', 19.43]], [['sai', 20.35, 'amarelo'], ['da', 20.5, 'amarelo'], ['porta', 20.6, 'amarelo']]]} />
    </Bloco>
    <Bloco de={T.curte} ate={T.cadastre}>
      <Filme nome="lampadas-maos" dur={s(T.cadastre - T.curte)} de={1.0} ate={1.08} />
      <SombraDaFrase forca={0.72} embaixo />
      <Frase inicio={T.curte} y={1090} corpo={112} linhas={[[['e', 21.36], ['curte', 21.48]], [['a', 21.97], ['festa.', 22.07]]]} />
    </Bloco>
    <Bloco de={T.cadastre} ate={DURACAO_FESTA / 30}><Fecho /></Bloco>
    <Html5Audio src={arq('mix-previa.m4a')} />
  </AbsoluteFill>
);
