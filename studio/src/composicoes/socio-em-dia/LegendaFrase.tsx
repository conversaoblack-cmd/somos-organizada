import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COR, FONTE} from '../../marca/tokens';
import legendaJson from './legenda.json';

/**
 * TEXTO DE CENA por frase (referência editorial do dono, 20/12/2026: `campanhas/2026-12-20-socios/referencia-editorial.md`).
 * No lugar da legenda que pulava palavra por palavra: a frase centrada, em linhas, com UMA palavra destacada por cor e
 * tamanho (a que muda o sentido). Cada palavra chega com a voz (foco que chega, subida curta, sem pulo); a frase sai
 * inteira. Dispositivos: palavra riscada (`risco`) e palavra na caixa amarela (`caixa`, o "lucrei" da peça).
 *
 * Marcação das linhas: palavras separadas por espaço, na ordem da voz (`legenda.json`); `{texto|estilo}` destaca:
 * `azul`, `amarelo`, `branco` (grande), `risco@Q` (grande, riscada no quadro Q), `caixa` (grande, na caixa amarela),
 * `menor` (palavra que não é dita: rótulo). Pontuação solta da voz ("?", ".") gruda na palavra anterior.
 *
 * Cópia da `socios/LegendaFrase.tsx` (aprovada pelo dono) lendo a legenda desta peça; acrescenta `~palavra`.
 * Função pura do quadro.
 */
type Estilo = 'normal' | 'azul' | 'amarelo' | 'branco' | 'caixa';
type Palavra = {texto: string; de: number; estilo: Estilo; riscaEm?: number};
export type Frase = {bloco: string; linhas: string[]; y: number; ate: number; de?: number; /** teto da palavra grande (px), quando ela não pode vencer o botão */ grande?: number};
type FraseMontada = {de: number; ate: number; y: number; grande?: number; semHalo: boolean; linhas: Palavra[][]};

const LEAD = 2;
const CHEGA = 5;
/** a palavra destacada chega em 3: é ela que muda o sentido e precisa de tempo cheia (roteirista r6) */
const CHEGA_DESTAQUE = 3;
const SAI = 6;
const NORMAL_PX = 64;
const GRANDE_PX = 136;

type BlocoJson = {id: string; palavras: {text: string; startMs: number}[]};
const q = (ms: number) => Math.round((ms / 1000) * 30);

function palavrasDoBloco(id: string) {
  const b = (legendaJson as BlocoJson[]).find((x) => x.id.replace(/-\d+$/, '') === id);
  if (!b) throw new Error(`bloco ${id} não está na legenda.json`);
  return b.palavras.filter((p) => !/^[.,;:!?]+$/.test(p.text)).map((p) => q(p.startMs) - LEAD);
}

/** no produto o fundo já é o preto da marca: o halo virava uma mancha mais escura em volta da frase (mesa r9) */
const SEM_HALO = new Set(['lembrete', 'vence', 'volta']);
const cursores: Record<string, number> = {};

export function montarFrases(frases: Frase[]): FraseMontada[] {
  for (const k of Object.keys(cursores)) delete cursores[k];
  return frases.map((fr) => {
    const tempos = palavrasDoBloco(fr.bloco);
    const linhas = fr.linhas.map((linha) =>
      (linha.match(/\{[^}]+\}|\S+/g) ?? [])
        // `~palavra`: dita pela voz e não escrita (a tela da copy omite, ex.: o "e" de "e o desconto"): só anda o cursor
        .filter((tok) => {
          if (!tok.startsWith('~')) return true;
          cursores[fr.bloco] = (cursores[fr.bloco] ?? 0) + 1;
          return false;
        })
        .map((tok): Palavra => {
        const m = tok.match(/^\{(.+)\|(\w+)(?:@(\d+))?\}$/);
        const texto = m ? m[1] : tok;
        const nome = m ? m[2] : 'normal';
        const estilo = (nome === 'risco' ? 'branco' : nome) as Estilo;
        const i = cursores[fr.bloco] ?? 0;
        cursores[fr.bloco] = i + texto.split(/\s+/).length; // "preço de sócio" são 3 palavras da voz
        return {texto, de: tempos[i] ?? tempos[tempos.length - 1], estilo, riscaEm: m?.[3] ? Number(m[3]) : undefined};
      }),
    );
    // nunca uma palavra curta sozinha no quadro (mesa r2: "A" e "a" sozinhos): artigo e preposição chegam com a seguinte
    const todas = linhas.flat();
    for (let i = todas.length - 2; i >= 0; i--) {
      if (todas[i].texto.replace(/[^\p{L}]/gu, '').length <= 2) todas[i].de = Math.max(todas[i].de, todas[i + 1].de);
    }
    // frase com início marcado: nenhuma palavra já nasce acesa antes dela
    if (fr.de !== undefined) for (const p of todas) p.de = Math.max(p.de, fr.de);
    const de = fr.de ?? Math.min(...todas.map((p) => p.de));
    return {de, ate: fr.ate, y: fr.y, grande: fr.grande, semHalo: SEM_HALO.has(fr.bloco), linhas};
  });
}

const HALO =
  '0 0 3px rgba(7,10,18,0.95), 0 0 10px rgba(7,10,18,0.9), 0 0 24px rgba(7,10,18,0.8), 0 0 48px rgba(7,10,18,0.6)';

