import {interpolate, random} from 'remotion';
import * as THREE from 'three';
import type {EstadoPlaca} from '../../biblioteca/Arquibancada3D';
import {centroDoCartao, GEOMETRIA_TORCIDA} from '../../biblioteca/ArquibancadaTorcida';
import {COR} from '../../marca/tokens';
import {MOMENTO, PLANO} from './tempos';

/**
 * "A placa que apaga e reacende sozinha" (02-direcao-de-arte.md): o mundo da Sócios, agora com a arquibancada ACESA
 * (são sócios). UMA placa apaga em "atrasou" e reacende quando o celular vira ela; em "continua parceira" uma onda de
 * luz atravessa a arquibancada inteira, passando por ela.
 */
export const G = GEOMETRIA_TORCIDA;
export const PLACA_APAGADA = COR.superficie3; // #20242D
/** a placa do sócio que atrasou: no meio da arquibancada, na 7ª fileira */
export const HEROI = {c: 20, l: 6} as const;
export const SEMENTE = 'emdia';
/** o centro REAL da placa herói (com a mesma variação de posição que a `ArquibancadaTorcida` sorteia pela semente) */
const rh = (k: string) => random(`${SEMENTE}-${k}-${HEROI.c}-${HEROI.l}`) * 2 - 1;
export const CENTRO_HEROI = centroDoCartao(HEROI.c, HEROI.l).add({x: rh('x') * 0.05, y: rh('y') * 0.08, z: rh('z') * 0.06} as never);

/** o trio do close: três peles brasileiras diferentes, lado a lado (sorteadas, saíam iguais) */
export const peleDoTrio = (c: number, l: number) => (l === HEROI.l ? {[HEROI.c - 1]: '#5A3826', [HEROI.c]: '#8A5A3C', [HEROI.c + 1]: '#6B432C'}[c] : undefined);
const ehHeroi = (c: number, l: number) => c === HEROI.c && l === HEROI.l;

/** tons do azul da marca (±4% de luz), sorteados: torcida de verdade não segura placas idênticas sob a mesma luz */
const TONS = [COR.azul, '#2A63EE', '#3573FF'];
const CRISTA_BRILHO = 1.7;
/** a placa reacesa fica no azul da marca; o "mais luz" vem da luz própria (fio na borda, núcleo, halo), nunca de clarear a cor */
const REACESA_BRILHO = 1.12;
const ANTES_DA_ONDA = 0.48;
const DEPOIS_DA_ONDA = 0.68;
/** as fileiras da FRENTE do herói ficam mais escuras (a luz vem de cima e de trás) */
export const luzDaFileira = (l: number) => (l >= HEROI.l ? 1 : 0.2 + 0.55 * Math.pow(l / HEROI.l, 4));

