#!/usr/bin/env node
/**
 * Escreve audio/socio-em-dia/mix.json e tempos.json a partir dos MESMOS quadros da composição (`tempos.ts`, `legenda.json`): mudou
 * o tempo da cena, rode de novo e o som anda junto. Uso: node audio/socio-em-dia/gerar-mix.mjs (Node 22+ lê o .ts direto)
 */
import {join} from 'node:path';
import {random} from 'remotion';
import {gravarJson, lerJson, RAIZ} from '../lib/comum.mjs';
import {DURACAO, FPS, MOMENTO as M, PLANO as P} from '../../src/composicoes/socio-em-dia/tempos.ts';

const FIM_GOLPE = 873;
const sfx = [];
const som = (nome, frame, ganhoDb, quando, pan) => sfx.push({arquivo: `audio/sfx/${nome}.wav`, frame, ganhoDb, ...(pan ? {pan} : {}), ...(quando ? {_quando: quando} : {})});

som('falha', M.apaga, -13, 'a placa falha');
som('falha', M.apaga + 3, -15);
som('apaga', M.apaga + 6, -9, 'e apaga');
// digitação (mesma conta do Rascunho.tsx) e o apagar acelerado
const TEXTO = 'Fala, parceiro…\ne a mensalidade?';
let t = M.digitaDe;
[...TEXTO].forEach((c, i) => {
  if (i % 2 === 0 && c !== '\n') som('tecla', Math.round(t * 10) / 10, -21 - 3 * random(`tecla-${i}`), i ? undefined : 'alguém escreve na placa');
  t += 0.68 + random(`rascunho-${i}`) * 0.42;
  if (c === '…') t += 3;
});
for (let k = 0; k < 9; k++) som('tecla', Math.round((M.apagaDe + (M.apagaAte - M.apagaDe) * Math.sqrt((k + 1) / 9)) * 10) / 10, -19 - 0.4 * k, k ? undefined : 'e apaga tudo');
som('gira', P.lembrete - 9, -9, 'a virada: a placa vira o celular (o pico do som é o perfil)');
som('pagina', P.vence, -12, 'a página sobe: a carteirinha');
som('carimbo', M.carimboBate, -8, 'VENCIDA (a bateria para aqui)');
som('pagina2', M.compraVenceDe, -13, 'a página sobe: a compra');
som('barrado', M.avisoVenceDe + 2, -24, 'não está em dia');
som('toque', M.toquePix, -7, 'o toque no Pagar no Pix');
som('pagina3', M.pixDe, -12, 'o Pix sobe');
som('rele', M.claraoDe, -11, 'a luz nasce no QR');
som('varre', M.varreDe, -9, 'a faixa de luz sobe');
som('descola', M.descolaDe, -13, 'o carimbo descola');
som('encaixe', M.ativoDe, -8, 'ATIVO: encaixou');
som('pagina4', M.compraVoltaDe, -13, 'a página sobe: o preço liberado');
som('encaixe', M.avisoVoltaDe + 2, -15, 'preço de sócio liberado');
som('gira', P.parceira - 9, -9, 'a virada: o celular vira a placa');
som('refletor', M.reacende, -7, 'a placa reacende: o refletor liga');
// a onda: dezenas de cartões subindo, cada vez mais longe, abrindo para os dois lados
const onda = (id, de, ganhoDb, n, quando) => {
  for (let k = 0; k < n; k++) {
    const p = k / (n - 1);
    som('virada', Math.round((de + 3 + 38 * Math.pow(p, 0.8) + 2 * random(`${id}-${k}`)) * 10) / 10, ganhoDb - 7 * p + 3 * random(`forca-${id}-${k}`), k ? undefined : quando, (k % 2 ? 1 : -1) * 0.75 * p);
  }
};
onda('onda', M.ondaDe, -19, 18, 'a onda de placas');
onda('no-ar', M.noArDe, -23, 10, '"no ar.": a arquibancada acende de novo, atrás do texto');
som('pagina', P.assinatura - 1, -17, 'quatro placas da arquibancada crescem');
[0, 2, 5, 8].forEach((d, k) => som('virada', P.assinatura + 7 + d, -8 + 0.5 * k, k ? undefined : 'as 4 placas viram a marca'));
som('impacto', P.assinatura + 34, -13, 'a marca pousa');
som('golpe', FIM_GOLPE, -7, 'acento final, depois de "no ar."');

const auto = [
  [0, -6], [110, -3], [204, -2], [211, 1], [222, 1], [230, -7], [M.carimboBate - 4, -6], [M.carimboBate - 1, -8], [M.carimboBate, -60],
  [P.volta + 18, -60], [M.varreDe - 6, -40], [M.varreAte - 2, -5.5], [M.compraVoltaDe + 6, -6], [P.sistema, -8], [601, -7], [M.reacende, -1], [P.parceira + 20, -2], [632, -6.5], [P.assinatura - 6, -5], [P.assinatura + 4, 0], [731, 0], [737, -6.5], [FIM_GOLPE, -6],
];
gravarJson(join(RAIZ, 'audio/socio-em-dia/mix.json'), {
  _comentario: 'Gerado por audio/socio-em-dia/gerar-mix.mjs: não edite à mão.',
  trilha: {arquivo: 'audio/socio-em-dia/trilha-batucada.wav', ganhoDb: -1, inicioS: 61.6 / 30, fadeInS: 0.4, fadeOutS: 0, automacao: auto.map(([frame, db]) => ({frame, db}))},
  sfx: sfx.sort((a, b) => a.frame - b.frame),
  ducking: {profundidadeDb: -7, ataqueMs: 60, preRolagemMs: 60, releaseMs: 180, vaoMinimoS: 0.35, regioes: []},
  margemMinimaDb: 8,
  alvo: {lufs: -14, truePeakDbtp: -1},
});
const falas = lerJson(join(RAIZ, 'src/composicoes/socio-em-dia/legenda.json')).map((b) => {
  const inicioMs = b.palavras[0].startMs;
  const fimMs = b.palavras.at(-1).endMs;
  return {id: b.id.replace('-0', ''), frame: Math.round((inicioMs / 1000) * FPS), inicioMs, fimMs, duracaoMs: fimMs - inicioMs, palavrasFaladas: b.palavras.length, fimFrame: Math.round((fimMs / 1000) * FPS)};
});
gravarJson(join(RAIZ, 'audio/socio-em-dia/tempos.json'), {fps: FPS, duracaoFrames: DURACAO, falas});
console.log(`${sfx.length} sons, ${falas.length} falas`);
