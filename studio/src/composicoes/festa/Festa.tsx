import React from 'react';
import {AbsoluteFill, Html5Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Logo} from '../../biblioteca/Logo';
import {ENTRADA, FIRME, progresso, pushIn} from '../../lib/movimento';
import {COR, FONTE} from '../../marca/tokens';

/**
 * "Festa" com FILMAGEM REAL (H8: nada de cena desenhada). Os cortes seguem a voz (frases 1 e 2 do take 2 e o resto do take 1 do Lucas Z, com as pausas da
 * direção). Filmagem de banco livre (origem e licença em `public/festa/LICENCAS.md`); telas gravadas do produto real
 * (roteiros em `campanhas/2026-12-23-festa/captura/`). Função pura do quadro.
 */
export const DURACAO_FESTA = 846;
const s = (seg: number) => Math.round(seg * 30);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const arq = (n: string) => staticFile(`festa/${n}`);

/**
 * Cortes (s) e tempos das palavras: INÍCIO de cada palavra medido na voz já com as pausas (whisper com alinhamento DTW, dois
 * passes que concordam, preso ao começo real da fala). O tempo comum do whisper errava até 0,8 s dentro da frase.
 */
const T = {fica: 3.1, conferindo: 3.95, comprovante: 5.3, sistema: 6.93, confere: 8.83, libera: 9.92, escala: 11.8, liberado: 13.61, umaVez: 14.76, jaUsado: 15.78, sai: 17.63, curte: 19.2, cadastre: 21.51, noAr: 24.73} as const;

