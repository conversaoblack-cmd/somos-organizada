import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {CELULAR, CelularMarca, PalcoMarca, projetarNaTela, pxPorUnidade, TELA_LARGURA_PX, type CameraPalco} from '../../biblioteca/CelularMarca';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {CARIMBO, PAGINA, PONTO, type Pagina} from './telas';
import {MOMENTO, PLANO} from './tempos';

/**
 * O PRODUTO da "Sócio em dia" (blocos 3 a 5): UM celular só, do e-mail do lembrete até a placa reacesa. Cada tela nasce
 * da anterior (referência editorial do dono, regra 3), sempre com telas REAIS (H7):
 *   lembrete: o e-mail real "Bruno, sua mensalidade vence hoje" (a cena clara);
 *   vence:    a página sobe → a carteirinha em dia → o carimbo VENCIDA chega (os dois prints reais, mesmo enquadre) →
 *             a página sobe → a compra: "Sua associação não está em dia" → respiro parado;
 *   volta:    (corte seco, o único) o aviso "Sua mensalidade venceu" → toque em "Pagar com Pix" → o Pix sobe → o QR
 *             clareia e abre a carteirinha ainda vencida → o carimbo SAI → a página sobe → "Preço de sócio liberado";
 *   sistema:  o celular recua até o tamanho da placa herói e vira ela (`SocioEmDia.tsx` cruza com o mundo).
 * A tela começa logo abaixo da frase de cena (topo do vidro em y ≈ 480): o texto nunca cobre o que se lê.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const QUADRO = {w: 1080, h: 1920};
const Z_TELA = CELULAR.corpoP / 2 + 0.004;
const D_REF = 1 / pxPorUnidade(1);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const grau = (g: number) => (g * Math.PI) / 180;
const p01 = (f: number, de: number, ate: number, ease: (t: number) => number = (t) => t) => ease(interpolate(f, [de, ate], [0, 1], clamp));

// ======================================================================== a tela em cada quadro
type Camada = {escala: number; opacidade: number; giro?: number; desloc?: {x: number; y: number}};
type Estado = {
  a: Pagina;
  b?: Pagina;
  mistura?: number;
  deslize?: number;
  clarao?: number;
  /** a tela vira a placa reacesa (o azul da marca) */
  placa?: boolean;
  carimbo?: Camada;
  /** a luz que nasce no QR e abre a carteirinha em círculo (raio em fração da largura da tela) */
  revela?: number;
};

/** o azul da placa acesa no mundo (medido no quadro 612 da cena: a placa reacesa sob a luz da arquibancada) */
export const AZUL_PLACA: [number, number, number] = [0.27, 0.5, 1];
/** a luz do QR: o azul da marca aceso, nunca branco leitoso (mesa r3) nem o quadro todo (mesa r2) */
const LUZ: [number, number, number] = [0.36, 0.56, 1];

