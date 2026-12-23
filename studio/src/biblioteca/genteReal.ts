import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';

/** TESTE (não aprovado): pessoas e mãos de biblioteca (Rocketbox, MIT; Godot XR Tools, CC0), já posadas, no lugar das de código. */
type Malha = {p: number[]; n: number[]; u: number[]; i: number[]};
export type PessoaReal = {corpo: THREE.BufferGeometry; cabeca: THREE.BufferGeometry; roupa: THREE.Texture; relevo: THREE.Texture; rosto: THREE.Texture};
export type GenteReal = {maos: THREE.BufferGeometry; pessoas: PessoaReal[]};
const geo = (...ms: Malha[]) => {
  const p: number[] = [], n: number[] = [], u: number[] = [], i: number[] = [];
  for (const m of ms) {
    const b = p.length / 3;
    for (const v of m.p) p.push(v);
    for (const v of m.n) n.push(v);
    for (const v of m.u) u.push(v);
    for (const v of m.i) i.push(v + b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(p.length).fill(1), 3));
  g.setIndex(i);
  return g;
};
let pronta: Promise<GenteReal> | null = null;
async function carrega(): Promise<GenteReal> {
  const json = async (n: string) => (await fetch(staticFile(`teste3d/${n}.json`))).json();
  const tex = async (n: string, cor: boolean) => {
    const t = await new THREE.TextureLoader().loadAsync(staticFile(`teste3d/${n}.png`));
    if (cor) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const maos = await json('maos');
  const pessoas = await Promise.all(
    ['rb20', 'rb04'].map(async (d) => {
      const j = await json(d);
      return {corpo: geo(j.corpo), cabeca: geo(j.cabeca), roupa: await tex(`${d}_roupa`, true), relevo: await tex(`${d}_normal`, false), rosto: await tex(`${d}_cabeca`, true)};
    }),
  );
  return {maos: geo(...maos), pessoas};
}
export function useGenteReal(liga: boolean) {
  const [g, setG] = useState<GenteReal>();
  useEffect(() => {
    if (!liga) return;
    const h = delayRender('gente real');
    (pronta ??= carrega()).then((v) => {
      setG(v);
      requestAnimationFrame(() => requestAnimationFrame(() => continueRender(h)));
    });
  }, [liga]);
  return g;
}
