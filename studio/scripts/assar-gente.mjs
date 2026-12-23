// TESTE (dono ainda não aprovou os modelos): põe na pose de segurar a placa as mãos (Godot XR Tools, CC0) e as pessoas (Microsoft Rocketbox, MIT)
// e grava malhas paradas. Uso: node scripts/assar-gente.mjs <pasta dos modelos> public/teste3d (pasta fora do Git)
import fs from 'fs'; import {pathToFileURL} from 'url';
const [,, M, OUT, conf]=process.argv; const C=conf?JSON.parse(conf):{};
const R=new URL('../node_modules/three/',import.meta.url).pathname;
globalThis.self=globalThis; globalThis.window=globalThis; globalThis.ProgressEvent??=class{}; globalThis.document={createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(v){}})};
// o mesmo módulo que os loaders importam
const T=await import(pathToFileURL(R+'build/three.module.js'));
const {FBXLoader}=await import(pathToFileURL(R+'examples/jsm/loaders/FBXLoader.js')); const {GLTFLoader}=await import(pathToFileURL(R+'examples/jsm/loaders/GLTFLoader.js'));
const V=(x,y,z)=>new T.Vector3(x,y,z); const wp=(b)=>V().setFromMatrixPosition(b.matrixWorld); const V0=()=>new T.Vector3();
const raiz=(o)=>{while(o.parent)o=o.parent;return o;};
function giraQ(b,q){const pw=new T.Quaternion(); b.parent.getWorldQuaternion(pw); const bw=new T.Quaternion(); b.getWorldQuaternion(bw); b.quaternion.copy(pw.invert().multiply(q.clone().multiply(bw))); raiz(b).updateMatrixWorld(true);}
const gira=(b,eixo,ang)=>giraQ(b,new T.Quaternion().setFromAxisAngle(eixo.clone().normalize(),ang));
const aponta=(b,filho,alvo)=>{const p=new T.Vector3().setFromMatrixPosition(b.matrixWorld);const a=new T.Vector3().setFromMatrixPosition(filho.matrixWorld).sub(p).normalize();giraQ(b,new T.Quaternion().setFromUnitVectors(a,alvo.clone().sub(p).normalize()));};
const pos=(b)=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);
// ---- a mão (esquerda da pessoa = +x, vista de frente)
const E_CART=0.012; // meia espessura
const X_BORDA=0.19;
const gl=await new Promise((ok,no)=>new GLTFLoader().parse(fs.readFileSync(M+'/maos/L.gltf','utf8'),'',ok,no));
const mao=gl.scene; let mm; mao.traverse(o=>{if(o.isSkinnedMesh)mm=o;}); const os={}; mao.traverse(o=>{if(o.isBone)os[o.name.replace(/_L$/,'')]=o;});
const pai=new T.Group(); pai.add(mao); const cfg={x:0.214,y:-0.2,z:-0.02,pitch:0.45,yaw:0.1,roll:0.0,...(C.mao||{})};
// dedos -z → +z (para a frente); palma +x → -x; polegar para cima. pitch levanta os nós
pai.rotation.set(0,Math.PI,0); pai.updateMatrixWorld(true);
const mundo=(ax,ang)=>{pai.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(ax,ang));pai.updateMatrixWorld(true);};
mundo(new T.Vector3(0,1,0),-cfg.yaw); mundo(new T.Vector3(1,0,0),-cfg.pitch); mundo(new T.Vector3(0,0,1),cfg.roll);
// o nó do dedo médio no ponto pedido
{const k=pos(os.Middle_Proximal);pai.position.add(new T.Vector3(cfg.x,cfg.y,cfg.z).sub(k));pai.updateMatrixWorld(true);}
const eixoFlex=()=>new T.Vector3(0,-1,0).applyQuaternion(pai.quaternion); // no repouso: -z gira para a palma
const caixa=(p,r)=>{ // distância (assinada) da esfera ao cartão
 const d=[Math.abs(p.x)-X_BORDA,Math.abs(p.y)-0.28,Math.abs(p.z)-E_CART];const f=Math.hypot(...d.map(v=>Math.max(v,0)))+Math.min(Math.max(...d),0);return f-r;};