export function telaNoQuadro(f: number): Estado {
  const M = MOMENTO;
  const base = ((): Estado => {
    if (f < PLANO.vence) return {a: PAGINA.email};
    if (f < PLANO.vence + 14) return {a: PAGINA.email, b: PAGINA.vespera, deslize: p01(f, PLANO.vence, PLANO.vence + 14, FIRME)};
    // o carimbo BATE (camada recortada do print real: grande → assenta) e a cor cai por baixo JUNTO com a batida, numa
    // carteirinha vencida SEM carimbo; assentado, a tela passa à vencida real (o carimbo dela fica exatamente sob a camada)
    if (f < M.carimboDe) return {a: PAGINA.vespera};
    if (f < M.carimboAte + 2) {
      const bate = p01(f, M.carimboDe, M.carimboDe + 6, SAIDA);
      return {
        a: PAGINA.vespera,
        b: PAGINA.vencidaLimpa,
        mistura: p01(f, M.carimboDe + 1, M.carimboDe + 5, FIRME),
        carimbo: {escala: mix(1.32, 1, bate), opacidade: Math.min(1, bate * 3)},
      };
    }
    if (f < M.compraVenceDe) return {a: PAGINA.vencida};
    if (f < M.compraVenceAte) return {a: PAGINA.vencida, b: PAGINA.compraPausada, deslize: p01(f, M.compraVenceDe, M.compraVenceAte, FIRME)};
    if (f < PLANO.volta) return {a: PAGINA.compraPausada};
    if (f < M.pixDe) return {a: PAGINA.aviso};
    if (f < M.pixAte) return {a: PAGINA.aviso, b: PAGINA.pix, deslize: p01(f, M.pixDe, M.pixAte, FIRME)};
    if (f < M.claraoDe) return {a: PAGINA.pix};
    // o QR vira LUZ: um brilho azul nasce nele; a luz abre NA FORMA DA PLACA a carteirinha ainda vencida (sem carimbo por
    // baixo, com o carimbo como camada por cima); o carimbo descola quando o fio de luz passa por ele
    if (f < M.claraoAte) {
      const nasce = p01(f, M.claraoDe, M.claraoDe + 2, ENTRADA);
      const apaga = 1 - p01(f, M.claraoAte - 4, M.claraoAte, SAIDA);
      const d = descolaCarimbo(f);
      // mesa r4: o carimbo DESCOLA com física (sobe ~60 px do quadro, gira 8°, chega perto) antes de sumir
      const sobe = SAIDA(d);
      return {
        a: PAGINA.pix,
        b: PAGINA.vencidaLimpa,
        revela: raioRevela(f),
        clarao: Math.min(nasce, apaga),
        carimbo: d < 1 ? {escala: mix(1, 1.1, sobe), opacidade: 1 - d * d, giro: 8 * sobe, desloc: {x: 10 * sobe, y: -66 * sobe}} : undefined,
      };
    }
    // a cor e o ATIVO voltam (a vencida sem carimbo → a carteirinha em dia)
    if (f < M.corVoltaAte) return {a: PAGINA.vencidaLimpa, b: PAGINA.voltou, mistura: p01(f, M.corVoltaDe, M.corVoltaAte, FIRME)};
    if (f < M.compraVoltaDe) return {a: PAGINA.voltou};
    if (f < M.compraVoltaAte) return {a: PAGINA.voltou, b: PAGINA.compraLiberada, deslize: p01(f, M.compraVoltaDe, M.compraVoltaAte, FIRME)};
    return {a: PAGINA.compraLiberada};
  })();
  // o fim do sistema: a tela vira o AZUL da placa acesa (o celular vira a placa do sócio, em dia)
  if (f >= M.telaApagaDe) return {...base, clarao: p01(f, M.telaApagaDe, M.telaApagaAte, FIRME), placa: true};
  return base;
}

/** a meia altura da luz em forma de placa (larguras de tela): abre devagar, acelera e assenta (cobre a tela em 1,3) */
const RAIO_REVELA = 1.45;
/**
 * mesa r4 (sem piscar): a placa de luz nasce do centro do QR já no 1º quadro da luz e cresce sem parar: cobre o QR
 * (meia altura ≈ 0,3) em `revelaDe`, depois abre até a carteirinha inteira, assentando no fim
 */
