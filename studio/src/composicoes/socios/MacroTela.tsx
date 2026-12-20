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
  /**
   * Profundidade de campo: a 1ª camada (a tela inteira) ocupa o quadro todo, desfocada e escura, na MESMA câmera; a
   * janela nítida é o foco. O quadro nunca fica vazio e o que sai da janela sai desfocado de propósito, não cortado.
   */
  contexto?: {desfoque: number; brilho: number; saturacao?: number};
}> = ({camadas, cam, janela, pluma = {topo: 50, base: 50, esq: 70, dir: 70}, dy = 0, escuro = 0, contexto}) => {
  const {cx, cy, f} = cam;
  const meioX = janela.w / 2;
  const meioY = janela.h / 2;
  const h = `linear-gradient(to right, transparent 0px, black ${pluma.esq}px, black ${janela.w - pluma.dir}px, transparent ${janela.w}px)`;
  const v = `linear-gradient(to bottom, transparent 0px, black ${pluma.topo}px, black ${janela.h - pluma.base}px, transparent ${janela.h}px)`;
  const fundo = contexto ? camadas[0] : null;
  const nitido = (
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
  if (!fundo || !contexto) return nitido;
  return (
    <>
      <Img
        src={fundo.src}
        style={{
          position: 'absolute',
          left: janela.x + meioX + (fundo.regiao.x - cx) * f,
          top: janela.y + dy + meioY + (fundo.regiao.y - cy) * f,
          width: fundo.regiao.w * f,
          height: fundo.regiao.h * f,
          maxWidth: 'none',
          filter: `blur(${contexto.desfoque}px) saturate(${contexto.saturacao ?? 1}) brightness(${contexto.brilho * (1 - escuro)})`,
          // a borda da tela desfocada some no escuro da cena (nunca uma faixa dura onde a captura acaba)
          maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      />
      {nitido}
    </>
  );
};

/** Interpola duas câmeras de macro. A escala anda em log (a aproximação parece uniforme ao olho). */
export function misturarCamera(a: CameraMacro, b: CameraMacro, t: number): CameraMacro {
  const f = Math.exp(Math.log(a.f) + (Math.log(b.f) - Math.log(a.f)) * t);
  return {cx: a.cx + (b.cx - a.cx) * t, cy: a.cy + (b.cy - a.cy) * t, f};
}
