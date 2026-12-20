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
 * - A borda da janela é um retângulo de cantos arredondados com pluma larga (≥ 40 px, máscara SVG desfocada), nunca
 *   corte seco nem canto vivo: a passagem do nítido para o contexto desfocado não desenha caixa (mesa r1).
 */
export type CameraMacro = {cx: number; cy: number; f: number};

/** Máscara da janela: retângulo de cantos `raio` desfocado (pluma `F` px), em SVG; alfa 0,5 na borda da janela. */
function mascaraJanela(w: number, h: number, raio: number, F: number) {
  const W = w + 2 * F;
  const H = h + 2 * F;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${(F / 3).toFixed(2)}"/></filter><rect x="${F}" y="${F}" width="${w}" height="${h}" rx="${raio}" ry="${raio}" fill="#fff" filter="url(#b)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const MacroTela: React.FC<{
  camadas: Camada[];
  cam: CameraMacro;
  janela: Regiao;
  /**
   * Pluma (px do quadro) da borda da janela, igual nos 4 lados (mesa r1: a janela de cantos vivos lia como "caixa"):
   * a janela é um retângulo de cantos `raio` (o raio do próprio card) com a borda desfocada, metade para dentro e metade
   * para fora. Mínimo de 40 px.
   */
  pluma?: number;
  raio?: number;
  /** deslocamento da janela inteira (corte seco ↑: o plano chega subindo / sai subindo) */
  dy?: number;
  /** 0..1: o painel escurece (ligação com o "8 A 10%") */
  escuro?: number;
  /** 0..1: opacidade do plano inteiro (troca entre duas telas dentro do plano) */
  opacidade?: number;
  /**
   * Profundidade de campo: a 1ª camada (a tela inteira) ocupa o quadro todo, desfocada e escura, na MESMA câmera; a
   * janela nítida é o foco. O quadro nunca fica vazio e o que sai da janela sai desfocado de propósito, não cortado.
   */
  contexto?: {desfoque: number; brilho: number; saturacao?: number};
}> = ({camadas, cam, janela, pluma = 48, raio = 32, dy = 0, escuro = 0, opacidade = 1, contexto}) => {
  const {cx, cy, f} = cam;
  const F = Math.max(40, pluma);
  // a caixa do recorte cresce F em cada lado (a pluma sai da janela); o conteúdo continua com o centro no centro da janela
  const meioX = janela.w / 2 + F;
  const meioY = janela.h / 2 + F;
  const mascara = mascaraJanela(janela.w, janela.h, raio, F);
  const fundo = contexto ? camadas[0] : null;
  const nitido = (
    <div
      style={{
        position: 'absolute',
        left: janela.x - F,
        top: janela.y + dy - F,
        width: janela.w + 2 * F,
        height: janela.h + 2 * F,
        overflow: 'hidden',
        opacity: opacidade,
        maskImage: mascara,
        WebkitMaskImage: mascara,
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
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
          left: janela.x + janela.w / 2 + (fundo.regiao.x - cx) * f,
          top: janela.y + dy + janela.h / 2 + (fundo.regiao.y - cy) * f,
          width: fundo.regiao.w * f,
          height: fundo.regiao.h * f,
          maxWidth: 'none',
          opacity: opacidade,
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
