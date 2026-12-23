import {useThree} from '@react-three/fiber';
import {Video} from '@remotion/media';
import {ThreeCanvas} from '@remotion/three';
import React, {useCallback, useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {cancelRender, continueRender, delayRender, useRemotionEnvironment, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {COR} from '../marca/tokens';

/**
 * O CELULAR DA MARCA (evolução do `Celular3D`, que fica como está para a `Apresentacao`).
 * Medidas, materiais, luz e cor: `.claude/skills/somos-celular-e-telas/references/celular-3d.md` e
 * `somos-luz-e-acabamento/references/materiais-e-tela.md`.
 *
 * - Proporções do iPhone 17 do `device-frames`, sem marca: 1 unidade = 35,725 mm → corpo 2,000 × 4,188 × 0,224.
 * - Canto CONTÍNUO (perfil medido, não arco de círculo); tela 1,8634 × 4,0326 (proporção exata da captura 1170:2532);
 *   canto da tela = o mesmo perfil reduzido a 0,87 (aproximação: o `device-frames` não publica o da tela).
 * - Sem logo, sem barra de status, sem pílula (a gravação não tem a faixa superior: seção 6 da referência).
 * - Tela: textura `NoColorSpace` + material próprio que só amostra a textura (sem tone mapping, sem conversão dupla):
 *   os bytes sRGB da captura chegam crus ao quadro. Mipmaps e anisotropia 8 (no frontal a captura é reduzida ~0,57×).
 * - Reflexo: ambiente NOSSO (caixa escura, faixa branca de refletor no alto à frente, faixa azul de recorte atrás),
 *   PMREM gerado uma vez por palco. Sem HDRI baixado.
 * - Determinístico: nada de useFrame, relógio ou aleatório; pose e câmera vêm de fora, por quadro.
 */

export const TELA_LARGURA_PX = 1170;
export const TELA_ALTURA_PX = 2532;

/** Medidas em unidades (1 u = 35,725 mm). */
export const CELULAR = {
  corpoL: 2.0,
  corpoA: 4.188,
  corpoP: 0.224,
  telaL: 1.8634,
  telaA: (1.8634 * TELA_ALTURA_PX) / TELA_LARGURA_PX, // 4,0326
} as const;

/** Perfil do canto superior esquerdo (dx a partir da esquerda, dy a partir do topo), do topo para a lateral. */
const PERFIL_CANTO: [number, number][] = [
  [0.5383, 0],
  [0.4067, 0.0006],
  [0.2763, 0.0134],
  [0.1556, 0.0633],
  [0.0633, 0.1556],
  [0.0134, 0.2763],
  [0.0006, 0.4067],
  [0, 0.5383],
];

/** Contorno com canto contínuo (`k` reduz o perfil: 1 no corpo, ~0,87 na tela). */
export function contornoContinuo(w: number, h: number, k = 1) {
  const p = PERFIL_CANTO.map(([dx, dy]) => [dx * k, dy * k] as [number, number]);
  const pi = [...p].reverse();
  const L = -w / 2;
  const R = w / 2;
  const T = h / 2;
  const B = -h / 2;
  const v = (x: number, y: number) => new THREE.Vector2(x, y);
  const s = new THREE.Shape();
  s.moveTo(L + p[0][0], T - p[0][1]);
  s.splineThru(p.slice(1).map(([dx, dy]) => v(L + dx, T - dy))); // superior esquerdo
  s.lineTo(L + pi[0][0], B + pi[0][1]);
  s.splineThru(pi.slice(1).map(([dx, dy]) => v(L + dx, B + dy))); // inferior esquerdo
  s.lineTo(R - p[0][0], B + p[0][1]);
  s.splineThru(p.slice(1).map(([dx, dy]) => v(R - dx, B + dy))); // inferior direito
  s.lineTo(R - pi[0][0], T - pi[0][1]);
  s.splineThru(pi.slice(1).map(([dx, dy]) => v(R - dx, T - dy))); // superior direito
  s.closePath();
  return s;
}

/** ShapeGeometry com UV 0..1 (a padrão usa as coordenadas da forma, o que estica a textura). */
function geometriaPlana(shape: THREE.Shape, w: number, h: number) {
  const g = new THREE.ShapeGeometry(shape, 12);
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

/**
 * Material da tela: só amostra a textura (vezes o brilho). Sem tone mapping, sem conversão de cor.
 * Segunda tela opcional (`mapaB`), para trocar entre dois estados REAIS do app sem inventar interface:
 * `mistura` (0..1, a mesma tela em dois estados: o carimbo que chega), `deslize` (0..1, a página B sobe por baixo da A,
 * como a próxima tela entrando) e `clarao` (0..1, a tela vai ao branco: a virada de luz). Tudo 0 = a tela de sempre.
 */
function materialTela() {
  return new THREE.ShaderMaterial({
    uniforms: {
      mapa: {value: null},
      brilho: {value: 1},
      temMapa: {value: 0},
      rolagem: {value: 0},
      fixo: {value: 0},
      mapaB: {value: null},
      temMapaB: {value: 0},
      rolagemB: {value: 0},
      fixoB: {value: 0},
      fim: {value: 2},
      fimB: {value: 2},
      mistura: {value: 0},
      deslize: {value: 0},
      rastro: {value: 0},
      clarao: {value: 0},
      corClarao: {value: new THREE.Vector3(1, 1, 1)},
      mapaC: {value: null},
      temMapaC: {value: 0},
      rolagemC: {value: 0},
      fixoC: {value: 0},
      centroC: {value: new THREE.Vector2(0.5, 0.5)},
      escalaC: {value: 1},
      opacidadeC: {value: 0},
      giroC: {value: 0},
      deslocC: {value: new THREE.Vector2(0, 0)},
      sombraC: {value: new THREE.Vector4(0, 0, 0, 0)},
      paralaxe: {value: 1},
      varreY: {value: -1},
      manchaR: {value: -1},
      manchaC: {value: new THREE.Vector2(0.5, 0.5)},
      revelaR: {value: -1},
      revelaC: {value: new THREE.Vector2(0.5, 0.5)},
      maciez: {value: 0},
      cheio: {value: 0},
      nasce: {value: 1},
      aspecto: {value: 0.6786},
      baixa: {value: new THREE.Vector2(0, 0)},
      baixaCaixa: {value: new THREE.Vector4(-1, -1, 0, 0)},
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader:
      'uniform sampler2D mapa; uniform float brilho; uniform float temMapa; uniform float rolagem; uniform float fixo;' +
      ' uniform sampler2D mapaB; uniform float temMapaB; uniform float rolagemB; uniform float fixoB; uniform float fim; uniform float fimB;' +
      ' uniform float mistura; uniform float deslize; uniform float clarao; uniform vec3 corClarao; varying vec2 vUv;' +
      ' uniform sampler2D mapaC; uniform float temMapaC; uniform float rolagemC; uniform float fixoC;' +
      ' uniform vec2 centroC; uniform float escalaC; uniform float opacidadeC; uniform float revelaR; uniform vec2 revelaC;' +
      ' uniform float giroC; uniform vec2 deslocC; uniform vec4 sombraC; uniform float paralaxe; uniform float varreY; uniform float manchaR; uniform vec2 manchaC; uniform float rastro; uniform float maciez; uniform float cheio; uniform float nasce; uniform float aspecto; uniform vec2 baixa; uniform vec4 baixaCaixa;' +
      // rolagem da página por baixo do cabeçalho fixo (fração da altura, a partir do topo); além do fim da captura: o fundo
      ' vec3 amostra(sampler2D m, float y, float rol, float fx, float fi){ if (y > fx) y += rol; float alem = y - fi; y = min(y, fi);' +
      '  vec2 uv = y > 1.0 ? vec2(0.01, 0.0005) : vec2(vUv.x, 1.0 - y); vec3 a = texture2D(m, uv).rgb;' +
      // depois do fim da página, a última linha se desfaz na cor da margem dela (sem listras esticadas)
      '  return alem > 0.0 ? mix(a, texture2D(m, vec2(0.004, 1.0 - y)).rgb, smoothstep(-maciez, max(0.0, 0.035 - maciez), alem)) : maciez > 0.0 ? mix(a, texture2D(m, vec2(0.004, 1.0 - y)).rgb, smoothstep(-maciez, 0.0, alem)) : a; }' +
      // a troca de página no instante `d` do deslize; com paralaxe, a de baixo recua devagar, escurece e recebe a sombra da que sobe
      ' vec3 paginas(float y, float d){ float bordaB = 1.0 - d;' +
      '  if (y > bordaB) { vec3 b = amostra(mapaB, y - bordaB, rolagemB, fixoB, fimB); if (paralaxe < 0.999) b += vec3(0.10, 0.14, 0.24) * exp(-(y - bordaB) / 0.0016) * (1.0 - d); return b; }' +
      '  vec3 a = temMapa > 0.5 ? amostra(mapa, y + d * paralaxe, rolagem, fixo, fim) : vec3(0.02, 0.03, 0.05);' +
      '  return paralaxe < 0.999 ? a * (1.0 - 0.55 * d) * (1.0 - 0.6 * exp(-(bordaB - y) / 0.035)) : a; }' +
      ' void main(){ float y = 1.0 - vUv.y; vec3 vazio = vec3(0.02, 0.03, 0.05);' +
      '  vec3 c = temMapa > 0.5 ? amostra(mapa, y + deslize * paralaxe, rolagem, fixo, fim) : vazio; float luzB = 0.0;' +
      '  if (temMapaB > 0.5) {' +
      // o obturador: a média de 16 instantes do deslize dentro do quadro (deslocados por pixel, para não virar listras)
      '   if (deslize > 0.0) { if (rastro > 0.0005) { vec3 soma = vec3(0.0); float pesos = 0.0;' +
      '     float ruido = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));' +
      '     for (int i = 0; i < 16; i++) { float o = (float(i) + ruido) / 16.0 - 0.5; float w = 1.0 - 1.7 * abs(o); vec3 q = paginas(y, clamp(deslize + 1.25 * rastro * o, 0.0, 1.0)); soma += w * q * q; pesos += w; }' +
      '     c = sqrt(soma / pesos); } else c = paginas(y, deslize); }' +
      // o facho que sobe pela tela (largo e macio, luz de refletor: o fio nítido lia "scanner"): abaixo dele já é a tela B
      '   else if (varreY > -0.5) { c = mix(c, amostra(mapaB, y, rolagemB, fixoB, fimB), smoothstep(varreY - 0.022, varreY + 0.022, y));' +
      '    float dv = y - varreY; luzB = dv > 0.0 ? 0.42 * exp(-dv / 0.15) : 0.42 * exp(dv / 0.05); }' +
      // a mancha: a tela B se espalha a partir de um ponto (a batida do carimbo), com a borda macia
      '   else if (manchaR > -0.5) { vec2 pm = vec2(vUv.x - manchaC.x, (y - manchaC.y) * 2.1641); float dm = length(pm);' +
      '    float dentroM = smoothstep(manchaR, manchaR - 0.22, dm); c = mix(c, amostra(mapaB, y, rolagemB, fixoB, fimB), dentroM);' +
      '    float ma = (dm - manchaR + 0.11) / 0.05; c *= 1.0 - 0.09 * exp(-ma * ma) * smoothstep(1.7, 0.5, manchaR); }' +
      '   else if (mistura > 0.0) c = mix(c, amostra(mapaB, y, rolagemB, fixoB, fimB), mistura); }' +
      // a revelação NA FORMA DA PLACA (retângulo 0,38 × 0,56 de canto curto, `revelaR` = meia altura em larguras de
      // tela): a tela B aparece por dentro; a borda é um fio de luz nítido com brilho por fora (mesa visual r3: o círculo
      // leitoso lia genérico). Antes de abrir (raio 0), `clarao` é um brilho no ponto.
      '  float k = clarao; float dentro = 1.0;' +
      '  if (revelaR > -0.5) { vec2 p = vec2(vUv.x - revelaC.x, (y - revelaC.y) * 2.1641);' +
      '   vec2 b = vec2(revelaR * aspecto, revelaR); float rr = 0.07 * revelaR;' +
      '   vec2 q = abs(p) - b + rr; float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rr;' +
      '   dentro = step(dist, 0.0) * step(0.001, revelaR);' +
      '   if (temMapaB > 0.5 && dentro > 0.5) { float alto = 0.5 - 0.5 * p.y / b.y; vec3 papel = vec3(0.18, 0.42, 1.0) * mix(0.74, 1.0, smoothstep(0.0, 0.6, alto)) + 0.16 * smoothstep(0.55, 1.0, alto) + vec3(0.30, 0.28, 0.0) * exp(dist / 0.004);' +
      '    c = mix(c, mix(amostra(mapaB, y, rolagemB, fixoB, fimB), papel, cheio), nasce); }' +
      // a página de baixo fica apagada enquanto a placa de luz abre (nunca duas telas legíveis no mesmo lugar); a caixa apaga depois
      '   else { vec2 qb = abs(vec2(vUv.x, y) - baixaCaixa.xy) - baixaCaixa.zw; float naCaixa = step(max(qb.x, qb.y), 0.0);' +
      '    c = mix(c, vec3(0.027, 0.039, 0.071), mix(baixa.x, baixa.y, naCaixa)); }' +
      '   float fio = exp(-(dist / 0.006) * (dist / 0.006));' +
      '   float fora = exp(-max(dist, 0.0) / 0.035) * (1.0 - dentro) * 0.2;' +
      // mesa r4: a luz cresce de um ponto, sem banho no QR inteiro antes (lia "piscar"): pequena, a placa de luz é quase
      // toda brilho; ao crescer, o brilho de dentro some e fica o fio na borda
      '   float dentroLuz = dentro * exp(-revelaR / 0.09) * 0.8;' +
      '   k = clarao * clamp(max(max(fio, fora) * step(0.001, revelaR), dentroLuz), 0.0, 1.0); }' +
      // a camada recortada (PNG com alfa, do MESMO print): escala em torno de `centroC` (x, y a partir do topo); com a
      // revelação ligada, só aparece por dentro dela
      '  if (temMapaC > 0.5 && opacidadeC > 0.0 && dentro > 0.5) { vec2 v = vec2(vUv.x, y) - centroC - deslocC; v.y *= 2.1641;' +
      '   float cs = cos(giroC); float sn = sin(giroC); v = vec2(cs * v.x + sn * v.y, -sn * v.x + cs * v.y); v.y /= 2.1641;' +
      '   vec2 q2 = centroC + v / escalaC;' +
      // a sombra do carimbo no cartão: o próprio alfa, deslocado e borrado pelo mipmap
      '   if (sombraC.w > 0.0) { vec2 vs = vec2(vUv.x, y) - centroC - sombraC.xy; vs.y *= 2.1641;' +
      '    vs = vec2(cs * vs.x + sn * vs.y, -sn * vs.x + cs * vs.y); vs.y /= 2.1641; vec2 qs = centroC + vs / escalaC;' +
      '    float ys = qs.y > fixoC ? qs.y + rolagemC : qs.y;' +
      '    if (qs.x > 0.0 && qs.x < 1.0 && ys > 0.0 && ys < 1.0) { vec2 us = vec2(qs.x, 1.0 - ys); float sa = 0.0;' +
      '     for (int i = 0; i < 4; i++) { float a = 0.785 + 1.571 * float(i); sa += 0.25 * texture2D(mapaC, us + vec2(cos(a), sin(a) / 2.1641) * 0.0016 * pow(2.0, sombraC.z - 2.0), sombraC.z).a; }' +
      '     c *= 1.0 - sombraC.w * sa * (1.0 - cheio); } }' +
      '   float yc = q2.y > fixoC ? q2.y + rolagemC : q2.y;' +
      '   if (q2.x >= 0.0 && q2.x <= 1.0 && yc >= 0.0 && yc <= 1.0) { vec4 s = texture2D(mapaC, vec2(q2.x, 1.0 - yc));' +
      '    c = mix(c, s.rgb, s.a * opacidadeC * (1.0 - cheio)); } }' +
      '  c += corClarao * luzB * (1.0 - c * 0.5); c = mix(c, corClarao, k); gl_FragColor = vec4(c * brilho, 1.0); }',
    toneMapped: false,
  });
}

function prepararTextura(t: THREE.Texture) {
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
}

const TexturaImagem: React.FC<{src: string; children: (t: THREE.Texture) => React.ReactNode}> = ({src, children}) => {
  const [handle] = useState(() => delayRender(`tela ${src}`));
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const {advance, invalidate} = useThree();
  const {isRendering} = useRemotionEnvironment();
  useEffect(() => {
    new THREE.TextureLoader().load(
      src,
      (t) => {
        prepararTextura(t);
        setTex(t);
      },
      undefined,
      (e) => cancelRender(e),
    );
  }, [src]);
  useEffect(() => {
    if (!tex) return;
    // o 1º advance só depois que a textura está ligada ao material (senão a tela sai vazia)
    if (isRendering) advance(performance.now());
    else invalidate();
    continueRender(handle);
  }, [tex, handle, advance, invalidate, isRendering]);
  useEffect(() => () => tex?.dispose(), [tex]);
  return tex ? <>{children(tex)}</> : null;
};

const TexturaVideo: React.FC<{src: string; trimBefore?: number; velocidade?: number; children: (t: THREE.Texture) => React.ReactNode}> = ({src, trimBefore, velocidade, children}) => {
  const [c] = useState(() => {
    const canvas = new OffscreenCanvas(TELA_LARGURA_PX, TELA_ALTURA_PX);
    const context = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    prepararTextura(texture);
    return {context, texture};
  });
  const {invalidate, advance} = useThree();
  const {isRendering} = useRemotionEnvironment();
  const aoQuadro = useCallback(
    (q: CanvasImageSource) => {
      c.context.drawImage(q, 0, 0, TELA_LARGURA_PX, TELA_ALTURA_PX);
      c.texture.needsUpdate = true;
      if (isRendering) advance(performance.now());
      else invalidate();
    },
    [c, advance, invalidate, isRendering],
  );
  useEffect(() => () => c.texture.dispose(), [c]);
  return (
    <>
      <Video src={src} trimBefore={trimBefore} playbackRate={velocidade ?? 1} onVideoFrame={aoQuadro} muted headless />
      {children(c.texture)}
    </>
  );
};

/** Fonte da tela: print (PNG 1170×2532) ou gravação (WebM VP9 1170×2532, a partir do quadro `trimBefore`). */
/** `velocidade`: playbackRate da gravação (ex.: uma rolagem real de 1,2 s mostrada em 0,33 s) */
export type FonteTela = {tipo: 'imagem'; src: string} | {tipo: 'video'; src: string; trimBefore: number; velocidade?: number};

export type CelularMarcaProps = {
  fonte?: FonteTela;
  posicao?: [number, number, number];
  /** [pitch, yaw, roll] em radianos; o giro da marca é yaw 8–13°, pitch ≤ 4°, roll 0 */
  rotacao?: [number, number, number];
  /** 0..1: brilho da tela */
  brilhoTela?: number;
  /** opacidade do vidro de cobertura (0 em plano de leitura) */
  vidro?: number;
  /**
   * Rolagem da página em px da captura (a partir do print parado): o que está abaixo de `fixo` (o cabeçalho fixo do app,
   * px da captura) sobe `rolagem` px, como o aparelho faz ao rolar. 0 = a captura como foi gravada.
   */
  rolagem?: number;
  fixo?: number;
  /**
   * Onde a página ACABA no quadro (px da captura): abaixo disso repete a última linha (um trecho vazio da própria página),
   * para enquadrar sem mostrar o rodapé quando a página rola ou desliza. Padrão: a captura inteira.
   */
  fim?: number;
  /** segunda tela (print REAL), para as trocas `mistura`, `deslize` e `clarao` (ver `materialTela`) */
  fonteB?: {src: string; rolagem?: number; fixo?: number; fim?: number};
  mistura?: number;
  deslize?: number;
  /** borrão de movimento da troca de página: quanto o `deslize` anda com o obturador aberto (0 = nítido) */
  rastro?: number;
  clarao?: number;
  /** a cor para onde o `clarao` leva a tela (padrão branco) */
  corClarao?: [number, number, number];
  /**
   * Camada recortada de um print REAL (PNG com alfa, do mesmo tamanho da captura), por cima da tela: `centro` em px da
   * TELA (já rolada), `escala` em torno dele, `opacidade`, `giro` (graus) e `desloc` (px da tela). Ex.: o carimbo VENCIDA
   * que chega e descola.
   */
  camada?: {src: string; rolagem?: number; fixo?: number; centro: {x: number; y: number}; escala?: number; opacidade?: number; giro?: number; desloc?: {x: number; y: number}; /** sombra no cartão: desloc. (px da tela), `borra` (nível de mipmap 0–6) e força */ sombra?: {x: number; y: number; borra: number; forca: number}};
  /** quanto a página A anda quando a B sobe (`deslize`): 1 = as duas juntas (padrão); < 1 = a de baixo recua e escurece */
  paralaxe?: number;
  /** a faixa de luz (cor `corClarao`) na altura `varre` (px da tela): abaixo dela a tela já é a B */
  varre?: number;
  /** a tela B se espalha em mancha de raio `raio` (larguras de tela) a partir de `centro` (px da tela) */
  mancha?: {centro: {x: number; y: number}; raio: number};
  /**
   * Revelação na forma da placa: a tela B (`fonteB`) aparece dentro de um retângulo 0,38 × 0,56 de meia altura `raio`
   * (fração da LARGURA da tela) em torno de `centro` (px da tela), com um fio de luz `clarao` na borda (com raio 0: um
   * brilho no ponto). Sem branquear a tela. A `camada`, com a revelação ligada, só aparece por dentro dela.
   */
  /** a página se desfaz ANTES do `fim` (fração da tela): para `fim` que anda por cima do conteúdo */
  maciezFim?: number;
  revela?: {centro: {x: number; y: number}; raio: number; /** quanto o lado de dentro ainda é placa de luz lisa (1) em vez da tela B (0): o texto nunca aparece cortado pela borda */ cheio?: number; /** 0..1: a forma nascendo por cima da página A */ nasce?: number; /** largura ÷ altura da forma (padrão: a da placa) */ aspecto?: number; /** quanto a página A apaga (0..1) fora e dentro da `caixa` (px da tela) */ baixa?: {fora: number; dentro: number; caixa: {x0: number; y0: number; x1: number; y1: number}}};
};

/** O aparelho (objeto da cena). Use dentro de <PalcoMarca>. */
export const CelularMarca: React.FC<CelularMarcaProps> = ({fonte, posicao = [0, 0, 0], rotacao = [0, 0, 0], brilhoTela = 1, vidro = 0.07, rolagem = 0, fixo = 0, fim, fonteB, mistura = 0, deslize = 0, rastro = 0, clarao = 0, corClarao = [1, 1, 1], camada, revela, maciezFim = 0, paralaxe = 1, varre, mancha}) => {
  const {corpoL, corpoA, corpoP, telaL, telaA} = CELULAR;
  const geo = useMemo(() => {
    const bisel = 0.045;
    const corpo = new THREE.ExtrudeGeometry(contornoContinuo(corpoL - 2 * bisel, corpoA - 2 * bisel, (0.5383 - bisel) / 0.5383), {
      depth: corpoP - 2 * bisel,
      bevelEnabled: true,
      bevelThickness: bisel,
      bevelSize: bisel,
      bevelSegments: 8,
      curveSegments: 10,
    });
    corpo.translate(0, 0, -(corpoP - 2 * bisel) / 2);
    // a frente é toda de vidro preto até um aro fino de metal (como o aparelho real)
    const fL = corpoL - 0.05;
    const fA = corpoA - 0.05;
    const frente = geometriaPlana(contornoContinuo(fL, fA, (0.5383 - 0.025) / 0.5383), fL, fA);
    const tela = geometriaPlana(contornoContinuo(telaL, telaA, 0.87), telaL, telaA);
    return {corpo, frente, tela};
  }, [corpoL, corpoA, corpoP, telaL, telaA]);
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);
  const mat = useMemo(() => materialTela(), []);
  useEffect(() => () => mat.dispose(), [mat]);
  mat.uniforms.brilho.value = brilhoTela;
  mat.uniforms.rolagem.value = rolagem / TELA_ALTURA_PX;
  mat.uniforms.fixo.value = fixo / TELA_ALTURA_PX;
  mat.uniforms.rolagemB.value = (fonteB?.rolagem ?? 0) / TELA_ALTURA_PX;
  mat.uniforms.fixoB.value = (fonteB?.fixo ?? 0) / TELA_ALTURA_PX;
  mat.uniforms.fim.value = fim === undefined ? 2 : fim / TELA_ALTURA_PX;
  mat.uniforms.fimB.value = fonteB?.fim === undefined ? 2 : fonteB.fim / TELA_ALTURA_PX;
  mat.uniforms.mistura.value = mistura;
  mat.uniforms.deslize.value = deslize;
  mat.uniforms.rastro.value = rastro;
  mat.uniforms.clarao.value = clarao;
  mat.uniforms.corClarao.value.set(...corClarao);
  mat.uniforms.rolagemC.value = (camada?.rolagem ?? 0) / TELA_ALTURA_PX;
  mat.uniforms.fixoC.value = (camada?.fixo ?? 0) / TELA_ALTURA_PX;
  if (camada) mat.uniforms.centroC.value.set(camada.centro.x / TELA_LARGURA_PX, camada.centro.y / TELA_ALTURA_PX);
  mat.uniforms.escalaC.value = camada?.escala ?? 1;
  mat.uniforms.opacidadeC.value = camada?.opacidade ?? 0;
  mat.uniforms.giroC.value = ((camada?.giro ?? 0) * Math.PI) / 180;
  mat.uniforms.deslocC.value.set((camada?.desloc?.x ?? 0) / TELA_LARGURA_PX, (camada?.desloc?.y ?? 0) / TELA_ALTURA_PX);
  const so = camada?.sombra;
  mat.uniforms.sombraC.value.set((so?.x ?? 0) / TELA_LARGURA_PX, (so?.y ?? 0) / TELA_ALTURA_PX, so?.borra ?? 0, so?.forca ?? 0);
  mat.uniforms.paralaxe.value = paralaxe;
  mat.uniforms.varreY.value = varre === undefined ? -1 : Math.max(-0.4, varre / TELA_ALTURA_PX);
  mat.uniforms.manchaR.value = mancha ? mancha.raio : -1;
  if (mancha) mat.uniforms.manchaC.value.set(mancha.centro.x / TELA_LARGURA_PX, mancha.centro.y / TELA_ALTURA_PX);
  mat.uniforms.revelaR.value = revela ? revela.raio : -1;
  if (revela) mat.uniforms.revelaC.value.set(revela.centro.x / TELA_LARGURA_PX, revela.centro.y / TELA_ALTURA_PX);

  mat.uniforms.maciez.value = maciezFim;
  mat.uniforms.cheio.value = revela?.cheio ?? 0;
  mat.uniforms.nasce.value = revela?.nasce ?? 1;
  mat.uniforms.aspecto.value = revela?.aspecto ?? 0.6786;
  const bx = revela?.baixa;
  mat.uniforms.baixa.value.set(bx?.fora ?? 0, bx?.dentro ?? 0);
  if (bx) mat.uniforms.baixaCaixa.value.set((bx.caixa.x0 + bx.caixa.x1) / 2 / TELA_LARGURA_PX, (bx.caixa.y0 + bx.caixa.y1) / 2 / TELA_ALTURA_PX, (bx.caixa.x1 - bx.caixa.x0) / 2 / TELA_LARGURA_PX, (bx.caixa.y1 - bx.caixa.y0) / 2 / TELA_ALTURA_PX);

  const zFrente = corpoP / 2 + 0.001;
  const telaCom = (t: THREE.Texture | null, tB: THREE.Texture | null, tC: THREE.Texture | null) => {
    mat.uniforms.mapa.value = t;
    mat.uniforms.temMapa.value = t ? 1 : 0;
    mat.uniforms.mapaB.value = tB;
    mat.uniforms.temMapaB.value = tB ? 1 : 0;
    mat.uniforms.mapaC.value = tC;
    mat.uniforms.temMapaC.value = tC ? 1 : 0;
    return <mesh geometry={geo.tela} position={[0, 0, zFrente + 0.003]} material={mat} />;
  };
  // com `fonteB`/`camada`, a tela só aparece quando todas as texturas estão prontas
  const comC = (t: THREE.Texture | null, tB: THREE.Texture | null) =>
    camada ? <TexturaImagem src={camada.src}>{(tC) => telaCom(t, tB, tC)}</TexturaImagem> : telaCom(t, tB, null);
  const tela = (t: THREE.Texture | null) =>
    fonteB ? <TexturaImagem src={fonteB.src}>{(tB) => comC(t, tB)}</TexturaImagem> : comC(t, null);
  // botões (proporções do device-frames): 3 à esquerda, 1 à direita; saliência ~0,0126
  const topo = corpoA / 2;
  const botoes: [number, number, number][] = [
    [-1, topo - 0.954, 0.193],
    [-1, topo - 1.35, 0.314],
    [-1, topo - 1.748, 0.314],
    [1, topo - 1.549, 0.495],
  ];
  return (
    <group position={posicao} rotation={rotacao}>
      <mesh geometry={geo.corpo}>
        <meshStandardMaterial color="#2A2F3A" metalness={0.9} roughness={0.3} envMapIntensity={1.6} />
      </mesh>
      {botoes.map(([lado, y, comp], i) => (
        <mesh key={i} position={[lado * (corpoL / 2 - 0.001), y, 0]}>
          <boxGeometry args={[0.026, comp, 0.085]} />
          <meshStandardMaterial color="#232833" metalness={0.92} roughness={0.32} envMapIntensity={1.1} />
        </mesh>
      ))}
      <mesh geometry={geo.frente} position={[0, 0, zFrente]}>
        <meshStandardMaterial color="#05070C" metalness={0} roughness={0.14} envMapIntensity={0.7} />
      </mesh>
      {fonte?.tipo === 'imagem' ? (
        <TexturaImagem src={fonte.src}>{(t) => tela(t)}</TexturaImagem>
      ) : fonte?.tipo === 'video' ? (
        <TexturaVideo src={fonte.src} trimBefore={fonte.trimBefore} velocidade={fonte.velocidade}>
          {(t) => tela(t)}
        </TexturaVideo>
      ) : (
        tela(null)
      )}
      {vidro > 0 ? (
        // vidro de cobertura: camada fina que só reflete o ambiente (sem transmission)
        <mesh geometry={geo.frente} position={[0, 0, zFrente + 0.006]}>
          <meshPhysicalMaterial
            color="#000000"
            transparent
            opacity={vidro}
            roughness={0.06}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0.05}
            depthWrite={false}
            envMapIntensity={1.4}
          />
        </mesh>
      ) : null}
    </group>
  );
};

/** Ambiente de reflexo do estádio: caixa escura, refletor branco-frio no alto à frente, recorte azul atrás de um lado. */
const AmbienteEstadio: React.FC<{intensidade?: number}> = ({intensidade = 1.1}) => {
  const {gl, scene} = useThree();
  useLayoutEffect(() => {
    const amb = new THREE.Scene();
    amb.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({color: new THREE.Color(COR.fundo), side: THREE.BackSide})));
    const faixa = (w: number, h: number, cor: string, forca: number, pos: [number, number, number]) => {
      const p = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({color: new THREE.Color(cor).multiplyScalar(forca), side: THREE.DoubleSide}),
      );
      p.position.set(...pos);
      p.lookAt(0, 0, 0);
      amb.add(p);
    };
    faixa(14, 2.2, '#E8EEFF', 3, [0, 9, 7]); // o refletor: largo, no alto à frente
    faixa(1.2, 16, COR.azul, 1.5, [-9, 1, -6]); // o recorte azul, estreito, atrás à esquerda
    faixa(1.6, 14, '#E8EEFF', 3.2, [9, 0, 1]); // faixa fria fraca do outro lado (corre pela borda no giro)
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromScene(amb, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = intensidade;
    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
      amb.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
    };
  }, [gl, scene, intensidade]);
  return null;
};

