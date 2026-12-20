import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {CELULAR, CelularMarca, PalcoMarca, projetarNaTela, pxPorUnidade, TELA_ALTURA_PX, TELA_LARGURA_PX, type CameraPalco, type RecortePalco} from '../../biblioteca/CelularMarca';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {
  AVISO_LIBERADO,
  TOQUE_PLANO,
  TRECHOS_PLANO3,
  TRECHOS_PLANO4,
  TRECHOS_PLANO5,
  TRECHOS_PLANO6,
  TRECHOS_PLANO7,
  TRECHOS_PLANO8,
  type TrechoCelular,
} from './telas';
import {PLANO, PRODUTO} from './tempos';

/**
 * PLANOS DE PRODUTO (3 a 8) da peça "Sócios", com as telas REAIS gravadas (H7). Direção: `02-direcao-de-arte.md`
 * (planos e livro de costuras); câmera e nitidez: `somos-celular-e-telas`. Um herói por plano (H1), fundo quieto (H2),
 * texto citado com caixa-alta ≥ 40 px (H3), celular crível ou sem moldura acima de ~2× (H6).
 *
 * Costuras (corrente sempre para cima ou para dentro):
 *   assinatura A → 3 (o celular sobe no verso das placas) · 3 → 4 Z (acelera até o corte no toque, chega desacelerando)
 *   4 → 5 → 6 corte seco ↑ · 6 → 7 Z · 7 → 8 corte seco ↑ · 8 → 9 o painel escurece e o valor sobe (o "8 A 10%" nasce dali).
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const QUADRO = {w: 1080, h: 1920};

/**
 * Fundo quieto das cenas de produto: o preto da marca com a luz AZUL da marca atrás do herói (mesa r1: o roxo da torcida
 * dominava metade da peça e a marca sumia do quadro). Brilho ainda baixo (pico ≈ 30): recorte, não holofote.
 */
const FundoProduto: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: COR.fundo,
      backgroundImage: 'radial-gradient(ellipse 600px 880px at 50% 44%, rgba(46,107,255,0.22) 0%, rgba(46,107,255,0.08) 55%, rgba(46,107,255,0) 100%)',
    }}
  />
);

/**
 * Deriva: o quadro nunca congela (barra B2: nada parado > 0,6 s). Velocidade constante do começo ao fim do plano,
 * somada ao movimento de entrada e saída (sem degrau onde a entrada termina), sempre para cima (a corrente da peça).
 */
const deriva = (f: number, de: number, ate: number, px = 26) => -px * interpolate(f, [de, ate], [0, 1], clamp);

/** Corte seco ↑: quanto o plano está deslocado (px) no quadro `f`, entre `de` e `ate` (entrada subindo, saída subindo). */
function deslocamentoCorte(f: number, de: number, ate: number, {entra = true, sai = true} = {}) {
  let dy = 0;
  if (entra) dy += 150 * (1 - ENTRADA(interpolate(f, [de, de + PRODUTO.entrada], [0, 1], clamp)));
  if (sai) dy -= 130 * SAIDA(interpolate(f, [ate - PRODUTO.saida, ate], [0, 1], clamp));
  return dy;
}

/**
 * O toque do dedo (como a bolinha de toque da gravação de tela do iPhone): branca e translúcida, aparece 3 quadros antes,
 * afunda no toque e some. Tamanho animado por largura/altura reais (nunca `scale`). Sem anel colorido, sem pulso.
 */
const ToqueDedo: React.FC<{x: number; y: number; toque: number; raio?: number; chega?: number}> = ({x, y, toque, raio = 44, chega = 3}) => {
  const f = useCurrentFrame();
  if (f < toque - chega || f > toque + 16) return null;
  // chega com antecedência (mesa r1: o gesto durava 0,63 s e não aparecia em quadro nenhum) e fica pousada até o toque
  const entra = interpolate(f, [toque - chega, toque - chega + 5], [0, 1], clamp);
  const afunda = interpolate(f, [toque, toque + 3, toque + 7], [0, 1, 0.4], clamp);
  const some = interpolate(f, [toque + 8, toque + 16], [1, 0], clamp);
  const r = raio * (1 - 0.16 * afunda);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: 2 * r,
        height: 2 * r,
        borderRadius: '50%',
        backgroundColor: `rgba(241,244,250,${(0.26 + 0.14 * afunda) * entra * some})`,
        border: `2px solid rgba(241,244,250,${0.55 * entra * some})`,
        boxSizing: 'border-box',
      }}
    />
  );
};

