#!/usr/bin/env node
/**
 * Soma trilha, SFX por cue e voz; ducking por automação; normaliza a −14 LUFS com true peak ≤ −1 dBTP (seção 6.5).
 * Uso: node audio/montar-trilha.mjs <peca> [mix.json]   (padrão mix.json; ex.: mix-previa.json = sem voz)
 *
 * audio/<peca>/mix.json:
 * {
 *   "trilha": {"arquivo": "audio/biblioteca/<faixa>.wav", "ganhoDb": -8, "inicioS": 0, "fadeInS": 0.2, "fadeOutS": 1.2,
 *              "automacao": [{"frame": 0, "db": -6}, {"frame": 160, "db": 0}]} | null,   // automacao: opcional
 *   "sfx": [{"arquivo": "audio/sfx/<som>.wav", "frame": 42, "ganhoDb": -6, "pan": 0}],
 *   "ducking": {"profundidadeDb": -12, "ataqueMs": 80, "preRolagemMs": 120, "releaseMs": 350, "vaoMinimoS": 0.7,
 *               "regioes": [{"deFrame": 0, "ateFrame": 45, "profundidadeDb": -6}]},
 *   "alvo": {"lufs": -14, "truePeakDbtp": -1}
 * }
 * Voz: public/audio/<peca>/voz.wav (narrar.mjs). Fala: audio/<peca>/tempos.json. Saída: public/audio/<peca>/final.wav.
 *
 * - Ducking por AUTOMAÇÃO (curva de ganho calculada pelos tempos reais das falas, não por compressor sidechain):
 *   profundidade por região do roteiro, ataque, pré-rolagem e release. Vãos de fala < 0,7 s continuam abaixados
 *   (a música não "bombeia").
 * - "automacao" (opcional): o arco da trilha desenhado à mão, em pontos {frame, db} com interpolação linear em dB (antes do
 *   primeiro ponto vale o primeiro; depois do último, o último). Soma com o ducking. Use quando as falas estão tão perto
 *   que o ducking junta tudo num bloco só (vãos < vaoMinimoS) e o arco precisa subir e descer nos vãos certos.
 * - Margem voz × música por fala (lei: ≥ 8 dB, `somos-legenda-e-voz` §4): loudness integrado da voz e da trilha (e da trilha
 *   + SFX) no intervalo de cada fala, medidos antes do master (o ganho do master vale para tudo). Vai para o
 *   *-resultado.json e é impressa sempre; com `margemMinimaDb` no mix.json (peças novas: 8), fala abaixo dele reprova.
 * - O limitador trabalha a 192 kHz (4×) para segurar o true peak; a 48 kHz ele passa do alvo.
 * - Toda trilha e todo SFX precisam de licença comercial LIDA e registrada em audio/LICENCAS.md.
 */
