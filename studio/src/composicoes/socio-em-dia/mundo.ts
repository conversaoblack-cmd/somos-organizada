import {interpolate, random} from 'remotion';
import type {EstadoPlaca} from '../../biblioteca/Arquibancada3D';
import {centroDoCartao, GEOMETRIA_TORCIDA} from '../../biblioteca/ArquibancadaTorcida';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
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

const ehHeroi = (c: number, l: number) => c === HEROI.c && l === HEROI.l;

/** três tons do azul da marca (±4% de luz), sorteados: torcida de verdade não segura placas idênticas sob a mesma luz */
const TONS = [COR.azul, '#2A63EE', '#3573FF'];
/**
 * a crista da onda: o azul da marca MAIS aceso, sem perder a cor (mesa r1: #A9C2FF saía cinza-lavanda na luz da cena,
 * e cinza nesta peça é a cor de quem atrasou)
 */
const CRISTA_BRILHO = 1.3;
/** a placa herói ao reacender: mais luz que todas, até o fim do plano (mesa r2: ela é o herói do quadro aberto) */
const REACESA_BRILHO = 3.0;
/** no fim, antes da onda, as vizinhas baixam (a crista precisa de para onde subir); a onda deixa a torcida mais acesa */
const ANTES_DA_ONDA = 0.4;
const DEPOIS_DA_ONDA = 0.72;
/**
 * a luz vem de cima e de trás: as fileiras da FRENTE da placa herói ficam mais escuras (mesa r2: a placa da frente,
 * nítida e clara, competia com a placa cinza no gancho)
 */
export const luzDaFileira = (l: number) => (l >= HEROI.l ? 1 : 0.15 + 0.6 * Math.pow(l / HEROI.l, 4));

export function linhaDoTempo(c: number, l: number): EstadoPlaca[] {
  const tom = TONS[Math.floor(random(`${SEMENTE}-tom-${c}-${l}`) * TONS.length)];
  const luz = luzDaFileira(l);
  const estados: EstadoPlaca[] = [{cor: tom, brilho: luz, de: -200, virada: 1, acende: true}];
  if (ehHeroi(c, l)) {
    estados.push({cor: PLACA_APAGADA, de: MOMENTO.apaga, virada: 14, acende: true});
    // o celular vira ESTA placa já azul (a tela foi ao azul dela); em 606 ela reacende com mais luz que todas e fica
    estados.push({cor: COR.azul, de: MOMENTO.telaApagaDe, virada: 1, acende: true});
    estados.push({cor: COR.azul, brilho: REACESA_BRILHO, de: MOMENTO.reacende, virada: 8, acende: true});
    return estados;
  }
  estados.push({cor: tom, brilho: ANTES_DA_ONDA * luz, de: MOMENTO.telaApagaDe - 2, virada: 1, acende: true});
  const t = cristaDe(c, l)!;
  estados.push({cor: tom, brilho: CRISTA_BRILHO * luz, de: t, virada: 4, acende: true});
  estados.push({cor: tom, brilho: DEPOIS_DA_ONDA * luz, de: t + 9, virada: 10, acende: true});
  return estados;
}

/**
 * O quadro em que a crista passa pela placa (c, l): a onda NASCE da placa reacesa e corre em anel, devagar o bastante para
 * o anel caber no quadro (mesa r2). Variação de ±0,15 quadro só (mesa r3: com 0,8 o anel se desmanchava em pontos soltos).
 */
export function cristaDe(c: number, l: number): number | undefined {
  if (ehHeroi(c, l)) return undefined;
  const dx = (c - HEROI.c) * G.passo;
  const dy = (l - HEROI.l) * Math.hypot(G.patamar, G.espelho);
  const dist = Math.hypot(dx, dy);
  return MOMENTO.ondaDe + 2 + (dist / 12) * MOMENTO.ondaEspalha + (random(`${SEMENTE}-o-${c}-${l}`) - 0.5) * 0.3;
}

/** Todas já erguidas (a torcida está de pé desde o 1º quadro). */
export const erguida = () => -200;

