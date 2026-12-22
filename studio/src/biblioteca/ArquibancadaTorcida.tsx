import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {random, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {ENTRADA} from '../lib/movimento';
import type {EstadoPlaca, LinhaDoTempoPlaca} from './Arquibancada3D';

/**
 * A ARQUIBANCADA DE TORCIDA (revisão do diretor, 20/12/2026: a versão em blocos arredondados lia como poltrona de
 * cinema). Aqui a placa é um CARTÃO FINO ERGUIDO por um torcedor (o mosaico do bandeirão), 3:2 em pé, canto quase
 * reto, e nenhum cartão alinha perfeito: altura, inclinação (X e Z) e posição variam pela semente. Embaixo, a
 * arquibancada de verdade: degraus de concreto (patamar + espelho), corredores de escada com corrimão, a mureta da
 * frente e uma faixa de concreto (circulação) entre o anel de baixo e o de cima. Sem pessoas modeladas.
 *
 * O cartão aceso tem luz própria (emissão = a cor do cartão × `emissao`): o verso apagado `#20242D` quase não emite.
 * Mesma linha do tempo da `Arquibancada3D` (`EstadoPlaca`, com `acende` = acende de dentro, sem virar).
 * Determinístico: tudo vem do quadro e da semente; sem useFrame.
 */
export type GeometriaTorcida = {
  colunas: number;
  linhas: number;
  /** largura de um lugar (m) */
  passo: number;
  /** patamar (profundidade do degrau) e espelho (altura do degrau), em m */
  patamar: number;
  espelho: number;
  /** colunas que são corredor de escada (sem cartão) */
  corredores: number[];
  /** fileira em que começa o anel de cima (antes dela, a faixa de circulação) */
  anelDeCima: number;
};

export const GEOMETRIA_TORCIDA: GeometriaTorcida = {
  colunas: 40,
  linhas: 30,
  passo: 0.5,
  patamar: 0.9,
  espelho: 0.46,
  corredores: [9, 30],
  anelDeCima: 13,
};

const CARTAO = {w: 0.38, h: 0.56, e: 0.018, raio: 0.02};
/** faixa de circulação: patamar mais fundo + mureta do anel de cima */
const CIRC = {fundo: 1.6, mureta: 1.0};

/** Patamar da fileira `l`: altura do piso (y) e frente do degrau (z). */
export function piso(l: number, g: GeometriaTorcida = GEOMETRIA_TORCIDA) {
  const cima = l >= g.anelDeCima;
  const y = l * g.espelho + (cima ? CIRC.mureta : 0);
  const z = -l * g.patamar - (cima ? CIRC.fundo : 0);
  return {y, z};
}

export function xDaColuna(c: number, g: GeometriaTorcida = GEOMETRIA_TORCIDA) {
  return (c - (g.colunas - 1) / 2) * g.passo;
}

/** Centro (sem variação) do cartão da coluna c, fileira l: erguido à altura do rosto de quem está no degrau. */
export function centroDoCartao(c: number, l: number, g: GeometriaTorcida = GEOMETRIA_TORCIDA) {
  const p = piso(l, g);
  return new THREE.Vector3(xDaColuna(c, g), p.y + 1.45, p.z - g.patamar * 0.45);
}

/** `chanfro` > 0: a borda chanfrada (pega a luz de cima na quina) sem mudar o tamanho do cartão */
function geometriaCartao(chanfro = 0) {
  const {raio: r} = CARTAO;
  const w = CARTAO.w - 2 * chanfro;
  const h = CARTAO.h - 2 * chanfro;
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const g = chanfro > 0
    ? new THREE.ExtrudeGeometry(s, {depth: CARTAO.e - 2 * chanfro, bevelEnabled: true, bevelThickness: chanfro, bevelSize: chanfro, bevelSegments: 2, curveSegments: 3})
    : new THREE.ExtrudeGeometry(s, {depth: CARTAO.e, bevelEnabled: false, curveSegments: 3});
  g.translate(0, 0, chanfro > 0 ? -(CARTAO.e - 2 * chanfro) / 2 : -CARTAO.e / 2);
  return g;
}

/** Textura de brilho radial (halo), gerada em canvas. */
function texturaHalo() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const ctx = cv.getContext('2d')!;
  const gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,0.8)');
  gr.addColorStop(0.4, 'rgba(255,255,255,0.25)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const CONCRETO = '#262A31';
const CONCRETO_ESPELHO = '#15181E';

/** Degraus, corredores com corrimão, mureta da frente e faixa de circulação. Estático. */
const Concreto: React.FC<{g: GeometriaTorcida}> = ({g}) => {
  const largura = g.colunas * g.passo + 1.2;
  const pecas = useMemo(() => {
    const out: {pos: [number, number, number]; tam: [number, number, number]; cor: string}[] = [];
    for (let l = 0; l < g.linhas; l++) {
      const p = piso(l, g);
      // patamar (o que o refletor pega) e espelho (a face vertical, mais escura)
      const fundo = l === g.anelDeCima - 1 ? g.patamar + CIRC.fundo : g.patamar;
      out.push({pos: [0, p.y - 0.06, p.z - fundo / 2], tam: [largura, 0.12, fundo], cor: CONCRETO});
      const alturaEspelho = l === g.anelDeCima ? g.espelho + CIRC.mureta : g.espelho;
      out.push({pos: [0, p.y - alturaEspelho / 2, p.z + 0.01], tam: [largura, alturaEspelho, 0.06], cor: CONCRETO_ESPELHO});
    }
    // mureta da frente (o "alambrado" de concreto da primeira fileira)
    out.push({pos: [0, -0.35, 0.55], tam: [largura + 0.4, 1.1, 0.22], cor: CONCRETO});
    return out;
  }, [g, largura]);

  // corrimão de cada corredor: tubo que acompanha a escada, um pouco acima dos degraus
  const corrimaos = useMemo(() => {
    const trechos: {meio: THREE.Vector3; comp: number; quat: THREE.Quaternion}[] = [];
    const aneis: [number, number][] = [
      [0, g.anelDeCima - 1],
      [g.anelDeCima, g.linhas - 1],
    ];
    for (const c of g.corredores)
      for (const [l0, l1] of aneis) {
        const a = piso(l0, g);
        const b = piso(l1, g);
        const x = xDaColuna(c, g);
        const p0 = new THREE.Vector3(x, a.y + 0.95, a.z - g.patamar * 0.5);
        const p1 = new THREE.Vector3(x, b.y + 0.95, b.z - g.patamar * 0.5);
        const dir = p1.clone().sub(p0);
        trechos.push({
          meio: p0.clone().add(p1).multiplyScalar(0.5),
          comp: dir.length(),
          quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()),
        });
      }
    return trechos;
  }, [g]);

  return (
    <group>
      {pecas.map((q, i) => (
        <mesh key={i} position={q.pos}>
          <boxGeometry args={q.tam} />
          <meshStandardMaterial color={q.cor} roughness={0.95} metalness={0} />
        </mesh>
      ))}
      {corrimaos.map((t, i) => (
        <mesh key={`c${i}`} position={t.meio} quaternion={t.quat}>
          <cylinderGeometry args={[0.025, 0.025, t.comp, 8]} />
          <meshStandardMaterial color="#4A505B" roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
      {/* corrimão da mureta da faixa de circulação */}
      <mesh position={[0, piso(g.anelDeCima, g).y + 0.05, piso(g.anelDeCima, g).z + 0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, largura, 8]} />
        <meshStandardMaterial color="#4A505B" roughness={0.5} metalness={0.3} />
      </mesh>
    </group>
  );
};

export type ArquibancadaTorcidaProps = {
  placas: LinhaDoTempoPlaca;
  semente: string;
  /** cor do verso apagado do cartão */
  apagada: string;
  /** luz própria do cartão aceso (multiplica a cor do cartão) */
  emissao: number;
  /** brilho em volta do cartão aceso (0 = sem) */
  halo?: number;
  /**
   * Quadro em que o torcedor ERGUE o cartão (undefined = já erguido). Antes disso o cartão está baixo, na altura da
   * cintura e deitado para a frente (some atrás do degrau da frente); sobe em `ERGUER` quadros, com uma sobra de 4%.
   */
  erguida?: (coluna: number, linha: number) => number | undefined;
  geometria?: GeometriaTorcida;
  /**
   * Acabamento de objeto (0 = o cartão chapado da Sócios): borda chanfrada que pega a luz e a luz própria mais forte em
   * cima que embaixo (o refletor vem de cima). 1 = cheio.
   */
  acabamento?: number;
  /**
   * Quadro em que a crista de uma onda passa por este cartão (undefined = nenhuma): o torcedor ergue o cartão um palmo e
   * inclina para a luz, e volta (`PULO` quadros). A onda lê como movimento, não só como cor.
   */
  crista?: (coluna: number, linha: number) => number | undefined;
  /**
   * Brilho acima de 1 sem mudar o matiz: mistura com o azul claro da marca em vez de multiplicar (×3 satura o azul em 1 e o verde
   * sobe: #2E6BFF virava ciano). O "mais luz" fica com o halo e o bloom. Padrão desligado (peças já publicadas).
   */
  matizFixo?: boolean;
};

/** o azul da marca clareado (#8FB0FF, matiz 222°, saturação cheia): clarear com branco acinzentava a placa herói */
const AZUL_CLARO = new THREE.Color().setRGB(0.561, 0.69, 1); // #8FB0FF em sRGB (setRGB não converte): clareia sem acinzentar

/** quadros do pulo de um cartão quando a crista passa */
export const PULO = 16;

/** quadros que um torcedor leva para erguer o cartão */
export const ERGUER = 9;

export const ArquibancadaTorcida: React.FC<ArquibancadaTorcidaProps> = ({placas, semente, apagada, emissao, halo = 0, erguida, geometria = GEOMETRIA_TORCIDA, acabamento = 0, crista, matizFixo = false}) => {
  const g = geometria;
  const frame = useCurrentFrame();
  const cartoesRef = useRef<THREE.InstancedMesh>(null);
  const halosRef = useRef<THREE.InstancedMesh>(null);
  const {invalidate} = useThree();
  const geo = useMemo(() => geometriaCartao(acabamento > 0 ? 0.0035 : 0), [acabamento]);
  const texHalo = useMemo(() => texturaHalo(), []);
  const uEmissao = useMemo(() => ({value: emissao}), []); // eslint-disable-line react-hooks/exhaustive-deps
  const uAcabamento = useMemo(() => ({value: acabamento}), []); // eslint-disable-line react-hooks/exhaustive-deps
  uAcabamento.value = acabamento;
  const material = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({color: '#FFFFFF', roughness: 0.6, metalness: 0, side: THREE.DoubleSide});
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uEmissao = uEmissao;
      shader.uniforms.uAcabamento = uAcabamento;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vAltura;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAltura = position.y;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uEmissao;\nuniform float uAcabamento;\nvarying float vAltura;')
        .replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\n#ifdef USE_COLOR\n totalEmissiveRadiance += vColor.rgb * uEmissao * mix(1.0, mix(0.7, 1.16, smoothstep(-0.28, 0.28, vAltura)), uAcabamento);\n#endif',
        );
    };
    return m;
  }, [uEmissao, uAcabamento]);
  const corApagada = useMemo(() => new THREE.Color(apagada), [apagada]);

  const dados = useMemo(() => {
    const out: {pos: THREE.Vector3; rot: THREE.Euler; estados: EstadoPlaca[]; ergue?: number; crista?: number}[] = [];
    for (let l = 0; l < g.linhas; l++)
      for (let c = 0; c < g.colunas; c++) {
        if (g.corredores.includes(c)) continue;
        const r = (k: string) => random(`${semente}-${k}-${c}-${l}`) * 2 - 1;
        const pos = centroDoCartao(c, l, g).add(new THREE.Vector3(r('x') * 0.05, r('y') * 0.08, r('z') * 0.06));
        // gente segurando nunca alinha perfeito: ±4° em X (inclina para trás/frente) e ±4,5° em Z (torto)
        const rot = new THREE.Euler(-0.16 + r('rx') * 0.07, r('ry') * 0.06, r('rz') * 0.08);
        out.push({pos, rot, estados: [...placas(c, l)].sort((a, b) => a.de - b.de), ergue: erguida?.(c, l), crista: crista?.(c, l)});
      }
    return out;
  }, [g, placas, semente, erguida, crista]);
  const n = dados.length;

  useLayoutEffect(() => {
    uEmissao.value = emissao;
    const m = cartoesRef.current;
    const h = halosRef.current;
    if (!m || !h) return;
    const tmp = new THREE.Object3D();
    const cor = new THREE.Color();
    const anterior = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const d = dados[i];
      let k = -1;
      for (let e = 0; e < d.estados.length; e++) if (frame >= d.estados[e].de) k = e;
      const atual = k >= 0 ? d.estados[k] : null;
      const antes = k >= 1 ? d.estados[k - 1] : null;
      const p = atual ? Math.min(1, Math.max(0, (frame - atual.de) / (atual.virada ?? 9))) : 1;
      const e = ENTRADA(p);
      const deDentro = !!atual?.acende;
      // o cartão vira no eixo X (o torcedor gira a placa); no modo `acende`, não gira
      const ang = atual && !deDentro ? -Math.PI * (1 - e) : 0;
      const frente = !atual || deDentro || e >= 0.5;
      if (antes) anterior.set(antes.cor);
      else anterior.copy(corApagada);
      if (deDentro && atual) cor.copy(anterior).lerp(new THREE.Color(atual.cor), e);
      else if (atual && frente) cor.set(atual.cor);
      else cor.copy(atual ? anterior : corApagada);
      const bAntes = antes?.brilho ?? 1;
      const bAtual = atual?.brilho ?? 1;
      const brilho = deDentro ? bAntes + (bAtual - bAntes) * e : atual && frente ? bAtual : bAntes;
      // mais luz na mesma cor (cena sem tone mapping: o azul satura no canal azul e clareia sem virar cinza) + halo
      // a mistura em sRGB (em linear o branco puxa o azul para lavanda: #2E6BFF→#94A8FC, matiz 228°)
      if (matizFixo && brilho > 1) cor.convertLinearToSRGB().lerp(AZUL_CLARO, Math.min(0.8, (brilho - 1) * 0.4)).convertSRGBToLinear();
      else if (brilho !== 1) cor.multiplyScalar(brilho);
      // erguer: baixo (−0,95 m, deitado 70° para a frente, 60% do tamanho) → erguido, passando 4% do ponto e voltando
      const pe = d.ergue === undefined ? 1 : Math.min(1, Math.max(0, (frame - d.ergue) / ERGUER));
      const sobe = pe >= 1 ? 1 : pe < 0.75 ? 1.04 * ENTRADA(pe / 0.75) : 1.04 - 0.04 * ((pe - 0.75) / 0.25);
      // pulo da crista: sobe um palmo e inclina para a luz (seno: sai e volta sem tranco)
      const pp = d.crista === undefined ? -1 : (frame - d.crista) / PULO;
      const pulo = pp > 0 && pp < 1 ? Math.sin(Math.PI * pp) : 0;
      tmp.position.copy(d.pos);
      tmp.position.y -= 0.95 * (1 - sobe) - 0.26 * pulo;
      tmp.position.z += 0.25 * (1 - sobe) + 0.06 * pulo;
      tmp.rotation.set(d.rot.x + ang - 1.22 * (1 - Math.min(1, sobe)) - 0.3 * pulo, d.rot.y, d.rot.z);
      tmp.scale.setScalar(pe <= 0 ? 0.0001 : 0.6 + 0.4 * Math.min(1, sobe));
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
      m.setColorAt(i, cor);
      // halo só atrás de cartão aceso (o verso apagado não brilha)
      const acesa = !!atual && frente;
      const forca = acesa ? (deDentro ? e : 1) * halo * Math.max(0, 1 + (brilho - 1) * 2) : 0;
      tmp.position.set(d.pos.x, d.pos.y + 0.26 * pulo, d.pos.z - 0.05);
      tmp.rotation.set(0, 0, 0);
      tmp.scale.setScalar(forca > 0 ? 1.15 : 0.0001);
      tmp.updateMatrix();
      h.setMatrixAt(i, tmp.matrix);
      h.setColorAt(i, (atual ? new THREE.Color(atual.cor) : cor.clone()).multiplyScalar(forca));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    h.instanceMatrix.needsUpdate = true;
    if (h.instanceColor) h.instanceColor.needsUpdate = true;
    invalidate();
  }, [frame, dados, n, corApagada, emissao, halo, uEmissao, invalidate, matizFixo]);

  return (
    <group>
      <Concreto g={g} />
      <instancedMesh ref={cartoesRef} args={[geo, material, n]} frustumCulled={false} />
      <instancedMesh ref={halosRef} args={[undefined, undefined, n]} frustumCulled={false} renderOrder={-1}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texHalo} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </instancedMesh>
    </group>
  );
};
