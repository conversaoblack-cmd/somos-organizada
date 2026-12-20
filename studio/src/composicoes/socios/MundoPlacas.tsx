import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Refletor} from '../../biblioteca/Arquibancada3D';
import {ArquibancadaTorcida} from '../../biblioteca/ArquibancadaTorcida';
import {COR} from '../../marca/tokens';
import {cameraNoQuadro, erguidaSocios, linhaDoTempoSocios, PLACA_APAGADA, TOPO, type Camera} from './mundo';
import {MOMENTO, PLANO} from './tempos';

export type Recorte = {x: number; y: number; w: number; h: number};

/**
 * Câmera da cena, função do quadro. Com `recorte`, desenha só aquele pedaço do quadro inteiro (setViewOffset):
 * as 4 placas da assinatura A mostram, cada uma, o seu quarto da MESMA imagem, sem renderizar 4 cenas diferentes.
 */
const CameraSocios: React.FC<{cam: Camera; recorte?: Recorte; total: {w: number; h: number}}> = ({cam, recorte, total}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...cam.posicao);
    c.lookAt(...cam.alvo);
    c.fov = cam.fov;
    c.aspect = total.w / total.h;
    if (recorte) c.setViewOffset(total.w, total.h, recorte.x, recorte.y, recorte.w, recorte.h);
    else c.clearViewOffset();
    c.updateProjectionMatrix();
  }, [camera, cam, recorte, total.w, total.h]);
  return null;
};

/**
 * O mundo da marca: a arquibancada de placas à noite. Luz de capítulo (somos-luz-e-acabamento §1): refletor frio de
 * cima e de trás desenhando o recorte das placas, chave fraca pela frente, ambiente baixo. Névoa visível só quando
 * `nevoa` > 0 (o gancho: único plano da peça com névoa).
 */
export const MundoPlacas: React.FC<{
  recorte?: Recorte;
  nevoa?: number;
  /** 0..1: escurece a parte de baixo do quadro (vinheta da cena) para a legenda ler sobre as placas acesas; nunca caixa */
  base?: number;
}> = ({recorte, nevoa = 0, base = 0}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const r = recorte ?? {x: 0, y: 0, w: width, h: height};
  const cam = cameraNoQuadro(frame);
  // a névoa deriva devagar (≤ 6 px/s): o ar parado de estádio, não fumaça de show
  const deriva = interpolate(frame, [0, 150], [0, 14]);
  // na pergunta "E quantos são sócios?", a luz da casa cai e só os sócios de hoje brilham (um herói só); volta no plano 10
  const casa = frame < PLANO.p9 ? interpolate(frame, [MOMENTO.sociosAcendemDe - 12, MOMENTO.sociosAcendemDe + 18], [1, 0.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  // gancho (planos 1–2): o refletor mais forte no meio da arquibancada, para os cartões erguidos saltarem do fundo
  const gancho = frame < PLANO.p3 ? 1 : 0;
  const alvoRefletor = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0, 5.5, -10);
    return o;
  }, []);
  return (
    <AbsoluteFill style={{width: r.w, height: r.h, overflow: 'hidden', backgroundColor: COR.fundo}}>
      <ThreeCanvas width={r.w} height={r.h} camera={{fov: cam.fov, near: 2, far: 90}} gl={{antialias: true, preserveDrawingBuffer: true}}>
        <CameraSocios cam={cam} recorte={recorte} total={{w: width, h: height}} />
        <color attach="background" args={[COR.fundo]} />
        <fog attach="fog" args={[COR.fundo, frame < PLANO.p11 ? 18 : 26, frame < PLANO.p11 ? 44 : 60]} />
        <ambientLight intensity={0.16 * casa} />
        {/* refletor: de cima e de trás (recorte nas bordas das placas e nos degraus) */}
        <directionalLight position={[0, 22, -40]} intensity={5 * casa} color="#E8EEFF" />
        {/* chave fraca pela frente e de cima: a face apagada quase some no fundo */}
        <directionalLight position={[0, 30, 25]} intensity={0.9 * casa} color="#E8EEFF" />
        {/* o refletor do estádio desenha uma poça de luz no meio da arquibancada; as pontas caem no escuro */}
        <primitive object={alvoRefletor} />
        <spotLight position={[0, 30, 10]} target={alvoRefletor} angle={0.42} penumbra={1} decay={0} intensity={(2.0 + 1.6 * gancho) * casa} color="#E8EEFF" />
        <ArquibancadaTorcida
          placas={linhaDoTempoSocios}
          semente="socios"
          apagada={PLACA_APAGADA}
          emissao={frame < PLANO.p9 ? 0.45 : 0.22}
          halo={frame < PLANO.p9 ? 0.16 : 0}
          erguida={erguidaSocios}
        />
        {/* os refletores do estádio, acima e atrás da última fileira */}
        <Refletor posicao={[-7.5, TOPO.y + 4.2, TOPO.z - 3]} intensidade={0.9} escala={5} />
        <Refletor posicao={[7.5, TOPO.y + 4.2, TOPO.z - 3]} intensidade={0.9} escala={5} />
      </ThreeCanvas>
      {/* vinheta leve de lente (canto ≤ ~20% mais escuro), só no mundo da marca */}
      <div
        style={{
          position: 'absolute',
          left: -r.x,
          top: -r.y,
          width,
          height,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0,0,0,0)',
          backgroundImage: `radial-gradient(ellipse ${width * 0.85}px ${height * 0.62}px at 50% 48%, rgba(7,10,18,0) 55%, rgba(7,10,18,0.38) 100%)`,
        }}
      />
      {base > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: -r.x,
            top: -r.y,
            width,
            height,
            opacity: base,
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0) 45%, rgba(7,10,18,0.9) 53.5%, rgba(7,10,18,0.92) 64%, rgba(7,10,18,0.8) 100%)',
          }}
        />
      ) : null}
      {nevoa > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: -r.x,
            top: -r.y,
            width,
            height,
            opacity: nevoa * (0.35 + 0.65 * casa),
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            backgroundColor: 'rgba(0,0,0,0)',
            backgroundImage: [
              // o feixe do refletor atravessando a névoa, de cima para baixo
              `radial-gradient(ellipse ${width * 0.55}px ${height * 0.62}px at ${width * 0.5 + deriva}px ${-height * 0.06}px, rgba(190,205,245,0.30), rgba(190,205,245,0.10) 55%, rgba(190,205,245,0) 100%)`,
              // véu baixo e largo (a névoa assentada sobre as fileiras)
              `radial-gradient(ellipse ${width * 0.9}px ${height * 0.22}px at ${width * 0.5 - deriva}px ${height * 0.38}px, rgba(160,180,230,0.07), rgba(160,180,230,0) 100%)`,
            ].join(', '),
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
