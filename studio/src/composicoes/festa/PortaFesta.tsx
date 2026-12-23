import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useLayoutEffect, useMemo} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Acabamento} from '../../biblioteca/Atmosfera3D';
import {COR, FONTE} from '../../marca/tokens';

/**
 * A PORTA DA FESTA (peça "Festa"). Quem assiste É a diretoria: a câmera fica do lado de fora, na altura dos olhos.
 * Fora = noite fria e quieta. Dentro = luz quente (lâmpadas em varal, bandeirinhas, gente em contraluz, sem rosto).
 * `abertura` 0..1 gira as duas folhas; `comprovantes` põe N comprovantes entre a pessoa e a festa.
 * Medidas em metros. Função pura do quadro.
 */
const VAO = {l: 1.9, a: 2.35};
const QUENTE = '#FFC569';

const Camera: React.FC<{pos: [number, number, number]; alvo: [number, number, number]; fov: number}> = ({pos, alvo, fov}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...pos);
    c.fov = fov;
    c.near = 0.05;
    c.lookAt(...alvo);
    c.updateProjectionMatrix();
  }, [camera, pos, alvo, fov]);
  return null;
};

/** reboco: ruído fino com semente, para a parede não parecer plástico */
function texturaReboco() {
  const N = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const x = cv.getContext('2d')!;
  x.fillStyle = '#8a8a8a';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 2600; i++) {
    const g = Math.round(110 + 70 * random(`rb-c${i}`));
    x.fillStyle = `rgba(${g},${g},${g},0.22)`;
    const r = 1 + 7 * random(`rb-r${i}`) ** 3;
    x.beginPath();
    x.ellipse(N * random(`rb-x${i}`), N * random(`rb-y${i}`), r * 1.6, r, random(`rb-a${i}`) * 3, 0, 7);
    x.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

const NOMES = ['Marcos A.', 'Tainá S.', 'Rafael O.', 'Jéssica M.', 'Diego P.', 'Luana C.', 'Everton B.'];
/** comprovante genérico: sem banco, sem marca de terceiro, dados fictícios */
function texturaComprovante(i: number) {
  const [w, h] = [600, 860];
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const x = cv.getContext('2d')!;
  x.fillStyle = '#F4F6FB';
  x.fillRect(0, 0, w, h);
  const t = (s: string, y: number, px: number, cor: string, peso = 700, f: string = FONTE.corpo) => {
    x.fillStyle = cor;
    x.font = `${peso} ${px}px ${f}`;
    x.fillText(s, 48, y);
  };
  t('Comprovante', 104, 64, '#10151F', 700);
  t('Pix enviado', 160, 38, '#5B6577', 500);
  x.fillStyle = '#D6DCE8';
  x.fillRect(48, 206, w - 96, 3);
  t('R$ 40,00', 330, 104, '#10151F', 400, FONTE.titulo);
  t('De', 430, 32, '#5B6577', 500);
  t(NOMES[i % NOMES.length], 480, 48, '#10151F');
  t('Para', 566, 32, '#5B6577', 500);
  t('Festa da torcida', 616, 48, '#10151F');
  t('Horário', 702, 32, '#5B6577', 500);
  t(`21h${String(12 + ((i * 7) % 40)).padStart(2, '0')}`, 752, 48, '#10151F');
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

const Comprovantes: React.FC<{n: number}> = ({n}) => {
  const texs = useMemo(() => Array.from({length: 7}, (_, i) => texturaComprovante(i)), []);
  // leque preso na mão de quem assiste: o da frente se lê, os de trás tapam a fresta
  const poses: [number, number, number, number][] = [
    [0.03, 0.98, 3.3, -0.05],
    [-0.27, 1.05, 3.16, 0.15],
    [0.31, 1.08, 3.1, -0.17],
    [-0.09, 1.17, 2.98, 0.07],
  ];
  return (
    <>
      {poses.slice(0, n).map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[-0.1, x * 0.35, r]} castShadow>
          <boxGeometry args={[0.42, 0.602, 0.004]} />
          {[0, 1, 2, 3, 5].map((k) => <meshStandardMaterial key={k} attach={`material-${k}`} color="#C9D2E6" roughness={0.8} />)}
          <meshStandardMaterial attach="material-4" map={texs[i]} emissiveMap={texs[i]} emissive="#ffffff" emissiveIntensity={[0.66, 0.4, 0.36, 0.24][i]} roughness={0.75} />
        </mesh>
      ))}
    </>
  );
};

