import React from 'react';
import {Img} from 'remotion';
import type {Camada, Regiao} from './telas';

/**
 * MACRO SEM MOLDURA (`somos-celular-e-telas/references/camera-na-tela.md` §1): a tela real em 2D, numa janela parada no
 * quadro (860–970 px de largura, acima da faixa da legenda), com uma câmera de três números por quadro:
 * `cx`, `cy` = o ponto da captura (px 3×) que fica no centro da janela; `f` = px do quadro por px da captura 3×.
 *
 * - Cada camada é desenhada no TAMANHO FINAL (largura = regiao.w × f): o navegador rasteriza no tamanho certo. Nunca
 *   `transform: scale` sobre texto. `left`/`top` não são arredondados (num movimento lento viraria degrau de 1 px).
 * - Várias camadas: o print 3× inteiro embaixo e os PNG de região (4×, 6×) por cima, no lugar exato (conferido: os PNG de
 *   região batem com o print reduzido, diferença média ≤ 1,6/255). Assim a câmera pode passar de f 1,25 sem ampliar a
 *   fonte além de 1,25×: o texto citado vem sempre do PNG de maior escala.
 * - A borda da janela sai em degradê (máscara), nunca num corte seco que corte texto ao meio; o fundo do app (#0B0714)
 *   e o da cena (#070A12) são quase iguais, então a janela "some" no escuro e só o conteúdo fica.
 */
export type CameraMacro = {cx: number; cy: number; f: number};

export const MacroTela: React.FC<{
  camadas: Camada[];
  cam: CameraMacro;
  janela: Regiao;
  /** largura do degradê (px do quadro) em cada borda */
  pluma?: {topo: number; base: number; esq: number; dir: number};
  /** deslocamento da janela inteira (corte seco ↑: o plano chega subindo / sai subindo) */
  dy?: number;
  /** 0..1: o painel escurece (ligação com o "8 A 10%") */
  escuro?: number;
}> = ({camadas, cam, janela, pluma = {topo: 50, base: 50, esq: 70, dir: 70}, dy = 0, escuro = 0}) => {
  const {cx, cy, f} = cam;
  const meioX = janela.w / 2;
  const meioY = janela.h / 2;
  const h = `linear-gradient(to right, transparent 0px, black ${pluma.esq}px, black ${janela.w - pluma.dir}px, transparent ${janela.w}px)`;
  const v = `linear-gradient(to bottom, transparent 0px, black ${pluma.topo}px, black ${janela.h - pluma.base}px, transparent ${janela.h}px)`;
  return (
    <div
      style={{
        position: 'absolute',
        left: janela.x,
        top: janela.y + dy,
        width: janela.w,
        height: janela.h,
        overflow: 'hidden',
        maskImage: `${h}, ${v}`,
        WebkitMaskImage: `${h}, ${v}`,
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    >
      {camadas.map((c) => (
        <Img
          key={c.src}
          src={c.src}
          style={{
            position: 'absolute',
            left: meioX + (c.regiao.x - cx) * f,
            top: meioY + (c.regiao.y - cy) * f,
            width: c.regiao.w * f,
            height: c.regiao.h * f,
            maxWidth: 'none',
          }}
        />
      ))}
      {escuro > 0 ? <div style={{position: 'absolute', inset: 0, backgroundColor: `rgba(7,10,18,${escuro})`}} /> : null}
    </div>
  );
};

/** Interpola duas câmeras de macro. A escala anda em log (a aproximação parece uniforme ao olho). */
export function misturarCamera(a: CameraMacro, b: CameraMacro, t: number): CameraMacro {
  const f = Math.exp(Math.log(a.f) + (Math.log(b.f) - Math.log(a.f)) * t);
  return {cx: a.cx + (b.cx - a.cx) * t, cy: a.cy + (b.cy - a.cy) * t, f};
}
