import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {CELULAR, CelularMarca, PalcoMarca, projetarNaTela, pxPorUnidade, TELA_LARGURA_PX, type CameraPalco} from '../../biblioteca/CelularMarca';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {GIRO_CHEGA, GIRO_SAI, PLACA_PARCEIRA, placaNoQuadro} from './mundo';
import {CARIMBO, PAGINA, PONTO, type Pagina} from './telas';
import {MOMENTO, PLANO} from './tempos';

/**
 * O PRODUTO da "Sócio em dia" (r6): UM celular, que é o VERSO DA PLACA (a virada da marca abre e fecha o bloco). Telas REAIS (H7).
 *   lembrete: a placa vira e o verso é o e-mail real "Bruno, sua mensalidade vence hoje";
 *   vence:    a página sobe → a carteirinha → o carimbo cai, bate, e a cor escorre dele → a compra: "não está em dia";
 *   volta:    (corte seco, o único) "Pagar no Pix" → o toque → o QR vira luz e abre a carteirinha ainda vencida → uma faixa
 *             de luz sobe, o carimbo descola, ATIVO → "Preço de sócio liberado";
 *   sistema:  o celular recua e vira: o verso é a placa.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const QUADRO = {w: 1080, h: 1920};
const Z_TELA = CELULAR.corpoP / 2 + 0.004;
const D_REF = 1 / pxPorUnidade(1);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const grau = (g: number) => (g * Math.PI) / 180;
const p01 = (f: number, de: number, ate: number, ease: (t: number) => number = (t) => t) => ease(interpolate(f, [de, ate], [0, 1], clamp));

// ======================================================================== a tela em cada quadro
type Camada = {escala: number; opacidade: number; giro?: number; desloc?: {x: number; y: number}; sombra?: {x: number; y: number; borra: number; forca: number}};
type Estado = {
  a: Pagina;
  b?: Pagina;
  deslize?: number;
  clarao?: number;
  /** a cor do `clarao` (padrão: LUZ) */
  cor?: [number, number, number];
  carimbo?: Camada;
  /** a luz que nasce no QR e abre a carteirinha na forma da placa (meia altura em larguras de tela) */
  revela?: number;
  /** a cor que escorre a partir da batida do carimbo (raio em larguras de tela) */
  mancha?: number;
  /** a faixa de luz que sobe: abaixo dela já está ATIVO (px da tela) */
  varre?: number;
};

/** a luz do produto: o azul da marca aceso, nunca branco leitoso (mesa r3) */
const LUZ: [number, number, number] = [0.3, 0.52, 1];
/** #2E6BFF, a cor da placa acesa */
const AZUL: [number, number, number] = [46 / 255, 107 / 255, 1];
const suave = (t: number) => t * t * (3 - 2 * t);
/** a página sobe: sai rápido e assenta sem quique (10–12 quadros, já no tamanho final) */
const SOBE = Easing.bezier(0.3, 0, 0.12, 1);
/** o carimbo assentado no cartão: sombra de contato */
const ASSENTADO: Camada = {escala: 1, opacidade: 1, sombra: {x: 0, y: 5, borra: 3, forca: 0.34}};

