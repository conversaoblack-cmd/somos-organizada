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
export const DURACAO_FESTA = 837;
const s = (seg: number) => Math.round(seg * 30);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const arq = (n: string) => staticFile(`festa/${n}`);

/**
 * Cortes (s) e tempos das palavras: INÍCIO de cada palavra medido na voz já com as pausas (whisper com alinhamento DTW, dois
 * passes que concordam, preso ao começo real da fala). O tempo comum do whisper errava até 0,8 s dentro da frase.
 */
const T = {fica: 3.1, conferindo: 3.95, sistema: 6.93, copia: 7.73, confere: 8.83, libera: 9.6, folha: 11, escala: 11.12, leitor: 13.02, liberado: 13.95, envia: 12.15, enviado: 12.38, umaVez: 14.76, volta: 14.95, jaUsado: 15.78, sai: 17.33, curte: 18.9, fecha: 20.77, cadastre: 21.21, noAr: 24.43} as const;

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

/** "Fica na porta": a câmera dá um passo para cima dele, sem corte. */
const Avanca: React.FC<{de: number; children: React.ReactNode}> = ({de, children}) => (
  <AbsoluteFill style={{transform: `scale(${1 + 0.13 * FIRME(interpolate(useCurrentFrame(), [de, de + 20], [0, 1], c))})`, transformOrigin: '50% 47%'}}>{children}</AbsoluteFill>
);

/** degraus da queda da sombra: em curva; com dois pontos ela desenhava uma linha no céu da festa */
const QUEDA = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
/** Sombra só atrás da frase (em cima): a filmagem continua limpa no resto do quadro. */
const SombraDaFrase: React.FC<{forca?: number; /** cor em r,g,b: sobre a festa, um marrom quente (o azul da marca esverdeava o dourado) */ cor?: string; multiplica?: boolean; /** onde o escuro acaba, em % da altura */ fim?: number}> = ({forca = 0.78, cor = '7,10,18', multiplica, fim = 46}) => (
  <AbsoluteFill style={{mixBlendMode: multiplica ? 'multiply' : undefined, backgroundImage: `linear-gradient(180deg, ${QUEDA.map((x) => `rgba(${cor},${(forca * (1 - x * x * (3 - 2 * x))).toFixed(3)}) ${(14 + (fim - 14) * x).toFixed(1)}%`).join(', ')})`}} />
);

type P = [texto: string, seg: number, destaque?: 'amarelo' | 'azul'];
/**
 * A frase da copy: inteira na tela desde o corte, a meia luz, e cada palavra ACENDE no quadro em que a voz a diz. No mudo o
 * gancho se lê no quadro 0 e nenhuma linha fica torta esperando palavra. Sempre no mesmo lugar (H5): y 290, corpo 78 (a linha mais larga cabe em x 120–960).
 */
