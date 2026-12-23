import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {random, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ENTRADA} from '../lib/movimento';
import {capsula, elipsoide, espelhada, funde, malhaSdf, type P3, type Sdf} from './malhaSdf';
import type {GenteReal} from './genteReal';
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
  /** desloca um torcedor (m): ex. o vizinho que atrapalha o close */
  afasta?: (c: number, l: number) => [number, number, number];
  /** a pele de um torcedor escolhida à mão (o trio do close); sem ela, sorteia */
  pele?: (c: number, l: number) => string | undefined;
  /** TESTE: pessoas e mãos de biblioteca para quem está perto */
  gente?: GenteReal;
};

/** quadros do pulo quando a crista passa */
export const PULO_VIVA = 20;

// ---------------------------------------------------------------------------------------------- geometrias
/**
 * O torcedor em volta do CENTRO da placa (0,0,0), feito de superfícies contínuas (`malhaSdf`). Roupa: moletom com punho. Pele:
 * rosto (atrás da placa, como num mosaico de verdade: só o cabelo aparece por cima) e as mãos, com os dedos dobrados na frente da
 * borda, segurando o cartão. `perto` = malha fina, para quem está no close; o resto da arquibancada usa a leve.
 */
const PUNHO: P3 = [0.226, -0.268, -0.036];
const COTOVELO: P3 = [0.268, -0.5, -0.12];
const OMBRO: P3 = [0.17, -0.27, -0.27];