export function telaNoQuadro(f: number): Estado {
  const M = MOMENTO;
  if (f < PLANO.vence) return {a: PAGINA.email};
  if (f < M.venceAte) return {a: PAGINA.email, b: PAGINA.vespera, deslize: p01(f, PLANO.vence, M.venceAte, SOBE)};
  if (f < M.carimboDe) return {a: PAGINA.vespera};
  // o carimbo CAI (grande e longe, com a sombra se fechando), bate, e a cor escorre a partir da batida
  if (f < M.corCaiAte) {
    const cai = p01(f, M.carimboDe, M.carimboBate, (t) => t * t);
    const longe = 1 - cai;
    // amassa 3% na batida e volta em 4 quadros
    const amassa = f >= M.carimboBate ? 0.035 * Math.exp(-(f - M.carimboBate) / 1.6) : 0;
    return {
      a: PAGINA.vespera,
      b: PAGINA.vencidaLimpa,
      mancha: 1.85 * p01(f, M.carimboBate - 1, M.corCaiAte - 1, (t) => 1 - (1 - t) * (1 - t)),
      carimbo: {
        escala: 1 + 0.62 * longe - amassa,
        opacidade: Math.min(1, cai * 5),
        giro: -7 * longe,
        sombra: {x: 0, y: 5 + 70 * longe, borra: 3 + 2.6 * longe, forca: 0.34 - 0.16 * longe},
      },
    };
  }
  if (f < M.compraVenceDe) return {a: PAGINA.vencidaLimpa, carimbo: ASSENTADO};
  if (f < M.compraVenceAte) return {a: PAGINA.vencida, b: PAGINA.compraPausada, deslize: p01(f, M.compraVenceDe, M.compraVenceAte, SOBE)};
  if (f < PLANO.volta) return {a: PAGINA.compraPausada};
  if (f < M.pixDe) return {a: PAGINA.aviso};
  if (f < M.pixAte) return {a: PAGINA.aviso, b: PAGINA.pix, deslize: p01(f, M.pixDe, M.pixAte, SOBE)};
  if (f < M.claraoDe) return {a: PAGINA.pix};
  // o QR vira LUZ e abre, na forma da placa, a carteirinha ainda VENCIDA (com o carimbo)
  if (f < M.claraoAte) {
    const nasce = p01(f, M.claraoDe, M.claraoDe + 2, ENTRADA);
    const apaga = 1 - p01(f, M.claraoAte - 4, M.claraoAte, SAIDA);
    return {a: PAGINA.pix, b: PAGINA.vencidaLimpa, revela: raioRevela(f), clarao: Math.min(nasce, apaga), carimbo: ASSENTADO};
  }
  if (f < M.descolaDe) return {a: PAGINA.vencidaLimpa, carimbo: ASSENTADO};
  // o carimbo descola e sai por cima; a luz sobe atrás dele e, por baixo dela, a carteirinha já está ATIVO
  const descola = p01(f, M.descolaDe, M.descolaDe + 12);
  if (f < M.varreAte + 6) return {a: PAGINA.vencidaLimpa, b: PAGINA.voltou, varre: alturaVarre(f), carimbo: descola < 1 ? carimboDescola(descola) : undefined};
  if (f < M.compraVoltaDe) return {a: PAGINA.voltou};
  if (f < M.compraVoltaAte) return {a: PAGINA.voltou, b: PAGINA.compraLiberada, deslize: p01(f, M.compraVoltaDe, M.compraVoltaAte, SOBE)};
  // no recuo a página inteira aparece (o total e "Continuar"); na virada a tela acende no azul da placa: é a mesma luz
  const inteira = {...PAGINA.compraLiberada, fim: 1300 + 850 * p01(f, M.recuoDe, M.recuoDe + 10, suave)};
  return {a: inteira, clarao: 0.96 * p01(f, M.viraPlacaDe + 1, M.viraPlacaDe + 10, suave), cor: AZUL};
}

/** o carimbo descola como adesivo: levanta, gira e SAI por cima (a sombra abre); some no alto, antes de encostar no céu da frase */
function carimboDescola(t: number): Camada {
  const m = DESCOLA(t);
  return {
    escala: 1 + 0.26 * m,
    opacidade: 1 - interpolate(t, [0.58, 0.88], [0, 1], clamp),
    giro: 20 * m,
    desloc: {x: 46 * m, y: -350 * m},
    sombra: {x: 46 * m, y: 5 - 350 * m + 74 * m, borra: 3 + 2.4 * m, forca: 0.34 * (1 - interpolate(t, [0.2, 0.7], [0, 1], clamp))},
  };
}
const DESCOLA = Easing.bezier(0.45, 0.05, 0.5, 1);

/** a faixa sobe do pé ao alto da carteirinha (px da tela) */
function alturaVarre(f: number) {
  // devagar até a validade, rápida dela ao selo (nunca "válida até 2027" com o selo VENCIDA) e assenta no alto
  return interpolate(f, [MOMENTO.varreDe, MOMENTO.ativoDe - 2, MOMENTO.ativoDe, MOMENTO.varreAte], [2080, 1770, 1190, 0], clamp) - 60 * Math.max(0, f - MOMENTO.varreAte);
}

