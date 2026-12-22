import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {random, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ENTRADA} from '../lib/movimento';
import type {EstadoPlaca, LinhaDoTempoPlaca} from './Arquibancada3D';
import {CARTAO, GEOMETRIA_TORCIDA, piso, texturaHalo, xDaColuna, centroDoCartao, type GeometriaTorcida} from './ArquibancadaTorcida';

/**
 * A ARQUIBANCADA VIVA ("Sócio em dia", r6): a mesma arquitetura da `ArquibancadaTorcida`, agora com GENTE. Cada placa é
 * segurada por um torcedor (tronco, cabeça, braços e punhos em silhueta escura, feitos em código, sem rosto e sem marca), as
 * placas são cartão envernizado levemente abaulado (reflete os refletores do ambiente `AmbienteNoite`) e o concreto tem matéria.
 *
 * Movimento em três camadas: a principal (apagar, onda, virar) vem de `placas`, `crista` e `heroi`; a secundária é o corpo que
 * pula com a placa; a de fundo é o balanço de quem está de pé (≤ 1,2 cm). Tudo função do quadro e da semente.
 */
export type HeroiViva = {
  c: number;
  l: number;
  /** giro em X (rad) somado ao da placa: a virada da marca (a parte de baixo vem para a frente e sobe = negativo) */
  giro: number;
  /** 0..1: a placa endireita (sem inclinação nem balanço), para casar com o plano de frente */
  aprumo: number;
  /** 0..1+: luz própria (núcleo + fio na borda + halo) */
  luz: number;
  visivel: boolean;
};

export type ArquibancadaVivaProps = {
  placas: LinhaDoTempoPlaca;
  semente: string;
  apagada: string;
  emissao: number;
  halo: number;
  heroi: HeroiViva;
  /** quadro em que a crista da onda passa pelo torcedor: ele pula e ergue a placa */
  crista?: (c: number, l: number) => number | undefined;
  /** 0..1: a luz da casa (tudo menos o herói) */
  casa: number;
  /** só estas placas são desenhadas (o que a câmera nunca vê não custa) */
  visivel?: (c: number, l: number) => boolean;
  geometria?: GeometriaTorcida;
};

/** quadros do pulo quando a crista passa */
export const PULO_VIVA = 20;

// ---------------------------------------------------------------------------------------------- geometrias
const tubo = (a: [number, number, number], b: [number, number, number], ra: number, rb: number) => {
  const p = new THREE.Vector3(...a);
  const q = new THREE.Vector3(...b);
  const d = q.clone().sub(p);
  const g = new THREE.CylinderGeometry(rb, ra, d.length(), 9, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  return g;
};
const bola = (x: number, y: number, z: number, r: number, sx = 1, sy = 1, sz = 1) => {
  const g = new THREE.SphereGeometry(r, 12, 9);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
};
/** pinta a peça inteira (multiplica a cor da instância) */
const tom = (g: THREE.BufferGeometry, v: number) => {
  const n = g.index ? g.toNonIndexed() : g;
  n.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 3).fill(v), 3));
  return n;
};
/**
 * o torcedor em volta do CENTRO da placa (0,0,0). Roupa: tronco, ombros e mangas até o punho. Pele: rosto (atrás da placa, como
 * num mosaico de verdade: só o cabelo aparece por cima), mãos e os dedos dobrados na frente da borda, segurando o cartão.
 */
