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
  ['pagina', 2.32, 0.42, -0.2, 'corte para o celular'],
  ['tecla', 2.72, 0.4, 0.15, 'dedo no comprovante'],
  ['tecla', 3.3, 0.4, 0.2, 'dedo no próximo'],
  ['tecla', 4.3, 0.4, 0.1, 'e no próximo'],
  ['vibra', 4.76, 0.3, 0.1, 'mensagem nova no grupo'],
  ['apaga', 6.0, 0.32, 0, '"não confere"'],
  ['gira', 8.1, 0.5, 0, 'virada: entra o sistema'],
  ['encaixe', 8.62, 0.5, 0, 'a tela assenta'],
  ['toque', 9.61, 0.62, 0, 'toque em Copiar código Pix'],
  ['entra', 10.3, 0.42, 0, 'pagamento confirmado'],
  ['pagina2', 11.3, 0.44, 0.1, 'a tela rola até o ingresso'],
  ['encaixe', 11.86, 0.5, 0, 'ingresso no lugar'],
  ['pagina3', 13.2, 0.42, -0.15, 'abre o leitor'],
  ['varre', 14.2, 0.12, 0, 'a câmera acha o QR'],
  ['liberado', 15.12, 0.36, 0, 'LIBERADO'],
  ['encaixe', 15.1, 0.26, 0, 'o resultado bate na tela'],
  ['pagina4', 16.2, 0.42, 0.15, 'o mesmo ingresso volta'],
  ['barrado', 17.25, 0.3, 0, 'JÁ UTILIZADO'],
  ['golpe', 17.25, 0.2, 0, 'o resultado bate na tela'],
  ['varre', 20.0, 0.46, 0, 'a porta fica para trás: sobe até a festa'],
  ['impacto', 20.66, 0.42, 0, 'a festa abre'],
  ['refletor', 20.68, 0.3, 0.2, 'o clarão do palco'],
  ['sopro', 22.3, 0.3, 0, 'baixa a luz para o fecho'],
  ['encaixe', 22.8, 0.34, 0, 'marca'],
  ['toque', 25.5, 0.62, 0, 'botão Link na bio'],
  ['pagina', 26.16, 0.42, 0, 'última frase'],
  ['golpe', 28.62, 0.5, 0, 'ponto final'],
];

const trilha = new Float32Array(Math.round(29.65 * 48000) * 2);
DEIXAS.forEach(([nome, t, ganho, pan], i) => {
  const som = SFX[nome](prng(i * 7919 + 17));
  const pico = som.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  colocar(trilha, som, t, (ganho / pico) * Math.SQRT2, pan);
});
if (process.argv[2]) escreverWav(process.argv[2], trilha, 2);