/** a meia altura da luz em forma de placa (larguras de tela): nasce no contorno do QR e abre até a tela inteira */
const RAIO_REVELA = 1.6;
/** o contorno exato do cartão do QR: é ele que vira a placa de luz (nada aparece por cima) */
const RAIO_QR = 261 / TELA_LARGURA_PX;
function raioRevela(f: number) {
  const M = MOMENTO;
  return RAIO_QR + (RAIO_REVELA - RAIO_QR) * p01(f, M.revelaDe - 2, M.claraoAte - 1, suave);
}

/** a força da luz azul atrás do aparelho: acesa com o sócio em dia, apaga quando o carimbo bate, volta com o QR e a faixa */
export function azulAtras(f: number) {
  const M = MOMENTO;
  if (f < M.carimboBate) return 1;
  if (f < M.claraoDe) return 1 - 0.92 * p01(f, M.carimboBate, M.carimboBate + 9, FIRME);
  return 0.08 + 0.42 * p01(f, M.claraoDe, M.claraoAte, FIRME) + 0.5 * p01(f, M.varreDe, M.varreAte, FIRME) + 0.35 * Math.max(0, 1 - Math.abs(f - M.varreAte) / 12);
}

/** os golpes que o aparelho sente (rad): o carimbo empurra e ele volta amortecido; o toque do dedo afunda 1° */
function pose(f: number) {
  const M = MOMENTO;
  const mola = (de: number, freq: number, queda: number) => (f < de ? 0 : Math.exp(-(f - de) / queda) * Math.sin((f - de + 0.6) * freq));
  const golpe = mola(M.carimboBate, 0.85, 4.2);
  const toque = p01(f, M.toquePix - 1, M.toquePix + 1) * (1 - p01(f, M.toquePix + 2, M.toquePix + 7));
  const viraSai = GIRO_SAI(p01(f, M.viraPlacaDe, PLANO.parceira));
  const viraChega = 1 - GIRO_CHEGA(p01(f, PLANO.lembrete, M.viraAte));
  const giro = (Math.PI / 2) * viraChega - (Math.PI / 2) * viraSai;
  const yaw = mix(-7, 6, suave(p01(f, PLANO.lembrete, PLANO.parceira))) * (1 - p01(f, M.recuoDe, M.viraPlacaDe + 6, FIRME)) * p01(f, PLANO.lembrete, M.viraAte + 14, FIRME);
  return {
    rotacao: [grau(1.2) * (1 - Math.min(1, Math.abs(giro))) + giro + grau(3.4) * golpe + grau(0.9) * toque, grau(yaw) + grau(1.1) * golpe, grau(-0.9) * golpe] as [number, number, number],
    recua: -0.09 * golpe - 0.02 * toque,
    virando: Math.min(1, Math.abs(giro)),
  };
}

// ======================================================================== a câmera em cada quadro
/** Enquadre: o ponto `ancora` da TELA (px da captura já rolada) cai no ponto `quadro`, com `k` px do quadro por px da tela. */
type Enquadre = {ancora: {x: number; y: number}; quadro: {x: number; y: number}; k: number};
const e = (ancora: {x: number; y: number}, qy: number, k: number, qx = 540): Enquadre => ({ancora, quadro: {x: qx, y: qy}, k});
/** a tela com o topo do vidro em `topo` (y do quadro) */
const topo = (y: number, k: number): Enquadre => e({x: 585, y: 0}, y, k);

function camera(en: Enquadre): CameraPalco {
  const S = (en.k * TELA_LARGURA_PX) / CELULAR.telaL;
  const Xw = (en.ancora.x / TELA_LARGURA_PX - 0.5) * CELULAR.telaL;
  const Yw = (0.5 - en.ancora.y / 2532) * CELULAR.telaA;
  const cx = Xw - (en.quadro.x - QUADRO.w / 2) / S;
  const cy = Yw - (QUADRO.h / 2 - en.quadro.y) / S;
  return {posicao: [cx, cy, Z_TELA + 1 / (S * D_REF)], alvo: [cx, cy, 0]};
}
const misturar = (a: Enquadre, b: Enquadre, t: number): Enquadre => ({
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
    if (f <= b.f) return misturar(a.e, b.e, (b.ease ?? FIRME)((f - a.f) / (b.f - a.f)));
  }
  return chaves[chaves.length - 1].e;
}