/** A tela do celular por trechos (corte seco entre fontes num quadro parado; o vídeo começa em `rec` da gravação). */
const TelaPorTrechos: React.FC<{trechos: TrechoCelular[]; ate: number; posicao: [number, number, number]; rotacao: [number, number, number]; vidro: number}> = ({
  trechos,
  ate,
  posicao,
  rotacao,
  vidro,
}) => (
  <>
    {trechos.map((t, i) => {
      const fim = trechos[i + 1]?.de ?? ate;
      return (
        <Sequence key={`${t.arquivo}-${t.de}`} from={t.de} durationInFrames={fim - t.de} layout="none">
          <CelularMarca
            fonte={t.tipo === 'video' ? {tipo: 'video', src: t.arquivo, trimBefore: Math.round(t.rec * 30), velocidade: t.velocidade} : {tipo: 'imagem', src: t.arquivo}}
            posicao={posicao}
            rotacao={rotacao}
            vidro={vidro}
          />
        </Sequence>
      );
    })}
  </>
);

/** Camadas 2D desenhadas em quadro inteiro, recortadas para o pedaço `recorte` (as placas da assinatura A). */
const Recorte2D: React.FC<{recorte?: RecortePalco; children: React.ReactNode}> = ({recorte, children}) =>
  recorte ? (
    <div style={{position: 'absolute', left: -recorte.x, top: -recorte.y, width: QUADRO.w, height: QUADRO.h}}>{children}</div>
  ) : (
    <>{children}</>
  );

// ======================================================================== PLANO 3: celular frontal
/** O aparelho fica um pouco acima do centro: o botão do plano termina em y ≈ 1035, acima da faixa da legenda. */
const P3 = {y: 0.1, d: 10, dZoom: 6.4};

function cenaPlano3(f: number) {
  const sobe = ENTRADA(interpolate(f, [PLANO.p3, PRODUTO.celularSobeAte], [0, 1], clamp));
  const posicao: [number, number, number] = [0, P3.y - 1.5 * (1 - sobe), 0];
  // Z para dentro, acelerando (SAIDA) até o corte, mirando o botão tocado
  const z = SAIDA(interpolate(f, [PRODUTO.zoom3De, PLANO.p4], [0, 1], clamp));
  const alvoX = (TOQUE_PLANO.x / 1170 - 0.5) * CELULAR.telaL;
  const alvoY = posicao[1] + (0.5 - TOQUE_PLANO.y / 2532) * CELULAR.telaA;
  // empurrão até o botão (mesa r1: o celular ficava 2,5 s esperando o toque): 1,00× → 1,15× e 35% do caminho até o
  // botão entre "pelo celular" e o toque; o Z continua dali sem degrau
  const k = FIRME(interpolate(f, [PRODUTO.empurra3De, PRODUTO.toque3], [0, 1], clamp));
  const perto = 0.35 * k * (1 - z) + z;
  const cx = alvoX * perto;
  const cy = alvoY * perto;
  // dolly lento antes do empurrão (deriva): o aparelho nunca fica congelado
  const d0 = P3.d - 0.2 * interpolate(f, [PLANO.p3, PRODUTO.empurra3De], [0, 1], clamp) - (P3.d - 0.2 - P3.d / 1.15) * k;
  const cam: CameraPalco = {posicao: [cx, cy, d0 + (P3.dZoom - d0) * z], alvo: [cx, cy, 0]};
  return {posicao, cam};
}

export const Plano3: React.FC<{recorte?: RecortePalco}> = ({recorte}) => {
  const f = useCurrentFrame();
  const {posicao, cam} = cenaPlano3(f);
  const toque = projetarNaTela(TOQUE_PLANO, posicao, cam);
  return (
    <AbsoluteFill style={{overflow: 'hidden', width: recorte?.w, height: recorte?.h}}>
      <Recorte2D recorte={recorte}>
        <FundoProduto />
      </Recorte2D>
      <PalcoMarca cam={cam} recorte={recorte}>
        <TelaPorTrechos trechos={TRECHOS_PLANO3} ate={PLANO.p4} posicao={posicao} rotacao={[0, 0, 0]} vidro={0} />
      </PalcoMarca>
      <Recorte2D recorte={recorte}>
          <ToqueDedo x={toque.x} y={toque.y} toque={PRODUTO.toque3} raio={0.09 * toque.S} chega={PRODUTO.toque3 - PRODUTO.dedoChega} />
      </Recorte2D>
    </AbsoluteFill>
  );
};

