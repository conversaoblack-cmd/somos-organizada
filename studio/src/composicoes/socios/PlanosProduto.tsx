import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {CELULAR, CelularMarca, PalcoMarca, projetarNaTela, type CameraPalco, type RecortePalco} from '../../biblioteca/CelularMarca';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR} from '../../marca/tokens';
import {MacroTela, misturarCamera, type CameraMacro} from './MacroTela';
import {
  AVISO_LIBERADO,
  CAMADAS_PLANO4,
  CAMADAS_PLANO5,
  CAMADAS_PLANO7,
  CAMADAS_PLANO8,
  TOQUE_PLANO,
  TRECHOS_PLANO3,
  TRECHOS_PLANO6,
  type Regiao,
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

/** Fundo quieto das cenas de produto: o preto da marca com uma luz fria muito baixa atrás do herói (brilho ≤ ~20). */
const FundoProduto: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: COR.fundo,
      backgroundImage: 'radial-gradient(ellipse 620px 900px at 50% 42%, rgba(200,214,255,0.05) 0%, rgba(200,214,255,0) 100%)',
    }}
  />
);

/**
 * Faixa da legenda sobre o celular: a parte de baixo da tela (que não é o assunto) escurece em degradê para a legenda
 * ler (mesma solução do plano 10). Nunca caixa; nunca sobre o que a voz cita (que fica acima de y 1040).
 */
const VinhetaLegenda: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: 'rgba(0,0,0,0)',
      backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0) 0px, rgba(7,10,18,0) 1040px, rgba(7,10,18,0.74) 1105px, rgba(7,10,18,0.78) 1260px, rgba(7,10,18,0.55) 1420px, rgba(7,10,18,0.55) 1920px)',
    }}
  />
);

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
const ToqueDedo: React.FC<{x: number; y: number; toque: number; raio?: number}> = ({x, y, toque, raio = 44}) => {
  const f = useCurrentFrame();
  if (f < toque - 3 || f > toque + 16) return null;
  const entra = interpolate(f, [toque - 3, toque], [0, 1], clamp);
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
            fonte={t.tipo === 'video' ? {tipo: 'video', src: t.arquivo, trimBefore: Math.round(t.rec * 30)} : {tipo: 'imagem', src: t.arquivo}}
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
  const cx = alvoX * z;
  const cy = alvoY * z;
  const cam: CameraPalco = {posicao: [cx, cy, P3.d + (P3.dZoom - P3.d) * z], alvo: [cx, cy, 0]};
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
        <VinhetaLegenda />
        <ToqueDedo x={toque.x} y={toque.y} toque={PRODUTO.toque3} raio={0.09 * toque.S} />
      </Recorte2D>
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 4: Z para dentro da tela, sem moldura
/** Janela de chegada (do Z do plano 3): larga, com a tela inteira em volta da frase. */
const JANELA4_DE: Regiao = {x: 70, y: 380, w: 940, h: 420};
/** chega do Z do plano 3 (o celular a d 6,4 mostra a captura a f ≈ 0,89) */
const CAM4_DE: CameraMacro = {cx: 585, cy: 720, f: 0.89};
/**
 * Fim: só "será cobrada automaticamente no / cartão." inteiro, nenhuma letra cortada (medido no PNG 6×: o vão entre
 * "mensalidade" e "será" vai de x 352 a 366 da captura; a linha acaba em 1087; a linha de cima termina em y 674,5 e a
 * de baixo em 810). f 1,22: caixa-alta 36 × 1,22 ≈ 44 px. A borda esquerda da janela cai no vão (x 352 → −2 px).
 */
const JANELA4_ATE: Regiao = {x: 75, y: 500, w: 930, h: 200};
const CAM4_ATE: CameraMacro = {cx: 734.8, cy: 757.5, f: 1.22};
const PLUMA4_DE = {topo: 60, base: 60, esq: 80, dir: 80};
const PLUMA4_ATE = {topo: 20, base: 30, esq: 10, dir: 30};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const misturarJanela = (a: Regiao, b: Regiao, t: number): Regiao => ({x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t)});
type Pluma = {topo: number; base: number; esq: number; dir: number};
const misturarPluma = (a: Pluma, b: Pluma, t: number): Pluma => ({topo: mix(a.topo, b.topo, t), base: mix(a.base, b.base, t), esq: mix(a.esq, b.esq, t), dir: mix(a.dir, b.dir, t)});