const DED=[['Index',0.0092],['Middle',0.0095],['Ring',0.009],['Little',0.0078]];
pai.scale.setScalar(cfg.escala??1.1);pai.updateMatrixWorld(true);
// junta os dedos: no repouso a mão está aberta em leque; tira o desvio lateral de cada falange (sobra um leque de 10%)
{const lat=()=>new T.Vector3(0,1,0).applyQuaternion(pai.quaternion),nor=()=>new T.Vector3(1,0,0).applyQuaternion(pai.quaternion);
 for(const [n] of DED)for(const [a,b] of [['Proximal','Intermediate'],['Intermediate','Distal'],['Distal','Tip']]){const A=os[`${n}_${a}`],B=os[`${n}_${b}`];const d=pos(B).sub(pos(A)).normalize();const fr=new T.Vector3(0,0,-1).applyQuaternion(pai.quaternion);
  // direção-alvo: reta para a frente + leque pequeno
  const alvo=fr.clone().multiplyScalar(Math.hypot(d.dot(fr),d.dot(nor()))).addScaledVector(lat(),({Index:0.03,Middle:0,Ring:-0.03,Little:-0.07})[n]).normalize();
  giraQ(A,new T.Quaternion().setFromUnitVectors(d,alvo));}}
const J={};for(const [n] of DED){const js=['Proximal','Intermediate','Distal'].map(k=>os[`${n}_${k}`]);J[n]={js,tip:os[`${n}_Tip`],q0:js.map(j=>j.quaternion.clone())};}
const base=pai.position.clone();const k0=pos(os.Middle_Proximal);
const poeMao=(x,y,z,p)=>{pai.quaternion.setFromEuler(new T.Euler(0,Math.PI,0));pai.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-cfg.yaw));pai.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-p));pai.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),cfg.roll));pai.updateMatrixWorld(true);const k=pos(os.Middle_Proximal);pai.position.add(new T.Vector3(x,y,z).sub(k));pai.updateMatrixWorld(true);};
const dedo=(n,r,passo)=>{const {js,tip,q0}=J[n];let best=[1e9];
 // cinemática no plano do dedo: barata, sem mexer nos ossos
 js.forEach((j,i)=>j.quaternion.copy(q0[i]));raiz(js[0]).updateMatrixWorld(true);const P0=[...js.map(pos),pos(tip)];const ax=eixoFlex().normalize();
 const L=[0,1,2].map(i=>P0[i+1].clone().sub(P0[i]));
 for(let a=-0.1;a<=1.5;a+=passo)for(let b=0.3;b<=1.8;b+=passo){const an=[a,a+b,a+1.45*b];const P=[P0[0]];for(let i=0;i<3;i++)P.push(P[i].clone().add(L[i].clone().applyAxisAngle(ax,an[i])));
  let custo=0;for(let i=0;i<3;i++)for(let t=0.1;t<=1;t+=0.15){const d=caixa(P[i].clone().lerp(P[i+1],t),r);if(d<0)custo+=60*-d;}
  custo+=Math.abs(P[3].z-E_CART-r)*10+Math.abs(P[2].z-E_CART-r*1.2)*5+0.06*Math.abs(a-0.55)+0.06*Math.abs(b-0.85)+8*Math.max(0,P[3].x-0.165);if(custo<best[0])best=[custo,a,b,0.45*b];}
 return best;};
