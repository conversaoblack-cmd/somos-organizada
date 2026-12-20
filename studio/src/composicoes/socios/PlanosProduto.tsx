import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {
  CELULAR,
  CelularMarca,
  PalcoMarca,
  projetarNaTela,
  pxPorUnidade,
  TELA_ALTURA_PX,
  TELA_LARGURA_PX,
  type CameraPalco,
  type RecortePalco,
} from '../../biblioteca/CelularMarca';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {
  BOTAO_CARTEIRINHA,
  EM_DIA_CENTRO,
  RESUMO,
  ROLAGEM_EM_DIA,
  ROLAGEM_PLANO3,
  ROLAGEM_RESUMO,
  TOQUE_PLANO_ROLADO,
  TRECHOS_COMPRA,
  TRECHOS_PLANO3_R9,
  TRECHOS_SOCIO,
  type TrechoCelular,
} from './telas';
import {PLANO, PRODUTO} from './tempos';

/**
 * PLANOS DE PRODUTO da peça "Sócios" (r9), com as telas REAIS gravadas (H7), inteiras e nítidas no celular 3D
 * (decisão do dono, 20/12: nada de janela sobre desfoque).
 *
 * Referência editorial do dono (`campanhas/2026-12-20-socios/referencia-editorial.md`): cada tela nasce da anterior,
 * no MESMO aparelho. Três movimentos:
 *   3 (112–239): os planos → empurrão até "Quero este plano" → toque → Z para dentro;
 *   sócio (239–375): "Agora você é sócio!" → toque em "Ver minha carteirinha" → a carteirinha → rolagem real →
 *     "Você está em dia" → toque no próximo evento → Z para dentro;
 *   compra (375–588): preço de sócio (os dois preços e o aviso) → na pausa a câmera desce até o resumo, e o "R$ 12,00"
 *     da taxa vira o caminho do dinheiro (`CaminhoDinheiro.tsx`).
 * O texto de cena fica em cima (y ≈ 255–465, `frases.ts`) e a TELA começa logo abaixo dele (topo do vidro em y ≈ 400–490):
 * o texto nunca cobre a tela. Para o trecho que importa caber até y 1250, a página rola por baixo do cabeçalho fixo do
 * app (`rolagem`), como no aparelho; a câmera só chega perto nos toques e no Z.
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const QUADRO = {w: 1080, h: 1920};

/** Fundo quieto: o preto da marca com a luz azul atrás do aparelho. */
const FundoProduto: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: COR.fundo,
      backgroundImage: 'radial-gradient(ellipse 640px 900px at 50% 62%, rgba(46,107,255,0.24) 0%, rgba(46,107,255,0.08) 55%, rgba(46,107,255,0) 100%)',
    }}
  />
);

/** O toque do dedo (bolinha da gravação de tela do iPhone): chega `chega` quadros antes, afunda no toque e some. */
const ToqueDedo: React.FC<{x: number; y: number; toque: number; raio?: number; chega?: number}> = ({x, y, toque, raio = 44, chega = 8}) => {
  const f = useCurrentFrame();
  if (f < toque - chega || f > toque + 14) return null;
  const entra = interpolate(f, [toque - chega, toque - chega + 5], [0, 1], clamp);
  const afunda = interpolate(f, [toque, toque + 3, toque + 7], [0, 1, 0.4], clamp);
  const some = interpolate(f, [toque + 7, toque + 14], [1, 0], clamp);
  const r = raio * (1 - 0.16 * afunda);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: 2 * r,
        height: 2 * r,
        borderRadius: '50%',
        backgroundColor: `rgba(241,244,250,${(0.26 + 0.14 * afunda) * entra * some})`,
        border: `2px solid rgba(241,244,250,${0.55 * entra * some})`,
        boxSizing: 'border-box',
      }}
    />
  );
};