/** folha da porta: chapa pintada com quadro, travessa e barra */
const Folha: React.FC<{lado: 1 | -1; angulo: number}> = ({lado, angulo}) => {
  const l = VAO.l / 2;
  const cx = -lado * (l / 2);
  const tinta = <meshStandardMaterial color="#1B2A4C" roughness={0.48} metalness={0.35} />;
  return (
    <group position={[lado * l, 0, 0]} rotation={[0, -lado * angulo, 0]}>
      <mesh position={[cx, VAO.a / 2, 0]} castShadow receiveShadow><boxGeometry args={[l - 0.012, VAO.a - 0.02, 0.035]} />{tinta}</mesh>
      {[0.07, 1.0, VAO.a - 0.08].map((y) => <mesh key={y} position={[cx, y, 0.03]} castShadow><boxGeometry args={[l - 0.02, 0.11, 0.035]} />{tinta}</mesh>)}
      {[-0.045, -(l - 0.05)].map((x) => <mesh key={x} position={[lado * x, VAO.a / 2, 0.03]} castShadow><boxGeometry args={[0.08, VAO.a - 0.03, 0.035]} />{tinta}</mesh>)}
      <mesh position={[-lado * (l - 0.16), 1.12, 0.09]} castShadow><cylinderGeometry args={[0.016, 0.016, 0.42, 16]} /><meshStandardMaterial color="#C7D2E8" roughness={0.25} metalness={0.9} /></mesh>
    </group>
  );
};

/** o varal: catenária com lâmpadas acesas (HDR: só elas florescem) e bandeirinhas entre elas */
const Varal: React.FC<{z: number; y: number; semente: string; quadro: number}> = ({z, y, semente, quadro}) => {
  const N = 29;
  const p = (i: number): [number, number, number] => {
    const u = i / (N - 1) - 0.5;
    return [u * 8.4, y - 0.42 * (1 - 4 * u * u) + 0.012 * Math.sin(quadro * 0.05 + i), z + 0.3 * u];
  };
  const tri = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.13, 0);
    s.lineTo(0.13, 0);
    s.lineTo(0, -0.3);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);
  return (
    <group>
      {Array.from({length: N}, (_, i) => (
        <group key={i} position={p(i)}>
          {i % 3 !== 1 ? (
            <mesh><sphereGeometry args={[0.034, 16, 12]} /><meshBasicMaterial color={new THREE.Color(QUENTE).multiplyScalar(3.4)} toneMapped={false} /></mesh>
          ) : (
            <mesh geometry={tri} rotation={[0, 0, 0.12 * (random(`${semente}${i}`) - 0.5)]}><meshStandardMaterial side={THREE.DoubleSide} color={i % 2 ? COR.azul : COR.amarelo} emissive={i % 2 ? COR.azul : COR.amarelo} emissiveIntensity={0.35} roughness={0.8} /></mesh>
          )}
        </group>
      ))}
    </group>
  );
};

/**
 * Gente em contraluz: silhueta desenhada em curva (cabeça, pescoço, trapézio, ombro caído, braço dobrado), do peito para
 * cima, em fileiras. Sempre atrás do foco da lente: lê "a festa está cheia" sem rosto e sem close (o 3D que mais perdia
 * nota na Sócio em dia era gente de perto).
 */