let M0=[1e9];for(const x of [0.203,0.21,0.218])for(const z of [-0.032,-0.022,-0.012])for(const p of [0.15,0.3,0.45]){poeMao(x,cfg.y,z,p);let c=0;for(const [n,r] of DED)c+=dedo(n,r,0.12)[0];if(c<M0[0])M0=[c,x,z,p];}
console.log('pegada',M0.map(v=>+v.toFixed(3)).join(' '));poeMao(M0[1],cfg.y,M0[2],M0[3]);
for(const [n,r] of DED){const best=dedo(n,r,0.05);const {js,tip}=J[n];[1,2,3].forEach(i=>gira(js[i-1],eixoFlex(),best[i]));console.log(n,best.map(v=>+v.toFixed(3)).join(' '),pos(tip).toArray().map(v=>+v.toFixed(3)).join(','));}
// polegar: deita atrás do cartão
{const pr=0.0105;const js=['Metacarpal','Proximal','Distal'].map(k=>os[`Thumb_${k}`]);const tip=os.Thumb_Tip;const q0=js.map(j=>j.quaternion.clone());let best=[1e9];
 const ex=new T.Vector3(0,0,1),ey=new T.Vector3(0,1,0),ez=new T.Vector3(1,0,0);
 for(let a=-0.6;a<=1.3;a+=0.1)for(let b=-0.8;b<=0.8;b+=0.1)for(let c=0;c<=0.7;c+=0.14){js.forEach((j,i)=>j.quaternion.copy(q0[i]));pai.updateMatrixWorld(true);
  gira(js[0],ex,a*0.55);gira(js[0],ey,b);gira(js[1],ex,a*0.45+c*0.5);gira(js[2],ex,c);
  const P=[...js.map(pos),pos(tip)];let custo=0;for(let i=0;i<3;i++)for(let t=0;t<=1;t+=0.2){const d=caixa(P[i].clone().lerp(P[i+1],t),pr);if(d<0)custo+=60*-d;}
  custo+=8*Math.abs(P[3].z+E_CART+pr)+0.15*(Math.abs(a)+Math.abs(b)+Math.abs(c))+2*Math.max(0,P[3].x-0.165);if(custo<best[0])best=[custo,a,b,c];}
 js.forEach((j,i)=>j.quaternion.copy(q0[i]));pai.updateMatrixWorld(true);gira(js[0],ex,best[1]*0.55);gira(js[0],ey,best[2]);gira(js[1],ex,best[1]*0.45+best[3]*0.5);gira(js[2],ex,best[3]);
 console.log('Thumb',best.map(v=>+v.toFixed(3)).join(' '),pos(tip).toArray().map(v=>+v.toFixed(3)).join(','));}
function assa(mesh,filtro,desloc){ // malha posada, em triângulos indexados
 const g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;const P=[],N=[],U=[];const a=new T.Vector3(),b=new T.Vector3();
 for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);b.fromBufferAttribute(n,i).add(a);mesh.applyBoneTransform(i,a);mesh.applyBoneTransform(i,b);a.applyMatrix4(mesh.matrixWorld);b.applyMatrix4(mesh.matrixWorld);b.sub(a).normalize();if(desloc)a.multiplyScalar(0.01).add(desloc);P.push(a.x,a.y,a.z);N.push(b.x,b.y,b.z);U.push(u.getX(i),u.getY(i));}
 const idx=g.index?[...g.index.array]:[...Array(p.count).keys()];const out={};
 for(let t=0;t<idx.length;t+=3){const k=filtro?filtro(idx.slice(t,t+3),t):'maos';if(k)(out[k]??=[]).push(idx[t],idx[t+1],idx[t+2]);}
 return Object.fromEntries(Object.entries(out).map(([k,ix])=>{const mapa=new Map(),q={p:[],n:[],u:[],i:[]};for(const i of ix){if(!mapa.has(i)){mapa.set(i,mapa.size);q.p.push(...P.slice(3*i,3*i+3));q.n.push(...N.slice(3*i,3*i+3));q.u.push(U[2*i],U[2*i+1]);}q.i.push(mapa.get(i));}return [k,q];}));}
