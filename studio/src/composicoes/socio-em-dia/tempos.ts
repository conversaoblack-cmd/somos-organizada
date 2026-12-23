/**
 * Tempos da "Sócio em dia" (30 fps) NO TEMPO DA VOZ (V1): take 1 do Lucas Z, sem acelerar nem esticar fala; só quatro silêncios
 * cresceram (`audio/montar-voz-em-dia.py`: +6 antes de "Atrasou", +11 antes de "Pagou", +12 depois de "Pix,", +16 depois de
 * "sistema.", +22 depois de "sócio."). Palavra@quadro (o script imprime esta tabela; a `legenda.json` sai dele):
 *   gancho  Sócio@1 atrasou@15 a@24 mensalidade.@27–45 | Quem@64 da@68 sua@73 diretoria@79 vai@93 cobrar?@98–110
 *   dor     Cobrar@134 parceiro@149 é@164 o@166 pior@170 trabalho@184 da@189 diretoria.@195–211
 *   lembrete O@226 lembrete@229 vai@243 sozinho@247 pro@259 sócio.@266–275
 *   vence   Atrasou,@299 a@321 carteirinha@325 vence@342 e@355 o@357 desconto@362 no@372 ingresso@376 pausa.@390–401
 *   volta   Pagou@426 no@436 Pix,@442–452 a@475 carteirinha@480 e@496 o@497 desconto@502 voltam@515 na@523 hora.@530–535
 *   sistema Quem@555 cobra@565 é@574 o@576 sistema.@585–594 | A@624 diretoria@630 continua@652 parceira@662 do@673 sócio.@681–688
 *   cta     Cadastre@707 sua@724 torcida@731 antes@749 da@754 temporada.@764–775 | Você@789 só@796 paga@802 quando@813 estiver@822 no@830 ar.@836–840
 */
export const FPS = 30;

export const PLANO = {
  gancho: 0,
  /** a câmera chegou na placa cinza (pausa 110–134) */
  dor: 128,
  /** a placa VIRA e o verso é o celular (a virada da marca): de perfil neste quadro, na pausa 211–226 */
  lembrete: 211,
  /** a página sobe: a carteirinha, na pausa antes de "Atrasou" (299) */
  vence: 287,
  /** corte seco (o único), na pausa antes de "Pagou" (426) */
  volta: 419,
  /** o celular recua em "é o sistema" */
  sistema: 577,
  /** o celular VIRA e o verso é a placa: de perfil neste quadro, no silêncio depois de "sistema." (594–624) */
  parceira: 606,
  /** assinatura A, na pausa antes de "Cadastre" (721) */
  assinatura: 699,
  fim: 899,
} as const;

export const DURACAO = PLANO.fim;

export const MOMENTO = {
  /** a placa falha e apaga em "atrasou" (15) */
  apaga: 14,
  /** o rascunho NA PLACA: digita em "Cobrar parceiro", segura inteiro, apaga tudo depois de "pior" (170) */
  digitaDe: 119,
  apagaDe: 182,
  apagaAte: 198,
  /** a virada da placa para o celular: metade antes de `lembrete`, metade depois */
  viraDe: 202,
  viraAte: 224,
  /** o e-mail: a câmera entra no título e na data enquanto a frase diz "vai sozinho" */
  emailDe: 236,
  emailAte: 282,
  /** a página sobe do e-mail para a carteirinha */
  venceAte: 299,
  /** o carimbo BATE em "vence" (342): cai em 6 quadros, o aparelho dá o tranco e a cor escorre a partir da batida */
  carimboDe: 337,
  carimboBate: 343,
  corCaiAte: 354,
  /** a compra sobe em "o desconto" (357–362) */
  compraVenceDe: 363,
  compraVenceAte: 375,
  avisoVenceDe: 374,
  /** toque em "Pagar no Pix": o dedo chega em "Pagou" (426), pressiona em "no" (436) */
  dedoChega: 423,
  toquePix: 437,
  /** o Pix sobe em "Pix" (442) e o QR fica parado 0,5 s */
  pixDe: 441,
  pixAte: 453,
  /** o QR vira LUZ e abre, na forma da placa, a carteirinha ainda VENCIDA, em "a carteirinha" (475–480) */
  claraoDe: 470,
  revelaDe: 474,
  claraoAte: 486,
  /** uma faixa de luz sobe pela carteirinha: atrás dela já está ATIVO; o carimbo descola quando ela passa. "voltam" = 515 */
  varreDe: 494,
  varreAte: 513,
  /** o carimbo descola ANTES de a luz chegar ao selo: VENCIDA e ATIVO nunca aparecem juntos (mesa r6) */
  descolaDe: 490,
  /** o selo vira ATIVO aqui (a luz passa por ele); o som do encaixe toca junto. Mudou `varreDe`/`varreAte`: confira o quadro */
  ativoDe: 503,
  /** a compra sobe em "na hora." (523–542): a prova do desconto chega com a fala; ATIVO limpo fica ~0,7 s */
  compraVoltaDe: 530,
  compraVoltaAte: 542,
  avisoVoltaDe: 541,
  /** o celular recua e vira; a placa abre de frente e reacende */
  recuoDe: 575,
  viraPlacaDe: 594,
  viraPlacaAte: 621,
  reacende: 608,
  /** a onda nasce da placa reacesa em "continua" (652) */
  ondaDe: 655,
  abreDe: 631,
  /** fechamento: em "no ar." a arquibancada acende de novo, em onda, atrás do texto */
  noArDe: 849,
} as const;
