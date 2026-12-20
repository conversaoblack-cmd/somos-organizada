import {interpolate, random} from 'remotion';
import type {EstadoPlaca} from '../../biblioteca/Arquibancada3D';
import {GEOMETRIA_TORCIDA, piso} from '../../biblioteca/ArquibancadaTorcida';
import {ENTRADA, FIRME} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {MOMENTO, PLANO} from './tempos';

/**
 * "A arquibancada acende" (direção de arte): UMA arquibancada do começo ao fim. Cada cartão erguido é um torcedor.
 * Gancho: quase todos apagados (o verso, concreto azulado); na pausa, ~3% acendem em azul (os sócios de hoje).
 * Virada do custo: a maré amarela sobe. Fechamento: o mosaico vira um bandeirão em faixas azul e amarelo e depois o logo.
 */
export const G = GEOMETRIA_TORCIDA;
export const C = G.colunas;
export const L = G.linhas;
export const TOPO = piso(L - 1);

/** Verso do cartão (apagado): concreto azulado, quase o fundo. */
export const PLACA_APAGADA = COR.superficie3; // #20242D
export const FRACAO_SOCIOS = 0.03;
/** o azul da marca a ~35% sobre o verso apagado (#20242D → #2E6BFF) */
const AZUL_FRACO = '#253D76';

/**
 * Bandeirão do plano 11: faixas diagonais largas, azul e amarelo, como o mosaico que a torcida ensaia. Legível de
 * longe e "desenhado", nunca mancha aleatória. A diagonal sobe para a direita (a corrente ↑).
 */
export function corDoBandeirao(c: number, l: number) {
  const faixa = Math.floor((c * 0.62 - l * 1.0 + 200) / 5.2);
  return faixa % 2 === 0 ? COR.azul : COR.amarelo;
}

export function linhaDoTempoSocios(c: number, l: number): EstadoPlaca[] {
  const r = random(`socios-a-${c}-${l}`);
  const v = l / (L - 1);
  const estados: EstadoPlaca[] = [];
  const socio = r < FRACAO_SOCIOS;
  if (socio) {
    // mesa r2 (gancho todo cinza até o quadro 86): os sócios das 10 fileiras da frente já acendem a ~35% durante
    // "Quantos torcedores" (a tensão começa no 1º segundo) e completam com os outros em "sócios?"
    if (l <= 9) estados.push({cor: AZUL_FRACO, de: MOMENTO.sociosPrevia + (r / FRACAO_SOCIOS) * 12, virada: 10, acende: true});
    // uma a uma, na ordem da semente, espalhadas pela janela da pausa; acende de dentro, sem virar e sem clarão
    const t = r / FRACAO_SOCIOS;
    estados.push({cor: COR.azul, de: MOMENTO.sociosAcendemDe + t * (MOMENTO.sociosAcendemAte - MOMENTO.sociosAcendemDe), virada: 9, acende: true});
  } else {
    // plano 10, "o que era custo, agora é receita": a maré amarela sobe a arquibancada inteira, de baixo para cima
    estados.push({cor: COR.amarelo, de: MOMENTO.ondaAmarelaDe + v * MOMENTO.ondaEspalha + random(`socios-j-${c}-${l}`) * 8, virada: 12});
  }
  // plano 11: o mosaico vira o bandeirão (de baixo para cima); só vira quem precisa trocar de cor
  const alvo = corDoBandeirao(c, l);
  const atual = socio ? COR.azul : COR.amarelo;
  if (alvo !== atual) estados.push({cor: alvo, de: MOMENTO.tudoAcesoDe + v * MOMENTO.bandeiraoEspalha + random(`socios-k-${c}-${l}`) * 5, virada: 11});
  return estados;
}

/**
 * Gancho (copy: "Quantos torcedores a sua torcida tem?"): a arquibancada começa vazia de cartões e a torcida ERGUE os
 * cartões fileira por fileira, da frente para o fundo, durante a pergunta (a contagem vira imagem). A 1ª fileira sobe no
 * quadro 0 (o 1º quadro já tem movimento); a última em ~"tem?" (45). Sem sincronia perfeita: ±4 quadros por cartão.
 */
export const ERGUE = {de: -4, ate: 44, folga: 4} as const;
export function erguidaSocios(c: number, l: number): number {
  const v = l / (L - 1);
  return ERGUE.de + v * (ERGUE.ate - ERGUE.de) + (random(`socios-e-${c}-${l}`) * 2 - 1) * ERGUE.folga;
}

export type Camera = {posicao: [number, number, number]; alvo: [number, number, number]; fov: number};

const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * t) as [number, number, number];

/** Câmera da arquibancada em função do quadro global (sempre subindo: a corrente da peça). Vista do gramado. */
export function cameraNoQuadro(f: number): Camera {
  const fov = 44;
  // planos 1–2: sobe devagar do pé da arquibancada (a mureta) e segura no anel de baixo
  const baixoA = {posicao: [0, 2.2, 8.0], alvo: [0, 2.6, -6]};
  const altoA = {posicao: [0, 6.0, 9.5], alvo: [0, 5.6, -11]};
  if (f < PLANO.p9) {
    // o 1º quadro já anda (ENTRADA: rápido no começo, assenta em "sócios?"): nada de abertura parada (mesa r1)
    const t = ENTRADA(interpolate(f, [PLANO.p1, PLANO.p2 + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    return {posicao: mix(baixoA.posicao, altoA.posicao, t), alvo: mix(baixoA.alvo, altoA.alvo, t), fov};
  }
  // plano 10: volta ao mundo subindo; plano 11: Z para trás (chegada da marca), a arquibancada inteira no quadro
  const baixoB = {posicao: [0, 3.0, 9.0], alvo: [0, 3.6, -8]};
  const altoB = {posicao: [0, 6.0, 9.5], alvo: [0, 6.4, -12]};
  const atras = {posicao: [0, 9.0, 20], alvo: [0, 6.8, -12]};
  const t1 = FIRME(interpolate(f, [PLANO.p10, PLANO.p11], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const t2 = FIRME(interpolate(f, [PLANO.p11 - 10, MOMENTO.assinatura2 + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const p = mix(mix(baixoB.posicao, altoB.posicao, t1), atras.posicao, t2);
  const a = mix(mix(baixoB.alvo, altoB.alvo, t1), atras.alvo, t2);
  return {posicao: p, alvo: a, fov};
}