/** a largura do CORPO do aparelho no quadro vale `px`: a escala da tela correspondente */
const kDoCorpo = (px: number) => (px * CELULAR.telaL) / CELULAR.corpoL / TELA_LARGURA_PX;
const K_SAI = kDoCorpo(placaNoQuadro(PLANO.lembrete).w);
const K_PLACA = kDoCorpo(PLACA_PARCEIRA.largura);
/**
 * Enquadres (mesa r5): o céu é opaco até 620 e o 1º elemento de cada tela começa INTEIRO abaixo dele: o avatar do sócio, o
 * card da mensalidade, "Copiar código Pix" e os preços da compra nunca aparecem cortados pela frase.
 */
const CARTEIRINHA = (k: number) => e(PONTO.carimbo, 652 + 620 * k, k);
/** a prova da volta: o nome e o selo ATIVO, grandes, acima da faixa coberta pelos botões do Reels */
const NO_ATIVO = (k: number) => e({x: 585, y: 1212}, 985, k);
const NO_PIX = (k: number) => e(PONTO.qr, 650 + 492 * k, k);
const NO_AVISO = (k: number) => e(PONTO.botaoPix, 648 + 398 * k, k);
const NA_COMPRA = (ponto: {x: number; y: number}, k: number) => e({x: 585, y: ponto.y}, 646 + 430 * k, k);
/** o rótulo "VENCE HOJE" do e-mail (y 460 da tela) logo abaixo do céu; título, data e valor à vista */
const NO_EMAIL = (k: number) => e({x: 570, y: 460}, 700, k);

/** Chaves da câmera (quadro global). Entre as chaves: FIRME, salvo quando indicado. */
const ASSENTA = Easing.bezier(0.22, 0.9, 0.3, 1);
const CHAVES: Chave[] = [
  // o celular é o verso da placa: nasce de perfil no lugar e no tamanho dela; abre e desce para baixo da frase
  {f: PLANO.lembrete, e: e(PONTO.centro, placaNoQuadro(PLANO.lembrete).y, K_SAI)},
  {f: MOMENTO.viraAte, e: topo(560, 0.66), ease: ENTRADA},
  {f: MOMENTO.emailDe, e: topo(552, 0.67)},
  {f: MOMENTO.emailAte - 14, e: NO_EMAIL(1.0)},
  {f: MOMENTO.emailAte + 5, e: NO_EMAIL(1.05), ease: (t) => t},
  // a página sobe e a câmera abre junto (uma ação só), já no tamanho final quando a página chega
  {f: MOMENTO.venceAte, e: CARTEIRINHA(0.93), ease: SOBE},
  {f: MOMENTO.carimboDe, e: CARTEIRINHA(0.94), ease: (t) => t},
  {f: MOMENTO.carimboBate, e: CARTEIRINHA(0.955), ease: SAIDA},
  {f: MOMENTO.compraVenceDe, e: CARTEIRINHA(0.965), ease: ASSENTA},
  {f: MOMENTO.compraVenceAte, e: NA_COMPRA(PONTO.avisoCompra, 0.97), ease: SOBE},
  {f: PLANO.volta - 1, e: NA_COMPRA(PONTO.avisoCompra, 1.03), ease: ASSENTA},
  // volta (corte seco)
  {f: PLANO.volta, e: NO_AVISO(0.89)},
  {f: MOMENTO.pixDe, e: NO_AVISO(0.92), ease: (t) => t},
  {f: MOMENTO.pixAte, e: NO_PIX(0.88), ease: SOBE},
  {f: MOMENTO.claraoDe, e: NO_PIX(0.92), ease: (t) => t},
  {f: MOMENTO.claraoAte, e: CARTEIRINHA(0.93), ease: suave},
  // a câmera entra JUNTO com o carimbo que sai: quando o selo vira ATIVO ela já assentou, e a faixa de dados cabe inteira (mesa r8)
  {f: MOMENTO.descolaDe, e: CARTEIRINHA(0.94), ease: (t) => t},
  {f: MOMENTO.ativoDe + 4, e: NO_ATIVO(1.09), ease: suave},
  {f: MOMENTO.compraVoltaDe, e: NO_ATIVO(1.12), ease: (t) => t},
  {f: MOMENTO.compraVoltaAte, e: NA_COMPRA(PONTO.avisoLiberado, 0.97), ease: SOBE},
  {f: MOMENTO.recuoDe, e: NA_COMPRA(PONTO.avisoLiberado, 1.02), ease: ASSENTA},
  // sistema: recua para BAIXO da frase (o aparelho nunca passa atrás de "sistema."), inteiro e legível, e só então vira;
  // de perfil, tem o tamanho e o lugar da placa herói
  {f: MOMENTO.recuoDe + 15, e: topo(566, 0.6), ease: FIRME},
  {f: PLANO.parceira, e: topo(PLACA_PARCEIRA.y - PONTO.centro.y * K_PLACA, K_PLACA), ease: (t) => t * t * (2.4 - 1.4 * t)},
];

