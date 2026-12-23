import React from 'react';
import {AbsoluteFill, Freeze, Html5Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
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
const T = {fica: 3.1, conferindo: 3.95, sistema: 6.93, copia: 7.73, confere: 8.83, libera: 9.92, folha: 11.42, escala: 11.8, leitor: 12.95, liberado: 13.95, umaVez: 14.76, jaUsado: 15.78, sai: 17.63, curte: 19.2, cadastre: 21.51, noAr: 24.73} as const;

const Filme: React.FC<{nome: string; dur: number; de?: number; ate?: number; apagado?: number; /** baixa a luz da própria filmagem, sem véu cinza */ luz?: number; origem?: string}> = ({nome, dur, de = 1, ate = 1.05, apagado = 0, luz = 1, origem = '50% 50%'}) => {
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
const SombraDaFrase: React.FC<{forca?: number; /** cor em r,g,b: sobre a festa, um marrom quente (o azul da marca esverdeava o dourado) */ cor?: string; multiplica?: boolean}> = ({forca = 0.78, cor = '7,10,18', multiplica}) => (
  <AbsoluteFill style={{mixBlendMode: multiplica ? 'multiply' : undefined, backgroundImage: `linear-gradient(180deg, rgba(${cor},${forca}) 0%, rgba(${cor},${forca * 0.92}) 26%, rgba(${cor},0) 48%)`}} />
);

type P = [texto: string, seg: number, destaque?: 'amarelo' | 'azul'];
/**
 * A frase da copy: inteira na tela desde o corte, a meia luz, e cada palavra ACENDE no quadro em que a voz a diz. No mudo o
 * gancho se lê no quadro 0 e nenhuma linha fica torta esperando palavra. Sempre no mesmo lugar (H5): y 290, corpo 78 (a linha mais larga cabe em x 120–960).
 */
const Y_FRASE = 290;
const Frase: React.FC<{linhas: P[][]; inicio: number; y?: number; corpo?: number; /** luz da palavra antes da voz */ repouso?: number}> = ({linhas, inicio, y = Y_FRASE, corpo = 78, repouso = 0.45}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, textAlign: 'center', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: corpo, lineHeight: 1.08, letterSpacing: '-0.02em', color: COR.texto, textShadow: '0 2px 18px rgba(7,10,18,0.8)'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{whiteSpace: 'nowrap'}}>
          {l.map(([t, seg, d], j) => {
            const de = Math.max(-4, s(seg - inicio) - 1);
            return (
              <span key={j} style={{display: 'inline-block', marginRight: j < l.length - 1 ? '0.24em' : 0, opacity: repouso + (1 - repouso) * progresso(f, de, de + 4), color: d ? COR[d] : undefined}}>
                {t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Recorte grande da tela real (sem moldura de celular, H6), 960 de largura e sem a margem lateral vazia do app: o texto miúdo passa de 38 px. */
const JANELA = {x: 60, y: 620, w: 960};
const ESC = JANELA.w / 1074;
const MARGEM = 48 * ESC;
/** O resultado bate na tela: abre 3,5% e assenta em ~8 quadros. A recusa balança para os lados, como cabeça que diz não. */
const BATE = (f: number) => (f < 0 ? 0 : Math.exp(-f / 2.6));
const NEGA = (f: number) => (f < 0 ? 0 : 22 * Math.exp(-f / 4.5) * Math.sin(f * 1.25));
const Tela: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <Img src={arq(`telas/${src}`)} style={{position: 'absolute', left: -MARGEM, top: -topo * ESC, width: 1170 * ESC}} />
);
/** Página inteira dentro da janela, para as telas trocarem empurrando uma a outra (dx, dy em px da janela). */
const Pagina: React.FC<{children: React.ReactNode; dx?: number; dy?: number; sombra?: boolean}> = ({children, dx = 0, dy = 0, sombra}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', transform: dx || dy ? `translate(${dx}px, ${dy}px)` : undefined, backgroundColor: COR.fundo, boxShadow: sombra ? '0 0 60px rgba(0,0,0,0.7)' : undefined}}>{children}</div>
);
/**
 * O leitor real da portaria (print) e o QR do ingresso (print do mesmo ingresso) entrando nas cantoneiras a 30 q/s: a gravação da
 * câmera saía a ~7 quadros por segundo (tranco).
 */
const TOPO_LEITOR = 893;
const QR = {lado: 690, x: 589, y: 1568};
const Leitor: React.FC<{tela: string; sobe: number; ate: number}> = ({tela, sobe, ate}) => {
  const f = useCurrentFrame();
  const p = FIRME(interpolate(f, [sobe, ate], [0, 1], c));
  const lado = QR.lado * ESC;
  return (
    <>
      <Tela src={tela} topo={TOPO_LEITOR} />
      <Img src={arq('telas/qr-ingresso.png')} style={{position: 'absolute', left: (QR.x - 48) * ESC - lado / 2, top: (QR.y - TOPO_LEITOR) * ESC - lado / 2 + (1 - p) * 820, width: lado, height: lado, borderRadius: 28}} />
      {/* a mira e o texto do leitor ficam por cima da câmera, como no produto */}
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'lighten'}}><Tela src={tela} topo={TOPO_LEITOR} /></div>
    </>
  );
};

/** Convite real do porteiro: gravado em janela baixa, com o rodapé fixo (Enviar convite) logo abaixo do formulário. */
const TOPO_CONVITE = 148;
const ENVIAR = {y: 1143};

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
 * O sistema em UMA janela só, do Pix à recusa (sem corte): copia o Pix → a confirmação sobe sozinha → rola até o ingresso → sobe a folha
 * "Convidar porteiro" e o dedo envia → o leitor empurra a folha → LIBERADO → o verde sai por cima e o mesmo QR volta → JÁ UTILIZADO.
 */
const Produto: React.FC = () => {
  const f = useCurrentFrame();
  const q = (seg: number) => s(seg) - s(T.sistema);
  const [copia, confere, libera, sobe, leitor, liberado, umaVez, jaUsado] = [T.copia, T.confere, T.libera, T.folha, T.leitor, T.liberado, T.umaVez, T.jaUsado].map(q);
  const envia = q(12.53);
  const passa = (de: number, dur: number) => FIRME(interpolate(f, [de, de + dur], [0, 1], c));
  const entra = progresso(f, 0, 14);
  const pago = passa(confere - 1, 8);
  const desce = passa(libera + 2, 15);
  const folha = passa(sobe, 11);
  const troca = passa(leitor, 9);
  const sobeVerde = passa(umaVez, 9);
  const h = 900 - 145 * pago + 35 * desce + 175 * folha + 35 * troca + (f >= jaUsado ? 115 : 0);
  const bate = BATE(f - liberado) + BATE(f - jaUsado);
  const nega = NEGA(f - jaUsado);
  const aviso = passa(copia + 3, 5);
  // um avanço só, contínuo, do Pix à recusa (nada de janela flutuando)
  const vivo = 0.985 + 0.045 * (f / 321);
  const aperta = (de: number) => f >= de && f < de + 4;
  return (
    <>
      <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 322], [1.02, 1.14], c)})`}}>
        <Img src={arq('fundo-telas.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.42)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: JANELA.x, top: JANELA.y + (1 - entra) * 90, width: JANELA.w, height: h, opacity: progresso(f, 0, 8), borderRadius: 44, overflow: 'hidden', backgroundColor: COR.fundo, boxShadow: '0 0 0 2px rgba(241,244,250,0.16), 0 40px 90px rgba(0,0,0,0.6)', transformOrigin: '50% 40%', transform: `perspective(2200px) translateX(${nega}px) rotateX(${(1 - entra) * 14}deg) rotateY(${(1 - entra) * 5}deg) scale(${vivo * (1 + bate * 0.035)})`}}>
        {f < leitor + 9 && (
          <Pagina dx={-troca * 320}>
            {pago < 1 && (
              <Pagina dy={-pago * 260}>
                <Tela src={f < copia - 14 ? 'pix.png' : f < copia + 3 ? 'pix-b.png' : 'pix-c.png'} topo={262} />
                {aperta(copia) && <div style={{position: 'absolute', left: 123 * ESC - MARGEM, top: (822 - 262) * ESC, width: 924 * ESC, height: 168 * ESC, borderRadius: 40, backgroundColor: 'rgba(7,10,18,0.28)'}} />}
                {aviso > 0 && (
                  <div style={{position: 'absolute', left: 0, top: 900 - (199 * ESC + 18) * aviso, width: 1076 * ESC, height: 199 * ESC, borderRadius: 32, overflow: 'hidden', transform: 'scale(0.95)'}}>
                    <Img src={arq('telas/pix-copiado.png')} style={{position: 'absolute', left: -47 * ESC, top: -2286 * ESC, width: 1170 * ESC}} />
                  </div>
                )}
                <Toque de={copia} x={480} y={(905 - 262) * ESC} />
              </Pagina>
            )}
            {pago > 0 && (
              <Pagina dy={(1 - pago) * h} sombra>
                <Tela src="pix-confirmado.png" topo={262 + desce * 1068} />
              </Pagina>
            )}
            {folha > 0 && (
              <Pagina dy={(1 - folha) * h} sombra>
                <Tela src="convite.png" topo={TOPO_CONVITE} />
                {aperta(envia) && <div style={{position: 'absolute', left: 75 * ESC - MARGEM, top: (ENVIAR.y - TOPO_CONVITE - 66) * ESC, width: 1020 * ESC, height: 132 * ESC, borderRadius: 40, backgroundColor: 'rgba(7,10,18,0.28)'}} />}
                <Toque de={envia} x={480} y={(ENVIAR.y - TOPO_CONVITE) * ESC} />
              </Pagina>
            )}
          </Pagina>
        )}
        {f >= leitor && f < liberado && (
          <Pagina dx={(1 - troca) * JANELA.w} sombra>
            <Leitor tela="leitor-1.png" sobe={leitor + 5} ate={liberado - 5} />
          </Pagina>
        )}
        {f >= umaVez && f < jaUsado && <Pagina><Leitor tela="leitor-2.png" sobe={umaVez + 5} ate={jaUsado - 6} /></Pagina>}
        {f >= liberado && f < umaVez + 9 && <Pagina dy={-sobeVerde * h} sombra={sobeVerde > 0}><Tela src="liberado.png" topo={470} /></Pagina>}
        {f >= jaUsado && <Pagina><Tela src="ja-utilizado.png" topo={476} /></Pagina>}
      </div>
    </>
  );
};

/** Quadrado amarelo de cima do logo, medido no quadro. */
const QUADRADO = {x: 228, y: 291.4};
const Botao: React.FC<{de: number; y: number}> = ({de, y}) => {
  const p = progresso(useCurrentFrame(), de, de + 10);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y + (1 - p) * 40, display: 'flex', justifyContent: 'center', opacity: p}}>
      <div style={{backgroundColor: COR.azul, color: '#fff', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: 64, padding: '30px 72px', borderRadius: 999}}>Link na bio</div>
    </div>
  );
};

/** Assinatura: a festa inteira fecha como uma porta de luz e vira o quadrado amarelo da marca (mesmo lugar e tamanho do logo). */
const PortaViraMarca: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 15) return null;
  const p = FIRME(interpolate(f, [-1, 12], [0, 1], c));
  const m = (a: number, b: number) => a + (b - a) * p;
  const lado = (92 - 9.2) / 2;
  return (
    <div style={{position: 'absolute', left: m(0, QUADRADO.x), top: m(0, QUADRADO.y), width: m(1080, lado), height: m(1920, lado), borderRadius: m(0, lado * (4 / 18)), overflow: 'hidden'}}>
      <Freeze frame={0}>
        <OffthreadVideo muted src={arq('filmagem/travessia.mp4')} trimBefore={116} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Freeze>
      <AbsoluteFill style={{backgroundColor: COR.amarelo, opacity: interpolate(p, [0.45, 0.92], [0, 1], c)}} />
    </div>
  );
};

const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  const troca = s(T.noAr - T.cadastre);
  const logo = interpolate(f, [8, 15], [0, 1], {...c, easing: ENTRADA});
  return (
    <>
      {/* o refletor do clipe acende e apaga: a luz é compensada para o fundo ficar igual do começo ao fim (medido por quadro) */}
      <Filme nome="show-fundo" dur={205} luz={interpolate(f, [0, 32, 40, 74, 122, 146, 152, 205], [0.5, 0.52, 0.29, 0.29, 0.47, 0.41, 0.72, 0.68], c)} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0.55) 0%, rgba(7,10,18,0.5) 50%, rgba(7,10,18,0) 70%)'}} />
      <PortaViraMarca />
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

/** A câmera atravessa a porta e segue dentro da festa, sem corte; no impacto (19,2 s) o refletor acende e baixa. */
const Virada: React.FC = () => {
  const f = useCurrentFrame() - s(T.curte - T.sai);
  const clarao = f < 0 ? 0 : Math.exp(-f / 8);
  return (
    <AbsoluteFill style={{filter: clarao > 0.01 ? `brightness(${1 + 0.32 * clarao})` : undefined}}>
      <OffthreadVideo muted src={arq('filmagem/travessia.mp4')} style={{width: '100%', height: '100%'}} />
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
      <Filme nome="mao-noite" dur={s(T.sistema - T.conferindo)} de={1.03} ate={1.16} origem="45% 55%" />
      <SombraDaFrase forca={0.72} />
    </Bloco>
    <Bloco de={0} ate={T.fica}>
      <Frase inicio={0} repouso={0.62} linhas={[[['Sua', -1], ['diretoria', -1]], [['sempre', 0.94, 'amarelo'], ['perde', 1.3, 'amarelo']], [['a', 1.44], ['festa', 1.71], ['da', 1.89], ['torcida.', 2.05]]]} />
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
    <Bloco de={T.sai} ate={T.cadastre}><Virada /></Bloco>
    <Bloco de={T.sai} ate={T.cadastre}>
      <SombraDaFrase forca={0.72} cor="60,28,10" multiplica />
      <Frase inicio={T.sai} linhas={[[['Sua', 17.68], ['diretoria', 17.89]], [['sai', 18.43, 'amarelo'], ['da', 18.57, 'amarelo'], ['porta', 18.87, 'amarelo']], [['e', 19.2], ['curte', 19.37], ['a', 19.58], ['festa.', 19.81]]]} />
    </Bloco>
    <Bloco de={T.cadastre} ate={DURACAO_FESTA / 30}><Fecho /></Bloco>
    <Html5Audio src={arq('mix-previa.m4a')} />
  </AbsoluteFill>
);
