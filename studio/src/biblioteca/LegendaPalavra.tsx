import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {escala, formatoPorTamanho} from '../formatos';
import {COR, FONTE} from '../marca/tokens';

/**
 * Legenda palavra por palavra (H5), especificação de `.claude/skills/somos-legenda-e-voz` §3 e `references/legenda.md`:
 * sem caixa, 1 a 3 palavras por página, alinhada à esquerda (x = zona.inferior.x = 120), topo da 1ª linha fixo
 * (y = 1250 − 2 linhas ≈ 1090 no 9:16), Archivo 800 a 76 px, branco com UMA cor de destaque (amarelo).
 * Cada palavra entra no seu tempo (2 quadros antes), 3 quadros de opacidade e subida de 0,12 em, sem escala.
 * A página é diagramada inteira desde o início: palavras ainda não ditas ocupam o lugar invisíveis (nada pula).
 *
 * Função pura do quadro: sem estado, sem relógio, sem aleatório.
 */
export type PalavraTempo = {texto: string; startMs: number; endMs: number; amarela: boolean; quebraDepois: boolean};

const LEAD = 2;
const ENTRADA = 3;
const APOS_MS = 400;
const PAUSA_MS = 450;
const MAX_PAL = 3;
const MAX_CAR = 24;
const CORPO = 76;
const ENTRELINHA = 1.05;

type Pagina = {de: number; ate: number; palavras: {texto: string; de: number; amarela: boolean}[]};

/** Divide em páginas de 1 a 3 palavras (pontuação, pausa ≥ 450 ms, 3 palavras, 24 caracteres, quebra manual). */
export function paginar(palavras: PalavraTempo[], fps: number, lead = LEAD): Pagina[] {
  const q = (ms: number) => Math.round((ms / 1000) * fps);
  const grupos: PalavraTempo[][] = [];
  let atual: PalavraTempo[] = [];
  let car = 0;
  palavras.forEach((p, i) => {
    atual.push(p);
    car += p.texto.length + (atual.length > 1 ? 1 : 0);
    const prox = palavras[i + 1];
    let quebra = p.quebraDepois || /[.,;:?!]$/.test(p.texto) || atual.length >= MAX_PAL || !prox;
    if (!quebra && prox) quebra = car + 1 + prox.texto.length > MAX_CAR || prox.startMs - p.endMs >= PAUSA_MS;
    if (quebra) {
      grupos.push(atual);
      atual = [];
      car = 0;
    }
  });
  const paginas = grupos.map((g) => ({
    palavras: g.map((p) => ({texto: p.texto.replace(/[.,;:!]$/, ''), de: Math.max(0, q(p.startMs) - lead), amarela: p.amarela})),
    fimFala: q(g[g.length - 1].endMs + APOS_MS),
  }));
  return paginas.map((pg, i) => {
    const de = pg.palavras[0].de <= ENTRADA ? 0 : pg.palavras[0].de;
    const ate = Math.min(pg.fimFala, paginas[i + 1]?.palavras[0].de ?? Infinity);
    return {de, ate, palavras: pg.palavras};
  });
}

/**
 * PROVISÓRIO (sem voz ainda): reparte o tempo de cada fala pelas palavras, proporcional ao tamanho.
 * Quando o take existir, as palavras vêm de `legenda.json` (gerado por `audio/narrar.mjs`), nunca daqui.
 * Sintaxe: `**palavra**` = destaque amarelo; ` / ` = quebra manual de página.
 */
export function palavrasProvisorias(falas: {de: number; ate: number; legenda: string}[]): PalavraTempo[] {
  const out: PalavraTempo[] = [];
  for (const f of falas) {
    if (!f.legenda.trim()) continue;
    const toks: {texto: string; amarela: boolean; quebraDepois: boolean}[] = [];
    let dentro = false;
    for (const pedaco of f.legenda.split(' / ')) {
      const ws = pedaco.trim().split(/\s+/);
      ws.forEach((w, i) => {
        let t = w;
        const abre = t.startsWith('**');
        if (abre) {
          dentro = true;
          t = t.slice(2);
        }
        const amarela = dentro;
        if (t.endsWith('**')) {
          dentro = false;
          t = t.slice(0, -2);
        }
        toks.push({texto: t, amarela, quebraDepois: i === ws.length - 1});
      });
    }
    const peso = toks.map((t) => t.texto.length + 2);
    const total = peso.reduce((a, b) => a + b, 0);
    let t0 = f.de * 1000;
    const dur = (f.ate - f.de) * 1000;
    toks.forEach((t, i) => {
      const d = (peso[i] / total) * dur;
      out.push({...t, startMs: t0, endMs: t0 + d * 0.92});
      t0 += d;
    });
  }
  return out;
}

const SOMBRA_PADRAO = '0 2px 4px rgba(7,10,18,0.85), 0 0 14px rgba(7,10,18,0.6)';

export const LegendaPalavra: React.FC<{
  palavras: PalavraTempo[];
  /** quadros em que a legenda some (frase de impacto) */
  oculta?: (frame: number) => boolean;
  /** text-shadow da legenda: um halo só em volta das letras (nunca caixa nem degradê no quadro) */
  sombra?: string;
}> = ({palavras, oculta, sombra = SOMBRA_PADRAO}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const paginas = useMemo(() => paginar(palavras, fps), [palavras, fps]);
  if (oculta?.(frame)) return null;
  const pg = paginas.find((p) => frame >= p.de && frame < p.ate);
  if (!pg) return null;
  const k = escala(width);
  const z = formatoPorTamanho(width, height).zona.inferior;
  const linha = CORPO * k * ENTRELINHA;
  return (
    <div
      style={{
        position: 'absolute',
        left: z.x,
        top: z.y + z.h - 2 * linha,
        width: z.w,
        textAlign: 'left',
        fontFamily: FONTE.corpo,
        fontWeight: 800,
        fontSize: CORPO * k,
        lineHeight: ENTRELINHA,
        letterSpacing: '-0.01em',
        fontVariantNumeric: 'lining-nums',
        textShadow: sombra,
      }}
    >
      {pg.palavras.map((w, j) => {
        const t =
          pg.de === 0 && w.de <= ENTRADA
            ? 1
            : interpolate(frame, [w.de, w.de + ENTRADA], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
        return (
          <React.Fragment key={j}>
            {j > 0 ? ' ' : null}
            <span
              style={{
                display: 'inline-block',
                whiteSpace: 'nowrap',
                opacity: t,
                transform: `translateY(${(1 - t) * 0.12}em)`,
                color: w.amarela ? COR.amarelo : COR.texto,
              }}
            >
              {w.texto}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