const Filme: React.FC<{nome: string; dur: number; de?: number; ate?: number; apagado?: number; /** baixa a luz da própria filmagem (fixo), sem véu cinza */ luz?: number; origem?: string; /** começa a filmagem neste quadro */ pula?: number}> = ({nome, dur, de = 1, ate = 1.05, apagado = 0, luz = 1, origem = '50% 50%', pula = 0}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <AbsoluteFill style={{transform: `scale(${pushIn(f, dur, de, ate)})`, transformOrigin: origem}}>
        <OffthreadVideo muted startFrom={pula} src={arq(`filmagem/${nome}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: luz < 1 ? `brightness(${luz})` : undefined}} />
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
            const de = Math.max(-4, s(seg - inicio) - 1);
            const p = progresso(f, de, de + 4);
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
/** O resultado bate na tela: abre 3,5% e assenta em ~8 quadros. A recusa balança para os lados, como cabeça que diz não. */
const BATE = (f: number) => (f < 0 ? 0 : Math.exp(-f / 2.6));
const NEGA = (f: number) => (f < 0 ? 0 : 22 * Math.exp(-f / 4.5) * Math.sin(f * 1.25));
const Janela: React.FC<{children: React.ReactNode; batida?: number; negada?: number; /** já estava na tela no bloco anterior: não entra de novo */ parada?: boolean}> = ({children, parada, batida, negada}) => {
  const f = useCurrentFrame();
  const entra = progresso(f, 0, 10);
  const p = parada ? 1 : entra;
  const bate = batida === undefined ? 0 : BATE(f - batida);
  const nega = negada === undefined ? 0 : NEGA(f - negada);
  return (
    <div style={{transform: p === 1 && bate < 0.01 && Math.abs(nega) < 0.3 ? undefined : `perspective(2200px) translateX(${nega}px) rotateX(${(1 - p) * 14}deg) scale(${1 + bate * 0.035})`, position: 'absolute', left: JANELA.x, top: JANELA.y + (1 - p) * 90, width: JANELA.w, height: JANELA.h, borderRadius: 44, overflow: 'hidden', opacity: p, backgroundColor: COR.fundo, boxShadow: '0 0 0 2px rgba(241,244,250,0.16), 0 40px 90px rgba(0,0,0,0.6)'}}>
      {children}
    </div>
  );
};
const Tela: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <Img src={arq(`telas/${src}`)} style={{position: 'absolute', left: 0, top: -topo * ESC, width: JANELA.w}} />
);
/**
 * O leitor real da portaria. A gravação da câmera saía a ~7 quadros por segundo (tranco); aqui a tela, o resultado e o ingresso
 * são os prints reais e só a subida do ingresso diante da câmera é refeita a 30 q/s. `resultado` = quadro em que ele aparece.
 */
const CAMERA = {x: 48, y: 893, w: 1074, h: 1347};
const INGRESSO = {w: 546 * 1.83, h: 630 * 1.83, x: 586 - 273 * 1.83, y: 1567 - 334 * 1.83};
const Leitor: React.FC<{tela: string; final: string; sobe: number; resultado: number}> = ({tela, final, sobe, resultado}) => {
  const f = useCurrentFrame();
  if (f >= resultado) return <Tela src={final} topo={505} />;
  const p = FIRME(interpolate(f, [sobe, resultado - 5], [0, 1], c));
  const topo = 640;
  return (
    <>
      <Tela src={tela} topo={topo} />
      <div style={{position: 'absolute', left: CAMERA.x * ESC, top: (CAMERA.y - topo) * ESC, width: CAMERA.w * ESC, height: CAMERA.h * ESC, borderRadius: 64, overflow: 'hidden', mixBlendMode: 'lighten'}}>
        <Img src={arq('telas/camera-ingresso.png')} style={{position: 'absolute', left: (INGRESSO.x - CAMERA.x) * ESC, top: (INGRESSO.y - CAMERA.y + (1 - p) * 1250) * ESC, width: INGRESSO.w * ESC, height: INGRESSO.h * ESC}} />
      </div>
    </>
  );
};

/** Dedo na tela: o anel abre e some (o som `toque` cai no mesmo quadro). */
const ALTURA_COPIAR = 492;
const Toque: React.FC<{de: number; x: number; y: number}> = ({de, x, y}) => {
  const f = useCurrentFrame() - de;
  if (f < -4 || f > 14) return null;
  const p = interpolate(f, [-4, 0], [0, 1], c);
  const some = interpolate(f, [2, 14], [1, 0], c);
  const r = f < 0 ? 46 : 46 + 70 * (1 - some);
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', backgroundColor: `rgba(255,255,255,${0.42 * p * some})`, boxShadow: `0 0 0 4px rgba(255,255,255,${0.7 * p * some})`}} />;
};

/** Agora o sistema vende (Pix na tela) → confere o Pix (confirmado sozinho) → libera o ingresso (QR). */
const Sistema: React.FC = () => {
  const f = useCurrentFrame();
  const confere = s(T.confere - T.sistema);
  const libera = s(T.libera - T.sistema);
  const desce = FIRME(interpolate(f, [libera - 6, libera + 12], [0, 1], c));
  return (
    <>
      <Filme nome="mao-luzes" dur={150} de={1.25} ate={1.3} apagado={0.72} origem="50% 20%" />
      <Janela batida={confere}>
        {f < confere ? <Tela src="pix.png" topo={262} /> : <Tela src="pix-confirmado.png" topo={262 + desce * 850} />}
        <Toque de={s(8.14 - T.sistema)} x={450} y={ALTURA_COPIAR} />
      </Janela>
      <Frase inicio={T.sistema} linhas={[[['Agora', 6.98], ['o', 7.51], ['sistema', 7.73, 'amarelo']], [['vende,', 8.14], ['confere', 8.83], ['o', 9.22], ['Pix', 9.37]], [['e', 9.92], ['libera', 10.05], ['o', 10.34], ['ingresso.', 10.49]]]} />
    </>
  );
};

const Portaria: React.FC<{tela: string; final: string; sobe: number; resultado: number; nega?: boolean; inicio: number; linhas: P[][]}> = ({tela, final, sobe, resultado, nega, inicio, linhas}) => (
  <>
    <Filme nome="mao-luzes" dur={100} de={1.3} ate={1.33} apagado={0.72} origem="50% 20%" />
    <Janela parada batida={s(resultado - inicio)} negada={nega ? s(resultado - inicio) : undefined}>
      <Leitor tela={tela} final={final} sobe={s(sobe - inicio)} resultado={s(resultado - inicio)} />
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
      <Filme nome="show-fundo" dur={205} luz={0.42} />
      <SombraDaFrase forca={0.55} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', opacity: logo}}>
        <Logo altura={92} />
      </div>
      {f < troca ? (
        <Frase inicio={T.cadastre} y={560} corpo={92} linhas={[[['Cadastre', 21.57]], [['sua', 22.18], ['torcida', 22.39, 'amarelo']], [['antes', 22.94], ['da', 23.12]], [['próxima', 23.37], ['festa.', 23.86]]]} />
      ) : (
        <Sequence from={troca} layout="none">
          <Frase inicio={T.noAr} y={560} corpo={92} linhas={[[['Você', 24.76], ['só', 24.97], ['paga', 25.17]], [['quando', 25.6], ['a', 25.75], ['torcida', 25.88]], [['estiver', 26.39], ['no', 26.63, 'amarelo'], ['ar.', 26.83, 'amarelo']]]} />
        </Sequence>
      )}
      <Botao de={s(24.03 - T.cadastre)} y={1080} />
    </>
  );
};

const Bloco: React.FC<{de: number; ate: number; children: React.ReactNode}> = ({de, ate, children}) => (
  <Sequence from={s(de)} durationInFrames={s(ate) - s(de)}>{children}</Sequence>
);

export const Festa: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COR.fundo}}>
    <Bloco de={0} ate={T.conferindo}>
      <Sequence durationInFrames={s(T.fica)}>
        <Filme nome="homem-na-porta" dur={s(T.fica)} de={1.0} ate={1.07} origem="50% 32%" />
      </Sequence>
      {/* "Fica na porta": a mesma tomada, mais perto (corte seco no começo da frase) */}
      <Sequence from={s(T.fica)}>
        <Filme nome="homem-na-porta" pula={s(T.fica)} dur={s(T.conferindo - T.fica)} de={1.34} ate={1.38} origem="50% 32%" />
      </Sequence>
    </Bloco>
    <Bloco de={T.conferindo} ate={T.comprovante}>
      <Filme nome="mao-luzes" dur={s(T.comprovante - T.conferindo)} de={1.04} ate={1.1} origem="40% 45%" />
    </Bloco>
    <Bloco de={T.comprovante} ate={T.sistema}>
      <Filme nome="mao-tela" dur={s(T.sistema - T.comprovante)} de={1.05} ate={1.13} origem="35% 42%" />
    </Bloco>
    <Bloco de={0} ate={T.fica}>
      <SombraDaFrase embaixo forca={0.86} />
      <Frase inicio={0} y={1200} corpo={92} linhas={[[['Sua', -1], ['diretoria', -1]], [['sempre', 0.94, 'amarelo'], ['perde', 1.3, 'amarelo']], [['a', 1.44], ['festa', 1.71], ['da', 1.89], ['torcida.', 2.05]]]} />
    </Bloco>
    <Bloco de={T.fica} ate={T.sistema}>
      <SombraDaFrase embaixo forca={0.86} />
      <Frase inicio={T.fica} y={1200} corpo={92} linhas={[[['Fica', 3.13], ['na', 3.32, 'amarelo'], ['porta,', 3.6, 'amarelo']], [['conferindo', 3.97]], [['lista', 4.58], ['do', 4.8], ['grupo', 5.08]], [['e', 5.35], ['comprovante.', 5.52]]]} />
    </Bloco>
    <Bloco de={T.sistema} ate={T.escala}><Sistema /></Bloco>
    <Bloco de={T.escala} ate={T.umaVez}>
      <Portaria tela="leitor-1.png" final="liberado.png" sobe={11.48} resultado={T.liberado} inicio={T.escala} linhas={[[['Você', 11.85], ['escala', 12.15, 'amarelo'], ['alguém', 12.63]], [['pra', 12.85], ['ler', 13.03], ['o', 13.17], ['QR', 13.4], ['na', 13.65], ['porta.', 13.95]]]} />
    </Bloco>
    <Bloco de={T.umaVez} ate={T.sai}>
      <Portaria tela="leitor-2.png" final="ja-utilizado.png" sobe={14.53} resultado={T.jaUsado} nega inicio={T.umaVez} linhas={[[['Cada', 14.81], ['ingresso', 15.02], ['entra', 15.55]], [['uma', 15.78, 'amarelo'], ['vez', 15.98, 'amarelo'], ['só.', 16.26, 'amarelo']]]} />
    </Bloco>
    <Bloco de={T.sai} ate={T.curte}>
      <Filme nome="chegando-na-festa" dur={s(T.curte - T.sai)} de={1.02} ate={1.14} origem="60% 40%" />
      <SombraDaFrase forca={0.7} embaixo />
      <Frase inicio={T.sai} y={1160} corpo={104} linhas={[[['Sua', 17.68], ['diretoria', 17.89]], [['sai', 18.43, 'amarelo'], ['da', 18.57, 'amarelo'], ['porta', 18.87, 'amarelo']]]} />
    </Bloco>
    <Bloco de={T.curte} ate={T.cadastre}>
      <Filme nome="bracos-pra-cima" dur={s(T.cadastre - T.curte)} de={1.0} ate={1.08} />
      <SombraDaFrase forca={0.86} embaixo />
      <Frase inicio={T.curte} y={1160} corpo={112} linhas={[[['e', 19.2], ['curte', 19.37]], [['a', 19.58], ['festa.', 19.81]]]} />
    </Bloco>
    <Bloco de={T.cadastre} ate={DURACAO_FESTA / 30}><Fecho /></Bloco>
    <Html5Audio src={arq('mix-previa.m4a')} />
  </AbsoluteFill>
);
