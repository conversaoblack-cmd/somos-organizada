import {useThree} from '@react-three/fiber';
import {Bloom, DepthOfField, EffectComposer, Vignette} from '@react-three/postprocessing';
import React, {useEffect, useLayoutEffect, useMemo, useRef} from 'react';
import {continueRender, delayRender, random, useCurrentFrame} from 'remotion';
import * as THREE from 'three';

/**
 * Atmosfera e acabamento do mundo 3D (skill `somos-luz-e-acabamento`): pós-processamento por plano, feixes de refletor e
 * névoa. Tudo é função do quadro (nenhum `useFrame` nosso; o `EffectComposer` desenha no `advance` do `ThreeCanvas`).
 * Só para o MUNDO (capítulo). A tela do produto nunca passa por aqui.
 */

export type Pos = {
  /** ponto do mundo em foco (o herói) */
  foco: [number, number, number];
  /** metros em foco em volta do herói */
  faixa?: number;
  /** tamanho do desfoque fora da faixa (0 = sem DOF) */
  bokeh: number;
  /** força do bloom (só o que passa de 1,0 floresce: refletor, placa reacesa; a tela nunca entra aqui) */
  bloom: number;
};

/**
 * O `EffectComposer` nasce num efeito do React e os passes chegam em commits seguintes: o 1º `advance` do `ThreeCanvas`
 * (no mount) desenha ANTES de ele existir e o quadro sai preto. No 1º quadro de cada montagem, este componente segura o
 * render (`delayRender`), espera 4 quadros do navegador e desenha de novo, já com o composer inteiro.
 */
const DesenharComComposer: React.FC = () => {
  const {advance} = useThree();
  const frame = useCurrentFrame();
  const pronto = useRef(false);
  useEffect(() => {
    if (pronto.current) return;
    const h = delayRender('composer do pós-processamento');
    let n = 0;
    let id = 0;
    const passo = () => {
      if (++n < 4) {
        id = requestAnimationFrame(passo);
        return;
      }
      advance(performance.now());
      pronto.current = true;
      continueRender(h);
    };
    id = requestAnimationFrame(passo);
    return () => {
      cancelAnimationFrame(id);
      continueRender(h);
    };
  }, [frame, advance]);
  return null;
};

/** Composer do plano: DOF no herói → bloom por luminância → vinheta leve. */
export const Acabamento: React.FC<Pos> = ({foco, faixa = 1.1, bokeh, bloom}) => (
  <>
    <EffectComposer multisampling={4}>
      <DepthOfField target={foco} worldFocusRange={faixa} bokehScale={bokeh} />
      <Bloom mipmapBlur luminanceThreshold={1.05} luminanceSmoothing={0.15} intensity={bloom} radius={0.62} levels={6} />
      <Vignette offset={0.42} darkness={0.28} />
    </EffectComposer>
    <DesenharComComposer />
  </>
);