export type Camera = {posicao: [number, number, number]; alvo: [number, number, number]; fov: number};
const mix3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** fim do gancho: a câmera para com a placa herói a ~700 px de largura, centro em (540, 1080): ali ela vira o rascunho */
export const D_RASCUNHO = 1.29;
export const PLACA_RASCUNHO_ACIMA = -120;
/** o retângulo da placa no quadro nesse instante (cartão 0,38 × 0,56 m; fov 44°) */
export const PLACA_RASCUNHO = (() => {
  const pxPorM = 1920 / (2 * D_RASCUNHO * Math.tan((22 * Math.PI) / 180));
  const w = 0.38 * pxPorM;
  const h = 0.56 * pxPorM;
  return {x: 540 - w / 2, y: 960 - PLACA_RASCUNHO_ACIMA - h / 2, w, h, raio: 0.02 * pxPorM};
})();

/** a câmera olhando a placa herói de frente, a `d` unidades, com a placa `acima` px acima do centro do quadro */
function naPlaca(d: number, acima = 0, fov = 44): Camera {
  const h = CENTRO_HEROI;
  const desce = (acima / 960) * Math.tan((fov / 2) * (Math.PI / 180)) * d;
  return {posicao: [h.x, h.y + 0.08 * d - desce, h.z + d], alvo: [h.x, h.y - desce, h.z], fov};
}

/**
 * Gancho (0–128): abre largo e sobe (corrente ↑), já andando no 1º quadro; em "Quem da sua diretoria" empurra até a
 * placa cinza (≈ 30% da largura); na pausa, entra nela (Z) até a placa encher o quadro (o corte para o rascunho).
 * Parceira (600–684): começa perto da placa reacesa (onde o celular virou ela) e abre, subindo, enquanto a onda passa.
 */
export function cameraNoQuadro(f: number): Camera {
  if (f < PLANO.dor + 8) {
    // abre já andando, subindo (corrente ↑), com a placa ~120 px; empurra até ~320 px em "diretoria"; chega NELA
    const largo = naPlaca(7.4, -260);
    const alto = naPlaca(6.2, -110);
    const t1 = ENTRADA(interpolate(f, [0, 60], [0, 1], clamp));
    const a = {posicao: mix3(largo.posicao, alto.posicao, t1), alvo: mix3(largo.alvo, alto.alvo, t1)};
    const perto = naPlaca(2.8, -40);
    const t2 = FIRME(interpolate(f, [56, 112], [0, 1], clamp));
    const b = {posicao: mix3(a.posicao, perto.posicao, t2), alvo: mix3(a.alvo, perto.alvo, t2)};
    const t3 = SAIDA(interpolate(f, [110, PLANO.dor], [0, 1], clamp));
    const dentro = naPlaca(D_RASCUNHO, PLACA_RASCUNHO_ACIMA);
    return {posicao: mix3(b.posicao, dentro.posicao, t3), alvo: mix3(b.alvo, dentro.alvo, t3), fov: 44};
  }
  // parceira: segura PERTO da placa reacesa (a onda nasce dela no quadro) até "parceira" (646); só então abre, pouco: a
  // placa fica com ≥ 210 px no meio de ~5 fileiras (mesa r3: aberta demais, a placa herói sumia em 135 px)
  const perto = naPlaca(2.8, -40);
  const segura = naPlaca(3.3, -55);
  const aberto = naPlaca(4.3, -150);
  const t1 = FIRME(interpolate(f, [MOMENTO.reacende + 4, MOMENTO.abreDe], [0, 1], clamp));
  const a = {posicao: mix3(perto.posicao, segura.posicao, t1), alvo: mix3(perto.alvo, segura.alvo, t1)};
  const t2 = FIRME(interpolate(f, [MOMENTO.abreDe, PLANO.assinatura], [0, 1], clamp));
  return {posicao: mix3(a.posicao, aberto.posicao, t2), alvo: mix3(a.alvo, aberto.alvo, t2), fov: 44};
}