const limpa=(q)=>({p:q.p.map(v=>+v.toFixed(5)),n:q.n.map(v=>+v.toFixed(3)),u:q.u.map(v=>+v.toFixed(5)),i:q.i});
mm.skeleton.update();const mE=assa(mm).maos;
const espelha=(q)=>({p:q.p.map((v,i)=>i%3?v:-v),n:q.n.map((v,i)=>i%3?v:-v),u:q.u,i:q.i.map((_,k,a)=>a[k-(k%3)+[0,2,1][k%3]])});
fs.writeFileSync(`${OUT}/maos.json`,JSON.stringify([limpa(mE),limpa(espelha(mE))]));
const punho=pos(os.Wrist),noMedio=pos(os.Middle_Proximal);console.log('punho',punho.toArray().map(v=>+v.toFixed(3)));
// ---- as pessoas
const corpo={y:-1.56,z:-0.24,cotX:0.35,...(C.corpo||{})};
for(const d of ['rb20','rb04']){const bf=fs.readFileSync(`${M}/${d}/m.fbx`);const g=new FBXLoader().parse(bf.buffer.slice(bf.byteOffset,bf.byteOffset+bf.length),'');g.updateMatrixWorld(true);
 let sm;const B={};g.traverse(o=>{if(o.isSkinnedMesh)sm=o;if(o.isBone)B[o.name.replace(/^Bip01_/,'')]=o;});
 const des=new T.Vector3(0,corpo.y,corpo.z);const cm=(v)=>v.clone().sub(des).multiplyScalar(100);
 for(const [L,s] of [['L',1],['R',-1]]){const W=cm(new T.Vector3(s*punho.x,punho.y,punho.z));const ua=B[`${L}_UpperArm`],fa=B[`${L}_Forearm`],ha=B[`${L}_Hand`];
  if(corpo.clav)gira(B[`${L}_Clavicle`],new T.Vector3(0,0,1),s*corpo.clav);
  const A=pos(ua),l1=A.distanceTo(pos(fa)),l2=pos(fa).distanceTo(pos(ha));let D=W.clone().sub(A);let dist=D.length();if(dist>l1+l2-0.3){console.log('braço curto',d,dist.toFixed(1),(l1+l2).toFixed(1));dist=l1+l2-0.3;}
  const a=(l1*l1-l2*l2+dist*dist)/(2*dist),h=Math.sqrt(Math.max(0,l1*l1-a*a));D.normalize();const polo=new T.Vector3(s*corpo.cotX*10,-10,-1);polo.addScaledVector(D,-polo.dot(D)).normalize();
  const cot=A.clone().addScaledVector(D,a).addScaledVector(polo,h);aponta(ua,fa,cot);aponta(fa,ha,W);
  // a boca da manga segue a mão
  aponta(ha,B[`${L}_Finger2`],cm(new T.Vector3(s*noMedio.x,noMedio.y,noMedio.z)));
  console.log(d,L,'cotovelo',cot.multiplyScalar(0.01).add(des).toArray().map(v=>+v.toFixed(3)).join(','));}
 sm.skeleton.update();const si=sm.geometry.attributes.skinIndex,sw=sm.geometry.attributes.skinWeight;const nomes=sm.skeleton.bones.map(b=>b.name);
 const dom=(i)=>{let m=-1,k=0;for(let j=0;j<4;j++){const w=sw.getComponent(i,j);if(w>m){m=w;k=si.getComponent(i,j);}}return nomes[k];};
 const gr=sm.geometry.groups;const matDe=(t)=>gr.find(q=>t>=q.start&&t<q.start+q.count)?.materialIndex??0;
 const r=assa(sm,(tri,t)=>{const m=matDe(t);const ds=tri.map(dom);if(ds.every(n=>/_(Hand|Finger\d+)$/.test(n)))return null;return m===1?'cabeca':m===2?'cabelo':'corpo';},des);
 for(const k in r){const q=r[k];let mi=[9,9,9],ma=[-9,-9,-9];q.p.forEach((v,i)=>{mi[i%3]=Math.min(mi[i%3],v);ma[i%3]=Math.max(ma[i%3],v);});console.log(d,k,q.p.length/3,'verts',mi.map(v=>v.toFixed(2)),ma.map(v=>v.toFixed(2)));}
 fs.writeFileSync(`${OUT}/${d}.json`,JSON.stringify(Object.fromEntries(Object.entries(r).map(([k,q])=>[k,limpa(q)]))));}
