import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Refletor} from '../../biblioteca/Arquibancada3D';
import {ArquibancadaTorcida, piso} from '../../biblioteca/ArquibancadaTorcida';
import {COR} from '../../marca/tokens';
import {cameraNoQuadro, erguida, G, linhaDoTempo, PLACA_APAGADA, SEMENTE, type Camera} from './mundo';
import {PLANO} from './tempos';

export type Recorte = {x: number; y: number; w: number; h: number};
const TOPO = piso(G.linhas - 1);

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
  const deriva = interpolate(frame, [0, 150], [0, 14]);
  const alvoRefletor = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0, 4.5, -6);
    return o;
  }, []);
  return (
    <AbsoluteFill style={{width: r.w, height: r.h, overflow: 'hidden', backgroundColor: COR.fundo}}>
      <ThreeCanvas flat width={r.w} height={r.h} camera={{fov: cam.fov, near: 0.05, far: 90}} gl={{antialias: true, preserveDrawingBuffer: true}}>
        <CameraMundo cam={cam} recorte={recorte} total={{w: width, h: height}} />
        <color attach="background" args={[COR.fundo]} />
        <fog attach="fog" args={[COR.fundo, 9, 36]} />
        <ambientLight intensity={0.05} />
        <directionalLight position={[0, 22, -40]} intensity={1.2} color="#E8EEFF" />
        <directionalLight position={[0, 30, 25]} intensity={0.28} color="#E8EEFF" />
        <primitive object={alvoRefletor} />
        <spotLight position={[0, 30, 10]} target={alvoRefletor} angle={0.4} penumbra={1} decay={0} intensity={0.5 + 0.4 * gancho} color="#E8EEFF" />
        <ArquibancadaTorcida placas={linhaDoTempo} semente={SEMENTE} apagada={PLACA_APAGADA} emissao={0.55} halo={0.14} erguida={erguida} acabamento={1} />
        <Refletor posicao={[-7.5, TOPO.y + 4.2, TOPO.z - 3]} intensidade={0.9} escala={5} />
        <Refletor posicao={[7.5, TOPO.y + 4.2, TOPO.z - 3]} intensidade={0.9} escala={5} />
      </ThreeCanvas>
      {/* vinheta de lente + o céu escuro em cima, onde mora a frase */}
      <div
        style={{
          position: 'absolute',
          left: -r.x,
          top: -r.y,
          width,
          height,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0,0,0,0)',
          backgroundImage: [
            'linear-gradient(180deg, rgba(7,10,18,0.92) 0%, rgba(7,10,18,0.78) 22%, rgba(7,10,18,0) 36%)',
            `radial-gradient(ellipse ${width * 0.85}px ${height * 0.62}px at 50% 52%, rgba(7,10,18,0) 55%, rgba(7,10,18,0.4) 100%)`,
          ].join(', '),
        }}
      />
      {gancho ? (
        <div
          style={{
            position: 'absolute',
            left: -r.x,
            top: -r.y,
            width,
            height,
            opacity: 0.8,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            backgroundImage: `radial-gradient(ellipse ${width * 0.55}px ${height * 0.5}px at ${width * 0.5 + deriva}px ${height * 0.18}px, rgba(190,205,245,0.16), rgba(190,205,245,0) 100%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