/**
 * Fundo quieto: o preto da marca com a luz azul atrás do aparelho (o e-mail é a cena clara: a luz abre um pouco). A luz é a
 * placa no produto (mesa r2): acesa com o sócio em dia, apaga quando o carimbo bate, reacende com o QR (`azulAtras`).
 */
const FundoProduto: React.FC<{abre: number; opacidade: number; azul: number; apoio: number}> = ({abre, opacidade, azul, apoio}) => (
  <AbsoluteFill
    style={{
      opacity: opacidade,
      backgroundColor: COR.fundo,
      backgroundImage: `radial-gradient(ellipse ${760 + 200 * abre}px ${1050 + 300 * abre}px at 50% 60%, rgba(46,107,255,${(0.34 + 0.08 * abre + 0.34 * apoio) * azul}) 0%, rgba(46,107,255,${(0.12 + 0.1 * apoio) * azul}) 52%, rgba(46,107,255,0) 100%)`,
    }}
  />
);

/** O toque: o dedo chega ~14 quadros antes (aparece crescendo), afunda no botão e solta com um anel que abre. */
const ToqueDedo: React.FC<{x: number; y: number; chega: number; toque: number; raio: number}> = ({x, y, chega, toque, raio}) => {
  const f = useCurrentFrame();
  if (f < chega || f > toque + 6) return null;
  const entra = p01(f, chega, chega + 6, ENTRADA);
  const afunda = p01(f, toque - 3, toque) * (1 - 0.7 * p01(f, toque + 2, toque + 5));
  const some = 1 - p01(f, toque + 2, toque + 4);
  const r = raio * (0.6 + 0.4 * entra) * (1 - 0.2 * afunda);
  const anel = p01(f, toque, toque + 6, ENTRADA);
  const R = raio * (0.8 + 1.5 * anel);
  const chegaY = 46 * (1 - entra);
  return (
    <>
      {f >= toque ? (
        <div style={{position: 'absolute', left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: '50%', boxSizing: 'border-box', border: `${5 * (1 - anel) + 1}px solid rgba(241,244,250,${0.75 * (1 - anel)})`}} />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: x - r,
          top: y - r + chegaY,
          width: 2 * r,
          height: 2 * r,
          borderRadius: '50%',
          backgroundColor: `rgba(241,244,250,${(0.34 + 0.2 * afunda) * entra * some})`,
          border: `3px solid rgba(241,244,250,${0.85 * entra * some})`,
          boxShadow: `0 ${14 - 10 * afunda}px ${30 - 18 * afunda}px rgba(0,0,0,${0.4 * entra * some})`,
          boxSizing: 'border-box',
        }}
      />
    </>
  );
};

/** as caixas de aviso da compra (px da captura; a página não rola): "Sua associação não está em dia" e "Preço de sócio liberado" */
const CAIXA_PAUSADA = {x0: 112, y0: 730, x1: 1056, y1: 1016};
const CAIXA_LIBERADA = {x0: 112, y0: 698, x1: 1056, y1: 976};
/** o QR (o cartão branco) na tela do Pix e o botão "Pagar no Pix" (px da tela já rolada) */
const CAIXA_QR = {x0: 324, y0: 912, x1: 846, y1: 1434};
const CAIXA_BOTAO = {x0: 112, y0: 848, x1: 1058, y1: 1016};
/** o âmbar de alerta do próprio produto (ícone do aviso) */
const AMBAR = '245,158,11';

/**
 * O herói da compra (mesa r3, estratégia): o resto da tela baixa e a caixa do aviso fica acesa; no "Preço de sócio
 * liberado", um contorno no azul da marca (a mesma luz da placa). A tela por baixo continua o print real, sem retoque.
 */
