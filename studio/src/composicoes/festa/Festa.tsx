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
const T = {fica: 3.1, conferindo: 3.95, sistema: 6.93, confere: 8.83, libera: 9.92, escala: 11.8, leitor: 12.72, liberado: 13.61, umaVez: 14.76, jaUsado: 15.78, sai: 17.63, curte: 19.2, cadastre: 21.51, noAr: 24.73} as const;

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
const SombraDaFrase: React.FC<{forca?: number; /** cor em r,g,b: sobre a festa, um marrom quente (o azul da marca esverdeava o dourado) */ cor?: string}> = ({forca = 0.78, cor = '7,10,18'}) => (
  <AbsoluteFill style={{backgroundImage: `linear-gradient(180deg, rgba(${cor},${forca}) 0%, rgba(${cor},${forca * 0.92}) 26%, rgba(${cor},0) 48%)`}} />
);

type P = [texto: string, seg: number, destaque?: 'amarelo' | 'azul'];
/**
 * A frase da copy: inteira na tela desde o corte, apagada (0,34), e cada palavra ACENDE no quadro em que a voz a diz. No mudo o
 * gancho se lê no quadro 0 e nenhuma linha fica torta esperando palavra. Sempre no mesmo lugar (H5): y 290, corpo 88.
 */
const Y_FRASE = 290;
const Frase: React.FC<{linhas: P[][]; inicio: number; y?: number; corpo?: number}> = ({linhas, inicio, y = Y_FRASE, corpo = 88}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, textAlign: 'center', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: corpo, lineHeight: 1.08, letterSpacing: '-0.02em', color: COR.texto, textShadow: '0 2px 18px rgba(7,10,18,0.8)'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{whiteSpace: 'nowrap'}}>
          {l.map(([t, seg, d], j) => {
            const de = Math.max(-4, s(seg - inicio) - 1);
            return (
              <span key={j} style={{display: 'inline-block', marginRight: j < l.length - 1 ? '0.24em' : 0, opacity: 0.34 + 0.66 * progresso(f, de, de + 4), color: d ? COR[d] : undefined}}>
                {t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Recorte grande da tela real (sem moldura de celular, H6), 900 de largura. */
const JANELA = {x: 90, y: 650, w: 900};
const ESC = JANELA.w / 1170;
/** O resultado bate na tela: abre 3,5% e assenta em ~8 quadros. A recusa balança para os lados, como cabeça que diz não. */
const BATE = (f: number) => (f < 0 ? 0 : Math.exp(-f / 2.6));
const NEGA = (f: number) => (f < 0 ? 0 : 22 * Math.exp(-f / 4.5) * Math.sin(f * 1.25));
const Tela: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <Img src={arq(`telas/${src}`)} style={{position: 'absolute', left: 0, top: -topo * ESC, width: JANELA.w}} />
);
/** Página inteira dentro da janela, para as telas trocarem empurrando uma a outra (dx, dy em px da janela). */
const Pagina: React.FC<{children: React.ReactNode; dx?: number; dy?: number; sombra?: boolean}> = ({children, dx = 0, dy = 0, sombra}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', transform: dx || dy ? `translate(${dx}px, ${dy}px)` : undefined, backgroundColor: COR.fundo, boxShadow: sombra ? '0 0 60px rgba(0,0,0,0.7)' : undefined}}>{children}</div>
);
/**
 * O leitor real da portaria (print) e o QR do ingresso (print do mesmo ingresso) entrando nas cantoneiras a 30 q/s: a gravação da
 * câmera saía a ~7 quadros por segundo (tranco).
 */
const TOPO_LEITOR = 862;
const QR = {lado: 690, x: 589, y: 1568};
const Leitor: React.FC<{tela: string; sobe: number; ate: number}> = ({tela, sobe, ate}) => {
  const f = useCurrentFrame();
  const p = FIRME(interpolate(f, [sobe, ate], [0, 1], c));
  const lado = QR.lado * ESC;
  return (
    <>
      <Tela src={tela} topo={TOPO_LEITOR} />
      <div style={{position: 'absolute', left: 48 * ESC, top: (893 - TOPO_LEITOR) * ESC, width: 1074 * ESC, height: 1347 * ESC, borderRadius: 44, overflow: 'hidden'}}>
        <Img src={arq('telas/qr-ingresso.png')} style={{position: 'absolute', left: (QR.x - 48) * ESC - lado / 2, top: (QR.y - 893) * ESC - lado / 2 + (1 - p) * 820, width: lado, height: lado, borderRadius: 28}} />
      </div>
    </>
  );
};

/** Dedo na tela: o anel abre e some (o som `toque` cai no mesmo quadro). */
const Toque: React.FC<{de: number; x: number; y: number}> = ({de, x, y}) => {
  const f = useCurrentFrame() - de;
  if (f < -4 || f > 14) return null;
  const p = interpolate(f, [-4, 0], [0, 1], c);
  const some = interpolate(f, [2, 14], [1, 0], c);
  const r = f < 0 ? 46 : 46 + 70 * (1 - some);
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', backgroundColor: `rgba(255,255,255,${0.42 * p * some})`, boxShadow: `0 0 0 4px rgba(255,255,255,${0.7 * p * some})`}} />;
};

/**
 * O sistema em UMA janela só, do Pix à recusa (sem corte): copia o Pix → confirmado sozinho → rola até o ingresso → sobe a folha
 * "Convidar porteiro" → o leitor empurra a folha → LIBERADO → o verde sai por cima e o mesmo QR volta → JÁ UTILIZADO.
 */
const Produto: React.FC = () => {
  const f = useCurrentFrame();
  const q = (seg: number) => s(seg) - s(T.sistema);
  const [copia, confere, libera, escala, leitor, liberado, umaVez, jaUsado] = [8.14, T.confere, T.libera, T.escala, T.leitor, T.liberado, T.umaVez, T.jaUsado].map(q);
  const passa = (de: number, dur: number) => FIRME(interpolate(f, [de, de + dur], [0, 1], c));
  const entra = progresso(f, 0, 10);
  const desce = passa(libera + 2, 15);
  const folha = passa(escala, 10);
  const troca = passa(leitor, 9);
  const sobeVerde = passa(umaVez, 9);
  const h = 1030 - 140 * desce - 8 * folha + 178 * troca;
  const perto = 1 + 0.045 * (desce ? FIRME(interpolate(f, [libera + 17, escala], [0, 1], c)) : 0) * (1 - folha);
  const bate = BATE(f - confere) + BATE(f - liberado) + BATE(f - jaUsado);
  const nega = NEGA(f - jaUsado);
  const aviso = passa(copia + 3, 5) * (f < confere ? 1 : 0);
  // a janela nunca congela: respira devagar em perspectiva e chega perto ao longo do bloco
  const gira = 2.2 * Math.sin(f / 34);
  const vivo = 1 + 0.022 * (f / 321);
  const aperta = f >= copia && f < copia + 4;
  return (
    <>
      <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 322], [1.02, 1.08], c)})`}}>
        <Img src={arq('fundo-telas.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.34)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: JANELA.x, top: JANELA.y + (1 - entra) * 90, width: JANELA.w, height: h, opacity: entra, borderRadius: 44, overflow: 'hidden', backgroundColor: COR.fundo, boxShadow: '0 0 0 2px rgba(241,244,250,0.16), 0 40px 90px rgba(0,0,0,0.6)', transformOrigin: '50% 55%', transform: `perspective(2200px) translateX(${nega}px) translateY(${5 * Math.sin(f / 23)}px) rotateX(${(1 - entra) * 14 + 0.9 * Math.sin(f / 27 + 1)}deg) rotateY(${gira}deg) scale(${perto * vivo * (1 + bate * 0.035)})`}}>
        {f < leitor + 9 && (
          <Pagina dx={-troca * 320}>
            {f < confere ? <Tela src={f < copia - 18 ? 'pix.png' : f < copia + 3 ? 'pix-b.png' : 'pix-c.png'} topo={262} /> : <Tela src="pix-confirmado.png" topo={262 + desce * 1068} />}
            {aperta && <div style={{position: 'absolute', left: 123 * ESC, top: (822 - 262) * ESC, width: 924 * ESC, height: 168 * ESC, borderRadius: 40, backgroundColor: 'rgba(7,10,18,0.28)'}} />}
            {aviso > 0 && (
              <div style={{position: 'absolute', left: 47 * ESC, top: h - (199 * ESC + 24) * aviso, width: 1076 * ESC, height: 199 * ESC, borderRadius: 32, overflow: 'hidden'}}>
                <Img src={arq('telas/pix-copiado.png')} style={{position: 'absolute', left: -47 * ESC, top: -2286 * ESC, width: JANELA.w}} />
              </div>
            )}
            <Toque de={copia} x={450} y={(905 - 262) * ESC} />
            {folha > 0 && (
              <Pagina dy={(1 - folha) * h} sombra>
                <Tela src="convite.png" topo={560} />
              </Pagina>
            )}
          </Pagina>
        )}
        {f >= leitor && f < liberado && (
          <Pagina dx={(1 - troca) * JANELA.w} sombra>
            <Leitor tela="leitor-1.png" sobe={leitor + 5} ate={liberado - 4} />
          </Pagina>
        )}
        {f >= umaVez && f < jaUsado && <Pagina><Leitor tela="leitor-2.png" sobe={umaVez + 5} ate={jaUsado - 6} /></Pagina>}
        {f >= liberado && f < umaVez + 9 && <Pagina dy={-sobeVerde * h} sombra={sobeVerde > 0}><Tela src="liberado.png" topo={435} /></Pagina>}
        {f >= jaUsado && <Pagina><Tela src="ja-utilizado.png" topo={435} /></Pagina>}
      </div>
    </>
  );
};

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

/** A festa abre no impacto: a câmera chega de 1,12 e assenta. */
const Festao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{transform: `scale(${1.02 + 0.12 * Math.exp(-f / 6)})`, transformOrigin: '50% 45%'}}>
      <OffthreadVideo muted src={arq('filmagem/bracos-pra-cima.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  );
};

export const Festa: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COR.fundo}}>
    {/* o problema: ele parado na porta, uma tomada só, e a mão conferindo no celular */}
    <Bloco de={0} ate={T.conferindo}>
      <Filme nome="homem-na-porta" dur={s(T.conferindo)} de={1.06} ate={1.24} origem="47% 47%" />
    </Bloco>
    <Bloco de={T.conferindo} ate={T.sistema}>
      <Filme nome="mao-luzes" dur={s(T.sistema - T.conferindo)} de={1.04} ate={1.16} origem="40% 45%" />
      <SombraDaFrase forca={0.72} />
    </Bloco>
    <Bloco de={0} ate={T.fica}>
      <Frase inicio={0} linhas={[[['Sua', -1], ['diretoria', -1]], [['sempre', 0.94, 'amarelo'], ['perde', 1.3, 'amarelo']], [['a', 1.44], ['festa', 1.71], ['da', 1.89], ['torcida.', 2.05]]]} />
    </Bloco>
    <Bloco de={T.fica} ate={T.sistema}>
      <Frase inicio={T.fica} linhas={[[['Fica', 3.13], ['na', 3.32, 'amarelo'], ['porta,', 3.6, 'amarelo']], [['conferindo', 3.97], ['lista', 4.58], ['do', 4.8]], [['grupo', 5.08], ['e', 5.35], ['comprovante.', 5.52]]]} />
    </Bloco>
    {/* a virada de lógica: o sistema numa janela só */}
    <Bloco de={T.sistema} ate={T.sai}><Produto /></Bloco>
    <Bloco de={T.sistema} ate={T.escala}>
      <Frase inicio={T.sistema} linhas={[[['Agora', 6.98], ['o', 7.51], ['sistema', 7.73, 'amarelo']], [['vende,', 8.14], ['confere', 8.83], ['o', 9.22], ['Pix', 9.37]], [['e', 9.92], ['libera', 10.05], ['o', 10.34], ['ingresso.', 10.49]]]} />
    </Bloco>
    <Bloco de={T.escala} ate={T.umaVez}>
      <Frase inicio={T.escala} linhas={[[['Você', 11.85], ['escala', 12.15, 'amarelo'], ['alguém', 12.63]], [['pra', 12.85], ['ler', 13.03], ['o', 13.17], ['QR', 13.4]], [['na', 13.65], ['porta.', 13.95]]]} />
    </Bloco>
    <Bloco de={T.umaVez} ate={T.sai}>
      <Frase inicio={T.umaVez} linhas={[[['Cada', 14.81], ['ingresso', 15.02], ['entra', 15.55]], [['uma', 15.78, 'amarelo'], ['vez', 15.98, 'amarelo'], ['só.', 16.26, 'amarelo']]]} />
    </Bloco>
    {/* a virada: a mesma porta do gancho, agora sem ninguém preso nela; a câmera atravessa e a festa abre */}
    <Bloco de={T.sai} ate={T.curte}>
      <AbsoluteFill><OffthreadVideo muted src={arq('filmagem/travessia.mp4')} style={{width: '100%', height: '100%'}} /></AbsoluteFill>
    </Bloco>
    <Bloco de={T.curte} ate={T.cadastre}><Festao /></Bloco>
    <Bloco de={T.sai} ate={T.cadastre}>
      <SombraDaFrase forca={0.76} cor="26,12,5" />
      <Frase inicio={T.sai} linhas={[[['Sua', 17.68], ['diretoria', 17.89]], [['sai', 18.43, 'amarelo'], ['da', 18.57, 'amarelo'], ['porta', 18.87, 'amarelo']], [['e', 19.2], ['curte', 19.37], ['a', 19.58], ['festa.', 19.81]]]} />
    </Bloco>
    <Bloco de={T.cadastre} ate={DURACAO_FESTA / 30}><Fecho /></Bloco>
    <Html5Audio src={arq('mix-previa.m4a')} />
  </AbsoluteFill>
);