export type CameraPalco = {posicao: [number, number, number]; alvo: [number, number, number]};
export type RecortePalco = {x: number; y: number; w: number; h: number};

const CameraDoPalco: React.FC<{cam: CameraPalco; recorte?: RecortePalco; total: {w: number; h: number}}> = ({cam, recorte, total}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...cam.posicao);
    c.lookAt(...cam.alvo);
    c.fov = 30;
    c.aspect = total.w / total.h;
    if (recorte) c.setViewOffset(total.w, total.h, recorte.x, recorte.y, recorte.w, recorte.h);
    else c.clearViewOffset();
    c.updateProjectionMatrix();
  }, [camera, cam, recorte, total.w, total.h]);
  return null;
};

/**
 * Palco do celular da marca: fov 30 (S = 3582,7 ÷ d px por unidade no quadro 1080×1920), câmera por quadro, luz de
 * estúdio (chave de cima e da frente, recorte azul fino por trás, preenchimento baixo) e o ambiente de reflexo.
 * Fundo transparente: a cena desenha o fundo quieto por baixo (H2). Com `recorte`, desenha só aquele pedaço do quadro
 * (as 4 placas da assinatura A mostram cada uma o seu quarto da MESMA imagem).
 */
export const PalcoMarca: React.FC<{cam: CameraPalco; recorte?: RecortePalco; children: React.ReactNode}> = ({cam, recorte, children}) => {
  const {width, height} = useVideoConfig();
  const r = recorte ?? {x: 0, y: 0, w: width, h: height};
  return (
    <ThreeCanvas
      width={r.w}
      height={r.h}
      camera={{fov: 30, position: cam.posicao, near: 3, far: 40}}
      gl={{antialias: true, preserveDrawingBuffer: true, alpha: true}}
      style={{position: 'absolute', left: 0, top: 0}}
    >
      <CameraDoPalco cam={cam} recorte={recorte} total={{w: width, h: height}} />
      <AmbienteEstadio />
      <ambientLight intensity={0.12} />
      <directionalLight position={[1.5, 6, 6]} intensity={1.6} color="#FFFFFF" />
      <directionalLight position={[-4, 2, -5]} intensity={2.2} color={COR.azul} />
      <directionalLight position={[4.5, 3, -3]} intensity={1.8} color="#E8EEFF" />
      <directionalLight position={[-3, 5, 2]} intensity={0.8} color="#E8EEFF" />
      {children}
    </ThreeCanvas>
  );
};

/** px por unidade no quadro com fov 30, à distância `d`. */
export const pxPorUnidade = (d: number, alturaQuadro = 1920) => alturaQuadro / 2 / (d * Math.tan((15 * Math.PI) / 180));

/**
 * Projeção de um ponto da captura (px 3×) para o quadro, com o aparelho DE FRENTE (yaw/pitch/roll 0) e a câmera olhando
 * reto para −z. Serve para o toque e para casar camadas 2D com a tela (só o frontal projeta exato).
 */
export function projetarNaTela(ponto: {x: number; y: number}, aparelho: [number, number, number], cam: CameraPalco, quadro = {w: 1080, h: 1920}) {
  const d = cam.posicao[2] - (aparelho[2] + CELULAR.corpoP / 2 + 0.004);
  const S = pxPorUnidade(d, quadro.h);
  const Xw = aparelho[0] + (ponto.x / TELA_LARGURA_PX - 0.5) * CELULAR.telaL;
  const Yw = aparelho[1] + (0.5 - ponto.y / TELA_ALTURA_PX) * CELULAR.telaA;
  return {x: quadro.w / 2 + (Xw - cam.posicao[0]) * S, y: quadro.h / 2 - (Yw - cam.posicao[1]) * S, S};
}