export function linhaDoTempo(c: number, l: number): EstadoPlaca[] {
  const tom = TONS[Math.floor(random(`${SEMENTE}-tom-${c}-${l}`) * TONS.length)];
  const luz = luzDaFileira(l);
  const estados: EstadoPlaca[] = [{cor: tom, brilho: luz, de: -200, virada: 1, acende: true}];
  if (ehHeroi(c, l)) {
    // a luz FALHA antes de morrer (antecipação): cai, volta fraca e apaga
    estados.push({cor: COR.azul, brilho: 0.3, de: MOMENTO.apaga, virada: 2, acende: true});
    estados.push({cor: COR.azul, brilho: 0.78, de: MOMENTO.apaga + 3, virada: 2, acende: true});
    estados.push({cor: PLACA_APAGADA, de: MOMENTO.apaga + 6, virada: 9, acende: true});
    estados.push({cor: COR.azul, brilho: 0.85, de: PLANO.parceira - 4, virada: 1, acende: true});
    estados.push({cor: COR.azul, brilho: REACESA_BRILHO, de: MOMENTO.reacende, virada: 8, acende: true});
    // no fechamento o sócio que voltou é um dos da casa: mesma luz e a mesma onda das vizinhas
    estados.push({cor: tom, brilho: DEPOIS_DA_ONDA, de: PLANO.assinatura + 7, virada: 6, acende: true});
    estados.push({cor: tom, brilho: 1.6, de: MOMENTO.noArDe, virada: 5, acende: true});
    estados.push({cor: tom, brilho: 1.15, de: MOMENTO.noArDe + 8, virada: 14, acende: true});
    return estados;
  }
  // gancho: quem está em volta sente a falta de luz (o olho acha a placa cinza em 1 s; mesa r4)
  const raio = Math.hypot(c - HEROI.c, (l - HEROI.l) * 1.4);
  if (raio <= 2.6) estados.push({cor: tom, brilho: (0.7 + 0.08 * raio) * luz, de: MOMENTO.apaga + 6, virada: 18, acende: true});
  // a fileira logo atrás baixa antes de a placa ocupar o quadro: os vãos entre elas liam como defeito atrás da frase
  if (l === HEROI.l + 1) estados.push({cor: tom, brilho: 0.26, de: 78, virada: 28, acende: true});
  estados.push({cor: tom, brilho: ANTES_DA_ONDA * luz, de: PLANO.parceira - 6, virada: 1, acende: true});
  const t = cristaDe(c, l)!;
  // perto do herói a crista é mais baixa: na palavra "parceira" a placa que voltou continua sendo a mais acesa (mesa r9)
  estados.push({cor: tom, brilho: (raio <= 2.6 ? 1.2 : CRISTA_BRILHO) * luz, de: t, virada: 5, acende: true});
  estados.push({cor: tom, brilho: DEPOIS_DA_ONDA * luz, de: t + 9, virada: 12, acende: true});
  const u = cristaFinal(c, l)!;
  estados.push({cor: tom, brilho: 1.6 * luz, de: u, virada: 5, acende: true});
  estados.push({cor: tom, brilho: 1.15 * luz, de: u + 8, virada: 14, acende: true});
  return estados;
}

/** a crista da onda: nasce da placa reacesa e corre em anel (a fase é só a distância até o herói) */
const cristaDesde = (de: number) => (c: number, l: number): number | undefined => {
  if (ehHeroi(c, l)) return undefined;
  const dx = (c - HEROI.c) * G.passo;
  const dy = (l - HEROI.l) * Math.hypot(G.patamar, G.espelho);
  return de + (Math.hypot(dx, dy) / 12) * 100;
};
export const cristaDe = cristaDesde(MOMENTO.ondaDe);
/** a segunda onda, no fechamento: "no ar." */
export const cristaFinal = cristaDesde(MOMENTO.noArDe);

/** 0..1: quanto a fileira de trás se junta atrás da placa herói (só no close; de longe as placas fundiam numa mancha) */
export const juntaAtras = (f: number) => (f < PLANO.sistema ? p01(f, 62, 108) : 1 - p01(f, MOMENTO.abreDe, MOMENTO.ondaDe));
/** no close, o vizinho da direita se afasta: o braço dele não cruza a mão de quem segura a placa */
export const afastaEm = (t: number) => (c: number, l: number): [number, number, number] => {
  if (c === HEROI.c + 1 && l === HEROI.l) return [0.09, 0, -0.04];
  // as mãos de quem está atrás ficam escondidas pela placa herói (pareciam quatro mãos na mesma placa)
  if (l === HEROI.l + 1 && c === HEROI.c - 1) return [0.09 * t, 0, -0.04 * t];
  if (l === HEROI.l + 1 && c === HEROI.c + 1) return [-0.09 * t, 0, -0.04 * t];
  // quem está logo à frente segura mais baixo: não tampa a placa reacesa
  if (l === HEROI.l - 1 && Math.abs(c - HEROI.c) <= 1) return [0, -0.14, 0];
  return [0, 0, 0];
};

/** o que a câmera pode ver (o resto não é desenhado): o cone do quadro 9:16 com folga para o arco da câmera */
export function visivel(c: number, l: number) {
  const dist = 5.2 + (l - HEROI.l) * G.patamar + (l >= G.anelDeCima ? 1.6 : 0);
  return dist > 0.4 && Math.abs(c - HEROI.c) * G.passo <= 0.24 * dist + 0.35 * Math.max(0, dist - 4) + 1.1;
}

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const suave = (t: number) => t * t * (3 - 2 * t);
const p01 = (f: number, de: number, ate: number, ease: (t: number) => number = suave) => ease(interpolate(f, [de, ate], [0, 1], clamp));

