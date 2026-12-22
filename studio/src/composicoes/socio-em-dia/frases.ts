import type {Frase} from './LegendaFrase';

/**
 * Texto de cena (a copy aprovada, `03-copy.md` v6): a frase inteira, UMA palavra destacada (a que muda o sentido).
 * Esta peça põe TODO texto em cima (y ≈ 385) e o herói embaixo (regra editorial 6), no mundo e no produto: a placa, o
 * rascunho e o celular nunca ficam atrás da frase. Fechamento: o próprio componente escreve.
 */
export const Y = 385;

export const FRASES: Frase[] = [
  {bloco: 'gancho', linhas: ['Sócio {atrasou|branco}', 'a mensalidade.'], y: Y, ate: 56},
  {bloco: 'gancho', linhas: ['Quem da sua diretoria', 'vai {cobrar?|branco}'], y: Y, ate: 124},
  {bloco: 'dor', linhas: ['Cobrar parceiro', 'é o {pior|branco}', 'trabalho da diretoria.'], y: 405, ate: 222},
  {bloco: 'lembrete', linhas: ['O lembrete vai', '{sozinho|azul} pro sócio.'], y: Y, ate: 300},
  {bloco: 'vence', linhas: ['Atrasou, a carteirinha', '{vence.|branco}'], y: Y, ate: 364},
  {bloco: 'vence', linhas: ['~e O desconto no ingresso', '{pausa.|branco}'], y: Y, ate: 424, de: 366},
  {bloco: 'volta', linhas: ['Pagou no Pix,', 'a carteirinha e o desconto', '{voltam|azul} na hora.'], y: 405, ate: 552},
  {bloco: 'sistema', linhas: ['Quem cobra', 'é o {sistema.|azul}'], y: Y, ate: 602},
  {bloco: 'sistema', linhas: ['A diretoria continua', '{parceira|azul} do sócio.'], y: Y, ate: 682},
];