/** A tela do celular por trechos (troca de fonte num quadro parado ou num toque; o vídeo começa em `rec` da gravação). */
const TelaPorTrechos: React.FC<{trechos: TrechoCelular[]; ate: number; rotacao: [number, number, number]; rolagem: number}> = ({trechos, ate, rotacao, rolagem}) => (
  <>
    {trechos.map((t, i) => {
      const fim = trechos[i + 1]?.de ?? ate;
      return (
        <Sequence key={`${t.arquivo}-${t.de}`} from={t.de} durationInFrames={fim - t.de} layout="none">
          <CelularMarca
            fonte={t.tipo === 'video' ? {tipo: 'video', src: t.arquivo, trimBefore: Math.round(t.rec * 30), velocidade: t.velocidade} : {tipo: 'imagem', src: t.arquivo}}
            posicao={[0, 0, 0]}
            rotacao={rotacao}
            vidro={0.04}
            rolagem={rolagem}
            fixo={t.fixo ?? 0}
          />
        </Sequence>
      );
    })}
  </>
);

const Recorte2D: React.FC<{recorte?: RecortePalco; children: React.ReactNode}> = ({recorte, children}) =>
  recorte ? <div style={{position: 'absolute', left: -recorte.x, top: -recorte.y, width: QUADRO.w, height: QUADRO.h}}>{children}</div> : <>{children}</>;

// ======================================================================== enquadre e câmera por chaves
/**
 * Enquadre = o ponto `ancora` da captura (px 3×) cai no ponto `quadro` do quadro com `k` px do quadro por px da
 * captura (0,92 = a tela de borda a borda). O aparelho fica de frente (giro de poucos graus).
 */
type Ponto = {x: number; y: number};
type Enquadre = {ancora: Ponto; quadro: Ponto; k: number};
const Z_TELA = CELULAR.corpoP / 2 + 0.004;
const D_REF = 1 / pxPorUnidade(1);
const grau = (g: number) => (g * Math.PI) / 180;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function cameraDoEnquadre(e: Enquadre, dy = 0): CameraPalco {
  const S = (e.k * TELA_LARGURA_PX) / CELULAR.telaL;
  const Xw = (e.ancora.x / TELA_LARGURA_PX - 0.5) * CELULAR.telaL;
  const Yw = (0.5 - e.ancora.y / TELA_ALTURA_PX) * CELULAR.telaA;
  const cx = Xw - (e.quadro.x - QUADRO.w / 2) / S;
  const cy = Yw - (QUADRO.h / 2 - e.quadro.y - dy) / S;
  return {posicao: [cx, cy, Z_TELA + 1 / (S * D_REF)], alvo: [cx, cy, 0]};
}

/** k mistura em escala logarítmica (o Z acelera de verdade, sem "freio" no fim). */
const misturarEnquadre = (a: Enquadre, b: Enquadre, t: number): Enquadre => ({
  ancora: {x: mix(a.ancora.x, b.ancora.x, t), y: mix(a.ancora.y, b.ancora.y, t)},
  quadro: {x: mix(a.quadro.x, b.quadro.x, t), y: mix(a.quadro.y, b.quadro.y, t)},
  k: Math.exp(mix(Math.log(a.k), Math.log(b.k), t)),
});

type Chave = {f: number; e: Enquadre; ease?: (t: number) => number};

function enquadreNoQuadro(f: number, chaves: Chave[]): Enquadre {
  if (f <= chaves[0].f) return chaves[0].e;
  for (let i = 1; i < chaves.length; i++) {
    const a = chaves[i - 1];
    const b = chaves[i];
    if (f <= b.f) return misturarEnquadre(a.e, b.e, (b.ease ?? FIRME)((f - a.f) / (b.f - a.f)));
  }
  return chaves[chaves.length - 1].e;
}

/** Deriva para cima (o quadro nunca congela, B2): px por quadro, constante. */
const deriva = (f: number, de: number, ate: number, px: number) => -px * interpolate(f, [de, ate], [0, 1], clamp);

/** O aparelho quase de frente: o giro anda poucos graus num sentido só. */
const giroLeve = (f: number, de: number, ate: number, yawDe = 5, yawAte = 2): [number, number, number] => [
  grau(1.2),
  grau(-mix(yawDe, yawAte, FIRME(interpolate(f, [de, ate], [0, 1], clamp)))),
  0,
];

