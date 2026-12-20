/**
 * Tempos da peça "Sócios" (30 fps) NO TEMPO DA VOZ (V1): take 2 (Lucas Z, Speed 1,11, 20/12/2026) inteiro, sem corte de
 * silêncio, `public/audio/socios/voz.wav`, 1018 quadros (33,9 s). Fontes: `audio/socios/tempos.json` (início e fim de cada
 * fala), `audio/socios/falas.json` (palavras) e as pausas medidas no take (energia por quadro < −39 dB):
 *   58–69 · 106–120 · 194–200 · 220–240 · 286–290 · 303–319 · 355–375 · 465–469 · 501–516 · 571–589 · 631–633 ·
 *   711–732 · 760–764 · 793–810 · 853–873 · 916–928 · 979–1018.
 * Regra: cada plano começa na fala dele e todo corte cai numa pausa da voz ou na fronteira entre duas palavras, nunca no
 * meio de uma. Refazer a voz = refazer ESTA tabela (e a `legenda.json` pelo `audio/narrar.mjs`); a composição só lê daqui.
 */
export const FPS_SOCIOS = 30;

/** Início de cada plano (quadro global). Âncora na voz ao lado. */
export const PLANO = {
  p1: 0, // "Quantos torcedores a sua torcida tem?" (3–57)
  p2: 69, // "E quantos são sócios?" (70–105): a 2ª pergunta
  /** assinatura A (1ª): começa na pausa 106–120; o celular está no verso quando a voz diz "Agora" (121) */
  p3: 112,
  /** Z para dentro da tela: o corte cai na pausa 220–240, antes de "A mensalidade" (241) */
  p4: 239,
  /** corte seco ↑ na vírgula de "sozinha," (286–290), antes de "todo mês. Sem ninguém correr atrás." */
  p5: 289,
  /** corte seco ↑ na pausa 355–375, antes de "E o sócio paga…" (376) */
  p6: 375,
  /** Z para dentro na pausa "celular." | "Acabou" (501–516) */
  p7: 515,
  /** corte seco ↑ na pausa 571–589, antes de "E cada pagamento" (590) */
  p8: 588,
  /** dentro do plano: o painel escurece na pausa depois de "deixa" (631–633); o número sobe em "oito" (637) */
  p9: 630,
  /** corte seco ↑ na pausa 711–732, antes de "O que era custo" (733) */
  p10: 724,
  /** a arquibancada toda acesa: "agora é receita" (765–792); a 2ª assinatura vem na pausa 793–810 */
  p11: 774,
  /** fechamento: "Somos Organizada." (811–852) · "Cadastre sua torcida:" (874–915) · "você só paga…" (929–978) */
  p12: 810,
  fim: 1018,
} as const;

export const DURACAO_SOCIOS = PLANO.fim;

/** Momentos dentro dos planos de capítulo (quadro global). */
export const MOMENTO = {
  /** ~3% das placas acendem em azul, uma a uma, de "são sócios?" até a pausa (as placas são a resposta) */
  sociosAcendemDe: 86,
  /** os sócios da frente acendem a ~35% em "torcedores" (11) */
  sociosPrevia: 14,
  sociosAcendemAte: 106,
  /** 1ª assinatura A */
  assinatura1: PLANO.p3,
  /** "8 A 10%" sobe na palavra "oito" (fala "de" 634 → "oito" ≈ 637, medido no voz.wav), 2 quadros antes */
  numeroEntra: 635,
  /**
   * "no caixa da torcida" (voz: "no" 674, medido no voz.wav): o número sobe e "NO CAIXA / DA TORCIDA" entra embaixo,
   * na mesma tipografia (uma frase só, H1; a legenda continua oculta), 1 quadro antes. Sem isso o plano ficava 4,6 s no
   * mesmo quadro (B7) e quem assiste sem som não lia de quem é o dinheiro.
   */
  legendaVolta: 673,
  /** o número sobe e sai (corte seco ↑ para a onda) */
  numeroSai: PLANO.p10 - 6,
  /** onda amarela, de baixo para cima, durante "O que era custo" */
  ondaAmarelaDe: PLANO.p10 + 2,
  /** espalhamento da onda (quadros entre a 1ª e a última fileira) e da virada para o bandeirão */
  ondaEspalha: 26,
  bandeiraoEspalha: 24,
  /** as placas viram o bandeirão: arquibancada toda acesa */
  tudoAcesoDe: PLANO.p11 - 14,
  /**
   * 2ª (e última) assinatura A, na pausa depois de "receita" (793–810): as costas são as cores do logo; o nome entra
   * durante "Somos Organizada" (811–852).
   */
  assinatura2: PLANO.p11 + 20,
  /** "CADASTRE SUA TORCIDA" entra com "Cadastre" (874 no voz.wav) */
  ctaEntra: 872,
  /** a garantia escrita, com a voz: "Você só paga" (929) e "quando estiver no ar" (947), 2 quadros antes */
  garantiaEntra: 927,
  garantia2Entra: 945,
  /** "LINK NA BIO" com "estiver no ar": fica 2,6 s até o fim */
  linkEntra: 940,
} as const;

