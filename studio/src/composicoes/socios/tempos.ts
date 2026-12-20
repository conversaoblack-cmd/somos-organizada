/**
 * Tempos PROVISÓRIOS da peça "Sócios" (30 fps), tirados da tabela de planos de
 * `campanhas/2026-12-20-socios/02-direcao-de-arte.md`. A peça ainda não tem voz: quando o take do dono chegar,
 * estes números são refeitos a partir do `tempos.json` (V1: o vídeo cabe na voz, nunca o contrário).
 */
export const FPS_SOCIOS = 30;
const s = (seg: number) => Math.round(seg * FPS_SOCIOS);

/** Início de cada plano (quadro global). */
export const PLANO = {
  p1: 0,
  p2: s(2.2),
  /** assinatura A (1ª): placas viram de 2 → 3 */
  p3: s(4.6),
  p4: s(8.4),
  p5: s(11.2),
  p6: s(13.6),
  p7: s(17.4),
  p8: s(19.6),
  p9: s(21.6),
  p10: s(24.6),
  p11: s(27.4),
  p12: s(31.5),
  fim: s(34.5),
} as const;

export const DURACAO_SOCIOS = PLANO.fim;

/** Momentos dentro dos planos (quadro global). */
export const MOMENTO = {
  /** ~3% das placas acendem em azul, uma a uma, entre estes quadros (na pausa depois de "sócios?") */
  sociosAcendemDe: s(3.0),
  sociosAcendemAte: s(4.3),
  /** 1ª assinatura A */
  assinatura1: PLANO.p3,
  /** "8 A 10%" chega */
  numeroEntra: PLANO.p9 + 3,
  /** o número sobe e sai (corte seco ↑ para a onda) */
  numeroSai: PLANO.p10 - 6,
  /** onda amarela, de baixo para cima */
  ondaAmarelaDe: PLANO.p10 + 4,
  /** as placas que faltam acendem em azul: arquibancada toda acesa */
  tudoAcesoDe: PLANO.p11 - 14,
  /** 2ª (e última) assinatura A: as costas são as cores do logo */
  assinatura2: PLANO.p11 + 34,
  /** "CADASTRE SUA TORCIDA" entra com a voz */
  ctaEntra: s(30.3),
} as const;

/**
 * Falas provisórias, com o texto exato da copy v3 aprovada (`03-copy.md`). `legenda` usa `**palavra**` para o destaque
 * amarelo e ` / ` para quebra manual de página; `legenda: ''` = cena que já escreve a frase em tipo grande (H1).
 * Tempos em segundos: estimativa a ~2,3 palavras/s com as pausas da direção, só para o portão visual.
 */
export type FalaProvisoria = {id: string; de: number; ate: number; legenda: string};

export const FALAS: FalaProvisoria[] = [
  {id: 'gancho-1', de: 0.1, ate: 1.95, legenda: 'Quantos **torcedores** / a sua torcida / tem?'},
  {id: 'gancho-2', de: 2.45, ate: 3.45, legenda: 'E quantos são / **sócios?**'},
  {id: 'promessa', de: 4.95, ate: 8.15, legenda: 'Agora qualquer torcedor / vira **sócio** / pelo celular / de qualquer lugar'},
  {id: 'adimplencia-1', de: 8.55, ate: 10.85, legenda: 'A mensalidade / se cobra **sozinha** / todo mês'},
  {id: 'adimplencia-2', de: 11.3, ate: 12.9, legenda: 'Sem ninguém / correr atrás'},
  {id: 'beneficio-1', de: 13.75, ate: 17.15, legenda: 'E o sócio paga / **preço de sócio** / em todo evento / e caravana / direto no celular'},
  {id: 'beneficio-2', de: 17.6, ate: 19.35, legenda: 'Acabou a lista / de **CPF**'},
  {id: 'oferta-1', de: 19.75, ate: 21.45, legenda: 'E cada pagamento / deixa'},
  // plano 9: o "8 A 10%" é a frase de impacto; a legenda some (direção de arte, "Tipografia de cena")
  {id: 'oferta-2', de: 21.7, ate: 24.2, legenda: ''},
  {id: 'virada', de: 24.85, ate: 26.95, legenda: 'O que era custo / agora é **receita**'},
  // fechamento: o logo e a linha de ação já escrevem o que a voz diz
  {id: 'marca', de: 28.9, ate: 29.9, legenda: ''},
  {id: 'cta', de: 30.3, ate: 31.35, legenda: ''},
  {id: 'garantia', de: 31.7, ate: 33.45, legenda: 'Você só paga / quando estiver / no ar'},
];