function geometriasDoTorcedor() {
  const tronco = new THREE.CapsuleGeometry(0.17, 0.5, 6, 18);
  tronco.scale(1.14, 1, 0.68);
  tronco.translate(0, -0.55, -0.28);
  const roupa: THREE.BufferGeometry[] = [tom(tronco, 1)];
  const maos: THREE.BufferGeometry[] = [];
  const pele: THREE.BufferGeometry[] = [
    tom(bola(0, 0.13, -0.22, 0.1, 0.94, 1.2, 1.02), 0.8),
    tom(bola(0, 0.178, -0.235, 0.108, 0.98, 1.05, 1.06), 0.07),
    tom(tubo([0, -0.12, -0.27], [0, 0.04, -0.235], 0.058, 0.05), 0.7),
  ];
  for (const s of [-1, 1]) {
    const ombro: [number, number, number] = [s * 0.19, -0.25, -0.27];
    const cotovelo: [number, number, number] = [s * 0.262, -0.5, -0.12];
    const punho: [number, number, number] = [s * 0.224, -0.262, -0.034];
    roupa.push(tom(bola(...ombro, 0.078), 1), tom(tubo(ombro, cotovelo, 0.072, 0.056), 1), tom(bola(...cotovelo, 0.0565), 1), tom(tubo(cotovelo, punho, 0.056, 0.041), 0.92), tom(bola(punho[0], punho[1], punho[2], 0.041, 1, 0.7, 1), 0.8));
    // a palma atrás do cartão e quatro dedos juntos por cima da borda (na cor cheia da pele: é o que a luz mostra)
    maos.push(tom(bola(s * 0.209, -0.205, -0.024, 0.038, 0.72, 1.3, 0.62), 1.5));
    for (let d = 0; d < 4; d++) {
      const y = -0.176 - d * 0.0202;
      const ponta = s * (0.163 + 0.005 * Math.abs(d - 1.2));
      const raio = d === 3 ? 0.0102 : 0.0117;
      maos.push(tom(tubo([s * 0.208, y - 0.002, -0.006], [s * 0.198, y, 0.017], raio, raio), 1.6), tom(tubo([s * 0.198, y, 0.017], [ponta, y + 0.004, 0.0185], raio, raio * 0.88), 1.9), tom(bola(ponta, y + 0.004, 0.0185, raio * 0.89), 1.9), tom(bola(s * 0.198, y, 0.017, raio * 1.02), 1.8));
    }
  }
  return {camisa: mergeGeometries(roupa), pele: mergeGeometries(pele), maos: mergeGeometries(maos)};
}
/** o cartão com quina chanfrada (pega a luz de cima) */
function geometriaPlaca() {
  const ch = 0.0045;
  const r = CARTAO.raio;
  const w = CARTAO.w / 2 - ch;
  const h = CARTAO.h / 2 - ch;
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r);
  s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h);
  s.quadraticCurveTo(-w, h, -w, h - r);
  s.lineTo(-w, -h + r);
  s.quadraticCurveTo(-w, -h, -w + r, -h);
  const g = new THREE.ExtrudeGeometry(s, {depth: CARTAO.e - 2 * ch, bevelEnabled: true, bevelThickness: ch, bevelSize: ch, bevelSegments: 3, curveSegments: 5});
  g.translate(0, 0, -(CARTAO.e - 2 * ch) / 2);
  return g;
}

// ---------------------------------------------------------------------------------------------- materiais
const RUIDO = /* glsl */ `
float rh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(rh(i), rh(i+vec2(1.,0.)), u.x), mix(rh(i+vec2(0.,1.)), rh(i+vec2(1.,1.)), u.x), u.y); }
`;
type Casa = {value: number};