function raioRevela(f: number) {
  const M = MOMENTO;
  if (f < M.revelaDe) return 0.3 * p01(f, M.claraoDe, M.revelaDe, (t) => 1 - (1 - t) * (1 - t));
  return 0.3 + (RAIO_REVELA - 0.3) * p01(f, M.revelaDe, M.claraoAte - 2, (t) => t * t * (3 - 2 * t));
}
/** o quadro em que o fio de luz passa pelo centro do carimbo (mesma métrica do shader: retângulo 0,68 : 1) */
const PASSA_NO_CARIMBO = (() => {
  const dx = Math.abs(PONTO.carimbo.x - PONTO.qr.x) / TELA_LARGURA_PX;
  const dy = Math.abs(PONTO.carimbo.y - PONTO.qr.y) / TELA_LARGURA_PX;
  const alvo = Math.max(dx / 0.6786, dy);
  for (let f = MOMENTO.claraoDe; f < MOMENTO.claraoAte; f += 0.25) if (raioRevela(f) >= alvo) return f;
  return MOMENTO.claraoDe;
})();
/** 0 → 1: o carimbo descolando (cresce na direção da câmera e some) a partir da passagem da luz */
function descolaCarimbo(f: number) {
  return p01(f, PASSA_NO_CARIMBO + 1, PASSA_NO_CARIMBO + 1 + MOMENTO.carimboSai);
}

