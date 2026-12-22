import * as THREE from 'three';

/**
 * Malha a partir de uma distância (SDF): a forma é descrita por cápsulas e elipsoides que se FUNDEM (mão, manga, ombro), e a
 * superfície sai contínua, sem emenda de peça. Método "surface nets": um vértice por célula cortada, puxado para a superfície;
 * a normal vem do gradiente da própria distância. Determinístico e feito uma vez, na montagem.
 */
export type P3 = [number, number, number];
export type Sdf = (x: number, y: number, z: number) => number;

/** união que funde as duas formas numa faixa de largura `k` */
export const funde = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** cápsula de raio variável (de `ra` em `a` até `rb` em `b`) */
export const capsula = (a: P3, b: P3, ra: number, rb: number): Sdf => {
  const [bx, by, bz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const bb = bx * bx + by * by + bz * bz;
  return (x, y, z) => {
    const [px, py, pz] = [x - a[0], y - a[1], z - a[2]];
    const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / bb));
    return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
  };
};
export const elipsoide = (c: P3, r: P3): Sdf => (x, y, z) => {
  const [px, py, pz] = [x - c[0], y - c[1], z - c[2]];
  const k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  const k1 = Math.hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};

export function malhaSdf(f: Sdf, min: P3, max: P3, passo: number, tom: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / passo) + 1);
  const [nx, ny, nz] = n;
  const v = new Float32Array(nx * ny * nz);
  const id = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[id(i, j, k)] = f(min[0] + i * passo, min[1] + j * passo, min[2] + k * passo);
  const pos: number[] = [];
  const nor: number[] = [];
  const cor: number[] = [];
  const idx: number[] = [];
  const doCubo = new Int32Array(nx * ny * nz).fill(-1);
  const e = passo * 0.4;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let [sx, sy, sz, m] = [0, 0, 0, 0];
        for (let a = 0; a < 8; a++)
          for (let eixo = 0; eixo < 3; eixo++) {
            if ((a >> eixo) & 1) continue;
            const b = a | (1 << eixo);
            const va = v[id(i + (a & 1), j + ((a >> 1) & 1), k + ((a >> 2) & 1))];
            const vb = v[id(i + (b & 1), j + ((b >> 1) & 1), k + ((b >> 2) & 1))];
            if (va < 0 === vb < 0) continue;
            const t = va / (va - vb);
            sx += (a & 1) + (eixo === 0 ? t : 0);
            sy += ((a >> 1) & 1) + (eixo === 1 ? t : 0);
            sz += ((a >> 2) & 1) + (eixo === 2 ? t : 0);
            m++;
          }
        if (m === 0) continue;
        const [x, y, z] = [min[0] + (i + sx / m) * passo, min[1] + (j + sy / m) * passo, min[2] + (k + sz / m) * passo];
        const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
        const l = Math.hypot(...g) || 1;
        doCubo[id(i, j, k)] = pos.length / 3;
        pos.push(x, y, z);
        nor.push(g[0] / l, g[1] / l, g[2] / l);
        const c = tom(x, y, z);
        cor.push(c, c, c);
      }
  const face = (a: number, b: number, c: number, d: number, vira: boolean) => (vira ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d));
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const d0 = v[id(i, j, k)] < 0;
        if (d0 !== v[id(i + 1, j, k)] < 0) face(doCubo[id(i, j - 1, k - 1)], doCubo[id(i, j, k - 1)], doCubo[id(i, j, k)], doCubo[id(i, j - 1, k)], !d0);
        if (d0 !== v[id(i, j + 1, k)] < 0) face(doCubo[id(i - 1, j, k - 1)], doCubo[id(i - 1, j, k)], doCubo[id(i, j, k)], doCubo[id(i, j, k - 1)], !d0);
        if (d0 !== v[id(i, j, k + 1)] < 0) face(doCubo[id(i - 1, j - 1, k)], doCubo[id(i, j - 1, k)], doCubo[id(i, j, k)], doCubo[id(i - 1, j, k)], !d0);
      }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3));
  out.setIndex(idx);
  return out;
}

/** a mesma peça do outro lado do corpo (espelha em x e desvira as faces) */
export function espelhada(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const o = g.clone();
  o.scale(-1, 1, 1);
  const n = o.getAttribute('normal');
  for (let i = 0; i < n.count; i++) n.setXYZ(i, -g.getAttribute('normal').getX(i), g.getAttribute('normal').getY(i), g.getAttribute('normal').getZ(i));
  const ix = o.getIndex()!;
  for (let i = 0; i < ix.count; i += 3) {
    const b = ix.getX(i + 1);
    ix.setX(i + 1, ix.getX(i + 2));
    ix.setX(i + 2, b);
  }
  return o;
}
