import {staticFile} from 'remotion';
import {FPS_SOCIOS, PLANO, PRODUTO} from './tempos';

/**
 * Telas REAIS do fluxo de sócio (H7), gravadas do produto (torcida fictícia Guarda Violeta). Arquivos, instantes e
 * regiões: `public/socios/telas/LEIA.md` (todos medidos nos .webm finais). Coordenadas em px da captura 3× (1170×2532).
 *
 * Regra de fonte (`somos-celular-e-telas` §3–4): a FLUIDA só enquanto a interface se mexe (rolagem); parada, a NÍTIDA
 * ou o PRINT. Os prints foram conferidos contra a gravação no mesmo estado (diferença média de luma ≤ 3,7 em 0–255) e
 * os PNG de região contra o print inteiro reduzido (≤ 1,6): trocar de fonte num quadro parado não pula.
 *
 * Trechos PROIBIDOS (LEIA.md): adesão 0–5,6 s; carteirinha fluida 0–2,7 s; ingresso 0–5,5 s e 19,0–20,4 s ("Titulares");
 * diretoria 0–7,1 s (login, "Pagar.me em modo de teste"); nítidas 0–0,6 s. Nenhum trecho abaixo toca neles.
 */
const T = (arquivo: string) => staticFile(`socios/telas/${arquivo}`);

export type Regiao = {x: number; y: number; w: number; h: number};

/** Camada de um macro: um PNG que cobre `regiao` da captura 3× (o PNG de região a 4× ou 6× por cima do print 3×). */
export type Camada = {src: string; regiao: Regiao; larguraReal: number; alturaReal: number};

const TELA_INTEIRA: Regiao = {x: 0, y: 0, w: 1170, h: 2532};
const inteira = (arquivo: string): Camada => ({src: T(arquivo), regiao: TELA_INTEIRA, larguraReal: 1170, alturaReal: 2532});

/** Um pedaço de tela no celular 3D: a partir do quadro global `de`, uma gravação (em `rec` s dela) ou um print. */
export type TrechoCelular = {de: number; tipo: 'video'; arquivo: string; rec: number} | {de: number; tipo: 'imagem'; arquivo: string};

/** segundo da gravação que está na tela no quadro global `quadro`, dado que `recNoQuadro` s cai no quadro `ancora` */
const recEm = (quadro: number, recNoQuadro: number, ancora: number) => recNoQuadro + (quadro - ancora) / FPS_SOCIOS;
/** quadro global em que o segundo `rec` da gravação aparece */
const quadroDe = (rec: number, recNoQuadro: number, ancora: number) => Math.round(ancora + (rec - recNoQuadro) * FPS_SOCIOS);

// ---------------------------------------------------------------- plano 3: socio-planos (sem login)
/** toque em "Quero este plano" medido no marcas.json: 9,68 s, caixa x123 y1307 w924 h156 (tela já rolada) */
export const TOQUE_PLANO = {rec: 9.68, x: 123 + 924 / 2, y: 1307 + 156 / 2};
const recP3 = recEm(PLANO.p3, TOQUE_PLANO.rec, PRODUTO.toque3); // ≈ 4,41 s: a seção de planos já na tela (4,20 s)
export const TRECHOS_PLANO3: TrechoCelular[] = [
  // parada (seção "Faça parte de verdade" + Sócio Mensal): nítida, mesmo instante
  {de: PLANO.p3, tipo: 'video', arquivo: T('socio-planos-nitida.webm'), rec: recP3},
  // rolagem suave 6,37–7,60 s (fluida): entra 2 quadros antes, ainda parada
  {de: quadroDe(6.3, recP3, PLANO.p3), tipo: 'video', arquivo: T('socio-planos.webm'), rec: 6.3},
  // planos parados até o toque: o print `planos-mensal.png` (= nítida 7,67–9,90 s)
  {de: quadroDe(7.75, recP3, PLANO.p3), tipo: 'imagem', arquivo: T('planos-mensal.png')},
];

// ---------------------------------------------------------------- plano 4: socio-adesao-cartao, tela de sucesso
/** "Agora você é sócio!" + "A mensalidade será cobrada automaticamente no cartão.": parada de 22,77 a 27,20 s */
export const CAMADAS_PLANO4: Camada[] = [
  inteira('adesao-sucesso.png'),
  {src: T('adesao-sucesso-bloco-4x.png'), regiao: {x: 0, y: 3, w: 1170, h: 1200}, larguraReal: 1560, alturaReal: 1600},
  {src: T('adesao-sucesso-frase-6x.png'), regiao: {x: 6, y: 573, w: 1158, h: 300}, larguraReal: 2316, alturaReal: 600},
];

// ---------------------------------------------------------------- plano 5: socio-carteirinha, "Você está em dia"
export const CAMADAS_PLANO5: Camada[] = [
  inteira('carteirinha-em-dia.png'),
  {src: T('carteirinha-em-dia-6x.png'), regiao: {x: 69, y: 858, w: 1032, h: 272}, larguraReal: 2064, alturaReal: 543},
];

// ---------------------------------------------------------------- plano 6: socio-ingresso (logado como sócio)
/**
 * Começa no passo 1 da compra já na tela (nítida 12,73 s): "SOU SÓCIO R$ 120,00 / PÚBLICO R$ 150,00" e "Preço de sócio
 * liberado". A página rola 14,37–15,10 s (fluida) e para no estado do print `ingresso-preco-de-socio.png`.
 * O plano acaba antes de 19,0 s ("Titulares" mostra o e-mail .test).
 */
const recP6 = 12.85;
export const TRECHOS_PLANO6: TrechoCelular[] = [
  {de: PLANO.p6, tipo: 'video', arquivo: T('socio-ingresso-nitida.webm'), rec: recP6},
  {de: quadroDe(14.3, recP6, PLANO.p6), tipo: 'video', arquivo: T('socio-ingresso.webm'), rec: 14.3},
  {de: quadroDe(15.25, recP6, PLANO.p6), tipo: 'imagem', arquivo: T('ingresso-preco-de-socio.png')},
];
export const REC_FIM_PLANO6 = recEm(PLANO.p7, recP6, PLANO.p6); // tem que ficar < 19,0
/** o aviso "Preço de sócio liberado" depois da rolagem (região do PNG 6×): alvo do Z */
export const AVISO_LIBERADO = {x: 81 + 1008 / 2, y: 667 + 342 / 2};

// ---------------------------------------------------------------- plano 7: o aviso, macro
export const CAMADAS_PLANO7: Camada[] = [
  inteira('ingresso-preco-de-socio.png'),
  {src: T('ingresso-preco-de-socio-liberado-6x.png'), regiao: {x: 81, y: 667, w: 1008, h: 342}, larguraReal: 2016, alturaReal: 684},
];

// ---------------------------------------------------------------- plano 8: diretoria-caixa, card do caixa
/** só o card (região já sem o cabeçalho com "Fatura"): print 6× da região x18 y599 w579 h482 (estado 8,53–12,33 s) */
export const CAMADAS_PLANO8: Camada[] = [
  inteira('visao-geral-caixa.png'), // contexto desfocado (MacroTela.contexto); o card 6× por cima
  {src: T('card-caixa-6x.png'), regiao: {x: 18, y: 599, w: 579, h: 482}, larguraReal: 1158, alturaReal: 963},
];