const Destaque: React.FC<{caixa: typeof CAIXA_PAUSADA; cam: CameraPalco; baixa: number; contorno: number; cor?: string; raio?: number; folga?: number}> = ({caixa, cam, baixa, contorno, cor = '46,107,255', raio = 48, folga = 0}) => {
  if (baixa <= 0 && contorno <= 0) return null;
  const a = projetarNaTela({x: caixa.x0, y: caixa.y0}, [0, 0, 0], cam);
  const b = projetarNaTela({x: caixa.x1, y: caixa.y1}, [0, 0, 0], cam);
  const k = a.S * (CELULAR.telaL / TELA_LARGURA_PX);
  return (
    <div
      style={{
        position: 'absolute',
        left: a.x - folga,
        top: a.y - folga,
        width: b.x - a.x + 2 * folga,
        height: b.y - a.y + 2 * folga,
        borderRadius: raio * k + folga,
        boxSizing: 'border-box',
        border: contorno > 0 ? `${3 + 1 * contorno}px solid rgba(${cor},${contorno})` : undefined,
        boxShadow: [
          contorno > 0 ? `0 0 ${28 * contorno}px rgba(${cor},${0.55 * contorno})` : null,
          `0 0 0 3000px rgba(7,10,18,${baixa})`,
        ]
          .filter(Boolean)
          .join(', '),
        pointerEvents: 'none',
      }}
    />
  );
};