const Y_FRASE = 290;
const Frase: React.FC<{linhas: P[][]; inicio: number; y?: number; corpo?: number; /** luz da palavra antes da voz */ repouso?: number; /** no gancho, o destaque já nasce amarelo e quase aceso */ gancho?: boolean}> = ({linhas, inicio, y = Y_FRASE, corpo = 78, repouso = 0.52, gancho}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, textAlign: 'center', fontFamily: FONTE.corpo, fontWeight: 800, fontSize: corpo, lineHeight: 1.08, letterSpacing: '-0.02em', color: COR.texto, textShadow: '0 2px 18px rgba(7,10,18,0.8)'}}>
      {linhas.map((l, i) => (
        <div key={i} style={{whiteSpace: 'nowrap'}}>
          {l.map(([t, seg, d], j) => {
            const de = Math.max(-4, s(seg - inicio) - 1);
            const p = progresso(f, de, de + 4);
            const base = gancho && d ? 0.85 : repouso;
            return (
              <span key={j} style={{display: 'inline-block', marginRight: j < l.length - 1 ? '0.24em' : 0, opacity: base + (1 - base) * p, color: d && (gancho || p > 0) ? COR[d] : undefined}}>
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
const JANELA = {x: 60, y: 592, w: 960};
const ESC = JANELA.w / 1074;
const MARGEM = 48 * ESC;
/** O resultado bate na tela: abre 3,5% e assenta em ~8 quadros. A recusa balança para os lados, como cabeça que diz não. */
const BATE = (f: number) => (f < 0 ? 0 : Math.exp(-f / 2.6));
const NEGA = (f: number) => (f < 0 ? 0 : 4 * Math.exp(-f / 4.5) * Math.sin(f * 1.25));
const Tela: React.FC<{src: string; topo: number}> = ({src, topo}) => (
  <Img src={arq(`telas/${src}`)} style={{position: 'absolute', left: -MARGEM, top: -topo * ESC, width: 1170 * ESC}} />
);
/** Página inteira dentro da janela, para as telas trocarem empurrando uma a outra (dx, dy em px da janela). */
const Pagina: React.FC<{children: React.ReactNode; dx?: number; dy?: number; sombra?: boolean}> = ({children, dx = 0, dy = 0, sombra}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', transform: dx || dy ? `translate(${dx}px, ${dy}px)` : undefined, backgroundColor: COR.fundo, boxShadow: sombra ? '0 0 70px 10px rgba(0,0,0,0.8), 0 -2px 0 rgba(241,244,250,0.24)' : undefined}}>{children}</div>
);
/**
 * O leitor real da portaria (print) e o QR do ingresso (print do mesmo ingresso) entrando nas cantoneiras a 30 q/s: a gravação da
 * câmera saía a ~7 quadros por segundo (tranco).
 */
const TOPO_LEITOR = 915;
const QR = {lado: 600, x: 552, y: 1568};
const Leitor: React.FC<{tela: string; sobe: number; ate: number; /** quadro em que o leitor reconhece o código: o contorno tracejado do produto (qr-scanner, na cor secundária da torcida) */ le: number; /** de que lado o celular entra na mira: 1 = direita */ de?: 1 | -1}> = ({tela, sobe, ate, le, de = 1}) => {
  const f = useCurrentFrame();
  const li = f - le;
  const p = FIRME(interpolate(f, [sobe, ate], [0, 1], c));
  const lado = QR.lado * ESC;
  const falta = 1 - p;
  const z = lado / 384; // o QR tem 384 px no print, em (675, 1803)
  // é uma câmera vendo outro celular: ele chega torto, fora de foco, e assenta quase reto (nunca chapado)
  const mao = 1.2 * Math.sin(f * 0.31);
  return (
    <>
      <Tela src={tela} topo={TOPO_LEITOR} />
      <Img src={arq('fundo-telas.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%', filter: 'brightness(0.62)'}} />
      <div style={{position: 'absolute', left: (QR.x - 48) * ESC - lado / 2, top: (QR.y - TOPO_LEITOR) * ESC - lado / 2, width: lado, height: lado, transform: `perspective(1500px) translate(${de * (falta * 260 + mao)}px, ${falta * 760 + mao}px) rotateX(${5 + 10 * falta}deg) rotateY(${de * (-6 - 14 * falta)}deg) rotate(${de * (1.6 + 9 * falta)}deg)`, filter: `blur(${(0.6 + 7 * falta).toFixed(2)}px) brightness(${0.93 - 0.12 * falta})`}}>
        {/* o celular de quem chega: o print real do ingresso, no tamanho em que a câmera o vê (o QR do print cai em cima deste quadrado) */}
        <div style={{position: 'absolute', left: -675 * z - 16, top: -470 * z, width: 1170 * z + 32, height: 1120 * z, borderRadius: 96, backgroundColor: '#05070C', boxShadow: 'inset -3px 0 0 rgba(236,186,112,0.75), inset -12px 0 14px rgba(236,186,112,0.18), 0 30px 80px rgba(0,0,0,0.8)'}}>
          <div style={{position: 'absolute', left: 16, right: 16, top: 16, bottom: 16, borderRadius: 80, overflow: 'hidden'}}>
            <Img src={arq('telas/pix-confirmado.png')} style={{position: 'absolute', left: 0, top: -1333 * z - 16, width: 1170 * z}} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 215 * z, backgroundImage: 'linear-gradient(180deg, rgba(5,7,12,0) 0%, rgba(5,7,12,0.92) 40%)'}} />
          </div>
        </div>
        {li < 0 ? null : (
          <svg viewBox="0 0 640 640" style={{position: 'absolute', left: -24, top: -24, width: lado + 48, height: lado + 48, overflow: 'visible'}}>
            <polygon points="20,20 620,20 620,620 20,620" fill="none" stroke="#E9EDFF" strokeWidth={9} strokeDasharray="38" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <div style={{position: 'absolute', inset: 0, borderRadius: 28, backgroundImage: 'linear-gradient(115deg, rgba(255,236,205,0) 35%, rgba(255,214,150,0.20) 100%)', mixBlendMode: 'multiply'}} />
      </div>
      {/* degradê do produto atrás da instrução */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 230, backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)'}} />
      {/* a mira e o texto do leitor ficam por cima da câmera, como no produto */}
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'lighten'}}><Tela src={tela} topo={TOPO_LEITOR} /></div>
      <div style={{position: 'absolute', left: 675 * ESC - MARGEM, top: (2019 - TOPO_LEITOR) * ESC, width: 402 * ESC, height: 174 * ESC, borderRadius: 48 * ESC, overflow: 'hidden'}}>
        <Img src={arq(`telas/${tela}`)} style={{position: 'absolute', left: -675 * ESC, top: -2019 * ESC, width: 1170 * ESC}} />
      </div>
    </>
  );
};

/** Convite real do porteiro: gravado em janela baixa, com o rodapé fixo (Enviar convite) logo abaixo do formulário. */
const TOPO_CONVITE = 170;
const FOLHA = 0.93; // a folha inteira, com o botão acima da barra do Reels e sem precisar rolar
const ENVIAR = {y: 1143};
const TOPO_ENVIADO = 345;
const COR_FOLHA = '#0B101B';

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
 * O sistema em sequência, sem corte, em dois celulares (o de quem compra e convida; o do porteiro): copia o Pix → a confirmação sobe sozinha → rola até o ingresso → sobe a folha
 * "Convidar porteiro" e o dedo envia → entra o celular do porteiro → LIBERADO → o verde sai por cima e o mesmo QR volta → JÁ UTILIZADO.
 */
/** o Pix entra já no valor: o botão e o aviso ficam mais altos, longe da barra do Reels */
const TOPO_PIX = 346;
const ZOOM = 1.08;
const Aproxima: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', inset: 0, transform: `scale(${ZOOM})`, transformOrigin: '50% 0'}}>{children}</div>;
const Produto: React.FC = () => {
  const f = useCurrentFrame();
  const q = (seg: number) => s(seg) - s(T.sistema);
  const [copia, confere, libera, sobe, escala, envia, enviado, leitor, liberado, volta, jaUsado] = [T.copia, T.confere, T.libera, T.folha, T.escala, T.envia, T.enviado, T.leitor, T.liberado, T.volta, T.jaUsado].map(q);
  const passa = (de: number, dur: number) => FIRME(interpolate(f, [de, de + dur], [0, 1], c));
  const entra = progresso(f, 0, 14);
  const aviso = passa(copia + 3, 6);
  const pago = passa(confere - 1, 8);
  const desce = passa(libera + 2, 15);
  const folha = passa(sobe, 11);
  const troca = passa(leitor - 1, 11);
  const sobeVerde = passa(volta, 9);
  const convidado = passa(enviado, 6);
  const PIX = 655; // acaba antes do QR do Pix; o aviso flutua embaixo, solto, como no produto
  const h = PIX - 170 * pago + 311 * desce + 90 * folha - 322 * convidado; // o convite enviado fecha logo abaixo do aviso
  const H_LEITOR = 1165;
  const bate = BATE(f - liberado) + BATE(f - jaUsado);
  const nega = NEGA(f - jaUsado);
  // um avanço só, contínuo, do Pix à recusa (nada de janela flutuando)
  const vivo = 0.985 + 0.04 * (f / 321);
  // com a frase em duas linhas, a janela sobe: o toque em Enviar convite fica longe da barra do Reels
  const y = JANELA.y - 100 * passa(escala, 11) + 24 * passa(leitor, 11);
  const VAO = JANELA.w + 120;
  const janela = (altura: number, dx: number): React.CSSProperties => ({position: 'absolute', left: JANELA.x, top: y + (1 - entra) * 90, width: JANELA.w, height: altura, opacity: progresso(f, 0, 8), transformOrigin: '50% 0', transform: `perspective(2200px) translateX(${dx}px) rotateX(${(1 - entra) * 14}deg) rotateY(${(1 - entra) * 5}deg) scale(${vivo * (1 + bate * 0.035)})`});
  const cartao: React.CSSProperties = {position: 'absolute', inset: 0, borderRadius: 44, overflow: 'hidden', backgroundColor: COR.fundo, boxShadow: '0 0 0 2px rgba(241,244,250,0.16), 0 40px 90px rgba(0,0,0,0.6)'};
  return (
    <>
      <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 322], [1.02, 1.14], c)})`}}>
        <Img src={arq('fundo-telas.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)'}} />
      </AbsoluteFill>
      {/* celular de quem compra e, depois, da diretoria */}
      {f < leitor + 10 && (
        <div style={janela(h, -troca * VAO)}>
          {aviso > 0 && pago < 1 && (
            <div style={{position: 'absolute', left: 0, top: PIX + 14 + (1 - aviso) * 60, transform: 'scale(1.07)', transformOrigin: '50% 0', width: 1076 * ESC, height: 199 * ESC, borderRadius: 32, overflow: 'hidden', opacity: aviso * (1 - pago), boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
              <Img src={arq('telas/pix-copiado.png')} style={{position: 'absolute', left: -47 * ESC, top: -2286 * ESC, width: 1170 * ESC}} />
            </div>
          )}
          <div style={cartao}>
          {pago < 1 && (
              <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: PIX, overflow: 'hidden'}}>
                <Aproxima>
                  <Tela src={f < copia - 14 ? 'pix.png' : f < copia + 3 ? 'pix-b.png' : f < copia + 18 ? 'pix-c.png' : 'pix-copiado.png'} topo={TOPO_PIX} />
                  {f >= copia && f < copia + 4 && <div style={{position: 'absolute', left: 123 * ESC - MARGEM, top: (822 - TOPO_PIX) * ESC, width: 924 * ESC, height: 168 * ESC, borderRadius: 40, backgroundColor: 'rgba(7,10,18,0.28)'}} />}
                  <Toque de={copia} x={480} y={(905 - TOPO_PIX) * ESC} />
                </Aproxima>
              </div>
          )}
          {pago > 0 && (
            <Pagina dy={(1 - pago) * h} sombra>
              <div style={{position: 'absolute', inset: 0, transform: `scale(${1.065 - 0.065 * desce})`, transformOrigin: '50% 0'}}><Tela src="pix-confirmado.png" topo={262 + desce * 1068} /></div>
            </Pagina>
          )}
          {folha > 0 && (
            <Pagina dy={(1 - folha) * h} sombra>
              <div style={{position: 'absolute', inset: 0, backgroundColor: COR_FOLHA}} />
              <div style={{position: 'absolute', inset: 0, transform: `scale(${FOLHA})`, transformOrigin: '50% 0'}}>
                <Tela src={f < envia + 3 ? 'convite.png' : 'convite-enviando.png'} topo={TOPO_CONVITE} />
                {f >= envia && f < envia + 3 && <div style={{position: 'absolute', left: 75 * ESC - MARGEM, top: (ENVIAR.y - TOPO_CONVITE - 66) * ESC, width: 1020 * ESC, height: 132 * ESC, borderRadius: 40, backgroundColor: 'rgba(7,10,18,0.3)'}} />}
                <Toque de={envia} x={480} y={(ENVIAR.y - TOPO_CONVITE) * ESC} />
              </div>
            </Pagina>
          )}
          {convidado > 0 && (
            <Pagina dy={(1 - convidado) * h} sombra>
              <Tela src="convite-enviado.png" topo={TOPO_ENVIADO} />
              {/* o aviso real flutua sobre o parágrafo, que não dá tempo de ler */}
              <div style={{position: 'absolute', left: 0, right: 0, top: 367, bottom: 0, backgroundImage: `linear-gradient(180deg, rgba(11,16,27,0) 0%, ${COR_FOLHA} 3%)`}} />
              <div style={{position: 'absolute', left: 26, top: 371 + (1 - passa(enviado + 3, 6)) * 60, width: 1076 * ESC, height: 174 * ESC, borderRadius: 46, overflow: 'hidden', transform: 'scale(0.948)', transformOrigin: '0 0', opacity: passa(enviado + 3, 6), boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
                <Img src={arq('telas/convite-enviado.png')} style={{position: 'absolute', left: -47 * ESC, top: -1218 * ESC, width: 1170 * ESC}} />
              </div>
            </Pagina>
          )}
          </div>
        </div>
      )}
      {/* outro celular: o do porteiro */}
      {f >= leitor - 1 && (
        <div style={janela(H_LEITOR, (1 - troca) * VAO + nega)}>
          <div style={cartao}>
          {f < liberado && <Pagina><Leitor tela="leitor-1.png" sobe={leitor + 3} ate={liberado - 9} le={liberado - 6} /></Pagina>}
          {f >= volta && f < jaUsado && <Pagina><Leitor tela="leitor-2.png" sobe={volta + 1} ate={jaUsado - 9} le={jaUsado - 6} de={-1} /></Pagina>}
          {f >= liberado && f < volta + 9 && <Pagina dy={-sobeVerde * H_LEITOR} sombra={sobeVerde > 0}><div style={{position: 'absolute', inset: 0, backgroundColor: 'rgb(34,197,94)'}}><div style={{position: 'absolute', inset: 0, transform: 'scale(0.92)', transformOrigin: '50% 0'}}><Tela src="liberado.png" topo={455} /></div></div></Pagina>}
          {f >= jaUsado && (
            <div style={{position: 'absolute', inset: 0, backgroundColor: 'rgb(245,158,11)'}}>
              <div style={{position: 'absolute', inset: 0, transform: 'scale(0.92)', transformOrigin: '50% 0'}}><Tela src="ja-utilizado.png" topo={455} /></div>
            </div>
          )}
          </div>
        </div>
      )}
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
  if (f > 16) return null;
  const p = FIRME(interpolate(f, [-1, 12], [0, 1], c));
  const m = (a: number, b: number) => a + (b - a) * p;
  const largo = interpolate(p, [0, 0.5, 1], [1080, 330, (92 - 9.2) / 2], c);
  const lado = (92 - 9.2) / 2;
  // vira quadrado antes de pousar; a luz sobe antes do amarelo, para o escuro da festa não virar oliva
  const q = Math.min(1, p / 0.86);
  return (
    <div style={{position: 'absolute', left: interpolate(p, [0, 0.5, 1], [0, 300, QUADRADO.x], c), top: m(0, QUADRADO.y) * interpolate(p, [0.1, 0.8], [0, 1], c), width: largo, height: Math.max(largo, interpolate(q, [0.12, 1], [1920, lado], c)), borderRadius: lado * (4 / 18), overflow: 'hidden'}}>
      <AbsoluteFill style={{filter: `brightness(${interpolate(p, [0.06, 0.3], [1, 1.35], c)})`}}>
      <Freeze frame={0}>
        <OffthreadVideo muted src={arq('filmagem/travessia.mp4')} trimBefore={103} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Freeze>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: interpolate(p, [0, 0.4], [1, 0], c)}}><SombraDaFrase forca={0.42} fim={52} cor="60,28,10" multiplica /></AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: '#FF7A1A', mixBlendMode: 'screen', opacity: interpolate(p, [0.06, 0.34], [0, 0.75], c)}} />
      <AbsoluteFill style={{backgroundColor: '#FFB020', opacity: interpolate(p, [0.26, 0.58], [0, 1], c)}} />
      <AbsoluteFill style={{backgroundColor: COR.amarelo, opacity: interpolate(p, [0.58, 0.84], [0, 1], c)}} />
    </div>
  );
};

const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  const fala = s(T.cadastre) - s(T.fecha);
  const troca = s(T.noAr) - s(T.fecha);
  const logo = interpolate(f, [11, 16], [0, 1], {...c, easing: ENTRADA});
  return (
    <>
      <Filme nome="show-fundo" dur={218} luz={0.5} />
      <AbsoluteFill style={{backgroundColor: '#7A3E16', mixBlendMode: 'color', opacity: 0.7}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, rgba(20,11,6,0.74) 0%, rgba(20,11,6,0.7) 50%, rgba(20,11,6,0) 70%)'}} />
      <PortaViraMarca />
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', opacity: logo}}>
        <Logo altura={92} />
      </div>
      {f < fala ? null : f < troca ? (
        <Sequence from={fala} layout="none"><Frase inicio={T.cadastre} y={560} corpo={92} linhas={[[['Cadastre', 21.27]], [['sua', 21.88], ['torcida', 22.09, 'amarelo']], [['antes', 22.64], ['da', 22.82]], [['próxima', 23.07], ['festa.', 23.56]]]} /></Sequence>
      ) : (
        <Sequence from={troca} layout="none">
          <Frase inicio={T.noAr} y={560} corpo={92} linhas={[[['Você', 24.46], ['só', 24.67], ['paga', 24.87]], [['quando', 25.3], ['a', 25.45], ['torcida', 25.58]], [['estiver', 26.09], ['no', 26.33, 'amarelo'], ['ar.', 26.53, 'amarelo']]]} />
        </Sequence>
      )}
      <Botao de={s(22.09) - s(T.fecha)} y={1080} />
    </>
  );
};

const Bloco: React.FC<{de: number; ate: number; children: React.ReactNode}> = ({de, ate, children}) => (
  <Sequence from={s(de)} durationInFrames={s(ate) - s(de)}>{children}</Sequence>
);

/** A câmera atravessa a porta e segue dentro da festa, sem corte; o clarão do refletor (18,9 s) já vem no clipe composto. */
const Virada: React.FC = () => <OffthreadVideo muted src={arq('filmagem/travessia.mp4')} style={{width: '100%', height: '100%'}} />;

/** enquanto a verga da porta passa por trás da frase (~17,9 a 18,5 s) a sombra pesa mais, para a borda não cortar as letras */
const SombraDaVirada: React.FC = () => <SombraDaFrase forca={interpolate(useCurrentFrame(), [8, 15, 40, 48], [0.68, 0.9, 0.84, 0.42], c)} fim={52} cor="60,28,10" multiplica />;

export const Festa: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COR.fundo}}>
    {/* o problema: ele parado na porta, uma tomada só, e a mão conferindo no celular */}
    <Bloco de={0} ate={T.conferindo}>
      <Avanca de={s(T.fica) - 1}><Filme nome="homem-na-porta" dur={s(T.conferindo)} de={1} ate={1.12} origem="50% 45%" /></Avanca>
    </Bloco>
    <Bloco de={T.conferindo} ate={T.sistema}>
      {/* a conversa do grupo na mão filmada: a lista e os comprovantes que a voz cita (anexo fechado, sem dado de ninguém) */}
      <Filme nome="mao-grupo" dur={s(T.sistema - T.conferindo)} de={1} ate={1.05} origem="50% 45%" />
      <SombraDaFrase forca={0.55} fim={52} cor="60,28,10" multiplica />
    </Bloco>
    <Bloco de={0} ate={T.fica}>
      <Frase inicio={0} repouso={0.62} gancho linhas={[[['Sua', -1], ['diretoria', -1]], [['sempre', 0.94, 'amarelo'], ['perde', 1.3, 'amarelo']], [['a', 1.44], ['festa', 1.71], ['da', 1.89], ['torcida.', 2.05]]]} />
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
      <Frase inicio={T.escala} repouso={0.7} linhas={[[['Você', 11.85], ['escala', 12.15, 'amarelo'], ['alguém', 12.63]], [['pra', 12.85], ['ler', 13.03], ['o', 13.17], ['QR', 13.4], ['na', 13.65], ['porta.', 13.95]]]} />
    </Bloco>
    <Bloco de={T.umaVez} ate={T.sai}>
      <Frase inicio={T.umaVez} linhas={[[['Cada', 14.81], ['ingresso', 15.02], ['entra', 15.55]], [['uma', 15.78, 'amarelo'], ['vez', 15.98, 'amarelo'], ['só.', 16.26, 'amarelo']]]} />
    </Bloco>
    {/* a virada: a mesma porta do gancho, agora sem ninguém preso nela; a câmera atravessa e a festa abre */}
    <Bloco de={T.sai} ate={T.fecha}><Virada /></Bloco>
    <Bloco de={T.sai} ate={T.fecha}>
      <SombraDaVirada />
      <Frase inicio={T.sai} repouso={0.7} linhas={[[['Sua', 17.38], ['diretoria', 17.59]], [['sai', 18.13, 'amarelo'], ['da', 18.27, 'amarelo'], ['porta', 18.57, 'amarelo']], [['e', 18.9], ['curte', 19.07], ['a', 19.28], ['festa.', 19.51]]]} />
    </Bloco>
    <Bloco de={T.fecha} ate={DURACAO_FESTA / 30}><Fecho /></Bloco>
    <Html5Audio src={arq('mix-previa.m4a')} />
  </AbsoluteFill>
);
