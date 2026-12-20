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

/** Um pedaço de tela no celular 3D: a partir do quadro global `de`, uma gravação (em `rec` s dela) ou um print. */
export type TrechoCelular = {de: number; tipo: 'video'; arquivo: string; rec: number; velocidade?: number} | {de: number; tipo: 'imagem'; arquivo: string};

/** segundo da gravação que está na tela no quadro global `quadro`, dado que `recNoQuadro` s cai no quadro `ancora` */
const recEm = (quadro: number, recNoQuadro: number, ancora: number) => recNoQuadro + (quadro - ancora) / FPS_SOCIOS;
/** quadro global em que o segundo `rec` da gravação aparece */
const quadroDe = (rec: number, recNoQuadro: number, ancora: number) => Math.round(ancora + (rec - recNoQuadro) * FPS_SOCIOS);

// ---------------------------------------------------------------- plano 3: socio-planos (sem login)
/** toque em "Quero este plano" medido no marcas.json: 9,68 s, caixa x123 y1307 w924 h156 (tela já rolada) */
export const TOQUE_PLANO = {rec: 9.68, x: 123 + 924 / 2, y: 1307 + 156 / 2};
const recP3 = recEm(PLANO.p3, TOQUE_PLANO.rec, PRODUTO.toque3); // ≈ 4,41 s: a seção de planos já na tela (4,20 s)
/**
 * Mesa r1: a página rolava durante "Agora, qualquer torcedor" e a legenda caía em cima de "Sócio Mensal" e do botão.
 * Agora o plano inteiro é a página já rolada (o print `planos-mensal.png` = nítida 7,67–9,90 s, a mesma tela do toque):
 * a legenda cai no vão entre o card do Sócio Mensal e o do Sócio Anual. O movimento fica com a câmera (empurrão até o
 * botão). Os trechos antigos (nítida 4,41 s → rolagem 6,37–7,60 s) estão no histórico do Git.
 */
export const TRECHOS_PLANO3: TrechoCelular[] = [{de: PLANO.p3, tipo: 'imagem', arquivo: T('planos-mensal.png')}];
void recP3;
void quadroDe;

// ---------------------------------------------------------------- plano 4: socio-adesao-cartao, tela de sucesso
/**
 * Mesa r3 / dono (20/12): nada de janela nítida sobre a tela desfocada ("uma caixa para mostrar só um quadradinho"). Do
 * plano 4 ao 8 a TELA INTEIRA fica no celular, nítida, e a câmera chega perto do trecho que importa.
 * "Agora você é sócio!" + "A mensalidade será cobrada automaticamente no cartão." (`adesao-sucesso.png` = parada 22,77–27,20 s).
 */
export const TRECHOS_PLANO4: TrechoCelular[] = [{de: PLANO.p4, tipo: 'imagem', arquivo: T('adesao-sucesso.png')}];

// ---------------------------------------------------------------- plano 5: socio-carteirinha
/**
 * A frente da carteirinha (`carteirinha.png`, parada 2,73–11,37 s) → a ROLAGEM REAL da página (fluida 11,40–12,57 s,
 * 3,5× mais rápida: 10 quadros) → "Você está em dia" (`carteirinha-em-dia.png`, parada 12,57–16,90 s). Os prints foram
 * conferidos contra a gravação no mesmo estado: as trocas não pulam.
 */
export const VELOCIDADE_ROLAGEM5 = 3.5;
export const TRECHOS_PLANO5: TrechoCelular[] = [
  {de: PLANO.p5, tipo: 'imagem', arquivo: T('carteirinha.png')},
  {de: PRODUTO.rola5De, tipo: 'video', arquivo: T('socio-carteirinha.webm'), rec: 11.4, velocidade: VELOCIDADE_ROLAGEM5},
  {de: PRODUTO.rola5De + PRODUTO.rola5, tipo: 'imagem', arquivo: T('carteirinha-em-dia.png')},
];

// ---------------------------------------------------------------- plano 6: socio-ingresso (logado como sócio)
/**
 * Começa no passo 1 da compra já na tela (nítida 12,73 s): "SOU SÓCIO R$ 120,00 / PÚBLICO R$ 150,00" e "Preço de sócio
 * liberado". A página rola 14,37–15,10 s (fluida) e para no estado do print `ingresso-preco-de-socio.png`.
 * O plano acaba antes de 19,0 s ("Titulares" mostra o e-mail .test).
 */
const recP6 = 12.85;
/**
 * Mesa r1: a legenda cobria "SOU SÓCIO R$ 120,00" justo em "preço de sócio". Agora o plano inteiro é a página já rolada
 * (`ingresso-preco-de-socio.png`, nítida 15,20–18,97 s) e o celular desce (P6), para a legenda cair em "Quantidade"
 * (não essencial) e os preços e o aviso ficarem acima dela. Sem rolagem: o movimento é o giro e o dolly da câmera.
 */
export const TRECHOS_PLANO6: TrechoCelular[] = [{de: PLANO.p6, tipo: 'imagem', arquivo: T('ingresso-preco-de-socio.png')}];
export const REC_FIM_PLANO6 = recEm(PLANO.p7, recP6, PLANO.p6); // tem que ficar < 19,0
/** o aviso "Preço de sócio liberado" depois da rolagem (região do PNG 6×): alvo do Z */
export const AVISO_LIBERADO = {x: 81 + 1008 / 2, y: 667 + 342 / 2};

// ---------------------------------------------------------------- plano 7: o aviso, a mesma tela do plano 6, de frente e perto
export const TRECHOS_PLANO7: TrechoCelular[] = [{de: PLANO.p7, tipo: 'imagem', arquivo: T('ingresso-preco-de-socio.png')}];

// ---------------------------------------------------------------- plano 8: diretoria-caixa, visão geral (estado 8,53–12,33 s)
export const TRECHOS_PLANO8: TrechoCelular[] = [{de: PLANO.p8, tipo: 'imagem', arquivo: T('visao-geral-caixa.png')}];