function maoDireita(perto: boolean) {
  // quatro dedos em leque leve, cada um com três falanges: sai do nó atrás da borda, dobra por cima dela e a ponta pousa no cartão
  const dedos = [
    {y: -0.174, dy: 0.007, ponta: 0.158, r: 0.0113},
    {y: -0.1945, dy: 0.0022, ponta: 0.1525, r: 0.0118},
    {y: -0.215, dy: -0.0024, ponta: 0.1565, r: 0.0114},
    {y: -0.234, dy: -0.0072, ponta: 0.1675, r: 0.0098},
  ].map((d) => {
    const no: P3 = [0.2215, d.y, -0.012];
    const dobra: P3 = [0.2065, d.y + 0.15 * d.dy, 0.0172];
    const meio: P3 = [0.5 * (0.2065 + d.ponta) + 0.002, d.y + 0.6 * d.dy, 0.0212];
    const ponta: P3 = [d.ponta, d.y + d.dy, 0.0162];
    const partes = [capsula(no, dobra, d.r * 1.08, d.r), capsula(dobra, meio, d.r * 1.02, d.r * 0.9), capsula(meio, ponta, d.r * 0.93, d.r * 0.8)];
    const f: Sdf = (x, y, z) => funde(funde(partes[0](x, y, z), partes[1](x, y, z), 0.004), partes[2](x, y, z), 0.004);
    return {f, ponta: ponta[0], pontaY: ponta[1], pontaZ: ponta[2], meioX: meio[0], meioY: meio[1], r: d.r};
  });
  const palma = elipsoide([0.2165, -0.206, -0.0215], [0.0235, 0.043, 0.0185]);
  const base = capsula([0.2185, -0.222, -0.024], PUNHO, 0.026, 0.0235);
  const polegar = capsula([0.212, -0.2, -0.03], [0.176, -0.168, -0.0235], 0.0135, 0.0108);
  const f: Sdf = (x, y, z) => {
    let d = dedos[0].f(x, y, z);
    for (let i = 1; i < 4; i++) d = funde(d, dedos[i].f(x, y, z), 0.0022);
    return funde(funde(funde(palma(x, y, z), base(x, y, z), 0.016), polegar(x, y, z), 0.012), d, 0.009);
  };
  const passo = perto ? 0.0021 : 0.0062;
  return malhaSdf(f, [0.13, -0.3, -0.068], [0.262, -0.145, 0.044], passo, (x, y, z) => {
    if (!perto) return 1.8;
    let t = 1.72;
    for (const d of dedos) {
      // a unha: placa clara no dorso da ponta; a dobra de cada junta escurece um pouco
      const u = Math.hypot((x - d.ponta - 0.0015) / 0.0078, (y - d.pontaY) / 0.0062);
      if (z > d.pontaZ + 0.35 * d.r) t = Math.max(t, 1.72 + 0.75 * (1 - THREE.MathUtils.smoothstep(u, 0.78, 1)));
      t -= 0.3 * Math.exp(-Math.pow((x - d.meioX) / 0.0022, 2)) * Math.exp(-Math.pow((y - d.meioY) / 0.009, 2)) * (z > 0.012 ? 1 : 0);
    }
    return t;
  });
}
function mangaDireita(perto: boolean) {
  const braco = capsula(OMBRO, COTOVELO, 0.074, 0.06);
  const ante = capsula(COTOVELO, PUNHO, 0.058, 0.0375);
  const eixo = new THREE.Vector3(PUNHO[0] - COTOVELO[0], PUNHO[1] - COTOVELO[1], PUNHO[2] - COTOVELO[2]);
  const compr = eixo.length();
  eixo.normalize();
  const f: Sdf = (x, y, z) => {
    // ao longo do antebraço: as dobras do moletom (mais juntas perto do punho e do cotovelo) e o punho de malha, justo e com borda
    const s = (x - COTOVELO[0]) * eixo.x + (y - COTOVELO[1]) * eixo.y + (z - COTOVELO[2]) * eixo.z;
    const volta = Math.atan2(z - COTOVELO[2] - s * eixo.z, x - COTOVELO[0] - s * eixo.x);
    const dentro = THREE.MathUtils.smoothstep(s, -0.09, 0.03) * (1 - THREE.MathUtils.smoothstep(s, compr - 0.062, compr - 0.048));
    const dobra = 0.0036 * Math.sin(s * 118 + 1.6 * Math.sin(volta + 0.6) + 5 * s * s * 40) * (0.45 + 0.55 * Math.sin(volta * 1.5 + 2)) + 0.0022 * Math.sin(s * 61 - 2.1 * volta);
    let d = funde(braco(x, y, z), ante(x, y, z) - dobra * dentro, 0.03);
    // a boca da manga corta em cima do punho
    const corte = s - (compr - 0.012);
    const punho = THREE.MathUtils.smoothstep(s, compr - 0.052, compr - 0.046);
    d += 0.0036 * punho - 0.0007 * punho * Math.sin(volta * 26);
    return Math.max(d, corte);
  };
  return malhaSdf(f, [0.07, -0.585, -0.36], [0.36, -0.215, 0.03], perto ? 0.0062 : 0.017, () => 0.95);
}
type MalhasDoTorcedor = {camisa: THREE.BufferGeometry; pele: THREE.BufferGeometry; maos: THREE.BufferGeometry};
/** montadas uma vez por aba: o rastro desenha a cena até 15 vezes no mesmo quadro */
const prontas: Record<string, MalhasDoTorcedor> = {};
function geometriasDoTorcedor(perto: boolean): MalhasDoTorcedor {
  return (prontas[String(perto)] ??= montarTorcedor(perto));
}
function montarTorcedor(perto: boolean): MalhasDoTorcedor {
  const tronco = elipsoide([0, -0.62, -0.28], [0.205, 0.44, 0.13]);
  const ombros = capsula([-0.13, -0.285, -0.278], [0.13, -0.285, -0.278], 0.072, 0.072);
  const gola = capsula([0, -0.21, -0.275], [0, -0.165, -0.262], 0.078, 0.066);
  const roupa = malhaSdf((x, y, z) => funde(funde(tronco(x, y, z), ombros(x, y, z), 0.09), gola(x, y, z), 0.045), [-0.25, -1.1, -0.45], [0.25, -0.08, -0.1], perto ? 0.013 : 0.03, () => 1);
  const cranio = elipsoide([0, 0.125, -0.225], [0.088, 0.122, 0.1]);
  const cabelo = elipsoide([0, 0.168, -0.238], [0.1, 0.1, 0.106]);
  const pescoco = capsula([0, -0.14, -0.262], [0, 0.04, -0.235], 0.054, 0.05);
  const cabeca = malhaSdf(
    (x, y, z) => funde(Math.min(cranio(x, y, z), cabelo(x, y, z)), pescoco(x, y, z), 0.03),
    [-0.13, -0.18, -0.37],
    [0.13, 0.29, -0.1],
    perto ? 0.011 : 0.024,
    (x, y, z) => (cabelo(x, y, z) < cranio(x, y, z) ? 0.07 : 0.78),
  );
  const manga = mangaDireita(perto);
  const mao = maoDireita(perto);
  return {camisa: mergeGeometries([roupa, manga, espelhada(manga)]), pele: cabeca, maos: mergeGeometries([mao, espelhada(mao)])};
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
/** pixel inválido (normal degenerada na quina) não pode chegar ao bloom: virava um clarão branco de 1 quadro */
const LIMPA = 'if (!(dot(outgoingLight, vec3(1.0)) < 1e4)) outgoingLight = vec3(0.0);';
type Casa = {value: number};

function materialPlaca(uEmissao: {value: number}, uCasa: Casa) {
  const m = new THREE.MeshPhysicalMaterial({color: '#FFFFFF', roughness: 0.52, metalness: 0, clearcoat: 0.32, clearcoatRoughness: 0.42, envMapIntensity: 0.55});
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
      .replace('#include <opaque_fragment>', '// só o herói brilha acima de 1: o reflexo das outras placas não vira estrela no bloom\noutgoingLight = min(outgoingLight, mix(vec3(0.55, 0.72, 1.0), vec3(1.25), vHeroi)); // o herói também tem teto\n// o reflexo frio somava vermelho no azul escuro e a placa puxava para o lilás\noutgoingLight.r = mix(min(outgoingLight.r, 0.3 * outgoingLight.g), outgoingLight.r, vHeroi);\noutgoingLight.g = mix(min(outgoingLight.g, 0.42 * outgoingLight.b), outgoingLight.g, vHeroi);\noutgoingLight *= mix(uCasa, 1.0, vHeroi);\noutgoingLight = mix(outgoingLight, luzPropria * (0.9 + 0.12 * max(0.0, vLuz - 1.0)) + 0.03 * min(outgoingLight, vec3(1.0)), 0.94 * clamp(vLuz, 0.0, 1.0));\n' + LIMPA + '\n#include <opaque_fragment>');
  };
  return m;
}

