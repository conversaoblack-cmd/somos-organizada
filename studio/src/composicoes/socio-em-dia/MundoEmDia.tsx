import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {AmbienteNoite, ArquibancadaViva} from '../../biblioteca/ArquibancadaViva';
import {useGenteReal} from '../../biblioteca/genteReal';
import {Acabamento, Nevoa} from '../../biblioteca/Atmosfera3D';
import {COR} from '../../marca/tokens';
import {afastaEm, juntaAtras, cameraNoQuadro, casaNoQuadro, CENTRO_HEROI, cristaDe, cristaFinal, heroiNoQuadro, linhaDoTempo, peleDoTrio, PLACA_APAGADA, SEMENTE, visivel, type Camera} from './mundo';
import {MOMENTO, PLANO} from './tempos';

export const TesteGente = React.createContext(false);
export type Recorte = {x: number; y: number; w: number; h: number};
const FOCO: [number, number, number] = [CENTRO_HEROI.x, CENTRO_HEROI.y, CENTRO_HEROI.z];
/** névoa só ATRÁS da placa herói (a câmera entra nela e não pode atravessar camada) */
const CAMADAS_NEVOA = [
  {z: -9, y: 6.5, largura: 26, altura: 11},
  {z: -14, y: 9, largura: 32, altura: 14},
  {z: -20, y: 12, largura: 40, altura: 18},
  {z: -27, y: 15, largura: 50, altura: 22},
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
 * O mundo da "Sócio em dia" (r6): a arquibancada viva. A luz da casa vem de cima e de trás (contraluz que desenha ombros e
 * quinas); a placa herói ilumina quem está em volta enquanto está acesa (a luz apaga com ela e volta com ela).
 */
export const MundoEmDia: React.FC<{recorte?: Recorte}> = ({recorte}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const r = recorte ?? {x: 0, y: 0, w: width, h: height};
  const cam = cameraNoQuadro(frame);
  const casa = casaNoQuadro(frame);
  const heroi = useMemo(() => heroiNoQuadro(frame), [frame]);
  const testa = React.useContext(TesteGente);
  const gente = useGenteReal(testa);
  const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const fim = frame >= PLANO.sistema;
  const atmosfera = fim ? interpolate(frame, [MOMENTO.reacende, MOMENTO.abreDe], [0, 0.6], c) : interpolate(frame, [0, 96, 122], [1, 1, 0], c);
  const bokeh = fim ? interpolate(frame, [PLANO.parceira, MOMENTO.abreDe + 20], [5, 6], c) : interpolate(frame, [0, 100, PLANO.dor], [7, 7.5, 7.5], c);
  // a luz que a placa herói joga em volta: acesa no 1º quadro, falha e morre com ela; volta com a placa reacesa
  const luzHeroi = 0.85 * heroi.luz;
  // o rascunho: um foco frio e estreito só na placa (o resto da casa baixou)
  const foco = fim ? 0 : interpolate(frame, [104, 132], [0, 1], c);
  const junta = juntaAtras(frame);
  const afasta = useMemo(() => afastaEm(junta), [junta]);
  const alvo = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(...FOCO);
    return o;
  }, []);
  if (testa && !gente) return null;
  return (
    <AbsoluteFill style={{width: r.w, height: r.h, overflow: 'hidden', backgroundColor: COR.fundo}}>
      <ThreeCanvas flat width={r.w} height={r.h} camera={{fov: cam.fov, near: 0.05, far: 90}} gl={{antialias: false, stencil: false, preserveDrawingBuffer: true}}>
        <CameraMundo cam={cam} recorte={recorte} total={{w: width, h: height}} />
        <color attach="background" args={[COR.fundo]} />
        <fog attach="fog" args={[COR.fundo, 8, 30]} />
        <AmbienteNoite />
        <ambientLight intensity={0.1} color="#9DB4E8" />
        <directionalLight position={[6, 22, -34]} intensity={2.4} color="#A9C6FF" />
        <directionalLight position={[-9, 20, 18]} intensity={0.55} color="#E8EEFF" />
        <primitive object={alvo} />
        <spotLight position={[FOCO[0] - 0.7, FOCO[1] + 3.2, FOCO[2] + 2.6]} target={alvo} angle={0.13} penumbra={1} decay={0} intensity={2.2 * foco} color="#E8EEFF" />
        <pointLight position={[FOCO[0], FOCO[1] - 0.05, FOCO[2] + 0.45]} intensity={3.4 * luzHeroi} distance={3.4} decay={1.6} color={COR.azul} />
        {/* a pele de quem segura a placa reacesa volta a ter cor (só o azul deixava a mão preta) */}
        {fim ? <pointLight position={[FOCO[0], FOCO[1] - 0.16, FOCO[2] + 0.5]} intensity={0.55 * Math.min(1, heroi.luz)} distance={0.95} decay={1.4} color="#FFE3CC" /> : null}
        <ArquibancadaViva placas={linhaDoTempo} semente={SEMENTE} apagada={PLACA_APAGADA} emissao={0.52} halo={0.16} heroi={heroi} crista={frame < PLANO.assinatura + 40 ? cristaDe : cristaFinal} casa={casa} visivel={visivel} afasta={afasta} pele={peleDoTrio} gente={gente} />
        {atmosfera > 0 ? <Nevoa camadas={CAMADAS_NEVOA} forca={0.2 * atmosfera} quadro={frame} cor="#5F86E6" /> : null}
        <Acabamento foco={FOCO} faixa={0.5} bokeh={bokeh} bloom={0.5} />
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
          backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0.94) 0%, rgba(7,10,18,0.84) 24%, rgba(7,10,18,0) 39%)',
        }}
      />
    </AbsoluteFill>
  );
};