/**
 * A frase inteira nasce de uma vez, apagada (`fantasma`), e cada palavra ACENDE no tempo da voz (mesa visual r3: com a
 * frase montando palavra por palavra, as linhas ficavam tortas e pela metade). Sem blur animado (`limitacoes.md`).
 */
const FANTASMA = 0.24;
/** a palavra grande que ainda não foi dita fica mais apagada que as vizinhas (0,16: a frase inteira ainda se lê sem som) e sobe perto da hora */
const FANTASMA_DESTAQUE = 0.16;
/** na 1ª frase, "atrasou" já se lê no quadro 0 (a dor não pode esperar a voz) */
const FANTASMA_ABERTURA = 0.35;
/** mistura de duas cores #RRGGBB (o fantasma é sempre neutro; a cor do destaque só entra quando a palavra acende) */
const misturaCor = (a: string, b: string, t: number) => {
  const c = (h: string, i: number) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(c(a, i) + (c(b, i) - c(a, i)) * t)).join(',')})`;
};
const PalavraCena: React.FC<{p: Palavra; f: number; grandePx: number; fantasma: number; abertura: boolean; semHalo: boolean}> = ({p, f, grandePx, fantasma, abertura, semHalo}) => {
  // a 1ª palavra da peça já acesa no quadro 0 (a capa do Reels não pode abrir só com fantasma; mesa r4)
  const k = p.de <= 6 ? 1 : interpolate(f, [p.de, p.de + (p.estilo === 'normal' ? CHEGA : CHEGA_DESTAQUE)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const grande = p.estilo !== 'normal';
  const base = !grande || abertura ? fantasma : (fantasma / FANTASMA) * interpolate(f, [p.de - 12, p.de], [FANTASMA_DESTAQUE, FANTASMA], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cor = p.estilo === 'azul' ? COR.azul : p.estilo === 'amarelo' ? COR.amarelo : p.estilo === 'caixa' ? COR.sobreAmarelo : COR.texto;
  const risco = p.riscaEm !== undefined ? interpolate(f, [p.riscaEm, p.riscaEm + 7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const caixa = p.estilo === 'caixa';
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        margin: grande ? '0 0.14em' : '0 0.13em',
        padding: caixa ? '0 0.16em 0.04em' : 0,
        fontFamily: grande ? FONTE.titulo : FONTE.corpo,
        fontWeight: grande ? 400 : 700,
        fontSize: grande ? grandePx : NORMAL_PX,
        letterSpacing: grande ? '-0.03em' : '-0.01em',
        color: cor === COR.texto ? cor : misturaCor(COR.texto, cor, k),
        opacity: (base + (1 - base) * k) * (1 - 0.25 * risco), // mesa r4: a 45% "custo" sumia na arquibancada amarela
        transform: `translateY(${(1 - k) * 6}px)`,
        backgroundColor: caixa ? `rgba(255,204,0,${k})` : undefined,
        borderRadius: caixa ? 10 : undefined,
        // o halo escuro só com a palavra acesa (no fantasma ele sujaria o céu)
        textShadow: caixa || semHalo || k <= 0 ? undefined : HALO,
      }}
    >
      {p.texto}
      {p.riscaEm !== undefined ? (
        <span
          style={{
            position: 'absolute',
            left: '-0.04em',
            top: '54%',
            height: 10,
            width: `${risco * 108}%`,
            backgroundColor: COR.texto,
            borderRadius: 5,
            boxShadow: '0 0 12px rgba(7,10,18,0.8)',
          }}
        />
      ) : null}
    </span>
  );
};

export const LegendaFrase: React.FC<{frases: FraseMontada[]}> = ({frases}) => {
  const f = useCurrentFrame();
  const fr = frases.find((x) => f >= x.de - 3 && f < x.ate + SAI);
  if (!fr) return null;
  const sai = interpolate(f, [fr.ate, fr.ate + SAI], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fantasma = (fr.de <= 6 ? FANTASMA_ABERTURA : FANTASMA) * (fr.de <= 6 ? 1 : interpolate(f, [fr.de - 3, fr.de + 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: fr.y,
        transform: `translateY(-50%) translateY(${-18 * sai}px)`,
        textAlign: 'center',
        opacity: 1 - sai,
      }}
    >
      {fr.linhas.map((linha, i) => {
        const grande = linha.some((p) => p.estilo !== 'normal');
        // a linha cabe em 940 px: Archivo Black ≈ 0,66 em por caractere, Archivo 700 ≈ 0,54
        const curtos = linha.filter((p) => p.estilo === 'normal').reduce((a, p) => a + p.texto.length + 1, 0);
        const longos = linha.filter((p) => p.estilo !== 'normal').reduce((a, p) => a + p.texto.length + 0.6, 0);
        const grandePx = longos ? Math.min(fr.grande ?? GRANDE_PX, (940 - curtos * NORMAL_PX * 0.54) / (longos * 0.66)) : (fr.grande ?? GRANDE_PX);
        return (
          <div key={i} style={{lineHeight: grande ? 1.02 : 1.12, whiteSpace: 'nowrap'}}>
            {linha.map((p, j) => (
              <PalavraCena key={j} p={p} f={f} grandePx={grandePx} fantasma={fantasma} abertura={fr.de <= 6} semHalo={fr.semHalo} />
            ))}
          </div>
        );
      })}
    </div>
  );
};
