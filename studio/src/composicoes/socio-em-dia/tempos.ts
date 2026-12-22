/**
 * Tempos da "Sócio em dia" (30 fps). PROVISÓRIOS (V1): a voz ainda não foi gravada. `legenda.json` é uma legenda
 * provisória a 2,6 palavras/s com as pausas do `audio/socio-em-dia/take/PARA-ELEVENLABS.md` (palavra@quadro):
 *   gancho  Sócio@3 atrasou@14 a@28 mensalidade.@32 | Quem@61 da@70 sua@76 diretoria@84 vai@100 cobrar?@108
 *   dor     Cobrar@132 parceiro@145 é@160 o@165 pior@170 trabalho@179 da@195 diretoria.@202
 *   lembrete O@232 lembrete@237 vai@254 sozinho@262 pro@277 sócio.@285
 *   vence   Atrasou,@310 a@325 carteirinha@329 vence@350 e@361 o@365 desconto@370 no@386 ingresso@392 pausa.@408
 *   volta   Pagou@432 no@444 Pix,@452 a@460 carteirinha@466 e@489 o@494 desconto@499 voltam@517 na@531 hora.@538
 *   sistema Quem@562 cobra@571 é@580 o@584 sistema.@588 | A@609 diretoria@614 continua@630 parceira@646 do@661 sócio.@667
 *   cta     Cadastre@693 … temporada.@743 | Você@768 … ar.@830
 * Quando o take chegar: refazer ESTA tabela e a `legenda.json` do take (nada acelerado); a composição só lê daqui.
 */
export const FPS = 30;

export const PLANO = {
  gancho: 0,
  /** Z para dentro da placa cinza, na pausa antes de "Cobrar" (132) */
  dor: 128,
  /** o campo vazio vira o vidro do celular, na pausa antes de "O lembrete" (232) */
  lembrete: 226,
  /** a página sobe: a carteirinha, na pausa antes de "Atrasou" (310) */
  vence: 304,
  /** o respiro de 0,4 s: o aviso parado */
  respiro: 418,
  /** corte seco (o único), antes de "Pagou" (432) */
  volta: 430,
  /** o celular recua, depois de "hora." */
  sistema: 552,
  /** o celular vira a placa reacesa, na pausa antes de "A diretoria" (609) */
  parceira: 600,
  /** assinatura A, na pausa antes de "Cadastre" (693) */
  assinatura: 684,
  fim: 867,
} as const;

export const DURACAO = PLANO.fim;

export const MOMENTO = {
  /** a placa apaga de dentro em "atrasou" (14) */
  apaga: 12,
  /** o rascunho NA PLACA: digita durante "Cobrar parceiro", segura inteiro ~0,6 s, apaga em "pior" (170) */
  digitaDe: 130,
  digitaAte: 156,
  apagaDe: 178,
  apagaAte: 200,
  /** a placa vazia vira o vidro do celular */
  morphDe: 206,
  morphAte: 226,
  /** o e-mail: a câmera desce até "Vencimento 19/12/2026" enquanto a frase diz "vai sozinho" */
  emailDe: 244,
  emailAte: 300,
  /** o carimbo VENCIDA bate em "vence" (350): entra grande e assenta; a cor cai por baixo JUNTO com a batida */
  carimboDe: 346,
  carimboAte: 354,
  /** a página sobe para a compra em "no ingresso" (386): a carteirinha vencida fica ~1 s inteira na tela */
  compraVenceDe: 382,
  compraVenceAte: 394,
  /** a câmera entra no aviso "Sua associação não está em dia" (macro, sem moldura) até "pausa." (408) e segura */
  avisoVenceDe: 394,
  avisoVenceAte: 410,
  /** toque em "Pagar no Pix" em "Pagou" (432): a bolinha chega em 431, afunda em 440 e some em 448, antes de a página andar (mesa r3) */
  toquePix: 440,
  /** o Pix (QR) sobe e o QR fica PARADO ≥ 0,5 s (mesa r3: 0,27 s não se lia) */
  pixDe: 447,
  pixAte: 453,
  /**
   * o QR vira LUZ, sem branquear o quadro: um brilho azul nasce no QR (467–471) e a luz abre NA FORMA DA PLACA a
   * carteirinha (471–485). O carimbo VENCIDA descola no instante em que o fio de luz passa por ele (a luz CAUSA a
   * mudança, mesa r3); a cor e o ATIVO voltam no fim da abertura
   */
  claraoDe: 467,
  revelaDe: 473,
  claraoAte: 482,
  /** o carimbo leva tantos quadros para descolar e sumir, a partir da passagem do fio de luz */
  carimboSai: 10,
  corVoltaDe: 481,
  corVoltaAte: 493,
  /** a carteirinha ATIVA fica ≥ 0,9 s inteira na tela (mesa r3: 0,67 s); a página sobe para a compra em "voltam" (517) */
  compraVoltaDe: 521,
  compraVoltaAte: 529,
  /** a câmera entra no aviso "Preço de sócio liberado" e segura até o recuo */
  avisoVoltaDe: 529,
  avisoVoltaAte: 540,
  /**
   * o celular recua até o tamanho da placa; a tela vira o AZUL da placa (mesa r2: o cinza sob "sistema." lia "desligou");
   * o vidro vira a placa (largura, altura e canto) e o mundo entra por baixo; a placa reacende com mais luz que as vizinhas
   */
  recuoDe: 560,
  telaApagaDe: 586,
  telaApagaAte: 596,
  viraPlaca: 600,
  reacende: 606,
  /** a onda nasce da placa reacesa em "continua" (630) e corre em anel; a câmera segura perto até "parceira" (646) e só então abre */
  ondaDe: 626,
  ondaEspalha: 420,
  abreDe: 644,
} as const;