// ======================================================================== ENQUADRE da tela inteira no celular (planos 4, 5, 7, 8)
/**
 * Dono (20/12, sobre a r6): "tá com blur, tá com uma caixa para mostrar só um quadradinho, sendo que poderia mostrar o
 * print inteiro". Do plano 4 ao 8 o print fica INTEIRO no celular, nítido, sem desfoque e sem janela; a câmera chega
 * perto do trecho que importa (como nos planos 3 e 6).
 *
 * Enquadre = o ponto `ancora` da captura (px 3×) cai no ponto `quadro` (px do quadro 1080×1920) com a captura a `k` px do
 * quadro por px da captura (k 0,57 = o aparelho inteiro; 0,92 = a tela de borda a borda; 1,6 = um card). O aparelho fica
 * quase de frente: o giro é de poucos graus e a projeção do enquadre continua valendo (erro de poucos px).
 */
type Ponto = {x: number; y: number};
type Enquadre = {ancora: Ponto; quadro: Ponto; k: number};
const Z_TELA = CELULAR.corpoP / 2 + 0.004;
const D_REF = 1 / pxPorUnidade(1); // d × S

function cameraDoEnquadre(e: Enquadre, dy = 0): CameraPalco {
  const S = (e.k * TELA_LARGURA_PX) / CELULAR.telaL;
  const Xw = (e.ancora.x / TELA_LARGURA_PX - 0.5) * CELULAR.telaL;
  const Yw = (0.5 - e.ancora.y / TELA_ALTURA_PX) * CELULAR.telaA;
  const cx = Xw - (e.quadro.x - QUADRO.w / 2) / S;
  const cy = Yw - (QUADRO.h / 2 - e.quadro.y - dy) / S;
  return {posicao: [cx, cy, Z_TELA + 1 / (S * D_REF)], alvo: [cx, cy, 0]};
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const misturarEnquadre = (a: Enquadre, b: Enquadre, t: number): Enquadre => ({
  ancora: {x: mix(a.ancora.x, b.ancora.x, t), y: mix(a.ancora.y, b.ancora.y, t)},
  quadro: {x: mix(a.quadro.x, b.quadro.x, t), y: mix(a.quadro.y, b.quadro.y, t)},
  k: mix(a.k, b.k, t),
});

/** O celular quase de frente: o giro anda poucos graus num sentido só (o reflexo corre pela borda, o texto não entorta). */
const giroLeve = (f: number, de: number, ate: number, yawDe = 5, yawAte = 2): [number, number, number] => [
  grau(1.2),
  grau(-mix(yawDe, yawAte, FIRME(interpolate(f, [de, ate], [0, 1], clamp)))),
  0,
];

const TelaInteira: React.FC<{trechos: TrechoCelular[]; ate: number; cam: CameraPalco; rotacao: [number, number, number]; escuro?: number}> = ({
  trechos,
  ate,
  cam,
  rotacao,
  escuro = 0,
}) => (
  <AbsoluteFill>
    <FundoProduto />
    <PalcoMarca cam={cam}>
      <TelaPorTrechos trechos={trechos} ate={ate} posicao={[0, 0, 0]} rotacao={rotacao} vidro={0.04} />
    </PalcoMarca>
    {escuro > 0 ? <AbsoluteFill style={{backgroundColor: COR.fundo, opacity: escuro}} /> : null}
  </AbsoluteFill>
);

// ======================================================================== PLANO 4: "Agora você é sócio!"
/**
 * Chega do Z do plano 3 continuando para dentro, desacelerando: a tela de sucesso inteira, de borda a borda (k 0,80 →
 * 0,84). Escudo y 150–375, título 450–555, parágrafo 615–825, botão 894–1056 da captura; no fim o botão acaba em y ≈ 1060
 * do quadro e a legenda cai no escuro da tela, embaixo dele. Parágrafo com maiúscula ≈ 31 px.
 */
// mesa r3: a k 0,92 o parágrafo saía 46 px da zona de cada lado; a 0,84 ele fica em x 117–963 (maiúscula ≈ 28 px)
const P4_DE: Enquadre = {ancora: {x: 585, y: 600}, quadro: {x: 540, y: 660}, k: 0.74};
const P4_ATE: Enquadre = {ancora: {x: 585, y: 600}, quadro: {x: 540, y: 640}, k: 0.84};

export const Plano4: React.FC = () => {
  const f = useCurrentFrame();
  const t = ENTRADA(interpolate(f, [PLANO.p4, PRODUTO.zoom4Ate + 12], [0, 1], clamp));
  const dy = deslocamentoCorte(f, PLANO.p4, PLANO.p5, {entra: false}) + deriva(f, PLANO.p4, PLANO.p5);
  const cam = cameraDoEnquadre(misturarEnquadre(P4_DE, P4_ATE, t), dy);
  return <TelaInteira trechos={TRECHOS_PLANO4} ate={PLANO.p5} cam={cam} rotacao={giroLeve(f, PLANO.p4, PLANO.p5)} />;
};

// ======================================================================== PLANO 5: a carteirinha, a rolagem real, "Você está em dia"
/**
 * A carteirinha GRANDE (escudo, "GUARDA VIOLETA · SÓCIO OFICIAL", foto e o nome; cartão x 48–1125, y 804–2514 da captura)
 * em "todo mês"; na pausa a página rola de verdade (a gravação) até "Você está em dia" (cartão y 840–1390 depois da
 * rolagem), para "Sem ninguém correr atrás". A câmera fica no mesmo eixo (quem rola é a página) e se aproxima devagar.
 * Âncora y 1115 no quadro 515: o nome e o número acabam acima da legenda. Junto com a rolagem a âncora desce para o
 * quadro 558: a legenda cai no vão entre o card do próximo evento e o do plano (y 1710–1760 da captura rolada).
 */
const P5_DE: Enquadre = {ancora: {x: 585, y: 1115}, quadro: {x: 540, y: 515}, k: 0.86};
const P5_ATE: Enquadre = {ancora: {x: 585, y: 1115}, quadro: {x: 540, y: 515}, k: 0.94};
const P5_DESCE = 43;

export const Plano5: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [PLANO.p5, PLANO.p6], [0, 1], clamp);
  const desce = P5_DESCE * FIRME(interpolate(f, [PRODUTO.rola5De, PRODUTO.rola5De + PRODUTO.rola5 + 6], [0, 1], clamp));
  const dy = deslocamentoCorte(f, PLANO.p5, PLANO.p6) + deriva(f, PLANO.p5, PLANO.p6) + desce;
  const cam = cameraDoEnquadre(misturarEnquadre(P5_DE, P5_ATE, t), dy);
  return <TelaInteira trechos={TRECHOS_PLANO5} ate={PLANO.p6} cam={cam} rotacao={giroLeve(f, PLANO.p5, PLANO.p6)} />;
};

