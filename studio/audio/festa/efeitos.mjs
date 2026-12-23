#!/usr/bin/env node
/**
 * Faixa de efeitos da "Festa": cada som nasce de uma coisa que acontece na tela (nada de enfeite). Sons do próprio estúdio
 * (`audio/lib/sintese.mjs`), nivelados pelo pico. Uso: node audio/festa/efeitos.mjs <saida.wav>
 */
import {escreverWav} from '../lib/comum.mjs';
import {colocar, prng, SFX} from '../lib/sintese.mjs';

/** [som, segundo, ganho (pico), pan, o que acontece na tela] */
export const DEIXAS = [
  ['portao', 0.02, 0.42, 0, 'a porta: quem está do lado de fora'],
  ['encaixe', 3.08, 0.4, 0, 'corte para perto: "fica na porta"'],
  ['pagina', 3.86, 0.38, -0.2, 'corte para o celular'],
  ['tecla', 4.2, 0.4, 0.15, 'dedo na lista'],
  ['vibra', 4.62, 0.26, 0.1, 'mensagem nova no grupo'],
  ['pagina3', 5.22, 0.34, 0.2, 'corte: a tela acesa'],
  ['tecla', 5.75, 0.4, 0.15, 'dedo no comprovante'],
  ['tecla', 6.3, 0.4, 0.2, 'e no próximo'],
  ['gira', 6.63, 0.5, 0, 'virada: entra o sistema'],
  ['encaixe', 7.15, 0.5, 0, 'a tela assenta'],
  ['toque', 8.14, 0.62, 0, 'toque em Copiar código Pix'],
  ['entra', 8.83, 0.42, 0, 'pagamento confirmado'],
  ['pagina2', 9.83, 0.44, 0.1, 'a tela rola até o ingresso'],
  ['encaixe', 10.39, 0.5, 0, 'ingresso no lugar'],
  ['pagina3', 11.73, 0.42, -0.15, 'abre o leitor'],
  ['varre', 12.73, 0.12, 0, 'a câmera acha o QR'],
  ['liberado', 13.65, 0.36, 0, 'LIBERADO'],
  ['encaixe', 13.63, 0.26, 0, 'o resultado bate na tela'],
  ['pagina4', 14.73, 0.42, 0.15, 'o mesmo ingresso volta'],
  ['barrado', 15.78, 0.3, 0, 'JÁ UTILIZADO'],
  ['golpe', 15.78, 0.2, 0, 'o resultado bate na tela'],
  ['varre', 18.53, 0.46, 0, 'a porta fica para trás: sobe até a festa'],
  ['impacto', 19.19, 0.42, 0, 'a festa abre'],
  ['refletor', 19.21, 0.3, 0.2, 'o clarão do palco'],
  ['sopro', 20.83, 0.3, 0, 'baixa a luz para o fecho'],
  ['encaixe', 21.33, 0.34, 0, 'marca'],
  ['toque', 24.03, 0.62, 0, 'botão Link na bio'],
  ['pagina', 24.69, 0.42, 0, 'última frase'],
  ['golpe', 27.15, 0.5, 0, 'ponto final'],
];

const trilha = new Float32Array(Math.round(28.18 * 48000) * 2);
DEIXAS.forEach(([nome, t, ganho, pan], i) => {
  const som = SFX[nome](prng(i * 7919 + 17));
  const pico = som.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  colocar(trilha, som, t, (ganho / pico) * Math.SQRT2, pan);
});
if (process.argv[2]) escreverWav(process.argv[2], trilha, 2);
