import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Refletor} from '../../biblioteca/Arquibancada3D';
import {Acabamento, Nevoa} from '../../biblioteca/Atmosfera3D';
import {ArquibancadaTorcida, piso} from '../../biblioteca/ArquibancadaTorcida';
import {COR} from '../../marca/tokens';
import {cameraNoQuadro, CENTRO_HEROI, cristaDe, erguida, G, linhaDoTempo, PLACA_APAGADA, SEMENTE, type Camera} from './mundo';
import {MOMENTO, PLANO} from './tempos';

export type Recorte = {x: number; y: number; w: number; h: number};
const TOPO = piso(G.linhas - 1);
const FOCO: [number, number, number] = [CENTRO_HEROI.x, CENTRO_HEROI.y, CENTRO_HEROI.z];
const LAMPADAS: [number, number, number][] = [
  [-7.5, TOPO.y + 4.2, TOPO.z - 3],
  [7.5, TOPO.y + 4.2, TOPO.z - 3],
];
/** névoa só ATRÁS da placa herói (a câmera entra na placa no fim do gancho e não pode atravessar camada) */
const CAMADAS_NEVOA = [
  {z: -9, y: 6.5, largura: 22, altura: 11},
  {z: -14, y: 9, largura: 28, altura: 14},
  {z: -20, y: 12, largura: 36, altura: 18},
  {z: -27, y: 15, largura: 46, altura: 22},
];

const CameraMundo: React.FC<{cam: Camera; recorte?: Recorte; total: {w: number; h: number}}> = ({cam, recorte, total}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...cam.posicao);
    c.lookAt(...cam.alvo);
    c.fov = cam.fov;
    c.near = 0.05;
    c.aspect = total.w / total.h;
    if (recorte) c.setViewOffset(total.w, total.h, recorte.x, recorte.y, recorte.w, recorte.h);
    else c.clearViewOffset();
    c.updateProjectionMatrix();
  }, [camera, cam, recorte, total.w, total.h]);
  return null;
};

/**
 * O mundo da "Sócio em dia": a arquibancada da Sócios, ACESA. Luz de capítulo (`somos-luz-e-acabamento` §1): refletor
 * frio de cima e de trás, chave fraca pela frente; névoa só no gancho. Em cima, uma vinheta escura (nunca caixa) para a
 * frase de cena ler sobre as placas acesas.
 */
export const MundoEmDia: React.FC<{recorte?: Recorte; quadro?: number}> = ({recorte, quadro}) => {
  const atual = useCurrentFrame();
  const frame = quadro ?? atual;
  const {width, height} = useVideoConfig();
  const r = recorte ?? {x: 0, y: 0, w: width, h: height};
  const cam = cameraNoQuadro(frame);
  const gancho = frame < PLANO.dor ? 1 : 0;
  const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  // o capítulo do gancho é o ÚNICO plano da peça com névoa e feixes (skill de luz): somem enquanto a câmera entra na placa
  const atmosfera = interpolate(frame, [0, 10, 96, 122], [0.75, 1, 1, 0], c);
  // DOF: o herói nítido, a fileira da frente e o fundo desfocados; no rascunho (a placa enche o quadro) quase nada
  const bokeh = frame < PLANO.dor + 8 ? interpolate(frame, [0, 100, PLANO.dor], [12, 13, 4], c) : interpolate(frame, [MOMENTO.reacende, MOMENTO.abreDe], [7, 10], c);
  const alvoRefletor = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0, 4.5, -6);
    return o;
  }, []);
  return (
    <AbsoluteFill style={{width: r.w, height: r.h, overflow: 'hidden', backgroundColor: COR.fundo}}>
      <ThreeCanvas flat width={r.w} height={r.h} camera={{fov: cam.fov, near: 0.05, far: 90}} gl={{antialias: false, stencil: false, preserveDrawingBuffer: true}}>
        <CameraMundo cam={cam} recorte={recorte} total={{w: width, h: height}} />
        <color attach="background" args={[COR.fundo]} />
        <fog attach="fog" args={[COR.fundo, 9, 36]} />
        <ambientLight intensity={0.05} />
        <directionalLight position={[0, 22, -40]} intensity={1.2} color="#E8EEFF" />
        <directionalLight position={[0, 30, 25]} intensity={0.28} color="#E8EEFF" />
        <primitive object={alvoRefletor} />
        <spotLight position={[0, 30, 10]} target={alvoRefletor} angle={0.4} penumbra={1} decay={0} intensity={0.5 + 0.4 * gancho} color="#E8EEFF" />
        <ArquibancadaTorcida placas={linhaDoTempo} semente={SEMENTE} apagada={PLACA_APAGADA} emissao={0.55} halo={0.14} erguida={erguida} acabamento={1} crista={cristaDe} matizFixo />
        {LAMPADAS.map((p, i) => (
          <Refletor key={i} posicao={p} intensidade={2.4} escala={5} />
        ))}
        {/* névoa azulada ATRÁS da fileira do herói (perspectiva aérea: o fundo afunda, as fileiras de trás se separam).
            Sem feixe visível: num quadro 9:16 com a frase em cima, o feixe só caberia atrás do texto (H2) */}
        {atmosfera > 0 ? <Nevoa camadas={CAMADAS_NEVOA} forca={0.2 * atmosfera} quadro={frame} cor="#5F86E6" /> : null}
        <Acabamento foco={FOCO} faixa={0.45} bokeh={bokeh} bloom={0.55} />
      </ThreeCanvas>
      {/* o céu escuro em cima, onde mora a frase (a vinheta de lente é do composer) */}
      <div
        style={{
          position: 'absolute',
          left: -r.x,
          top: -r.y,
          width,
          height,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0,0,0,0)',
          backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0.92) 0%, rgba(7,10,18,0.78) 22%, rgba(7,10,18,0) 36%)',
        }}
      />
    </AbsoluteFill>
  );
};