import {existsSync, mkdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {decodificar, escreverWav, ff, gravarJson, lerJson, RAIZ, TAXA} from './lib/comum.mjs';

const dbParaLin = (db) => Math.pow(10, db / 20);

/** Curva de ganho (dB) da música por amostra, a partir dos intervalos de fala. */
export function curvaDucking(n, intervalosMs, cfg, fps) {
  const d = {profundidadeDb: -12, ataqueMs: 80, preRolagemMs: 120, releaseMs: 350, vaoMinimoS: 0.7, regioes: [], ...cfg};
  // junta falas com vão menor que o mínimo
  const ints = [...intervalosMs].sort((a, b) => a.inicioMs - b.inicioMs);
  const juntos = [];
  for (const x of ints) {
    const u = juntos[juntos.length - 1];
    if (u && x.inicioMs - u.fimMs < d.vaoMinimoS * 1000) u.fimMs = Math.max(u.fimMs, x.fimMs);
    else juntos.push({...x});
  }
  const profundidadeEm = (ms) => {
    const f = (ms / 1000) * fps;
    const r = d.regioes.find((g) => f >= g.deFrame && f < g.ateFrame);
    return r ? r.profundidadeDb : d.profundidadeDb;
  };
  const g = new Float32Array(n); // 0 dB
  const amostra = (ms) => Math.round((ms / 1000) * TAXA);
  for (const x of juntos) {
    const prof = profundidadeEm(x.inicioMs);
    const a0 = amostra(x.inicioMs - d.preRolagemMs - d.ataqueMs);
    const a1 = amostra(x.inicioMs - d.preRolagemMs);
    const r0 = amostra(x.fimMs);
    const r1 = amostra(x.fimMs + d.releaseMs);
    for (let i = Math.max(0, a0); i < Math.min(n, r1); i++) {
      let v;
      if (i < a1) v = (prof * (i - a0)) / Math.max(1, a1 - a0);
      else if (i < r0) v = prof;
      else v = prof * (1 - (i - r0) / Math.max(1, r1 - r0));
      if (v < g[i]) g[i] = v; // o mais fundo vence onde se sobrepõem
    }
  }
  return g;
}

/** Curva de automação (dB) por amostra: pontos {frame, db}, linear em dB entre eles. */
export function curvaAutomacao(n, pontos, fps) {
  const g = new Float32Array(n);
  if (!pontos?.length) return g;
  const ps = [...pontos].sort((a, b) => a.frame - b.frame).map((p) => ({a: (p.frame / fps) * TAXA, db: p.db}));
  let k = 0;
  for (let i = 0; i < n; i++) {
    while (k < ps.length - 1 && i >= ps[k + 1].a) k++;
    if (i <= ps[0].a) g[i] = ps[0].db;
    else if (k >= ps.length - 1) g[i] = ps[ps.length - 1].db;
    else g[i] = ps[k].db + ((ps[k + 1].db - ps[k].db) * (i - ps[k].a)) / Math.max(1, ps[k + 1].a - ps[k].a);
  }
  return g;
}

/** Loudness integrado (LUFS) de um trecho [iniS, fimS] de um arquivo; null se o trecho for todo abaixo do gate. */
export function lufsTrecho(arquivo, iniS, fimS) {
  const r = ff(['-ss', iniS.toFixed(3), '-t', (fimS - iniS).toFixed(3), '-i', arquivo, '-af', 'ebur128', '-f', 'null', '-'], {permitirFalha: true});
  const v = Number(r.stderr.slice(r.stderr.lastIndexOf('Summary:')).match(/I:\s+(-?[\d.]+) LUFS/)?.[1]);
  return Number.isFinite(v) && v > -69.9 ? v : null;
}

export function medir(arquivo) {
  const r = ff(['-i', arquivo, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {permitirFalha: true});
  const resumo = r.stderr.slice(r.stderr.lastIndexOf('Summary:'));
  return {lufs: Number(resumo.match(/I:\s+(-?[\d.]+) LUFS/)?.[1]), truePeak: Number(resumo.match(/Peak:\s+(-?[\d.]+|-inf) dBFS/)?.[1])};
}

export function montarTrilha(peca, arquivoMix = 'mix.json') {
  const dir = join(RAIZ, 'audio', peca);
  const mix = lerJson(join(dir, arquivoMix));
  const tempos = lerJson(join(dir, 'tempos.json'));
  const fps = tempos.fps;
  const n = Math.round((tempos.duracaoFrames / fps) * TAXA);
  const alvo = {lufs: -14, truePeakDbtp: -1, ...(mix.alvo ?? {})};
  const soma = new Float32Array(n * 2);
  // barramentos separados só para medir a margem voz × música por fala
  const busVoz = new Float32Array(n * 2);
  const busMusica = new Float32Array(n * 2);
  const busSfx = new Float32Array(n * 2);

  // "voz": false = mix só de trilha e SFX (prévia do portão visual, antes da voz final)
  const comVoz = mix.voz !== false;
  if (comVoz) {
    const voz = decodificar(join(RAIZ, 'public', 'audio', peca, 'voz.wav'), 2);
    for (let i = 0; i < Math.min(voz.length, soma.length); i++) {
      soma[i] += voz[i];
      busVoz[i] = voz[i];
    }
  }

  if (mix.trilha) {
    const t = mix.trilha;
    const arq = join(RAIZ, t.arquivo);
    if (!existsSync(arq)) throw new Error(`trilha não encontrada: ${t.arquivo}`);
    const m = decodificar(arq, 2);
    const curva = comVoz ? curvaDucking(n, tempos.falas, mix.ducking, fps) : new Float32Array(n);
    const auto = curvaAutomacao(n, t.automacao, fps);
    const off = Math.round((t.inicioS ?? 0) * TAXA);
    const fadeIn = Math.round((t.fadeInS ?? 0) * TAXA);
    const fadeOut = Math.round((t.fadeOutS ?? 0) * TAXA);
    const base = dbParaLin(t.ganhoDb ?? 0);
    for (let s = off; s < n; s++) {
      const k = s - off;
      if (k * 2 + 1 >= m.length) break;
      let g = base * dbParaLin(curva[s] + auto[s]);
      if (fadeIn && k < fadeIn) g *= k / fadeIn;
      if (fadeOut && s > n - fadeOut) g *= (n - s) / fadeOut;
      busMusica[s * 2] = m[k * 2] * g;
      busMusica[s * 2 + 1] = m[k * 2 + 1] * g;
      soma[s * 2] += busMusica[s * 2];
      soma[s * 2 + 1] += busMusica[s * 2 + 1];
    }
  }

  for (const c of mix.sfx ?? []) {
    const arq = join(RAIZ, c.arquivo);
    if (!existsSync(arq)) throw new Error(`SFX não encontrado: ${c.arquivo}`);
    const x = decodificar(arq, 2);
    const off = Math.round((c.frame / fps) * TAXA) * 2;
    const g = dbParaLin(c.ganhoDb ?? 0);
    // pan opcional (-1..1), potência constante; sem ele, nada muda
    const lados = c.pan ? [Math.SQRT2 * Math.cos(((c.pan + 1) * Math.PI) / 4), Math.SQRT2 * Math.sin(((c.pan + 1) * Math.PI) / 4)] : [1, 1];
    for (let i = 0; i < x.length && off + i < soma.length; i++) {
      soma[off + i] += x[i] * g * lados[i % 2];
      busSfx[off + i] += x[i] * g * lados[i % 2];
    }
  }

  // normalização: ganho para o alvo + limitador a 192 kHz; repete até bater (o limitador tira um pouco de loudness)
  const tmp = join(dir, '.tmp-mix');
  rmSync(tmp, {recursive: true, force: true});
  mkdirSync(tmp, {recursive: true});
  const bruto = join(tmp, 'bruto.wav');
  escreverWav(bruto, soma, 2);

  // margem voz × música por fala (antes do master: o mesmo ganho vale para tudo)
  const margemMinimaDb = mix.margemMinimaDb ?? null; // sem ele, só mede (peças antigas e o teste de áudio)
  let margem = null;
  if (comVoz && mix.trilha) {
    const arqVoz = join(tmp, 'voz.wav');
    const arqMus = join(tmp, 'musica.wav');
    const arqMusSfx = join(tmp, 'musica-sfx.wav');
    escreverWav(arqVoz, busVoz, 2);
    escreverWav(arqMus, busMusica, 2);
    const ms = new Float32Array(n * 2);
    for (let i = 0; i < ms.length; i++) ms[i] = busMusica[i] + busSfx[i];
    escreverWav(arqMusSfx, ms, 2);
    const r1 = (v) => (v === null ? null : Number(v.toFixed(1)));
    margem = tempos.falas.map((f) => {
      const [a, b] = [f.inicioMs / 1000, f.fimMs / 1000];
      const voz = lufsTrecho(arqVoz, a, b);
      const musica = lufsTrecho(arqMus, a, b);
      const musicaSfx = lufsTrecho(arqMusSfx, a, b);
      const dif = (x) => (voz === null ? null : x === null ? 99 : voz - x);
      return {id: f.id, frames: `${f.frame}–${f.fimFrame}`, vozLufs: r1(voz), musicaLufs: r1(musica), musicaSfxLufs: r1(musicaSfx),
        margemDb: r1(dif(musica)), margemComSfxDb: r1(dif(musicaSfx))};
    });
  }
  const margemOk = !margem || margemMinimaDb === null || margem.every((m) => m.margemDb === null || m.margemDb >= margemMinimaDb);
  const saida = join(RAIZ, 'public', 'audio', peca, mix.saida ?? 'final.wav');
  const teto = dbParaLin(alvo.truePeakDbtp - 0.5).toFixed(6);
  let medida = medir(bruto);
  let ganho = alvo.lufs - medida.lufs;
  const tentativas = [];
  for (let i = 0; i < 5; i++) {
    ff([
      '-v', 'error', '-y', '-i', bruto,
      '-af', `volume=${ganho.toFixed(3)}dB,aresample=192000,alimiter=limit=${teto}:level=false:attack=1:release=60:asc=1:latency=1,aresample=${TAXA}`,
      '-c:a', 'pcm_s24le', '-fflags', '+bitexact', '-flags:a', '+bitexact', saida,
    ]);
    medida = medir(saida);
    tentativas.push({ganhoDb: Number(ganho.toFixed(3)), ...medida});
    if (Math.abs(medida.lufs - alvo.lufs) <= 0.3 && medida.truePeak <= alvo.truePeakDbtp) break;
    ganho += alvo.lufs - medida.lufs;
  }
  rmSync(tmp, {recursive: true, force: true});
  const ok = Math.abs(medida.lufs - alvo.lufs) <= 0.5 && medida.truePeak <= alvo.truePeakDbtp && margemOk;
  const resumo = {saida: `public/audio/${peca}/${mix.saida ?? 'final.wav'}`, comVoz, alvo, medida, ok, margemMinimaDb, margemOk, margem, tentativas};
  gravarJson(join(dir, arquivoMix.replace(/\.json$/, '-resultado.json')), resumo);
  return resumo;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const peca = process.argv[2];
  if (!peca) {
    console.error('Uso: node audio/montar-trilha.mjs <peca>');
    process.exit(2);
  }
  const r = montarTrilha(peca, process.argv[3]);
  console.log(`${r.saida}: ${r.medida.lufs} LUFS · TP ${r.medida.truePeak} dBTP · ${r.ok ? 'OK' : 'FORA DO ALVO'} (${r.tentativas.length} passada(s))`);
  for (const m of r.margem ?? []) {
    const aviso = m.margemDb !== null && m.margemDb < (r.margemMinimaDb ?? 8) ? '  < 8 dB' : '';
    console.log(`  ${m.id.padEnd(16)} ${m.frames.padEnd(10)} voz ${m.vozLufs} · música ${m.musicaLufs} · margem ${m.margemDb} dB (com SFX ${m.margemComSfxDb})${aviso}`);
  }
  process.exit(r.ok ? 0 : 1);
}
