import narracao from '../../../audio/socios/narracao.json';
import type {PalavraTempo} from '../../biblioteca/LegendaPalavra';
import legendaJson from './legenda.json';
import {LEGENDA_OCULTA, QUEBRAS_LEGENDA} from './tempos';

/**
 * Legenda da peça pelos tempos REAIS da voz: `legenda.json` (gerada pelo `audio/narrar.mjs` a partir do take; não
 * editar à mão). Daqui só saem três coisas que a `legenda.json` não guarda:
 * - o destaque amarelo da copy (`**…**` na legenda de cada fala do `audio/socios/narracao.json`);
 * - as quebras de página (`QUEBRAS_LEGENDA` em `tempos.ts`), para "preço de sócio" não se partir;
 * - as palavras que não aparecem porque a tela já as escreve (o "8 A 10%" e "Cadastre sua torcida").
 * A pontuação solta ("?", ".", ",") gruda na palavra anterior: a `LegendaPalavra` quebra a página nela.
 */
type BlocoJson = {id: string; palavras: {text: string; startMs: number; endMs: number}[]};

function destaques(legenda: string): boolean[] {
  const out: boolean[] = [];
  let dentro = false;
  for (const w of legenda.split(/\s+/).filter(Boolean)) {
    if (w.startsWith('**')) dentro = true;
    out.push(dentro);
    if (/\*\*[.,;:!?]*$/.test(w) && (w.length > 2 || !w.startsWith('**'))) dentro = false;
  }
  return out;
}

export function palavrasDaVoz(): PalavraTempo[] {
  const out: PalavraTempo[] = [];
  for (const bloco of legendaJson as BlocoJson[]) {
    const id = bloco.id.replace(/-\d+$/, '');
    const fala = narracao.falas.find((x) => x.id === id);
    const amarelas = fala ? destaques(fala.legenda) : [];
    const quebras = QUEBRAS_LEGENDA[id] ?? [];
    const palavras: PalavraTempo[] = [];
    for (const p of bloco.palavras) {
      if (/^[.,;:!?]+$/.test(p.text) && palavras.length) {
        const ant = palavras[palavras.length - 1];
        ant.texto += p.text;
        ant.endMs = p.endMs;
        continue;
      }
      const i = palavras.length;
      palavras.push({texto: p.text, startMs: p.startMs, endMs: p.endMs, amarela: amarelas[i] ?? false, quebraDepois: quebras.includes(i)});
    }
    palavras.forEach((p, i) => {
      if (id === 'ganho' && i >= LEGENDA_OCULTA.ganhoAPartirDe) return;
      if (id === 'fechamento' && i < LEGENDA_OCULTA.fechamentoAte) return;
      out.push(p);
    });
  }
  return out;
}
