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
  CAMADAS_PLANO5A,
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

/** Profundidade de campo dos macros: a tela inteira desfocada e escura em volta da janela nítida (quadro nunca vazio). */
/** tela inteira desfocada em volta da janela nítida: brilho perto do da janela (sem "caixa") e a cor do app (mesmo tom roxo da janela) */
const CONTEXTO = {desfoque: 16, brilho: 0.7, saturacao: 0.85};
/** plano 5: sem cor no desfoque (a barra verde da carteirinha atravessava o quadro; verde não é cor de marca) */
const CONTEXTO5 = {...CONTEXTO, brilho: 0.5, saturacao: 0};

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

// ======================================================================== PLANO 4: Z para dentro da tela, sem moldura
/** Janela de chegada (do Z do plano 3): larga, com a tela inteira em volta da frase. */
const JANELA4_DE: Regiao = {x: 70, y: 380, w: 940, h: 420};
/** chega do Z do plano 3 (o celular a d 6,4 mostra a captura a f ≈ 0,89) */
const CAM4_DE: CameraMacro = {cx: 585, cy: 720, f: 0.89};
/**
 * Fim (mesa r1: a janela começava no meio da frase): o parágrafo INTEIRO, "Sua carteirinha digital já está disponível.
 * A / mensalidade será cobrada automaticamente no / cartão." (captura x 81–1089 na 2ª linha, y 631–812). f 0,86: x
 * 106–974 do quadro. "Agora você é sócio!" fica acima, no contexto desfocado.
 */
const JANELA4_ATE: Regiao = {x: 84, y: 510, w: 912, h: 196};
const CAM4_ATE: CameraMacro = {cx: 585, cy: 722, f: 0.86};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const misturarJanela = (a: Regiao, b: Regiao, t: number): Regiao => ({x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t)});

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
        pluma={mix(70, 48, t)}
        raio={28}
        dy={deslocamentoCorte(f, PLANO.p4, PLANO.p5, {entra: false}) + deriva(f, PLANO.p4, PLANO.p5)}
        contexto={CONTEXTO}
      />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 5: a carteirinha, depois "Você está em dia"
/**
 * Mesa r1: só "Você está em dia" sobre um cinza não se lia como carteirinha. Agora o plano abre na FRENTE da carteirinha
 * (escudo, "GUARDA VIOLETA · SÓCIO OFICIAL", chip e foto; captura x 48–1125, y 804–1560) em "todo mês", e na pausa
 * 303–319 a página rola para cima até "Você está em dia" (o mesmo scroll do produto, 11,4–12,6 s da gravação), que
 * fica para "Sem ninguém correr atrás". f 0,8: o cartão ocupa x 109–971 do quadro; a janela acaba acima da legenda.
 */
const JANELA5A: Regiao = {x: 112, y: 400, w: 856, h: 600};
const CAM5A: CameraMacro = {cx: 586, cy: 1172, f: 0.8};
const JANELA5: Regiao = {x: 150, y: 500, w: 780, h: 121.6};
/**
 * Só "Você está em dia", grande e inteiro (medido no PNG 6×: x 257,5–688, y 911,5–951 da captura; a linha de baixo e o
 * escudo começam em y 962,5). f 1,6: 689 px de largura (82% da zona de 840 px), maiúscula ≈ 58 px.
 */
const CAM5: CameraMacro = {cx: 472.75, cy: 923, f: 1.6};
/** a rolagem: as duas telas sobem juntas `ROLA5` px em `rolagem` quadros (FIRME) */
const ROLA5 = 1500;

export const Plano5: React.FC = () => {
  const f = useCurrentFrame();
  const corte = deslocamentoCorte(f, PLANO.p5, PLANO.p6) + deriva(f, PLANO.p5, PLANO.p6);
  const r = FIRME(interpolate(f, [PRODUTO.rola5De, PRODUTO.rola5De + PRODUTO.rola5], [0, 1], clamp));
  return (
    <AbsoluteFill>
      <FundoProduto />
      {r < 1 ? (
        <MacroTela camadas={CAMADAS_PLANO5A} cam={CAM5A} janela={JANELA5A} pluma={48} raio={48} dy={corte - ROLA5 * r} contexto={CONTEXTO} />
      ) : null}
      {r > 0 ? (
        <MacroTela camadas={CAMADAS_PLANO5} cam={CAM5} janela={JANELA5} pluma={44} raio={24} dy={corte + ROLA5 * (1 - r)} contexto={CONTEXTO5} />
      ) : null}
    </AbsoluteFill>
  );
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
const JANELA7_DE: Regiao = {x: 70, y: 420, w: 940, h: 380};
/** chega do Z do plano 6 (d 6,6 → f ≈ 0,86) */
const CAM7_DE: CameraMacro = {cx: 563.5, cy: 812, f: 0.9};
/**
 * Fim (mesa r1: a janela cortava o card na horizontal e na 3ª linha): o CARD INTEIRO, escudo + "Preço de sócio
 * liberado" + "Seu ingresso sai por R$ 120,00." + "Acompanhantes pagam o valor público." (card x 111–1056, y 667–1009
 * da captura; conteúdo x 171–1005). f 1,0: conteúdo em x 121–955 do quadro, maiúscula do título 30 px (B4 ≥ 28). As
 * bordas do card caem na pluma da janela, que tem o raio do card.
 */
const JANELA7_ATE: Regiao = {x: 84, y: 424, w: 912, h: 352};
const CAM7_ATE: CameraMacro = {cx: 590, cy: 838, f: 1.0};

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
        pluma={mix(64, 44, t)}
        raio={32}
        dy={deslocamentoCorte(f, PLANO.p7, PLANO.p8, {entra: false}) + deriva(f, PLANO.p7, PLANO.p8)}
        contexto={CONTEXTO}
      />
    </AbsoluteFill>
  );
};

// ======================================================================== PLANO 8 (e a ligação com o 9): o card do caixa
/**
 * Mesa r1: a janela fixa cortava o card e desenhava um retângulo claro em volta. Agora a janela acompanha: começa no card
 * INTEIRO (x 48–566, y 629–1049 da captura; f 1,45 → 751 × 609 px, cantos do card) e, em "pagamento", fecha junto com
 * a câmera só em "Taxa de serviço (caixa) / R$ 1.228,50" (rótulo y 693–789,5, valor 837–885).
 */
const JANELA8_CARD: Regiao = {x: 150, y: 296, w: 780, h: 628};
const CAM8_CARD: CameraMacro = {cx: 307, cy: 839, f: 1.45};
const JANELA8_VALOR: Regiao = {x: 120, y: 396, w: 840, h: 440};
/** "a câmera vai até o valor": 2,1×, com o rótulo "Taxa de serviço (caixa)" ainda no quadro */
const CAM8_VALOR: CameraMacro = {cx: 245, cy: 789, f: 2.1};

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
        janela={misturarJanela(JANELA8_CARD, JANELA8_VALOR, t)}
        pluma={44}
        raio={mix(52, 40, t)}
        dy={deslocamentoCorte(f, PLANO.p8, PLANO.p9, {sai: false}) + sobe + deriva(f, PLANO.p8, PRODUTO.escurece9Ate, 30)}
        escuro={escuro}
        contexto={CONTEXTO}
      />
    </AbsoluteFill>
  );
};