type Pose = 'solto' | 'umBraco' | 'faixa' | 'palma';
function silhueta(pose: Pose, k: number) {
  const s = new THREE.Shape();
  const o = 0.235 + 0.03 * k; // meia largura do ombro
  const c = 0.098;
  const q = o * 0.74; // quadril
  s.moveTo(-0.03, -0.86);
  s.lineTo(-0.05, -1.62);
  s.lineTo(-q * 0.98, -1.62);
  s.bezierCurveTo(-q * 1.02, -1.2, -q * 1.12, -0.95, -q, -0.72);
  s.bezierCurveTo(-q * 0.96, -0.55, -o * 0.98, -0.5, -o, -0.27);
  s.bezierCurveTo(-o * 0.96, -0.15, -0.13, -0.135, -0.072, -0.08);
  s.lineTo(-0.068, -0.02);
  s.bezierCurveTo(-c * 1.18, 0.03, -c * 1.2, 0.205, 0, 0.21);
  s.bezierCurveTo(c * 1.2, 0.205, c * 1.18, 0.03, 0.068, -0.02);
  s.lineTo(0.072, -0.08);
  s.bezierCurveTo(0.13, -0.135, o * 0.96, -0.15, o, -0.27);
  s.bezierCurveTo(o * 0.98, -0.5, q * 0.96, -0.55, q, -0.72);
  s.bezierCurveTo(q * 1.12, -0.95, q * 1.02, -1.2, q * 0.98, -1.62);
  s.lineTo(0.05, -1.62);
  s.lineTo(0.03, -0.86);
  s.closePath();
  const formas = [s];
  const braco = (lado: number, pts: [number, number][], g: number) => {
    // braço como fita que afina até o punho, com a mão fechada na ponta
    const cur = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(lado * x, y, 0))).getPoints(24);
    const a: THREE.Vector2[] = [];
    const b: THREE.Vector2[] = [];
    cur.forEach((q, i) => {
      const n = cur[Math.min(i + 1, 24)].clone().sub(cur[Math.max(i - 1, 0)]).normalize();
      const w = g * (1 - 0.45 * (i / 24));
      a.push(new THREE.Vector2(q.x - n.y * w, q.y + n.x * w));
      b.push(new THREE.Vector2(q.x + n.y * w, q.y - n.x * w));
    });
    formas.push(new THREE.Shape([...a, ...b.reverse()]));
    const m = new THREE.Shape();
    m.absellipse(cur[24].x, cur[24].y + 0.03, 0.043, 0.055, 0, 7, false, 0);
    formas.push(m);
  };
  if (pose === 'solto') { braco(1, [[o * 0.9, -0.24], [o * 1.16, -0.5], [o * 1.14, -0.72], [o * 0.98, -0.92]], 0.056); braco(-1, [[o * 0.9, -0.24], [o * 1.16, -0.5], [o * 1.14, -0.72], [o * 0.98, -0.92]], 0.056); }
  if (pose === 'umBraco') braco(-1, [[o * 0.9, -0.24], [o * 1.16, -0.5], [o * 1.1, -0.72], [o * 0.95, -0.9]], 0.056);
  if (pose === 'umBraco' || pose === 'faixa') braco(1, [[o * 0.82, -0.36], [o * 1.28, -0.12], [o * 1.36, 0.2], [o * 1.2, 0.52]], 0.062);
  if (pose === 'faixa') {
    // a faixa da torcida esticada no alto, de mão a mão
    braco(-1, [[o * 0.82, -0.36], [o * 1.28, -0.12], [o * 1.36, 0.2], [o * 1.2, 0.52]], 0.062);
    const f = new THREE.Shape();
    f.moveTo(-0.42, 0.47); f.bezierCurveTo(-0.15, 0.42, 0.15, 0.42, 0.42, 0.47); f.lineTo(0.43, 0.63); f.bezierCurveTo(0.15, 0.58, -0.15, 0.58, -0.43, 0.63); f.closePath();
    formas.push(f);
  }
  if (pose === 'palma') { braco(1, [[o * 0.84, -0.36], [o * 1.3, -0.3], [o * 0.95, 0.08], [0.1, 0.38]], 0.058); braco(-1, [[o * 0.84, -0.36], [o * 1.3, -0.3], [o * 0.95, 0.08], [0.05, 0.38]], 0.058); }
  return new THREE.ShapeGeometry(formas, 18);
}
const POSES: Pose[] = ['solto', 'umBraco', 'faixa', 'solto', 'palma', 'umBraco'];
const Gente: React.FC<{quadro: number}> = ({quadro}) => {
  const geos = useMemo(() => POSES.map((p, i) => silhueta(p, random(`sil-${i}`))), []);
  const lista = useMemo(
    () => [{z: -3.3, n: 6, passo: 0.6, tom: '#150D09'}, {z: -4.1, n: 8, passo: 0.55, tom: '#24150A'}, {z: -5, n: 10, passo: 0.52, tom: '#38210D'}, {z: -6.4, n: 13, passo: 0.5, tom: '#543211'}].flatMap((f, fi) =>
      Array.from({length: f.n}, (_, i) => ({
        x: (i - (f.n - 1) / 2) * f.passo + 0.42 * (random(`gx${fi}-${i}`) - 0.5), y: 1.38 + 0.26 * random(`gy${fi}-${i}`), z: f.z - 0.4 * random(`gz${fi}-${i}`),
        g: (i * 5 + fi * 2) % POSES.length, lado: random(`gs${fi}-${i}`) > 0.5 ? 1 : -1, fase: 6.28 * random(`gf${fi}-${i}`), tom: f.tom,
      })),
    ), [],
  );
  return (
    <>
      {lista.map((g, i) => (
        <group key={i} position={[g.x, g.y + 0.03 * Math.abs(Math.sin(quadro * 0.16 + g.fase)), g.z]} rotation={[0, 0, 0.09 * Math.sin(quadro * 0.08 + g.fase)]} scale={[g.lado, 1, 1]}>
          <mesh geometry={geos[g.g]}><meshBasicMaterial color={g.tom} side={THREE.DoubleSide} /></mesh>
        </group>
      ))}
    </>
  );
};