/**
 * Planos de produto (3 a 8): todo instante é quadro global, ancorado na voz. As gravações e as regiões estão em
 * `telas.ts`; aqui só o QUANDO.
 */
export const PRODUTO = {
  /** plano 3: o celular sobe no verso das placas e assenta */
  celularSobeAte: PLANO.p3 + 24,
  /** empurrão até o botão a partir de "pelo celular" (174) */
  empurra3De: 172,
  /** a bolinha do dedo pousa no botão em "lugar" (214) e espera o toque */
  dedoChega: 204,
  /** o toque em "Quero este plano" cai na pausa depois de "lugar." (220–240); a gravação é posta para casar com ele */
  toque3: 228,
  /** Z para dentro da tela, acelerando até o corte (o dedo atravessa o corte) */
  zoom3De: 229,
  /** plano 4: já dentro, desacelerando até o parágrafo inteiro e segura (0,33 s: mais tempo de leitura parado, mesa r1) */
  zoom4Ate: PLANO.p4 + 10,
  /** plano 5: a frente da carteirinha fica ~1 s ("todo mês") e a página rola até "Você está em dia" no fim da pausa (316–326), antes de "ninguém" (325) */
  rola5De: 316,
  rola5: 8,
  /** r9: toque em "Ver minha carteirinha" na vírgula de "sozinha," (286–290); a carteirinha abre em p5 */
  toque4: 286,
  /** r9: toque no próximo evento ("Caravana para a Final") na pausa 355–375; Z até o corte em p6 */
  toque5: 364,
  /** r9: a câmera desce até o resumo da compra na pausa 571–589 (o "R$ 12,00" vira o caminho do dinheiro) */
  resumoDe: 566,
  /** plano 6: o celular girado chega subindo; o giro anda 3° num sentido só e para antes da rolagem da página */
  giro6Ate: PLANO.p6 + 40,
  /** Z para dentro, acelerando até o corte, no aviso "Preço de sócio liberado" */
  zoom6De: PLANO.p7 - 12,
  /** plano 7: já dentro, desacelerando, e segura parado */
  zoom7Ate: PLANO.p7 + 12,
  /** plano 9: o painel escurece e o valor sobe enquanto o "8 A 10%" chega */
  escurece9Ate: PLANO.p9 + 10,
  /** corte seco ↑: o plano que sai sobe nos últimos `saida` quadros; o que entra chega subindo em `entrada` */
  saida: 4,
  entrada: 8,
} as const;

/**
 * Legenda: palavras da `legenda.json` (gerada pelo `audio/narrar.mjs`; não editar à mão), com o destaque amarelo da
 * copy (`**…**` do `narracao.json`) e as quebras de página abaixo (1 a 3 palavras, sem separar "preço de sócio").
 * `quebraDepois`: índice da palavra (contando só palavras, sem a pontuação solta) depois da qual a página quebra.
 */
export const QUEBRAS_LEGENDA: Record<string, number[]> = {
  gancho: [1, 5], // Quantos torcedores / a sua torcida tem? / E quantos são / sócios?
  virada: [0, 2, 4, 6], // Agora, / qualquer torcedor / vira sócio / pelo celular, / de qualquer lugar.
  adimplencia: [1, 4, 6, 8], // A mensalidade / se cobra sozinha, / todo mês. / Sem ninguém / correr atrás. (r7: cada página numa linha só; com a tela inteira atrás, 2 linhas cobriam "Sócio Mensal")
  beneficios: [3, 6, 11, 14, 16], // E o sócio paga / preço de sócio / em todo evento / e caravana, / direto no celular. / Acabou a lista / de CPF.
  ganho: [], // E cada pagamento / deixa (o resto fica com o "8 A 10%": legenda some)
  'virada-do-custo': [1, 3], // O que / era custo, / agora é receita.
  fechamento: [5, 7], // (Cadastre sua torcida: escrito na tela) Você só paga / quando estiver / no ar.
};

/** Falas cuja legenda NÃO aparece (a tela já escreve a frase em tipo grande; H1: frase de impacto e legenda nunca juntas). */
export const LEGENDA_OCULTA = {
  /** palavras do "ganho" a partir desta (o "8 A 10%" está na tela) */
  ganhoAPartirDe: 4,
  /**
   * palavras do "fechamento" antes desta: TODAS (mesa r2: a garantia só existia na voz e na legenda; agora "Cadastre sua
   * torcida" e "Você só paga quando estiver no ar" estão escritos no fechamento, em tipo grande)
   */
  fechamentoAte: 99,
} as const;