export const Plano4: React.FC = () => {
  const f = useCurrentFrame();
  const t = ENTRADA(interpolate(f, [PLANO.p4, PRODUTO.zoom4Ate], [0, 1], clamp));
  return (
    <AbsoluteFill>
      <FundoProduto />
      <MacroTela
        camadas={CAMADAS_PLANO4}
        cam={misturarCamera(CAM4_DE, CAM4_ATE, t)}
        janela={misturarJanela(JANELA4_DE, JANELA4_ATE, t)}
        pluma={misturarPluma(PLUMA4_DE, PLUMA4_ATE, t)}
        dy={deslocamentoCorte(f, PLANO.p4, PLANO.p5, {entra: false})}
      />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 5: macro da carteirinha
const JANELA5: Regiao = {x: 70, y: 400, w: 940, h: 380};
/**
 * O escudo verde (x 109–219, é do produto) e "Você está em dia" (x 258–688) grandes, f 1,3: caixa-alta 75/6×3×1,3 ≈
 * 49 px, de x ≈ 120 a 873. A linha de baixo ("Preço de sócio liberado nos ingressos no") não é a citada e sai pelo
 * degradê da direita (que começa em x 880, depois do "dia").
 */
const CAM5: CameraMacro = {cx: 432, cy: 985, f: 1.3};

export const Plano5: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FundoProduto />
      <MacroTela camadas={CAMADAS_PLANO5} cam={CAM5} janela={JANELA5} pluma={{topo: 50, base: 50, esq: 40, dir: 130}} dy={deslocamentoCorte(f, PLANO.p5, PLANO.p6)} />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 6: celular girado, compra do ingresso
const P6 = {y: 0.12, d: 9.2, dZoom: 6.6, yawDe: 12, yawAte: 9, pitch: 2};
const grau = (g: number) => (g * Math.PI) / 180;

function cenaPlano6(f: number) {
  const sobe = deslocamentoCorte(f, PLANO.p6, PLANO.p7, {sai: false}) / (3582.7 / P6.d); // px → unidades
  const posicao: [number, number, number] = [0.05, P6.y - sobe, 0];
  const yaw = P6.yawDe + (P6.yawAte - P6.yawDe) * FIRME(interpolate(f, [PLANO.p6, PRODUTO.giro6Ate], [0, 1], clamp));
  const rotacao: [number, number, number] = [grau(P6.pitch), grau(-yaw), 0];
  const z = SAIDA(interpolate(f, [PRODUTO.zoom6De, PLANO.p7], [0, 1], clamp));
  const ax = posicao[0] + (AVISO_LIBERADO.x / 1170 - 0.5) * CELULAR.telaL * Math.cos(grau(yaw));
  const ay = posicao[1] + (0.5 - AVISO_LIBERADO.y / 2532) * CELULAR.telaA;
  const cam: CameraPalco = {posicao: [ax * z, ay * z, P6.d + (P6.dZoom - P6.d) * z], alvo: [ax * z, ay * z, 0]};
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
      <VinhetaLegenda />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 7: Z para dentro, "Preço de sócio liberado"
const JANELA7_DE: Regiao = {x: 70, y: 420, w: 940, h: 380};
/** chega do Z do plano 6 (d 6,6 → f ≈ 0,86) */
const CAM7_DE: CameraMacro = {cx: 563.5, cy: 812, f: 0.9};
/**
 * Fim: escudo + "Preço de sócio liberado" + "Seu ingresso sai por R$ 120,00." inteiros (x 171,5–852 da captura) e a
 * linha "Acompanhantes..." fora (começa em y 878; o escudo acaba em 865,5). f 1,38: caixa-alta do título 30 × 1,38 ≈ 41 px.
 */
const JANELA7_ATE: Regiao = {x: 40, y: 470, w: 1000, h: 258};
const CAM7_ATE: CameraMacro = {cx: 511.75, cy: 783.5, f: 1.38};
const PLUMA7_DE = {topo: 50, base: 50, esq: 40, dir: 120};
const PLUMA7_ATE = {topo: 24, base: 12, esq: 30, dir: 30};

export const Plano7: React.FC = () => {
  const f = useCurrentFrame();
  const t = ENTRADA(interpolate(f, [PLANO.p7, PRODUTO.zoom7Ate], [0, 1], clamp));
  return (
    <AbsoluteFill>
      <FundoProduto />
      <MacroTela
        camadas={CAMADAS_PLANO7}
        cam={misturarCamera(CAM7_DE, CAM7_ATE, t)}
        janela={misturarJanela(JANELA7_DE, JANELA7_ATE, t)}
        pluma={misturarPluma(PLUMA7_DE, PLUMA7_ATE, t)}
        dy={deslocamentoCorte(f, PLANO.p7, PLANO.p8, {entra: false})}
      />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 8 (e a ligação com o 9): o card do caixa
const JANELA8: Regiao = {x: 70, y: 250, w: 940, h: 740};
/** o card inteiro (x 48–566, y 629–1049 da captura) com margem: 870 px de largura */
const CAM8_CARD: CameraMacro = {cx: 307, cy: 839, f: 1.68};
/** "a câmera vai até o valor": 1,25×, com o rótulo "Taxa de serviço (caixa)" ainda no quadro */
const CAM8_VALOR: CameraMacro = {cx: 245, cy: 829, f: 2.1};

export const Plano8: React.FC = () => {
  const f = useCurrentFrame();
  const t = ENTRADA(interpolate(f, [PRODUTO.empurra8De, PRODUTO.empurra8Ate], [0, 1], clamp));
  // plano 9: o painel escurece e o valor sobe; o "8 A 10%" chega por cima (NumeroImpacto)
  const escuro = interpolate(f, [PLANO.p9, PRODUTO.escurece9Ate], [0, 1], {...clamp, easing: FIRME});
  const sobe = -90 * SAIDA(interpolate(f, [PLANO.p9, PRODUTO.escurece9Ate], [0, 1], clamp));
  if (escuro >= 1) return null;
  return (
    <AbsoluteFill>
      <FundoProduto />
      <MacroTela
        camadas={CAMADAS_PLANO8}
        cam={misturarCamera(CAM8_CARD, CAM8_VALOR, t)}
        janela={JANELA8}
        pluma={{topo: 50, base: 50, esq: 40, dir: 40}}
        dy={deslocamentoCorte(f, PLANO.p8, PLANO.p9, {sai: false}) + sobe}
        escuro={escuro}
      />
    </AbsoluteFill>
  );
};