/** bandeira de mastro, tremulando devagar: a festa é de torcida (azul e amarelo, sem escudo nem nome) */
const Bandeira: React.FC<{quadro: number}> = ({quadro}) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(1.7, 1.05, 40, 10), []);
  const mat = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 340; cv.height = 210;
    const x = cv.getContext('2d')!;
    x.fillStyle = COR.azul; x.fillRect(0, 0, 340, 210);
    x.fillStyle = COR.amarelo; x.fillRect(0, 78, 340, 54);
    const m = new THREE.CanvasTexture(cv); m.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({map: m, side: THREE.DoubleSide, roughness: 0.85, emissiveMap: m, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.3});
  }, []);
  useLayoutEffect(() => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 1.7 + 0.5; p.setZ(i, 0.17 * u * Math.sin(u * 6.5 - quadro * 0.13 + p.getY(i) * 1.2)); }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  }, [geo, quadro]);
  return (
    <group position={[-0.95, 1.42, -5.1]} rotation={[0, 0, 0.13 + 0.05 * Math.sin(quadro * 0.06)]}>
      <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.014, 0.014, 2.3, 10]} /><meshBasicMaterial color="#1D120A" /></mesh>
      <mesh geometry={geo} material={mat} position={[0.86, 1.16, 0]} />
    </group>
  );
};

/** luz que sai pela fresta e corre no chão até quem está fora */
const LuzNoChao: React.FC<{vao: number; forca: number}> = ({vao, forca}) => {
  const geo = useMemo(() => {
    const a = vao / 2;
    const b = a * 2.3 + 0.25;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-a, 0, 0, a, 0, 0, b, 0, 3.6, -b, 0, 3.6]), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
    g.setIndex([0, 2, 1, 0, 3, 2]);
    return g;
  }, [vao]);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    uniforms: {cor: {value: new THREE.Color(QUENTE)}, forca: {value: 0}},
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying vec2 v; uniform vec3 cor; uniform float forca; void main(){ float b=smoothstep(0.0,0.05+0.3*v.y,v.x)*smoothstep(0.0,0.05+0.3*v.y,1.0-v.x); float q=1.0-clamp(v.y,0.0,1.0); gl_FragColor=vec4(cor*forca*b*q*q,1.0); }',
  }), []);
  useLayoutEffect(() => { mat.uniforms.forca.value = forca; }, [mat, forca]);
  return <mesh geometry={geo} material={mat} position={[0, 0.006, 0.02]} renderOrder={2} />;
};

