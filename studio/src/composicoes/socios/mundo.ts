import {interpolate, random} from 'remotion';
import type {EstadoPlaca} from '../../biblioteca/Arquibancada3D';
import {posicaoDaPlaca} from '../../biblioteca/Arquibancada3D';
import {FIRME} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {MOMENTO, PLANO} from './tempos';

/**
 * "A arquibancada acende" (direção de arte): UMA arquibancada do começo ao fim. Cada placa é um torcedor.
 * Gancho: quase todas apagadas; na pausa, ~3% acendem em azul (os sócios de hoje). Virada do custo: uma onda amarela
 * sobe. Fechamento: as que faltam acendem em azul, a arquibancada fica toda acesa e vira o logo.
 */
export const C = 44;
export const L = 30;
export const GEO = {colunas: C, lado: 0.62, vao: 0.12, subida: 0.36, recuo: 0.62, curva: 0.01};
export const TOPO = posicaoDaPlaca(C / 2, L - 1, GEO);

/** Placa apagada: concreto azulado, quase o fundo. */
export const PLACA_APAGADA = COR.superficie3; // #20242D
export const FRACAO_SOCIOS = 0.03;

const ehSocio = (c: number, l: number) => random(`socios-a-${c}-${l}`) < FRACAO_SOCIOS;

/** Os sócios de hoje (as ~3% que acendem no gancho): sementes de onde os novos sócios se espalham no fechamento. */
const SEMENTES: {c: number; l: number; raio: number}[] = [];
for (let l = 0; l < L; l++)
  for (let c = 0; c < C; c++) if (ehSocio(c, l)) SEMENTES.push({c, l, raio: 1.8 + random(`socios-r-${c}-${l}`) * 2.2});

/** Mancha azul mais próxima: `borda` ≤ 0 = dentro dela; `centro` = distância (em placas) ao sócio que a semeou. */
function manchaDeSocio(c: number, l: number) {
  let borda = Infinity;
  let centro = Infinity;
  for (const s of SEMENTES) {
    const dc = Math.hypot(c - s.c, (l - s.l) * 1.15);
    if (dc - s.raio < borda) {
      borda = dc - s.raio;
      centro = dc;
    }
  }
  return {borda, centro};
}

export function linhaDoTempoSocios(c: number, l: number): EstadoPlaca[] {
  const r = random(`socios-a-${c}-${l}`);
  const v = l / (L - 1);
  const estados: EstadoPlaca[] = [];
  if (r < FRACAO_SOCIOS) {
    // uma a uma, na ordem da semente, espalhadas pela janela da pausa; acende de dentro, sem virar e sem clarão
    const t = r / FRACAO_SOCIOS;
    estados.push({cor: COR.azul, de: MOMENTO.sociosAcendemDe + t * (MOMENTO.sociosAcendemAte - MOMENTO.sociosAcendemDe), virada: 9, acende: true});
    return estados;
  }
  // plano 10, "o que era custo, agora é receita": a maré amarela sobe a arquibancada inteira, de baixo para cima
  estados.push({cor: COR.amarelo, de: MOMENTO.ondaAmarelaDe + v * 62 + random(`socios-j-${c}-${l}`) * 8, virada: 12});
  // plano 11: os novos sócios se espalham a partir dos sócios de hoje (o "mais sócios" que a voz nunca diz)
  const m = manchaDeSocio(c, l);
  if (m.borda <= 0) {
    // a mancha cresce do sócio de hoje para fora, anel por anel
    estados.push({cor: COR.azul, de: MOMENTO.tudoAcesoDe + m.centro * 3.4 + random(`socios-k-${c}-${l}`) * 4, virada: 10});
  }
  return estados;
}

export type Camera = {posicao: [number, number, number]; alvo: [number, number, number]; fov: number};

const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * t) as [number, number, number];

/** Câmera da arquibancada em função do quadro global (sempre subindo: a corrente da peça). */
export function cameraNoQuadro(f: number): Camera {
  const fov = 44;
  // planos 1–2: sobe devagar do pé da arquibancada e segura
  const baixoA = {posicao: [0, 0.2, 10.5], alvo: [0, 3.6, -4]};
  const altoA = {posicao: [0, 2.6, 10.2], alvo: [0, 8.4, -6]};
  if (f < PLANO.p9) {
    const t = FIRME(interpolate(f, [PLANO.p1, PLANO.p2 + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    return {posicao: mix(baixoA.posicao, altoA.posicao, t), alvo: mix(baixoA.alvo, altoA.alvo, t), fov};
  }
  // plano 10: volta ao mundo subindo; plano 11: Z para trás (chegada da marca)
  const baixoB = {posicao: [0, 0.8, 10.6], alvo: [0, 5.0, -4.5]};
  const altoB = {posicao: [0, 3.0, 10.8], alvo: [0, 8.8, -6]};
  const atras = {posicao: [0, 4.4, 15.5], alvo: [0, 9.2, -6]};
  const t1 = FIRME(interpolate(f, [PLANO.p10, PLANO.p11], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const t2 = FIRME(interpolate(f, [PLANO.p11 - 10, MOMENTO.assinatura2 + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const p = mix(mix(baixoB.posicao, altoB.posicao, t1), atras.posicao, t2);
  const a = mix(mix(baixoB.alvo, altoB.alvo, t1), atras.alvo, t2);
  return {posicao: p, alvo: a, fov};
}