// ======================================================================== PLANO 6: celular girado, compra do ingresso
const P6 = {y: -0.293, d: 8.5, dZoom: 6.6, yawDe: 12, yawAte: 9, pitch: 2};
const grau = (g: number) => (g * Math.PI) / 180;

function cenaPlano6(f: number) {
  const sobe = deslocamentoCorte(f, PLANO.p6, PLANO.p7, {sai: false}) / (3582.7 / P6.d); // px → unidades
  const posicao: [number, number, number] = [0.05, P6.y - sobe, 0];
  const yaw = P6.yawDe + (P6.yawAte - P6.yawDe) * FIRME(interpolate(f, [PLANO.p6, PRODUTO.giro6Ate], [0, 1], clamp));
  const rotacao: [number, number, number] = [grau(P6.pitch), grau(-yaw), 0];
  const z = SAIDA(interpolate(f, [PRODUTO.zoom6De, PLANO.p7], [0, 1], clamp));
  const ax = posicao[0] + (AVISO_LIBERADO.x / 1170 - 0.5) * CELULAR.telaL * Math.cos(grau(yaw));
  const ay = posicao[1] + (0.5 - AVISO_LIBERADO.y / 2532) * CELULAR.telaA;
  const d = P6.d - 0.35 * interpolate(f, [PLANO.p6, PRODUTO.zoom6De], [0, 1], clamp); // dolly lento (deriva)
  const cam: CameraPalco = {posicao: [ax * z, ay * z, d + (P6.dZoom - d) * z], alvo: [ax * z, ay * z, 0]};
  return {posicao, rotacao, cam};
}