export type PortaProps = {abertura: number; comprovantes: number; camZ: number};
export const PortaFesta: React.FC<PortaProps> = ({abertura, comprovantes, camZ}) => {
  const quadro = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const reboco = useMemo(() => texturaReboco(), []);
  const ang = abertura * 1.75;
  const vao = Math.max(0.02, VAO.l * (1 - Math.cos(Math.min(ang, Math.PI / 2))));
  const alvoLuz = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0.3, 3); return o; }, []);
  const parede = <meshStandardMaterial map={reboco} bumpMap={reboco} bumpScale={1.2} color="#56658A" roughness={0.95} />;
  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <ThreeCanvas flat shadows width={width} height={height} camera={{fov: 40, near: 0.05, far: 40}} gl={{antialias: false, stencil: false, preserveDrawingBuffer: true}}>
        <Camera pos={[0, 1.5, camZ]} alvo={[0, 1.72, 0]} fov={40} />
        <color attach="background" args={[COR.fundo]} />
        {/* fora: noite fria */}
        <ambientLight intensity={0.3} color="#8FA8E0" />
        <spotLight position={[0, 4.6, 2.6]} target-position={[0, 1.2, 0]} angle={0.95} penumbra={1} decay={0} intensity={1.5} color="#8DB0FF" />
        <directionalLight position={[-4, 6, 6]} intensity={0.55} color="#9DB8FF" />
        {/* dentro: a festa */}
        <primitive object={alvoLuz} />
        <spotLight position={[0, 3.1, -5]} target={alvoLuz} angle={0.62} penumbra={0.5} decay={0} intensity={3.2} color={QUENTE} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0006} />
        <pointLight position={[0, 2.7, -7.6]} intensity={13} decay={1.7} color={QUENTE} />
        <pointLight position={[-2.4, 2.5, -3.6]} intensity={9} decay={1.7} color="#FFA02E" />
        <pointLight position={[2.4, 2.5, -4.4]} intensity={9} decay={1.7} color="#FFC76A" />
        {/* fachada em volta do vão */}
        {([[-(VAO.l / 2 + 2), 2.5, 4, 5], [VAO.l / 2 + 2, 2.5, 4, 5], [0, VAO.a + 1.35, VAO.l, 2.7]] as const).map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, -0.1]} receiveShadow castShadow><boxGeometry args={[w, h, 0.2]} />{parede}</mesh>
        ))}
        {/* batente */}
        {([[-(VAO.l / 2 + 0.04), VAO.a / 2, 0.08, VAO.a], [VAO.l / 2 + 0.04, VAO.a / 2, 0.08, VAO.a], [0, VAO.a + 0.04, VAO.l + 0.16, 0.08]] as const).map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.01]} castShadow><boxGeometry args={[w, h, 0.12]} /><meshStandardMaterial color="#0F1830" roughness={0.5} metalness={0.4} /></mesh>
        ))}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]} receiveShadow><planeGeometry args={[12, 6]} /><meshStandardMaterial map={reboco} color="#39445F" roughness={0.7} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5]} receiveShadow><planeGeometry args={[12, 10]} /><meshStandardMaterial color="#6B4A25" roughness={0.45} /></mesh>
        <mesh position={[0, 2.5, -9.6]}><planeGeometry args={[14, 9]} /><meshStandardMaterial color="#6E5638" roughness={0.95} /></mesh>
        <Varal z={-3.0} y={2.52} semente="a" quadro={quadro} />
        <Varal z={-5.4} y={2.86} semente="b" quadro={quadro + 40} />
        <Varal z={-7.8} y={3.2} semente="c" quadro={quadro + 90} />
        <Gente quadro={quadro} />
        <Bandeira quadro={quadro} />
        <Folha lado={-1} angulo={ang} />
        <Folha lado={1} angulo={ang} />
        <LuzNoChao vao={vao} forca={0.55} />
        <Comprovantes n={comprovantes} />
        <Acabamento foco={[0, 1.2, comprovantes ? 2.2 : 0]} faixa={comprovantes ? 3.4 : 2} bokeh={comprovantes ? 6 : 6.5} bloom={0.55} />
      </ThreeCanvas>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(180deg, rgba(7,10,18,0.9) 0%, rgba(7,10,18,0.66) 24%, rgba(7,10,18,0) 35%)'}} />
    </AbsoluteFill>
  );
};

/** quadros de estudo do portão visual: a mesma porta no gancho e na virada */
const Linha: React.FC<{children: React.ReactNode; px?: number; cor?: string}> = ({children, px = 64, cor = COR.texto}) => (
  <div style={{fontFamily: px > 80 ? FONTE.titulo : FONTE.corpo, fontWeight: px > 80 ? 400 : 700, fontSize: px, textShadow: '0 0 24px rgba(7,10,18,0.8)', lineHeight: 1.06, letterSpacing: px > 80 ? '-0.03em' : '-0.01em', color: cor}}>{children}</div>
);
export const EstudoPorta: React.FC<{cena: 'gancho' | 'virada'}> = ({cena}) => (
  <AbsoluteFill>
    {cena === 'gancho' ? <PortaFesta abertura={0.42} comprovantes={4} camZ={5.6} /> : <PortaFesta abertura={0.86} comprovantes={0} camZ={4.9} />}
    <div style={{position: 'absolute', left: 60, right: 60, top: 385, transform: 'translateY(-50%)', textAlign: 'center'}}>
      {cena === 'gancho' ? (
        <><Linha>Sua diretoria</Linha><Linha px={136}>perde</Linha><Linha>a festa da torcida</Linha><Linha>conferindo comprovante</Linha><Linha>na porta.</Linha></>
      ) : (
        <><Linha>Sua diretoria</Linha><Linha px={124} cor={COR.amarelo}>sai da porta</Linha><Linha>e curte a festa.</Linha></>
      )}
    </div>
  </AbsoluteFill>
);