function materialPlaca(uEmissao: {value: number}, uCasa: Casa) {
  const m = new THREE.MeshPhysicalMaterial({color: '#FFFFFF', roughness: 0.52, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.24, envMapIntensity: 1});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uEmissao = uEmissao;
    sh.uniforms.uCasa = uCasa;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSorte;\nattribute float aLuz;\nattribute float aHeroi;\nvarying vec3 vLocal; varying vec3 vTx; varying vec3 vTy; varying float vSorte; varying float vLuz; varying float vHeroi;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvLocal = position; vSorte = aSorte; vLuz = aLuz; vHeroi = aHeroi;\nmat3 mi = mat3(instanceMatrix); vTx = normalize(normalMatrix * (mi * vec3(1.0,0.0,0.0))); vTy = normalize(normalMatrix * (mi * vec3(0.0,1.0,0.0)));',
      );
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uEmissao; uniform float uCasa;\nvarying vec3 vLocal; varying vec3 vTx; varying vec3 vTy; varying float vSorte; varying float vLuz; varying float vHeroi;\n${RUIDO}`)
      // o cartão nunca é um plano perfeito: abaulado de leve (cada um de um jeito), o reflexo do refletor corre por ele
      .replace(
        '#include <clearcoat_normal_fragment_maps>',
        `#include <clearcoat_normal_fragment_maps>
        float curva = 0.55 + 0.75 * vSorte;
        vec3 torto = normalize(vTx) * vLocal.x * curva * (vSorte > 0.5 ? 1.0 : -0.8) + normalize(vTy) * vLocal.y * 0.62;
        float fibra = rn(vLocal.xy * vec2(210.0, 260.0) + vSorte * 91.0) - 0.5;
        normal = normalize(normal + torto + (normalize(vTx) + normalize(vTy)) * fibra * 0.02);
        clearcoatNormal = normalize(clearcoatNormal + torto);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float alto = smoothstep(-0.28, 0.28, vLocal.y);
        totalEmissiveRadiance += vColor.rgb * uEmissao * mix(0.62, 1.14, alto) * (1.0 + 0.05 * fibra);
        // a luz própria do herói: um fio claro na borda e o núcleo mais aceso, no matiz da marca
        vec2 bd = vec2(${(CARTAO.w / 2).toFixed(3)}, ${(CARTAO.h / 2).toFixed(3)}) - abs(vLocal.xy);
        float bordaLuz = exp(-min(bd.x, bd.y) / 0.0075);
        float nucleo = exp(-dot(vLocal.xy, vLocal.xy) / 0.05);
        vec3 luzPropria = vec3(0.036, 0.172, 1.0) * mix(0.92, 1.22, alto) * (0.94 + 0.16 * nucleo) + vec3(0.24, 0.32, 0.5) * bordaLuz * (0.55 + 0.45 * alto);`,
      )
      .replace('#include <opaque_fragment>', 'outgoingLight *= mix(uCasa, 1.0, vHeroi);\noutgoingLight = mix(outgoingLight, luzPropria * (0.9 + 0.12 * max(0.0, vLuz - 1.0)) + 0.06 * min(outgoingLight, vec3(1.0)), 0.94 * clamp(vLuz, 0.0, 1.0));\n#include <opaque_fragment>');
  };
  return m;
}

function materialGente(uCasa: Casa, roughness: number, contra: number) {
  const m = new THREE.MeshStandardMaterial({color: '#FFFFFF', roughness, metalness: 0, envMapIntensity: 0.5, vertexColors: true});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCasa = uCasa;
    sh.uniforms.uContra = {value: contra};
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uCasa; uniform float uContra;')
      // o contraluz do estádio desenha o contorno (a silhueta se separa do degrau sem clarear o corpo)
      .replace(
        '#include <opaque_fragment>',
        `float contra = pow(clamp(1.0 - abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0) * smoothstep(-0.25, 0.75, normal.y);
        outgoingLight += vec3(0.20, 0.33, 0.75) * contra * uContra;
        outgoingLight *= uCasa;\n#include <opaque_fragment>`,
      );
  };
  return m;
}