/** a virada da marca em duas metades: a parte de baixo vem para a frente e sobe (negativo), acelera até o perfil e assenta */
export const GIRO_SAI = (t: number) => t * t * (1.7 * t - 0.7); // recua ~4° antes de ir (antecipação)
export const GIRO_CHEGA = (t: number) => {
  const c = 1.15; // passa ~3% do ponto e assenta (papel firme)
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

/** o herói em cada quadro (o que a `ArquibancadaViva` desenha) */
export function heroiNoQuadro(f: number) {
  const base = {c: HEROI.c, l: HEROI.l};
  if (f < PLANO.lembrete + 20) {
    return {
      ...base,
      giro: (-Math.PI / 2) * GIRO_SAI(interpolate(f, [MOMENTO.viraDe, PLANO.lembrete], [0, 1], clamp)),
      aprumo: p01(f, 88, 124),
      // acesa como as outras no 1º quadro (um pouco mais), falha duas vezes e morre
      luz: interpolate(f, [MOMENTO.apaga, MOMENTO.apaga + 2, MOMENTO.apaga + 5, MOMENTO.apaga + 13], [0.85, 0.2, 0.6, 0], clamp),
      visivel: f < PLANO.lembrete,
    };
  }
  // a virada de volta: de perfil em `parceira`, abre de frente e a luz vem junto; depois respira
  const luz = p01(f, MOMENTO.reacende, MOMENTO.reacende + 7) * (1 + 0.25 * (1 - p01(f, MOMENTO.reacende + 7, MOMENTO.reacende + 24)));
  return {
    ...base,
    giro: (Math.PI / 2) * (1 - GIRO_CHEGA(interpolate(f, [PLANO.parceira, MOMENTO.viraPlacaAte], [0, 1], clamp))),
    aprumo: 1 - 0.75 * p01(f, 627, 665),
    luz: luz * (1 - p01(f, PLANO.assinatura + 7, PLANO.assinatura + 13)) * (1 + 0.06 * Math.sin((f - MOMENTO.reacende) / 9) + 0.25 * p01(f, 655, 666) * (1 - p01(f, 688, 699))),
    visivel: f >= PLANO.parceira,
  };
}

/** a luz da casa (tudo menos o herói): baixa quando a placa vira o rascunho, some na virada e volta com a placa reacesa */
export function casaNoQuadro(f: number) {
  if (f < PLANO.sistema) return 1 - 0.8 * p01(f, 96, 122) - 0.2 * p01(f, MOMENTO.viraDe, PLANO.lembrete - 1);
  return p01(f, PLANO.parceira, MOMENTO.reacende + 16);
}

export type Camera = {posicao: [number, number, number]; alvo: [number, number, number]; fov: number};

/** a câmera a `d` da placa herói, com a placa `acima` px acima do centro, `eleva` (sobe com a distância) e `giro` (arco em Y, rad) */
function naPlaca(d: number, acima: number, eleva: number, giro: number): Camera {
  const fov = 44;
  const h = CENTRO_HEROI;
  const desce = (acima / 960) * Math.tan((fov / 2) * (Math.PI / 180)) * d;
  return {
    posicao: [h.x + Math.sin(giro) * d, h.y + eleva * d - desce, h.z + Math.cos(giro) * d],
    alvo: [h.x, h.y - desce, h.z],
    fov,
  };
}
const FOV_K = 1920 / (2 * Math.tan((22 * Math.PI) / 180));
/** a distância da câmera à placa no rascunho: continua entrando devagar enquanto alguém escreve */
const dRascunho = (f: number) => interpolate(f, [PLANO.dor, PLANO.lembrete], [1.32, 1.22], clamp);
export const PLACA_ACIMA = -172;
/** a entrada do gancho: a distância (em log), a altura da placa e o quanto do arco já andou */
function aproxima(f: number) {
  const t = suave(interpolate(f, [-14, PLANO.dor + 4], [0, 1], clamp));
  const t0 = suave(14 / (PLANO.dor + 18));
  const t1 = suave((PLANO.dor + 14) / (PLANO.dor + 18));
  const e = (t - t0) / (t1 - t0);
  return {e, d: Math.exp(Math.log(4.9) + (Math.log(dRascunho(PLANO.dor)) - Math.log(4.9)) * e), acima: -225 + (PLACA_ACIMA + 225) * e};
}
/** o retângulo da placa no quadro (de frente), para o texto do rascunho andar colado nela */
export function placaNoQuadro(f: number) {
  const {d, acima} = f < PLANO.dor ? aproxima(f) : {d: dRascunho(f), acima: PLACA_ACIMA};
  const k = FOV_K / d;
  return {x: 540, y: 960 - acima, w: 0.38 * k, h: 0.56 * k};
}
/** o herói no 1º quadro da "parceira": o celular chega a este tamanho e lugar */
const D_PARCEIRA = 2.35;
export const PLACA_PARCEIRA = {x: 540, y: 1000, largura: (0.38 * FOV_K) / D_PARCEIRA};

/**
 * Gancho (0–128): um movimento só. A câmera entra em ARCO (de lado e de cima para a frente da placa): as fileiras deslizam
 * umas sobre as outras (paralaxe) e a placa cinza cresce por igual (distância em log). Parceira (601–689): parte da placa
 * reacesa, segura, e abre em arco para o outro lado subindo, enquanto a onda corre.
 */
export function cameraNoQuadro(f: number): Camera {
  if (f < PLANO.sistema) {
    if (f >= PLANO.dor) return naPlaca(dRascunho(f), PLACA_ACIMA, 0, 0);
    const {e, d, acima} = aproxima(f);
    return naPlaca(d, acima, 0.3 * (1 - e), 0.5 * (1 - e));
  }
  const t1 = p01(f, 619, MOMENTO.abreDe + 6);
  // abre ANTES da onda e quase segura: a crista corre com a câmera calma (mesa r6: o recuo cobria a onda)
  const t2 = 0.78 * p01(f, MOMENTO.abreDe, MOMENTO.ondaDe + 6) + 0.22 * p01(f, MOMENTO.ondaDe - 6, PLANO.assinatura + 26);
  // no fechamento a câmera não para: continua subindo devagar atrás do texto
  const t3 = Math.max(0, f - PLANO.assinatura - 14) / (PLANO.fim - PLANO.assinatura);
  const d = D_PARCEIRA + 0.25 * t1 + 2.2 * t2 + 0.7 * t3;
  return naPlaca(d, -40 - 25 * t1 - 45 * t2, 0.05 * t1 + 0.31 * t2 + 0.03 * t3, -0.05 * t1 - 0.4 * t2 + 0.22 * t3);
}

/** onde uma placa da arquibancada está no quadro (centro, tamanho e giro na tela): as quatro que crescem até virar a marca */
export function cartaoNoQuadro(c: number, l: number, f: number) {
  const {posicao, alvo, fov} = cameraNoQuadro(f);
  const cam = new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.05, 90);
  cam.position.set(...posicao);
  cam.lookAt(...alvo);
  cam.updateMatrixWorld();
  const r = (k: string) => random(`${SEMENTE}-${k}-${c}-${l}`) * 2 - 1;
  const vivo = ehHeroi(c, l) ? 1 - heroiNoQuadro(f).aprumo : 1;
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((-0.16 + r('rx') * 0.09) * vivo, r('ry') * 0.11 * vivo, r('rz') * 0.08 * vivo));
  const centro = centroDoCartao(c, l).add(new THREE.Vector3(r('x') * 0.05, r('y') * 0.08, r('z') * 0.06)).add(new THREE.Vector3(...afastaEm(juntaAtras(f))(c, l)));
  const p = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => {
    const v = new THREE.Vector3(sx * 0.19, sy * 0.28, 0).applyMatrix4(m).add(centro).project(cam);
    return {x: (0.5 + v.x / 2) * 1080, y: (0.5 - v.y / 2) * 1920};
  });
  const dist = (a: number, b: number) => Math.hypot(p[a].x - p[b].x, p[a].y - p[b].y);
  return {
    x: p.reduce((s, q) => s + q.x, 0) / 4,
    y: p.reduce((s, q) => s + q.y, 0) / 4,
    w: (dist(0, 1) + dist(3, 2)) / 2,
    h: (dist(0, 3) + dist(1, 2)) / 2,
    giro: Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x),
  };
}
