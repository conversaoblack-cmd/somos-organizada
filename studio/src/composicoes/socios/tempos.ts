/**
 * Tempos da peça "Sócios" (30 fps) NO TEMPO DA VOZ (V1): take "Lucas Z" editado, `public/audio/socios/voz.wav`,
 * 1309 quadros. Fontes: `audio/socios/tempos.json` (início e fim de cada fala), `audio/socios/falas.json` (palavras) e
 * os silêncios medidos no próprio `voz.wav` (`ffmpeg -af silencedetect=n=-38dB:d=0.12`, em quadros):
 *   70–75 · 83–99 · 150–171 · 262–278 · 310–335 · 484–514 · 733–760 · 814–833 · 967–979 · 1064–1091 · 1129–1139 ·
 *   1189–1199 · 1256–1309.
 * Regra: cada plano começa na fala dele e todo corte cai numa pausa da voz ou na fronteira entre duas palavras, nunca no
 * meio de uma. Refazer a voz = refazer ESTA tabela (e a `legenda.json` pelo `audio/narrar.mjs`); a composição só lê daqui.
 */
export const FPS_SOCIOS = 30;

/** Início de cada plano (quadro global). Âncora na voz ao lado. */
export const PLANO = {
  p1: 0, // "Quantos torcedores a sua torcida tem?" (0–83)
  p2: 97, // "E quantos são sócios?" (99–150): a 2ª pergunta
  /** assinatura A (1ª): começa na pausa 150–171; o celular está no verso quando a voz diz "Agora" (171) */
  p3: 162,
  /** Z para dentro da tela: o corte cai na pausa 310–335, antes de "A mensalidade" (335) */
  p4: 333,
  /** corte seco ↑ na fronteira "mês." | "Sem" (427): "Sem ninguém correr atrás." */
  p5: 426,
  /** corte seco ↑ na pausa 484–514, antes de "E o sócio paga…" (514) */
  p6: 512,
  /** Z para dentro na fronteira "celular." | "Acabou" (679) */
  p7: 678,
  /** corte seco ↑ na pausa 733–760, antes de "E cada pagamento" (760) */
  p8: 758,
  /** dentro do plano: o painel escurece na pausa depois de "deixa" (814–833); o número sobe em "oito" */
  p9: 830,
  /** corte seco ↑ na pausa 967–979, antes de "O que era custo" (979) */
  p10: 968,
  /** a arquibancada toda acesa: "agora é receita" (1017–1058); a 2ª assinatura vem na pausa 1064–1091 */
  p11: 1032,
  /** fechamento: "Somos Organizada." (1091–1129) · "Cadastre sua torcida:" (1139–1189) · "você só paga…" (1199–1267) */
  p12: 1091,
  fim: 1309,
} as const;

export const DURACAO_SOCIOS = PLANO.fim;

/** Momentos dentro dos planos de capítulo (quadro global). */
export const MOMENTO = {
  /** ~3% das placas acendem em azul, uma a uma, de "são sócios?" até a pausa (as placas são a resposta) */
  sociosAcendemDe: 116,
  sociosAcendemAte: 150,
  /** 1ª assinatura A */
  assinatura1: PLANO.p3,
  /** "8 A 10%" sobe na palavra "oito" (fala "de" 833,5 → "oito" ≈ 836,5, medido no voz.wav), 2 quadros antes */
  numeroEntra: 835,
  /**
   * "no caixa da torcida" (voz: "no" 900, medido no voz.wav): o número sobe e "NO CAIXA / DA TORCIDA" entra embaixo,
   * na mesma tipografia (uma frase só, H1; a legenda continua oculta), 1 quadro antes. Sem isso o plano ficava 4,6 s no
   * mesmo quadro (B7) e quem assiste sem som não lia de quem é o dinheiro.
   */
  legendaVolta: 899,
  /** o número sobe e sai (corte seco ↑ para a onda) */
  numeroSai: PLANO.p10 - 6,
  /** onda amarela, de baixo para cima, durante "O que era custo" */
  ondaAmarelaDe: PLANO.p10 + 2,
  /** espalhamento da onda (quadros entre a 1ª e a última fileira) e da virada para o bandeirão */
  ondaEspalha: 40,
  bandeiraoEspalha: 30,
  /** as placas viram o bandeirão: arquibancada toda acesa */
  tudoAcesoDe: PLANO.p11 - 14,
  /**
   * 2ª (e última) assinatura A, na pausa depois de "receita" (a legenda "agora é receita" sai em ~1070): as costas são
   * as cores do logo; o nome entra ~43 quadros depois (1109), durante "Somos Organizada" (1091–1129).
   */
  assinatura2: PLANO.p11 + 34,
  /** "CADASTRE SUA TORCIDA" entra com "Cadastre" (1139 no voz.wav) */
  ctaEntra: 1137,
} as const;

/**
 * Planos de produto (3 a 8): todo instante é quadro global, ancorado na voz. As gravações e as regiões estão em
 * `telas.ts`; aqui só o QUANDO.
 */
export const PRODUTO = {
  /** plano 3: o celular sobe no verso das placas e assenta */
  celularSobeAte: PLANO.p3 + 24,
  /** o toque em "Quero este plano" cai na pausa depois de "lugar." (310–335); a gravação é posta para casar com ele */
  toque3: 320,
  /** Z para dentro da tela, acelerando até o corte (o dedo atravessa o corte) */
  zoom3De: 321,
  /** plano 4: já dentro, desacelerando até "cobrada automaticamente / cartão." e segura (0,55 s para 1,65×) */
  zoom4Ate: PLANO.p4 + 17,
  /** plano 6: o celular girado chega subindo; o giro anda 3° num sentido só e para antes da rolagem da página */
  giro6Ate: PLANO.p6 + 40,
  /** Z para dentro, acelerando até o corte, no aviso "Preço de sócio liberado" */
  zoom6De: PLANO.p7 - 12,
  /** plano 7: já dentro, desacelerando, e segura parado */
  zoom7Ate: PLANO.p7 + 12,
  /** plano 8: o card inteiro; em "pagamento" a câmera vai até o valor (1,25× em 0,3 s) */
  empurra8De: 790,
  empurra8Ate: 799,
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
  adimplencia: [1, 7], // A mensalidade / se cobra sozinha, / todo mês. / Sem ninguém / correr atrás.
  beneficios: [3, 6, 11, 14, 16], // E o sócio paga / preço de sócio / em todo evento / e caravana, / direto no celular. / Acabou a lista / de CPF.
  ganho: [], // E cada pagamento / deixa (o resto fica com o "8 A 10%": legenda some)
  'virada-do-custo': [1, 3], // O que / era custo, / agora é receita.
  fechamento: [5, 7], // (Cadastre sua torcida: escrito na tela) Você só paga / quando estiver / no ar.
};

/** Falas cuja legenda NÃO aparece (a tela já escreve a frase em tipo grande; H1: frase de impacto e legenda nunca juntas). */
export const LEGENDA_OCULTA = {
  /** palavras do "ganho" a partir desta (o "8 A 10%" está na tela) */
  ganhoAPartirDe: 4,
  /** palavras do "fechamento" antes desta ("Cadastre sua torcida" = a linha de ação do fechamento) */
  fechamentoAte: 3,
} as const;