const e = (ax: number, ay: number, qy: number, k: number, qx = 540): Enquadre => ({ancora: {x: ax, y: ay}, quadro: {x: qx, y: qy}, k});
/** a tela inteira na largura `k`, com o topo do vidro em `topo` (y do quadro): o texto de cena fica acima disso */
const topo = (y: number, k: number): Enquadre => e(585, 0, y, k);
/** rolagem da página (px da captura) que chega em `px` entre os quadros `de` e `ate` (desacelera como o dedo solto) */
const rolar = (f: number, de: number, ate: number, px: number, ease = ENTRADA) => px * ease(interpolate(f, [de, ate], [0, 1], clamp));

const CelularContinuo: React.FC<{
  trechos: TrechoCelular[];
  ate: number;
  chaves: Chave[];
  derivaPx: number;
  de: number;
  toques: {f: number; ponto: Ponto; chega?: number}[];
  recorte?: RecortePalco;
  /** rolagem da página no quadro (px da captura); os pontos de toque e as chaves já estão na tela rolada */
  rolagem?: (f: number) => number;
}> = ({trechos, ate, chaves, derivaPx, de, toques, recorte, rolagem}) => {
  const f = useCurrentFrame();
  const cam = cameraDoEnquadre(enquadreNoQuadro(f, chaves), deriva(f, de, ate, derivaPx));
  return (
    <AbsoluteFill style={{overflow: 'hidden', width: recorte?.w, height: recorte?.h}}>
      <Recorte2D recorte={recorte}>
        <FundoProduto />
      </Recorte2D>
      <PalcoMarca cam={cam} recorte={recorte}>
        <TelaPorTrechos trechos={trechos} ate={ate} rotacao={giroLeve(f, de, ate)} rolagem={rolagem ? rolagem(f) : 0} />
      </PalcoMarca>
      <Recorte2D recorte={recorte}>
        {toques.map((t) => {
          const p = projetarNaTela(t.ponto, [0, 0, 0], cam);
          return <ToqueDedo key={t.f} x={p.x} y={p.y} toque={t.f} raio={Math.min(60, 0.09 * p.S)} chega={t.chega} />;
        })}
      </Recorte2D>
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 3: os planos → "Quero este plano" → Z
/**
 * A tela inteira com o topo logo abaixo do texto (k 0,74: o card do Sócio Mensal, o preço e os benefícios); em "pelo
 * celular" a página rola até o botão (420 px) e a câmera chega um pouco; o dedo pousa em "lugar" e toca na pausa; Z para
 * dentro do botão até o corte.
 */
const CHAVES_3: Chave[] = [
  {f: PLANO.p3, e: topo(765, 0.74)},
  {f: PLANO.p3 + 26, e: topo(490, 0.74), ease: ENTRADA},
  {f: PRODUTO.empurra3De, e: topo(488, 0.745)},
  {f: PRODUTO.toque3, e: e(TOQUE_PLANO_ROLADO.x, TOQUE_PLANO_ROLADO.y, 1190, 0.77)},
  {f: PLANO.p4, e: e(TOQUE_PLANO_ROLADO.x, TOQUE_PLANO_ROLADO.y, 960, 2.6), ease: SAIDA},
];
const rolagem3 = (f: number) => rolar(f, 176, 202, ROLAGEM_PLANO3);

export const Plano3: React.FC<{recorte?: RecortePalco}> = ({recorte}) => (
  <CelularContinuo
    trechos={TRECHOS_PLANO3_R9}
    ate={PLANO.p4}
    chaves={CHAVES_3}
    de={PLANO.p3}
    derivaPx={0}
    toques={[{f: PRODUTO.toque3, ponto: TOQUE_PLANO_ROLADO, chega: PRODUTO.toque3 - PRODUTO.dedoChega}]}
    recorte={recorte}
    rolagem={rolagem3}
  />
);

// ======================================================================== SÓCIO: sucesso → carteirinha → em dia → evento
/**
 * Sucesso (escudo 150 → botão 1056 da captura, k 0,72: y 600–1250) chega do Z abrindo; toque em "Ver minha carteirinha";
 * a carteirinha (cartão 804 → nome 1716, k 0,74: y 580–1255); a página rola de verdade até "Você está em dia" (card
 * 840 → próximo evento 1715, k 0,76: y 575–1240); toque no evento; Z para dentro dele até o corte.
 */
const CHAVES_SOCIO: Chave[] = [
  {f: PLANO.p4, e: e(585, 603, 936, 1.25)},
  {f: PLANO.p4 + 18, e: topo(490, 0.74), ease: ENTRADA},
  {f: PRODUTO.toque4, e: topo(488, 0.745)},
  // "todo mês." é uma linha só: a carteirinha inteira sobe até y 400
  {f: PLANO.p5 + 12, e: topo(400, 0.6), ease: ENTRADA},
  {f: PLANO.p5 + 17, e: topo(400, 0.6)},
  // "Sem ninguém correr atrás." são duas linhas: a tela desce de novo até y 480 enquanto a página rola
  {f: PRODUTO.rola5De + 2, e: topo(480, 0.6)},
  {f: PRODUTO.toque5 - 4, e: topo(476, 0.615)},
  // veto produto r4: o card "Seu próximo evento" é o ingresso já comprado (abre o QR, não a compra). Sem toque nele: na
  // pausa a câmera chega perto de "Você está em dia" (motion r4: plano 5 denso) e o corte seco leva à compra
  {f: PLANO.p6, e: e(585, EM_DIA_CENTRO, 880, 0.92), ease: FIRME},
];
/** depois da rolagem real (gravação), a página segue até o próximo evento */
const rolagemSocio = (f: number) => rolar(f, PRODUTO.rola5De + PRODUTO.rola5, PRODUTO.rola5De + PRODUTO.rola5 + 16, ROLAGEM_EM_DIA);

export const PlanoSocio: React.FC = () => (
  <CelularContinuo
    trechos={TRECHOS_SOCIO}
    ate={PLANO.p6}
    chaves={CHAVES_SOCIO}
    de={PLANO.p4}
    derivaPx={0}
    toques={[{f: PRODUTO.toque4, ponto: BOTAO_CARTEIRINHA}]}
    rolagem={rolagemSocio}
  />
);

// ======================================================================== COMPRA: preço de sócio → resumo
/**
 * Chega do Z abrindo; a tela inteira logo abaixo do texto (k 0,74: os dois preços e o aviso "Preço de sócio liberado");
 * na pausa depois de "CPF" a página rola até o resumo e a câmera chega perto do "R$ 12,00" da taxa, que vira o caminho do
 * dinheiro.
 */
export const ENQUADRE_RESUMO: Enquadre = e(585, RESUMO.taxa - ROLAGEM_RESUMO, 900, 0.98);
const CHAVES_COMPRA: Chave[] = [
  {f: PLANO.p6, e: e(585, 693, 905, 1.3)},
  {f: PLANO.p6 + 18, e: topo(490, 0.74), ease: ENTRADA},
  {f: PRODUTO.resumoDe + 14, e: topo(484, 0.76)},
  {f: PLANO.p8, e: ENQUADRE_RESUMO},
];
const rolagemCompra = (f: number) => rolar(f, PRODUTO.resumoDe, PRODUTO.resumoDe + 20, ROLAGEM_RESUMO, FIRME);

/** `ate` além de p8: fica por baixo da luz clara do caminho do dinheiro enquanto ela abre. */
export const PlanoCompra: React.FC<{ate?: number}> = ({ate = PLANO.p8}) => (
  <CelularContinuo trechos={TRECHOS_COMPRA} ate={ate} chaves={CHAVES_COMPRA} de={PLANO.p6} derivaPx={0} toques={[]} rolagem={rolagemCompra} />
);

/** Onde um ponto do resumo (px da captura) está no quadro no fim da compra (o caminho do dinheiro começa daqui). */
export function pontoNoResumo(ponto: Ponto) {
  return projetarNaTela({x: ponto.x, y: ponto.y - ROLAGEM_RESUMO}, [0, 0, 0], cameraDoEnquadre(ENQUADRE_RESUMO));
}