const vertFeixe = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz);
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`;

// hash sem seno (estável em WebGL por software); `deriva` vem do quadro
const fragFeixe = /* glsl */ `
uniform vec3 cor;
uniform float forca;
uniform float deriva;
varying vec3 vN;
varying vec3 vV;
varying vec2 vUv;
float h(float n) { return fract(fract(n * 0.1031) * (fract(n * 0.1031) + 33.33) * 2.0); }
float ruido(float x) { float i = floor(x); float f = fract(x); float u = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), u); }
void main() {
  // meio do cone (de frente para a câmera) mais aceso, bordas somem macio
  float frente = abs(dot(normalize(vN), normalize(vV)));
  float corpo = frente * frente * frente;
  // mais forte perto do refletor (uv.y = 1 no topo) e some antes de tocar a arquibancada
  float t = clamp(vUv.y, 0.0, 1.0);
  float queda = mix(0.45, 1.0, t) * smoothstep(0.0, 0.18, t);
  // fiapos de poeira na luz, andando devagar (nunca piscando)
  float fiapo = 0.72 + 0.28 * ruido(vUv.x * 22.0 + deriva) * ruido(vUv.y * 5.0 - deriva * 0.35);
  gl_FragColor = vec4(cor * forca * corpo * queda * fiapo, 1.0);
}`;

export type FeixeProps = {
  /** a lâmpada (topo do cone) */
  de: [number, number, number];
  /** para onde a luz aponta (base do cone) */
  para: [number, number, number];
  raioTopo?: number;
  raioBase?: number;
  forca: number;
  cor?: string;
  /** quadro (a poeira na luz anda com ele) */
  quadro: number;
};

/** Feixe de refletor visível na névoa: cone aberto, aditivo, sem escrever profundidade. */
export const Feixe: React.FC<FeixeProps> = ({de, para, raioTopo = 0.35, raioBase = 4, forca, cor = '#E8EEFF', quadro}) => {
  const {geo, meio, quat} = useMemo(() => {
    const a = new THREE.Vector3(...de);
    const b = new THREE.Vector3(...para);
    const dir = a.clone().sub(b);
    const g = new THREE.CylinderGeometry(raioTopo, raioBase, dir.length(), 48, 1, true);
    return {
      geo: g,
      meio: a.clone().add(b).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()),
    };
  }, [de, para, raioTopo, raioBase]);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertFeixe,
        fragmentShader: fragFeixe,
        uniforms: {cor: {value: new THREE.Color(cor)}, forca: {value: forca}, deriva: {value: 0}},
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        toneMapped: false,
      }),
    [cor], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useLayoutEffect(() => {
    mat.uniforms.forca.value = forca;
    mat.uniforms.deriva.value = quadro * 0.045;
  }, [mat, forca, quadro]);
  useLayoutEffect(() => () => {
    geo.dispose();
    mat.dispose();
  }, [geo, mat]);
  return <mesh geometry={geo} material={mat} position={meio} quaternion={quat} renderOrder={2} />;
};

/** textura de névoa (ruído de valor em 4 oitavas, semente fixa), feita uma vez em canvas */
function texturaNevoa(semente: string) {
  const N = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(N, N);
  const grade = (k: number) => {
    const G = 4 * k;
    const v: number[] = [];
    for (let i = 0; i < G * G; i++) v.push(random(`${semente}-${k}-${i}`));
    return (x: number, y: number) => {
      const gx = (x / N) * G;
      const gy = (y / N) * G;
      const x0 = Math.floor(gx);
      const y0 = Math.floor(gy);
      const fx = gx - x0;
      const fy = gy - y0;
      const s = (t: number) => t * t * (3 - 2 * t);
      const at = (i: number, j: number) => v[((j + G) % G) * G + ((i + G) % G)];
      const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * s(fx);
      const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * s(fx);
      return a + (b - a) * s(fy);
    };
  };
  const oitavas = [grade(1), grade(2), grade(4), grade(8)];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const n = oitavas.reduce((acc, o, i) => acc + o(x, y) / 2 ** i, 0) / 1.875;
      const c = Math.max(0, Math.min(1, (n - 0.35) * 2.2));
      const p = (y * N + x) * 4;
      img.data[p] = img.data[p + 1] = img.data[p + 2] = 255;
      img.data[p + 3] = Math.round(c * 255);
    }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Névoa com volume: camadas de ruído em profundidades diferentes, aditivas e fracas, andando devagar para o lado (cada
 * camada num ritmo: a paralaxe dá o volume). Só no plano de capítulo que a peça escolher (uma vez por peça).
 */
export const Nevoa: React.FC<{camadas: {z: number; y: number; largura: number; altura: number}[]; forca: number; quadro: number; cor?: string}> = ({
  camadas,
  forca,
  quadro,
  cor = '#9DB2E6',
}) => {
  const tex = useMemo(() => texturaNevoa('nevoa'), []);
  const mats = useMemo(
    () =>
      camadas.map((_, i) => {
        const t = tex.clone();
        t.needsUpdate = true;
        t.repeat.set(1.4, 0.8);
        t.offset.set(random(`nevoa-o-${i}`), random(`nevoa-p-${i}`));
        return new THREE.MeshBasicMaterial({map: t, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false});
      }),
    [camadas, tex, cor],
  );
  useLayoutEffect(() => {
    mats.forEach((m, i) => {
      m.opacity = forca * (0.7 + 0.3 * random(`nevoa-f-${i}`));
      m.map!.offset.x = random(`nevoa-o-${i}`) + quadro * (0.0009 + 0.0005 * i) * (i % 2 ? -1 : 1);
    });
  }, [mats, forca, quadro]);
  return (
    <group>
      {camadas.map((c, i) => (
        <mesh key={i} position={[0, c.y, c.z]} material={mats[i]} renderOrder={1}>
          <planeGeometry args={[c.largura, c.altura]} />
        </mesh>
      ))}
    </group>
  );
};