/** a força da luz azul atrás do aparelho: acesa com o sócio em dia, apaga quando o carimbo bate, reacende com o QR */
export function azulAtras(f: number) {
  const M = MOMENTO;
  if (f < M.carimboDe + 2) return 1;
  if (f < M.claraoDe) return 1 - p01(f, M.carimboDe + 2, M.carimboDe + 10, FIRME);
  return p01(f, M.claraoDe, M.claraoAte + 4, FIRME);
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
/** o ponto da tela em `y` (px) quando o topo do vidro está em `t` com escala `k`: o mesmo enquadre de `topo(t, k)` */
const noTopo = (y: number, t: number, k: number) => e({x: 585, y}, t + y * k, k);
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

/** o topo do vidro no e-mail: abaixo da frase, sem céu (a tela começa onde a frase acaba) */
const TOPO = 600;
/** o tamanho da placa herói no 1º quadro da "parceira" (a câmera do mundo a 2,8 u: ≈ 322 × 475 px) */
export const PLACA_NO_QUADRO = {x: 540, y: 1000, largura: 322, altura: 475};
const K_PLACA = PLACA_NO_QUADRO.largura / TELA_LARGURA_PX;
/**
 * Enquadres de leitura (mesa r3): a escala fica entre 0,88 e 1,0 no bloco inteiro (sem salto de cartão inteiro para
 * macro em 4 quadros), o que se lê fica abaixo do céu (y ≥ 620) e dentro da zona essencial (y ≤ 1250), e a carteirinha
 * cabe na largura com margem (as faixas da cor secundária da torcida ficam dentro do cartão, longe da borda do quadro).
 */
const K = 0.88;
const CARTEIRINHA = (k = K, y = 1000) => e(PONTO.carimbo, y, k);
/** o título do e-mail ("Bruno, sua mensalidade vence hoje", captura 589; rolagem 60) logo abaixo do céu, com a data à vista */
const TITULO_EMAIL = {x: 585, y: 589 - 60};
/** o quadro de aviso da compra (título na 1ª linha) com a 1ª linha logo abaixo do céu */
const NA_COMPRA = (ponto: {x: number; y: number}, k: number, y = 790) => e({x: 585, y: ponto.y}, y, k);

/** Chaves da câmera (quadro global). Entre as chaves: FIRME, salvo quando indicado. */
const CHAVES: Chave[] = [
  // lembrete: o celular nasce da placa e assenta com o remetente à vista; enquanto a frase diz "vai sozinho", a câmera
  // desce até o título e a data do vencimento, os dois à vista
  {f: PLANO.lembrete, e: topo(700, 0.56)},
  {f: PLANO.lembrete + 18, e: topo(TOPO, 0.6), ease: ENTRADA},
  {f: MOMENTO.emailDe, e: noTopo(PONTO.dataEmail.y, TOPO - 6, 0.61)},
  {f: MOMENTO.emailAte, e: e(TITULO_EMAIL, 690, K)},
  // vence: a página sobe e a câmera passa do e-mail ao carimbo, na MESMA escala (só o ponto de ancoragem anda)
  {f: PLANO.vence, e: e(TITULO_EMAIL, 684, K)},
  {f: PLANO.vence + 14, e: CARTEIRINHA()},
  {f: MOMENTO.carimboDe, e: CARTEIRINHA(0.885, 998)},
  {f: MOMENTO.carimboAte + 6, e: CARTEIRINHA(0.9, 994), ease: SAIDA},
  {f: MOMENTO.compraVenceDe, e: CARTEIRINHA(0.905, 992)},
  // a compra: a página sobe com o aviso logo abaixo do céu; em "pausa" a câmera aproxima devagar e segura
  {f: MOMENTO.compraVenceAte, e: NA_COMPRA(PONTO.avisoCompra, 0.94)},
  {f: MOMENTO.avisoVenceAte + 8, e: NA_COMPRA(PONTO.avisoCompra, 1.0, 800), ease: SAIDA},
  {f: PLANO.volta - 1, e: NA_COMPRA(PONTO.avisoCompra, 1.0, 800)},
  // volta (corte seco): o card "Mensalidade vencida" com o botão na zona essencial; o toque; o Pix sobe e o QR para
  // mesa r4: o botão no centro da zona essencial (não no terço de cima com 40% de vazio embaixo), um pouco maior
  {f: PLANO.volta, e: e(PONTO.botaoPix, 1000, 1.0)},
  {f: MOMENTO.pixDe, e: e(PONTO.botaoPix, 996, 1.0)},
  {f: MOMENTO.pixAte, e: e(PONTO.qr, 1000, 0.9)},
  {f: MOMENTO.claraoDe, e: e(PONTO.qr, 1000, 0.905)},
  // a luz abre a carteirinha a partir do QR: a câmera quase parada; depois assenta no carimbo/ATIVO
  {f: MOMENTO.claraoAte, e: e(PONTO.qr, 1000, 0.91)},
  {f: MOMENTO.corVoltaAte + 6, e: CARTEIRINHA(0.91, 1000)},
  {f: MOMENTO.compraVoltaDe, e: CARTEIRINHA(0.92, 998)},
  // a compra liberada; em "voltam" a câmera aproxima devagar do "Preço de sócio liberado" (o herói) e segura
  {f: MOMENTO.compraVoltaAte, e: NA_COMPRA(PONTO.avisoLiberado, 0.94)},
  {f: MOMENTO.avisoVoltaAte, e: NA_COMPRA(PONTO.avisoLiberado, 1.0, 800), ease: SAIDA},
  {f: MOMENTO.recuoDe, e: NA_COMPRA(PONTO.avisoLiberado, 1.0, 800)},
  // sistema: o celular recua até o tamanho e o lugar da placa herói (devagar no começo: a tela ainda se lê em "sistema")
  {f: MOMENTO.viraPlaca, e: e(PONTO.centro, PLACA_NO_QUADRO.y, K_PLACA), ease: (t) => t * t * (2.2 - 1.2 * t)},
];

/**
 * Fundo quieto: o preto da marca com a luz azul atrás do aparelho (o e-mail é a cena clara: a luz abre um pouco). A luz é a
 * placa no produto (mesa r2): acesa com o sócio em dia, apaga quando o carimbo bate, reacende com o QR (`azulAtras`).
 */
const FundoProduto: React.FC<{abre: number; opacidade: number; azul: number}> = ({abre, opacidade, azul}) => (
  <AbsoluteFill
    style={{
      opacity: opacidade,
      backgroundColor: COR.fundo,
      backgroundImage: `radial-gradient(ellipse ${760 + 200 * abre}px ${1050 + 300 * abre}px at 50% 60%, rgba(46,107,255,${(0.34 + 0.08 * abre) * azul}) 0%, rgba(46,107,255,${0.12 * azul}) 52%, rgba(46,107,255,0) 100%)`,
    }}
  />
);

/** O toque do dedo (bolinha da gravação de tela do iPhone): chega `chega` quadros antes, afunda no toque e some. */
const ToqueDedo: React.FC<{x: number; y: number; toque: number; raio: number; chega?: number}> = ({x, y, toque, raio, chega = 7}) => {
  const f = useCurrentFrame();
  if (f < toque - chega || f > toque + 8) return null;
  const entra = interpolate(f, [toque - chega, toque - chega + 5], [0, 1], clamp);
  const afunda = interpolate(f, [toque, toque + 3, toque + 6], [0, 1, 0.4], clamp);
  const some = interpolate(f, [toque + 4, toque + 8], [1, 0], clamp);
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

/** as caixas de aviso da compra (px da captura; a página não rola): "Sua associação não está em dia" e "Preço de sócio liberado" */
const CAIXA_PAUSADA = {x0: 112, y0: 730, x1: 1056, y1: 1016};
const CAIXA_LIBERADA = {x0: 112, y0: 698, x1: 1056, y1: 976};
/** o cartão do QR na tela do Pix (px da tela já rolada): botão "Copiar código Pix", o QR e "Ver o código Pix" */
const CAIXA_QR = {x0: 90, y0: 680, x1: 1080, y1: 1785};
/** o âmbar de alerta do próprio produto (ícone do aviso) */
const AMBAR = '245,158,11';

/**
 * O herói da compra (mesa r3, estratégia): o resto da tela baixa e a caixa do aviso fica acesa; no "Preço de sócio
 * liberado", um contorno no azul da marca (a mesma luz da placa). A tela por baixo continua o print real, sem retoque.
 */
const Destaque: React.FC<{caixa: typeof CAIXA_PAUSADA; cam: CameraPalco; baixa: number; contorno: number; cor?: string; raio?: number}> = ({caixa, cam, baixa, contorno, cor = '46,107,255', raio = 38}) => {
  if (baixa <= 0 && contorno <= 0) return null;
  const a = projetarNaTela({x: caixa.x0, y: caixa.y0}, [0, 0, 0], cam);
  const b = projetarNaTela({x: caixa.x1, y: caixa.y1}, [0, 0, 0], cam);
  const k = a.S * (CELULAR.telaL / TELA_LARGURA_PX);
  const folga = 6;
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

/** O celular inteiro em quadro (com `opacidade` para o cruzamento com o mundo e com o rascunho). */
export const CelularEmDia: React.FC<{quadro?: number; opacidade?: number; fundo?: number}> = ({quadro, opacidade = 1, fundo = 1}) => {
  const atual = useCurrentFrame();
  const f = quadro ?? atual;
  const en = enquadreNoQuadro(f, CHAVES);
  const cam = camera(en);
  const s = telaNoQuadro(f);
  // o aparelho quase de frente: o giro anda poucos graus num sentido só, do lembrete ao recuo
  const yaw = mix(5, 1.5, FIRME(interpolate(f, [PLANO.lembrete, PLANO.parceira], [0, 1], clamp)));
  const clara = f < PLANO.vence + 14 ? 1 : 0;
  const toque = projetarNaTela(PONTO.botaoPix, [0, 0, 0], cam);
  const v = vidroNoQuadro(f);
  // o céu escuro onde mora a frase: OPACO até abaixo da última linha (mesa r2: nada da tela aparece atrás do texto,
  // nem esmaecido) e um degradê curto; só quando a tela passa por trás do texto (regra editorial 6)
  const ceu = 1 - interpolate(v.y, [480, 600], [0, 1], clamp);
  // a luz do QR passa um pouco da borda do aparelho (≤ 25%)
  const halo = s.revela !== undefined ? (s.clarao ?? 0) : 0;
  return (
    <AbsoluteFill style={{opacity: opacidade}}>
      {fundo > 0 ? <FundoProduto abre={clara} opacidade={fundo} azul={azulAtras(f)} /> : null}
      {halo > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: v.x - 160,
            top: v.y - 160,
            width: v.w + 320,
            height: v.h + 320,
            borderRadius: v.raio + 160,
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(46,107,255,${0.3 * halo}) 0%, rgba(46,107,255,${0.12 * halo}) 55%, rgba(46,107,255,0) 75%)`,
          }}
        />
      ) : null}
      <PalcoMarca cam={cam}>
        <CelularMarca
          key={`${s.a.src}|${s.b?.src ?? ''}|${s.carimbo ? 'c' : ''}`}
          fonte={{tipo: 'imagem', src: s.a.src}}
          rolagem={s.a.rolagem}
          fixo={s.a.fixo}
          fim={s.a.fim}
          fonteB={s.b}
          mistura={s.mistura ?? 0}
          deslize={s.deslize ?? 0}
          clarao={s.clarao ?? 0}
          corClarao={s.placa ? AZUL_PLACA : LUZ}
          revela={s.revela !== undefined ? {centro: PONTO.qr, raio: s.revela} : undefined}
          camada={s.carimbo ? {...CARIMBO, centro: PONTO.carimbo, escala: s.carimbo.escala, opacidade: s.carimbo.opacidade} : undefined}
          rotacao={[grau(1.2), grau(-yaw), 0]}
          vidro={0.04}
        />
      </PalcoMarca>
      {ceu > 0 ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            backgroundImage: `linear-gradient(180deg, rgba(7,10,18,${ceu}) 0px, rgba(7,10,18,${ceu}) 560px, rgba(7,10,18,0) 660px)`,
          }}
        />
      ) : null}
      {f >= MOMENTO.avisoVenceDe && f < PLANO.volta ? (
        <Destaque
          caixa={CAIXA_PAUSADA}
          cam={cam}
          cor={AMBAR}
          baixa={0.62 * p01(f, MOMENTO.avisoVenceDe, MOMENTO.avisoVenceDe + 10, FIRME)}
          contorno={0.85 * p01(f, MOMENTO.avisoVenceDe + 2, MOMENTO.avisoVenceDe + 10, ENTRADA)}
        />
      ) : null}
      {f >= MOMENTO.avisoVoltaDe && f < MOMENTO.recuoDe + 8 ? (
        <Destaque
          caixa={CAIXA_LIBERADA}
          cam={cam}
          baixa={0.62 * p01(f, MOMENTO.avisoVoltaDe, MOMENTO.avisoVoltaDe + 10, FIRME) * (1 - p01(f, MOMENTO.recuoDe - 4, MOMENTO.recuoDe + 8))}
          contorno={p01(f, MOMENTO.avisoVoltaDe + 2, MOMENTO.avisoVoltaDe + 10, ENTRADA) * (1 - p01(f, MOMENTO.recuoDe - 4, MOMENTO.recuoDe + 8))}
        />
      ) : null}
      {/* mesa r4: na tela do QR, a lista de passos baixa (o herói é o QR e a luz que nasce dele) */}
      {f >= MOMENTO.pixAte && f < MOMENTO.revelaDe + 2 ? (
        <Destaque caixa={CAIXA_QR} cam={cam} raio={44} baixa={0.6 * p01(f, MOMENTO.pixAte, MOMENTO.pixAte + 6, FIRME) * (1 - p01(f, MOMENTO.claraoDe + 2, MOMENTO.revelaDe + 2))} contorno={0} />
      ) : null}
      <ToqueDedo x={toque.x} y={toque.y} toque={MOMENTO.toquePix} raio={Math.min(70, 0.1 * toque.S)} chega={10} />
    </AbsoluteFill>
  );
};

/** Onde fica o vidro do celular no quadro `f` (o rascunho se transforma nele). */
export function vidroNoQuadro(f: number) {
  const en = enquadreNoQuadro(f, CHAVES);
  const w = TELA_LARGURA_PX * en.k;
  const h = 2532 * en.k;
  const x = en.quadro.x - en.ancora.x * en.k;
  const y = en.quadro.y - en.ancora.y * en.k;
  return {x, y, w, h, raio: 0.12 * w};
}