function materialGente(uCasa: Casa, roughness: number, contra: number, cabelo = false) {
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
        ${cabelo ? 'outgoingLight *= mix(0.22, 1.0, smoothstep(0.10, 0.34, dot(texture2D(map, vMapUv).rgb, vec3(0.3, 0.59, 0.11))));' : ''}
        outgoingLight *= uCasa;\n${LIMPA}\n#include <opaque_fragment>`,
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
      .replace('#include <opaque_fragment>', 'outgoingLight *= uCasa;\n' + LIMPA + '\n#include <opaque_fragment>');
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

export const ArquibancadaViva: React.FC<ArquibancadaVivaProps> = ({placas, semente, apagada, emissao, halo, heroi, crista, casa, visivel, afasta, pele: peleDe, gente, geometria = GEOMETRIA_TORCIDA}) => {
  const g = geometria;
  const frame = useCurrentFrame();
  const {invalidate} = useThree();
  const rPlaca = useRef<THREE.InstancedMesh>(null);
  // a gente em duas malhas: [leve, fina]. Quem está a até 2 lugares do herói (o close) usa a fina; o resto, a leve
  const rCamisa = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
  const rPele = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
  const rMaos = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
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
          pos: centroDoCartao(c, l, g).add(new THREE.Vector3(r('x') * 0.05, r('y') * 0.08, r('z') * 0.06)).add(new THREE.Vector3(...(afasta?.(c, l) ?? [0, 0, 0]))),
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
  }, [g, placas, semente, crista, visivel, afasta, heroi.c, heroi.l]);
  const n = dados.length;
  const malha = useMemo(() => {
    const conta = [0, 0];
    const onde = dados.map((d) => {
      const k = Math.abs(d.c - heroi.c) <= 2 && Math.abs(d.l - heroi.l) <= 2 ? 1 : 0;
      return {k, i: conta[k]++};
    });
    return {onde, conta};
  }, [dados, heroi.c, heroi.l]);

  const geo = useMemo(() => {
    const placa = geometriaPlaca();
    placa.setAttribute('aSorte', new THREE.InstancedBufferAttribute(new Float32Array(dados.map((d) => d.sorte)), 1));
    placa.setAttribute('aHeroi', new THREE.InstancedBufferAttribute(new Float32Array(dados.map((d) => (d.heroi ? 1 : 0))), 1));
    placa.setAttribute('aLuz', new THREE.InstancedBufferAttribute(new Float32Array(dados.length), 1));
    return {placa, gente: [geometriasDoTorcedor(false), geometriasDoTorcedor(true)]};
  }, [dados]);
  const mat = useMemo(() => ({placa: materialPlaca(uEmissao, uCasa), camisa: materialGente(uCasa, 0.95, 0.3), pele: materialGente(uCasa, 1, 0.1), maos: materialGente(uCasa, 0.62, 0.12)}), [uCasa, uEmissao]);
  const matReal = useMemo(
    () =>
      gente?.pessoas.map((p) => {
        const corpo = materialGente(uCasa, 1, 0.1);
        corpo.map = p.roupa;
        corpo.normalMap = p.relevo;
        corpo.normalScale.set(0.75, 0.75);
        const cabeca = materialGente(uCasa, 0.95, 0.08, true);
        cabeca.map = p.rosto;
        return {corpo, cabeca};
      }),
    [gente, uCasa],
  );
  const rReal = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
  const texHalo = useMemo(() => texturaHalo(), []);
  const corApagada = useMemo(() => new THREE.Color(apagada), [apagada]);

  useLayoutEffect(() => {
    dados.forEach((d, i) => {
      const {k: q, i: j} = malha.onde[i];
      rCamisa[q].current!.setColorAt(j, new THREE.Color(CAMISAS[Math.floor(random(`${semente}-camisa-${d.c}-${d.l}`) * CAMISAS.length)]));
      const pele = new THREE.Color(peleDe?.(d.c, d.l) ?? PELES[Math.floor(random(`${semente}-pele-${d.c}-${d.l}`) * PELES.length)]).multiplyScalar(0.42);
      rPele[q].current!.setColorAt(j, pele);
      rMaos[q].current!.setColorAt(j, pele);
    });
    for (const r of [...rCamisa, ...rPele, ...rMaos]) if (r.current!.instanceColor) r.current!.instanceColor.needsUpdate = true;
  }, [dados, semente, malha, peleDe]);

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
      const pp = pulo(frame - 1);
      const some = d.heroi && !heroi.visivel ? 0.0001 : 1;
      const giro = d.heroi ? heroi.giro : 0;

      o.position.set(d.pos.x + balX, d.pos.y + balY + 0.24 * pp, d.pos.z + 0.05 * pp);
      o.rotation.set(d.rot.x * vivo + giro - 0.1 * Math.max(0, pp), d.rot.y * vivo, (d.rot.z + balR) * (d.heroi ? vivo : 1));
      o.scale.setScalar(some);
      o.updateMatrix();
      mp.setMatrixAt(i, o.matrix);
      mp.setColorAt(i, cor);
      // as mãos andam com o cartão; na virada do herói elas soltam (o cartão gira entre os dedos)
      o.rotation.x -= giro;
      o.scale.setScalar(1);
      if (giro !== 0) o.position.z -= 0.05 * Math.min(1, Math.max(0, (Math.abs(giro) - 0.12) / 0.38)); // assentada, a mão volta inteira para a frente do cartão
      o.updateMatrix();
      const {k: q, i: j} = malha.onde[i];
      rMaos[q].current!.setMatrixAt(j, o.matrix);
      luz.setX(i, d.heroi ? heroi.luz : 0);

      // o corpo acompanha a placa (e fica de pé quando ela gira no herói)
      o.position.set(d.pos.x + balX * 0.7, d.pos.y + d.altura * vivo + balY + 0.24 * pp, d.pos.z + 0.05 * pp - 0.012 - (giro !== 0 ? 0.42 * Math.sin(Math.min(Math.PI / 2, Math.abs(giro))) : 0)); // quem vira a placa recua: a borda não corta a cabeça
      o.rotation.set(0, d.rot.y * 0.8 * vivo, balR * 0.8);
      o.scale.setScalar(1);
      o.updateMatrix();
      rCamisa[q].current!.setMatrixAt(j, o.matrix);
      rPele[q].current!.setMatrixAt(j, o.matrix);

      const f = (halo * Math.max(0, brilho - 0.35) + (d.heroi ? 0.6 * heroi.luz : 0)) * (d.heroi ? 1 : casa);
      o.position.set(d.pos.x + balX, d.pos.y + 0.24 * pp, d.pos.z - (d.heroi ? 0.5 : 0.06)); // o do herói fica ATRÁS do corpo: na frente dele, cortava os braços no cotovelo
      o.rotation.set(0, 0, 0);
      const tam = f > 0.002 && some === 1 ? (d.heroi ? 1.05 + 0.5 * heroi.luz : 1.05) : 0.0001;
      o.scale.set(tam * 0.92, tam * 1.12, 1);
      o.updateMatrix();
      mh.setMatrixAt(i, o.matrix);
      mh.setColorAt(i, cor.set(atual.cor).multiplyScalar(f));
    });
    luz.needsUpdate = true;
    for (const m of [mp, mh, ...[...rCamisa, ...rPele, ...rMaos].map((r) => r.current!)]) m.instanceMatrix.needsUpdate = true;
    mp.instanceColor!.needsUpdate = true;
    mh.instanceColor!.needsUpdate = true;
    invalidate();
  }, [frame, dados, malha, geo, corApagada, emissao, halo, casa, heroi, uCasa, uEmissao, invalidate]);

  // TESTE: copia as matrizes e as cores de quem está perto para a pessoa de biblioteca (metade cada uma)
  useLayoutEffect(() => {
    if (!gente) return;
    const m = new THREE.Matrix4();
    const cor = new THREE.Color();
    dados.forEach((d, i) => {
      const {k, i: j} = malha.onde[i];
      if (!k) return;
      const qual = (d.c + d.l) % 2; // o herói (20, 6) usa a primeira
      for (const q of [0, 1]) {
        const [rc, rh] = [rReal[2 * q].current!, rReal[2 * q + 1].current!];
        rCamisa[1].current!.getMatrixAt(j, m);
        if (q !== qual) m.makeScale(0.00001, 0.00001, 0.00001);
        rc.setMatrixAt(j, m);
        rh.setMatrixAt(j, m);
        rCamisa[1].current!.getColorAt(j, cor);
        rc.setColorAt(j, cor.multiplyScalar(1.7));
        rPele[1].current!.getColorAt(j, cor);
        rh.setColorAt(j, cor.multiplyScalar(1.5));
      }
    });
    for (const r of rReal) {
      r.current!.instanceMatrix.needsUpdate = true;
      r.current!.instanceColor!.needsUpdate = true;
    }
    invalidate();
  });

  return (
    <group>
      <Concreto g={g} uCasa={uCasa} />
      {gente && matReal
        ? gente.pessoas.map((p, q) => (
            <React.Fragment key={`real-${q}`}>
              <instancedMesh ref={rReal[2 * q]} args={[p.corpo, matReal[q].corpo, malha.conta[1]]} frustumCulled={false} />
              <instancedMesh ref={rReal[2 * q + 1]} args={[p.cabeca, matReal[q].cabeca, malha.conta[1]]} frustumCulled={false} />
            </React.Fragment>
          ))
        : null}
      {geo.gente.map((g3, k) => (
        <React.Fragment key={k}>
          <instancedMesh ref={rCamisa[k]} args={[g3.camisa, mat.camisa, malha.conta[k]]} frustumCulled={false} visible={!(gente && k)} />
          <instancedMesh ref={rPele[k]} args={[g3.pele, mat.pele, malha.conta[k]]} frustumCulled={false} visible={!(gente && k)} />
          <instancedMesh ref={rMaos[k]} args={[gente && k ? gente.maos : g3.maos, mat.maos, malha.conta[k]]} frustumCulled={false} />
        </React.Fragment>
      ))}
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
    for (let i = -3; i <= 3; i++) luz(2.2, 1.5, '#A9C6FF', 9, [i * 3.4, 9.5 + 0.4 * Math.abs(i), 14]);
    luz(30, 1.1, '#9DBBFF', 1.6, [0, 5.4, 16]);
    luz(30, 4, COR_TORCIDA, 0.5, [0, -4, 14]);
    luz(20, 3, '#A9C6FF', 3, [0, 14, -10]);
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