/** O celular inteiro em quadro. */
export const CelularEmDia: React.FC = () => {
  const f = useCurrentFrame();
  const M = MOMENTO;
  const cam = camera(enquadreNoQuadro(f, CHAVES));
  const s = telaNoQuadro(f);
  const po = pose(f);
  // obturador curto (~110°): o texto da página não vira barra (mesa r8)
  const rastro = s.deslize === undefined ? 0 : Math.abs((telaNoQuadro(f + 0.15).deslize ?? 1) - (telaNoQuadro(f - 0.15).deslize ?? 0));
  const clara = 1 - p01(f, PLANO.vence, M.venceAte);
  const toque = projetarNaTela(PONTO.toquePix, [0, 0, 0], cam);
  // o fundo nasce e morre no escuro do mundo: a virada acontece no mesmo preto
  const fundo = p01(f, PLANO.lembrete, M.viraAte + 6) * (1 - p01(f, M.viraPlacaDe + 4, PLANO.parceira));
  // "Quem cobra é o sistema": a luz atrás do aparelho cresce, para ele ser o herói da frase
  const apoio = p01(f, M.recuoDe + 4, M.recuoDe + 20, suave);
  // o céu opaco onde mora a frase: só abre quando o aparelho, recuando, já desceu para baixo dela (o cabeçalho nunca passa atrás)
  const ceu = p01(f, M.emailDe, M.emailDe + 14) * (1 - p01(f, M.recuoDe + 9, M.recuoDe + 17));
  const qr = p01(f, M.pixAte + 3, M.claraoDe, FIRME) * (f < M.claraoDe ? 1 : 0); // dali em diante quem apaga a página é o próprio vidro (`baixa`)
  const botao = p01(f, M.toquePix - 2, M.toquePix) * (1 - p01(f, M.toquePix + 2, M.toquePix + 5));
  const saiAviso = 1 - p01(f, M.recuoDe - 6, M.recuoDe + 6);
  // no recuo o aviso continua marcado: a tela chega à frase dizendo "resolvido"
  const marcaAviso = (0.45 + 0.55 * saiAviso) * (1 - p01(f, M.viraPlacaDe - 5, M.viraPlacaDe));
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <FundoProduto abre={clara} opacidade={fundo} azul={azulAtras(f)} apoio={apoio} />
      <PalcoMarca cam={cam}>
        <CelularMarca
          key={`${s.a.src}|${s.b?.src ?? ''}|${s.carimbo ? 'c' : ''}`}
          fonte={{tipo: 'imagem', src: s.a.src}}
          rolagem={s.a.rolagem}
          fixo={s.a.fixo}
          fim={s.a.fim}
          fonteB={s.b}
          deslize={s.deslize ?? 0}
          rastro={rastro}
          paralaxe={0.22}
          clarao={s.clarao ?? 0}
          maciezFim={f > M.recuoDe && f < PLANO.parceira ? 0.1 : 0}
          corClarao={s.cor ?? LUZ}
          revela={
            s.revela !== undefined
              ? {centro: PONTO.qr, raio: s.revela, nasce: p01(f, M.claraoDe - 1, M.claraoDe + 3, suave), aspecto: mix(1, 0.6786, p01(f, M.revelaDe - 2, M.revelaDe + 4, suave)), cheio: 1 - p01(f, M.revelaDe, M.revelaDe + 5, suave), baixa: {fora: mix(0.68, 0.9, p01(f, M.claraoDe, M.revelaDe)), dentro: 0.9 * p01(f, M.claraoDe + 1, M.revelaDe + 2), caixa: CAIXA_QR}}
              : undefined
          }
          mancha={s.mancha !== undefined ? {centro: PONTO.carimbo, raio: s.mancha} : undefined}
          varre={s.varre}
          camada={s.carimbo ? {...CARIMBO, centro: PONTO.carimbo, ...s.carimbo} : undefined}
          posicao={[0, 0, po.recua]}
          rotacao={po.rotacao}
          brilhoTela={f < PLANO.volta ? 1 - 0.45 * po.virando : 1}
          vidro={0.04 + 0.28 * po.virando}
        />
      </PalcoMarca>
      {botao > 0 ? <Escurece caixa={CAIXA_BOTAO} cam={cam} forca={0.2 * botao} /> : null}
      {f >= M.avisoVenceDe && f < PLANO.volta ? (
        <Destaque caixa={CAIXA_PAUSADA} cam={cam} cor={AMBAR} baixa={0.52 * p01(f, M.avisoVenceDe, M.avisoVenceDe + 10, FIRME)} contorno={0.85 * p01(f, M.avisoVenceDe + 2, M.avisoVenceDe + 10, ENTRADA)} />
      ) : null}
      {f >= M.avisoVoltaDe && marcaAviso > 0 ? (
        <Destaque caixa={CAIXA_LIBERADA} cam={cam} baixa={0.52 * p01(f, M.avisoVoltaDe, M.avisoVoltaDe + 10, FIRME) * saiAviso} contorno={p01(f, M.avisoVoltaDe + 2, M.avisoVoltaDe + 10, ENTRADA) * marcaAviso} />
      ) : null}
      {/* na tela do Pix só o QR fica aceso: é dele que a luz nasce */}
      {qr > 0 ? <Destaque caixa={CAIXA_QR} cam={cam} raio={44} folga={6} baixa={0.68 * qr} contorno={0} /> : null}
      {ceu > 0 ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            // no e-mail (tela branca) o céu se desfaz devagar: a faixa dura lia como cortina
            backgroundImage: f < PLANO.vence
              ? `linear-gradient(180deg, rgba(7,10,18,${ceu}) 0px, rgba(7,10,18,${ceu}) 612px, rgba(7,10,18,${0.6 * ceu}) 636px, rgba(7,10,18,${0.22 * ceu}) 662px, rgba(7,10,18,0) 692px)`
              : `linear-gradient(180deg, rgba(7,10,18,${ceu}) 0px, rgba(7,10,18,${ceu}) 612px, rgba(7,10,18,${0.5 * ceu}) 640px, rgba(7,10,18,0) 672px)`,
          }}
        />
      ) : null}
      <ToqueDedo x={toque.x} y={toque.y + 6} chega={M.dedoChega} toque={M.toquePix} raio={56} />
    </AbsoluteFill>
  );
};

/** o botão afunda no toque: só uma sombra por cima do print real */
const Escurece: React.FC<{caixa: typeof CAIXA_BOTAO; cam: CameraPalco; forca: number}> = ({caixa, cam, forca}) => {
  const a = projetarNaTela({x: caixa.x0, y: caixa.y0}, [0, 0, 0], cam);
  const b = projetarNaTela({x: caixa.x1, y: caixa.y1}, [0, 0, 0], cam);
  return <div style={{position: 'absolute', left: a.x, top: a.y, width: b.x - a.x, height: b.y - a.y, borderRadius: 0.24 * (b.y - a.y), backgroundColor: `rgba(4,8,20,${forca})`}} />;
};
