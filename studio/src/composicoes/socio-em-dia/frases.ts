import type {Frase} from './LegendaFrase';

/**
 * Texto de cena (a copy aprovada, `03-copy.md` v6): a frase inteira, UMA palavra destacada (a que muda o sentido).
 * Esta peça põe TODO texto em cima (y ≈ 385) e o herói embaixo (regra editorial 6), no mundo e no produto: a placa, o
 * rascunho e o celular nunca ficam atrás da frase. Fechamento: o próprio componente escreve.
 */
export const Y = 385;

export const FRASES: Frase[] = [
  {bloco: 'gancho', linhas: ['Sócio {atrasou|branco}', 'a mensalidade.'], y: Y, ate: 55},
  {bloco: 'gancho', linhas: ['Quem da sua diretoria', 'vai {cobrar?|branco}'], y: Y, ate: 116},
  {bloco: 'dor', linhas: ['Cobrar parceiro', 'é o {pior|branco}', 'trabalho da diretoria.'], y: 388, ate: 213},
  {bloco: 'lembrete', linhas: ['O lembrete vai', '{sozinho|azul} pro sócio.'], y: Y, ate: 284},
  {bloco: 'vence', linhas: ['Atrasou, a carteirinha', '{vence.|branco}'], y: Y, ate: 357},
  {bloco: 'vence', linhas: ['~e O desconto no ingresso', '{pausa.|branco}'], y: Y, ate: 419, de: 363},
  {bloco: 'volta', linhas: ['Pagou no Pix,', 'a carteirinha e o desconto', '{voltam|azul} na hora.'], y: 403, ate: 554},
  // acesa de 563 a 620: "sistema." fica 1,2 s e a frase 2 s no quadro (roteirista r5)
  {bloco: 'sistema', linhas: ['Quem cobra', 'é o {sistema.|azul}'], y: Y, ate: 621},
  {bloco: 'sistema', linhas: ['A diretoria continua', '{parceira|azul} do sócio.'], y: 355, ate: 698},
  // o fechamento: a ação e a garantia, embaixo da marca
  {bloco: 'cta', linhas: ['Cadastre sua', '{torcida|amarelo}', 'antes da temporada.'], y: 622, ate: 809, de: 736},
  {bloco: 'cta', linhas: ['Você só paga quando', 'estiver {no ar.|amarelo}'], y: 580, ate: 1100, grande: 112},
];