function materialConcreto(uCasa: Casa) {
  const m = new THREE.MeshStandardMaterial({color: '#FFFFFF', roughness: 0.92, metalness: 0, envMapIntensity: 0.5});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCasa = uCasa;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMundo; varying vec3 vPeca;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMundo = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; vPeca = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uCasa; varying vec3 vMundo; varying vec3 vPeca;\n${RUIDO}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 pc = vec2(vMundo.x, vMundo.z + vMundo.y);
        float mancha = rn(pc * 1.3) * 0.5 + rn(pc * 5.1) * 0.3 + rn(pc * 37.0) * 0.2;
        diffuseColor.rgb *= 0.72 + 0.56 * mancha;
        // sombra de contato: o fundo do degrau (onde pisa a fileira de trás) escurece; a quina da frente gasta clareia
        diffuseColor.rgb *= mix(0.42, 1.0, smoothstep(-0.5, 0.15, vPeca.z));
        diffuseColor.rgb *= 1.0 + 0.45 * smoothstep(0.462, 0.492, vPeca.z);`,
      )
      .replace('#include <opaque_fragment>', 'outgoingLight *= uCasa;\n#include <opaque_fragment>');
  };
  return m;
}

const Concreto: React.FC<{g: GeometriaTorcida; uCasa: Casa}> = ({g, uCasa}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => materialConcreto(uCasa), [uCasa]);
  const pecas = useMemo(() => {
    const largura = g.colunas * g.passo + 1.2;
    const out: {pos: [number, number, number]; tam: [number, number, number]; cor: string}[] = [];
    for (let l = 0; l < g.linhas; l++) {
      const p = piso(l, g);
      const cima = l === g.anelDeCima;
      const fundo = l === g.anelDeCima - 1 ? g.patamar + 1.6 : g.patamar;
      out.push({pos: [0, p.y - 0.06, p.z - fundo / 2], tam: [largura, 0.12, fundo], cor: '#20252F'});
      const alt = cima ? g.espelho + 1 : g.espelho;
      out.push({pos: [0, p.y - alt / 2, p.z + 0.01], tam: [largura, alt, 0.06], cor: '#171B23'});
    }
    out.push({pos: [0, -0.35, 0.55], tam: [largura + 0.4, 1.1, 0.22], cor: '#2B303A'});
    return out;
  }, [g]);
  useLayoutEffect(() => {
    const m = ref.current!;
    const o = new THREE.Object3D();
    pecas.forEach((p, i) => {
      o.position.set(...p.pos);
      o.scale.set(...p.tam);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, new THREE.Color(p.cor));
    });
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor!.needsUpdate = true;
  }, [pecas]);
  return (
    <instancedMesh ref={ref} args={[undefined, mat, pecas.length]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
    </instancedMesh>
  );
};

/** roupa: noite de estádio (azul-marinho, grafite, quase preto): a silhueta apoia, nunca disputa com as placas */
const CAMISAS = ['#131A2B', '#1A2236', '#10141F', '#20263A', '#161B28', '#0E1626'];
/** peles brasileiras, de clara a retinta */
const PELES = ['#8A5A3C', '#6B432C', '#4A2D1E', '#A87552', '#5A3826', '#3A2318'];

export const ArquibancadaViva: React.FC<ArquibancadaVivaProps> = ({placas, semente, apagada, emissao, halo, heroi, crista, casa, visivel, geometria = GEOMETRIA_TORCIDA}) => {
  const g = geometria;
  const frame = useCurrentFrame();
  const {invalidate} = useThree();
  const rPlaca = useRef<THREE.InstancedMesh>(null);
  const rCamisa = useRef<THREE.InstancedMesh>(null);
  const rPele = useRef<THREE.InstancedMesh>(null);
  const rMaos = useRef<THREE.InstancedMesh>(null);
  const rHalo = useRef<THREE.InstancedMesh>(null);
  const uCasa = useMemo<Casa>(() => ({value: 1}), []);
  const uEmissao = useMemo(() => ({value: 0}), []);

  const dados = useMemo(() => {
    const out: {c: number; l: number; heroi: boolean; pos: THREE.Vector3; rot: THREE.Euler; estados: EstadoPlaca[]; crista?: number; fase: number; ritmo: number; altura: number; sorte: number}[] = [];
    for (let l = 0; l < g.linhas; l++)
      for (let c = 0; c < g.colunas; c++) {
        if (g.corredores.includes(c) || (visivel && !visivel(c, l))) continue;
        const r = (k: string) => random(`${semente}-${k}-${c}-${l}`) * 2 - 1;
        out.push({
          c,
          l,
          heroi: c === heroi.c && l === heroi.l,
          pos: centroDoCartao(c, l, g).add(new THREE.Vector3(r('x') * 0.05, r('y') * 0.08, r('z') * 0.06)),
          rot: new THREE.Euler(-0.16 + r('rx') * 0.09, r('ry') * 0.11, r('rz') * 0.08),
          estados: [...placas(c, l)].sort((a, b) => a.de - b.de),
          crista: crista?.(c, l),
          fase: random(`${semente}-fase-${c}-${l}`) * Math.PI * 2,
          ritmo: 0.32 + 0.22 * random(`${semente}-ritmo-${c}-${l}`),
          altura: r('alt') * 0.045,
          sorte: random(`${semente}-sorte-${c}-${l}`),
        });
      }
    return out;
  }, [g, placas, semente, crista, visivel, heroi.c, heroi.l]);
  const n = dados.length;

  const geo = useMemo(() => {
    const placa = geometriaPlaca();
    placa.setAttribute('aSorte', new THREE.InstancedBufferAttribute(new Float32Array(dados.map((d) => d.sorte)), 1));
    placa.setAttribute('aHeroi', new THREE.InstancedBufferAttribute(new Float32Array(dados.map((d) => (d.heroi ? 1 : 0))), 1));
    placa.setAttribute('aLuz', new THREE.InstancedBufferAttribute(new Float32Array(dados.length), 1));
    return {placa, ...geometriasDoTorcedor()};
  }, [dados]);
  const mat = useMemo(() => ({placa: materialPlaca(uEmissao, uCasa), camisa: materialGente(uCasa, 0.95, 0.3), pele: materialGente(uCasa, 1, 0.1), maos: materialGente(uCasa, 0.62, 0.12)}), [uCasa, uEmissao]);
  const texHalo = useMemo(() => texturaHalo(), []);
  const corApagada = useMemo(() => new THREE.Color(apagada), [apagada]);

  useLayoutEffect(() => {
    dados.forEach((d, i) => {
      rCamisa.current!.setColorAt(i, new THREE.Color(CAMISAS[Math.floor(random(`${semente}-camisa-${d.c}-${d.l}`) * CAMISAS.length)]));
      const pele = new THREE.Color(PELES[Math.floor(random(`${semente}-pele-${d.c}-${d.l}`) * PELES.length)]).multiplyScalar(0.42);
      rPele.current!.setColorAt(i, pele);
      rMaos.current!.setColorAt(i, pele);
    });
    rCamisa.current!.instanceColor!.needsUpdate = true;
    rPele.current!.instanceColor!.needsUpdate = true;
    rMaos.current!.instanceColor!.needsUpdate = true;
  }, [dados, semente]);

  useLayoutEffect(() => {
    uCasa.value = casa;
    uEmissao.value = emissao;
    const mp = rPlaca.current!;
    const mh = rHalo.current!;
    const o = new THREE.Object3D();
    const cor = new THREE.Color();
    const anterior = new THREE.Color();
    const luz = geo.placa.getAttribute('aLuz') as THREE.InstancedBufferAttribute;
    const t = frame / 30;
    dados.forEach((d, i) => {
      let k = -1;
      for (let e = 0; e < d.estados.length; e++) if (frame >= d.estados[e].de) k = e;
      const atual = d.estados[Math.max(0, k)];
      const antes = k >= 1 ? d.estados[k - 1] : null;
      const e = ENTRADA(Math.min(1, Math.max(0, (frame - atual.de) / (atual.virada ?? 9))));
      cor.set(atual.cor);
      if (antes) cor.lerp(anterior.set(antes.cor), 1 - e);
      else if (k < 0) cor.copy(corApagada);
      const bA = antes?.brilho ?? 1;
      const brilho = bA + ((atual.brilho ?? 1) - bA) * e;
      cor.multiplyScalar(brilho);

      const aprumo = d.heroi ? heroi.aprumo : 0;
      const vivo = 1 - aprumo;
      const w = 2 * Math.PI * d.ritmo * t + d.fase;
      const balX = Math.sin(w) * 0.012 * vivo;
      const balY = Math.sin(w * 2 + 1.1) * 0.005 * vivo;
      const balR = Math.sin(w + 0.7) * 0.016 * vivo;
      // o pulo: agacha 2 quadros (antecipação), sobe com o corpo e assenta; a placa chega 1 quadro depois do corpo
      const pulo = (f: number) => {
        if (d.crista === undefined) return 0;
        const p = (f - d.crista + 3) / PULO_VIVA;
        if (p <= 0 || p >= 1) return 0;
        return p < 0.15 ? -0.14 * Math.sin((Math.PI * p) / 0.15) : Math.sin((Math.PI * (p - 0.15)) / 0.85);
      };
      const pc = pulo(frame);
      const pp = pulo(frame - 1);
      const some = d.heroi && !heroi.visivel ? 0.0001 : 1;
      const giro = d.heroi ? heroi.giro : 0;

      o.position.set(d.pos.x + balX, d.pos.y + balY + 0.24 * pp, d.pos.z + 0.05 * pp);
      o.rotation.set(d.rot.x * vivo + giro - 0.26 * Math.max(0, pp), d.rot.y * vivo, (d.rot.z + balR) * (d.heroi ? vivo : 1));
      o.scale.setScalar(some);
      o.updateMatrix();
      mp.setMatrixAt(i, o.matrix);
      mp.setColorAt(i, cor);
      // as mãos andam com o cartão; na virada do herói elas soltam (o cartão gira entre os dedos)
      o.rotation.x -= giro;
      o.scale.setScalar(1);
      if (giro !== 0) o.position.z -= 0.05 * Math.min(1, Math.abs(giro));
      o.updateMatrix();
      rMaos.current!.setMatrixAt(i, o.matrix);
      luz.setX(i, d.heroi ? heroi.luz : 0);

      // o corpo acompanha a placa (e fica de pé quando ela gira no herói)
      o.position.set(d.pos.x + balX * 0.7, d.pos.y + d.altura * vivo + balY + 0.15 * pc, d.pos.z - 0.012);
      o.rotation.set(0, d.rot.y * 0.8 * vivo, balR * 0.8);
      o.scale.setScalar(1);
      o.updateMatrix();
      rCamisa.current!.setMatrixAt(i, o.matrix);
      rPele.current!.setMatrixAt(i, o.matrix);

      const f = (halo * Math.max(0, brilho - 0.35) + (d.heroi ? 0.85 * heroi.luz : 0)) * (d.heroi ? 1 : casa);
      o.position.set(d.pos.x + balX, d.pos.y + 0.24 * pp, d.pos.z - 0.06);
      o.rotation.set(0, 0, 0);
      const tam = f > 0.002 && some === 1 ? (d.heroi ? 1.1 + 0.8 * heroi.luz : 1.05) : 0.0001;
      o.scale.set(tam * 0.92, tam * 1.12, 1);
      o.updateMatrix();
      mh.setMatrixAt(i, o.matrix);
      mh.setColorAt(i, cor.set(atual.cor).multiplyScalar(f));
    });
    luz.needsUpdate = true;
    for (const m of [mp, rCamisa.current!, rPele.current!, rMaos.current!, mh]) m.instanceMatrix.needsUpdate = true;
    mp.instanceColor!.needsUpdate = true;
    mh.instanceColor!.needsUpdate = true;
    invalidate();
  }, [frame, dados, geo, corApagada, emissao, halo, casa, heroi, uCasa, uEmissao, invalidate]);

  return (
    <group>
      <Concreto g={g} uCasa={uCasa} />
      <instancedMesh ref={rCamisa} args={[geo.camisa, mat.camisa, n]} frustumCulled={false} />
      <instancedMesh ref={rPele} args={[geo.pele, mat.pele, n]} frustumCulled={false} />
      <instancedMesh ref={rMaos} args={[geo.maos, mat.maos, n]} frustumCulled={false} />
      <instancedMesh ref={rPlaca} args={[geo.placa, mat.placa, n]} frustumCulled={false} />
      <instancedMesh ref={rHalo} args={[undefined, undefined, n]} frustumCulled={false} renderOrder={1}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texHalo} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </instancedMesh>
      {g.corredores.flatMap((c) =>
        [[0, g.anelDeCima - 1], [g.anelDeCima, g.linhas - 1]].map(([l0, l1]) => {
          const a = piso(l0, g);
          const b = piso(l1, g);
          const p0 = new THREE.Vector3(xDaColuna(c, g), a.y + 0.95, a.z - 0.45);
          const p1 = new THREE.Vector3(xDaColuna(c, g), b.y + 0.95, b.z - 0.45);
          const dir = p1.clone().sub(p0);
          return (
            <mesh key={`${c}-${l0}`} position={p0.clone().add(p1).multiplyScalar(0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())}>
              <cylinderGeometry args={[0.025, 0.025, dir.length(), 8]} />
              <meshStandardMaterial color="#4A505B" roughness={0.4} metalness={0.6} />
            </mesh>
          );
        }),
      )}
    </group>
  );
};

/**
 * O que as placas e o verniz refletem: a noite do estádio (caixa escura, duas fileiras de refletores no alto à frente, um
 * brilho azul baixo da própria torcida). PMREM gerado uma vez; nenhum arquivo externo.
 */
export const AmbienteNoite: React.FC<{intensidade?: number}> = ({intensidade = 0.55}) => {
  const {gl, scene} = useThree();
  useLayoutEffect(() => {
    const amb = new THREE.Scene();
    amb.add(new THREE.Mesh(new THREE.BoxGeometry(40, 40, 40), new THREE.MeshBasicMaterial({color: '#05070D', side: THREE.BackSide})));
    const luz = (w: number, h: number, cor: string, forca: number, pos: [number, number, number]) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(cor).multiplyScalar(forca), side: THREE.DoubleSide}));
      p.position.set(...pos);
      p.lookAt(0, 0, 0);
      amb.add(p);
    };
    // banco de refletores do outro lado do campo: blocos separados (o reflexo no verniz lê como lâmpada, não como degradê)
    for (let i = -3; i <= 3; i++) luz(2.2, 1.5, '#E8EEFF', 9, [i * 3.4, 9.5 + 0.4 * Math.abs(i), 14]);
    luz(30, 1.1, '#BFD0FF', 1.6, [0, 5.4, 16]);
    luz(30, 4, COR_TORCIDA, 0.5, [0, -4, 14]);
    luz(20, 3, '#E8EEFF', 3, [0, 14, -10]);
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(amb, 0.015);
    scene.environment = rt.texture;
    scene.environmentIntensity = intensidade;
    return () => {
      scene.environment = null;
      rt.dispose();
      pm.dispose();
    };
  }, [gl, scene, intensidade]);
  return null;
};
const COR_TORCIDA = '#2E6BFF';