export const Plano6: React.FC = () => {
  const f = useCurrentFrame();
  const {posicao, rotacao, cam} = cenaPlano6(f);
  return (
    <AbsoluteFill>
      <FundoProduto />
      <PalcoMarca cam={cam}>
        <TelaPorTrechos trechos={TRECHOS_PLANO6} ate={PLANO.p7} posicao={posicao} rotacao={rotacao} vidro={0.08} />
      </PalcoMarca>
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 7: Z para dentro, "Preço de sócio liberado"
/**
 * A mesma tela do plano 6, de frente e perto: os dois preços (SOU SÓCIO R$ 120,00 / PÚBLICO R$ 150,00, y 411–633 da
 * captura) e o aviso "Preço de sócio liberado" (y 699–975) juntos, de borda a borda. A legenda cai no vão entre
 * "Quantidade" e o resumo (y 1260–1335 → âncora 1297 no quadro 1128). Chega do Z do plano 6 (k ≈ 0,87) desacelerando.
 */
const P7_DE: Enquadre = {ancora: {x: 585, y: 1297}, quadro: {x: 540, y: 1128}, k: 0.87};
const P7_ATE: Enquadre = {ancora: {x: 585, y: 1297}, quadro: {x: 540, y: 1128}, k: 0.98};

export const Plano7: React.FC = () => {
  const f = useCurrentFrame();
  const t = ENTRADA(interpolate(f, [PLANO.p7, PRODUTO.zoom7Ate + 10], [0, 1], clamp));
  const dy = deslocamentoCorte(f, PLANO.p7, PLANO.p8, {entra: false}) + deriva(f, PLANO.p7, PLANO.p8);
  const cam = cameraDoEnquadre(misturarEnquadre(P7_DE, P7_ATE, t), dy);
  return <TelaInteira trechos={TRECHOS_PLANO7} ate={PLANO.p8} cam={cam} rotacao={giroLeve(f, PLANO.p7, PLANO.p8, 4, 1.5)} />;
};

// ======================================================================== PLANO 8 (e a ligação com o 9): o caixa
/**
 * Só o card "Taxa de serviço (caixa) R$ 1.228,50" (x 48–566, y 630–1050 da captura), grande, com a câmera chegando devagar.
 * Mesa r3: o painel inteiro trazia o cabeçalho com "Fatura: 7 dias" (a cobrança da plataforma, proibida na peça), 4
 * números com o mesmo peso e, no empurrão, rótulos do card vizinho cortados e o preto fora da tela. A k ≥ 1,78 o quadro
 * cabe entre a borda da tela (x 0) e o card vizinho (x 608): nada cortado, nada de fora. Legenda no vão abaixo do card.
 */
const P8_PAINEL: Enquadre = {ancora: {x: 304, y: 1075}, quadro: {x: 540, y: 1128}, k: 1.78};
const P8_VALOR: Enquadre = {ancora: {x: 304, y: 1075}, quadro: {x: 540, y: 1128}, k: 1.86};

export const Plano8: React.FC = () => {
  const f = useCurrentFrame();
  const t = FIRME(interpolate(f, [PLANO.p8, PLANO.p9], [0, 1], clamp));
  // plano 9: o painel escurece e o valor sobe; o "8 A 10%" chega por cima (NumeroImpacto)
  const escuro = interpolate(f, [PLANO.p9, PRODUTO.escurece9Ate], [0, 1], {...clamp, easing: FIRME});
  const sobe = -90 * SAIDA(interpolate(f, [PLANO.p9, PRODUTO.escurece9Ate], [0, 1], clamp));
  if (escuro >= 1) return null;
  const dy = deslocamentoCorte(f, PLANO.p8, PLANO.p9, {sai: false}) + sobe + deriva(f, PLANO.p8, PRODUTO.escurece9Ate, 30);
  const cam = cameraDoEnquadre(misturarEnquadre(P8_PAINEL, P8_VALOR, t), dy);
  return <TelaInteira trechos={TRECHOS_PLANO8} ate={PLANO.p9 + 30} cam={cam} rotacao={giroLeve(f, PLANO.p8, PRODUTO.escurece9Ate, 4, 1.5)} escuro={escuro} />;
};
