# Pós-processamento no Remotion (detalhes)

Complementa a seção 2 do `SKILL.md`. Código aqui é **esboço de partida**: confira nomes de props e assinaturas nos tipos
do pacote instalado (`node_modules/postprocessing/types`, `node_modules/@react-three/postprocessing/dist`) antes de usar.

## Quando ligar o composer (e quando não)

| Situação | Solução preferida | Composer? |
|---|---|---|
| Refletor ou lâmpada que deve brilhar | sprite aditivo com `toneMapped={false}` (`Refletor`, halo das placas) | não |
| Fundo desfocado atrás do celular, foco fixo no plano | duas camadas: `Palco` com `filter: blur()` **constante na cena** + `Frente` nítida | não |
| Foco que muda dentro do plano (puxar foco do fundo para o celular) | `DepthOfField` no 3D | sim |
| Bloom de vários refletores num capítulo, com hierarquia | `Bloom` por luminância | sim |
| Faixas no degradê escuro depois da recompressão | grão nosso com semente | sim |

O composer custa render em cada quadro do plano. Ligue por plano (ou por `Sequence`), não na peça inteira.

## Esqueleto (um `ThreeCanvas`, cena opaca)

```tsx
import {ThreeCanvas} from '@remotion/three';
import {Bloom, DepthOfField, EffectComposer, Vignette} from '@react-three/postprocessing';
import React, {useLayoutEffect, useMemo} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {GraoComSemente} from './GraoComSemente';

export type Efeitos = {dof?: boolean; bloom?: boolean; vinheta?: boolean; grao?: boolean};

/** Pós do plano. `fx` vem das props da composição (o fx-gate liga e desliga por linha de comando). */
const Acabamento: React.FC<{fx: Efeitos; foco?: [number, number, number]}> = ({fx, foco}) => {
  const frame = useCurrentFrame();
  const grao = useMemo(() => new GraoComSemente({quantidade: 0.02, celula: 1.6}), []);
  useLayoutEffect(() => {
    grao.semente = frame; // a única "animação" do pós: um padrão novo por quadro, sempre o mesmo para o mesmo quadro
  }, [grao, frame]);
  useLayoutEffect(() => () => grao.dispose(), [grao]);
  return (
    <EffectComposer multisampling={4}>
      {fx.dof && foco ? <DepthOfField target={foco} worldFocusRange={2} bokehScale={3} /> : null}
      {fx.bloom ? <Bloom mipmapBlur luminanceThreshold={1.15} luminanceSmoothing={0.12} intensity={0.4} radius={0.6} levels={6} /> : null}
      {fx.vinheta ? <Vignette offset={0.45} darkness={0.25} /> : null}
      {fx.grao ? <primitive object={grao} dispose={null} /> : null}
    </EffectComposer>
  );
};

export const PalcoComAcabamento: React.FC<{fx: Efeitos; children: React.ReactNode}> = ({fx, children}) => {
  const {width, height} = useVideoConfig();
  return (
    // antialias do contexto não chega aos buffers do composer: quem alisa é o `multisampling`
    <ThreeCanvas width={width} height={height} gl={{antialias: false, stencil: false, preserveDrawingBuffer: true}} camera={{fov: 56, near: 4, far: 140}}>
      {children}
      <Acabamento fx={fx} />
    </ThreeCanvas>
  );
};
```

Notas:

- **Uniform por quadro em `useLayoutEffect`**, como a câmera (`CameraNoFrame`): efeito passivo chega um quadro atrasado.
- **Nada de remontar o composer por quadro** para animar um valor: mude o uniform. Ligar/desligar efeito é por plano.
- `target` do DOF é **posição no mundo** (tupla ou vetor), não referência de malha. Para o celular posicionado por
  `pontoNaTela` (`Palco.tsx`), use o mesmo ponto calculado.
- **Sprites aditivos sem `depthWrite`** (halos, `Refletor`) não têm profundidade própria: o DOF os trata como o que está
  atrás deles. Se um halo borrar errado, desligue o DOF nesse plano ou ponha o halo na mesma profundidade do objeto.
- Canvas transparente (`Frente`, `alpha: true`) com composer dá franja escura ou clara na borda do aparelho
  (pré-multiplicação). Evite pós no canvas da frente; se for inevitável, confira a borda num recorte 400% no fx-gate.

## Tone mapping e cor

- O `EffectComposer` do pmndrs **troca o tone mapping do renderer para nenhum** enquanto está montado e faz a conversão
  para sRGB no último passo. Consequências:
  - a tela (`meshBasicMaterial`, textura sRGB, `toneMapped={false}`, cor ≤ 1) sai fiel, **desde que** nenhum efeito
    depois altere cor nessa região;
  - os materiais `meshStandard` deixam de passar pelo ACES padrão do R3F: o que passava de 1 agora estoura em branco
    duro. Ajuste a luz para que superfícies fiquem ≤ ~0,85 linear e só emissivos passem de 1;
  - um `ToneMapping` global (ACES, AgX, Neutral) **mexe na tela**: até o Neutral comprime o branco (≈ 0,88 linear) e
    dessatura. Só use em capítulo sem tela legível, e uma vez só (nunca tone map no renderer e no composer).
- Bloom antes de qualquer tone map, em valores HDR. Limiar **acima de 1,0**: o branco da UI é exatamente 1,0 e não pode
  florescer (borra texto). Emissivos que devem brilhar: 2–4.
- O brilho do bloom depende da resolução da cadeia de mips: still a `--scale=0.5` e render a 1× podem ter halos de
  tamanhos relativos diferentes. Compare sempre na mesma escala (ou fixe a altura da cadeia na altura do quadro final).

## Grão com semente (efeito nosso)

O `Noise` do `postprocessing` usa o `time` do `EffectPass`, que avança com o `delta` do relógio, não com o quadro do
Remotion. Dois renders do mesmo quadro dariam grãos diferentes. Por isso o grão é nosso:

```ts
import {BlendFunction, Effect} from 'postprocessing';
import {Uniform} from 'three';

// Hash sem seno (estável em GPU e em WebGL por software). Célula em px a 1080 de largura: o grão é parte do quadro,
// não do pixel, e fica do mesmo tamanho relativo em qualquer escala de render.
const frag = /* glsl */ `
uniform float semente;
uniform float quantidade;
uniform float celula;
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void mainImage(const in vec4 entrada, const in vec2 uv, out vec4 saida) {
  vec2 p = floor(uv * resolution * (1080.0 / resolution.x) / celula) + semente * vec2(37.0, 17.0);
  float n = hash12(p) + 0.6 * hash12(p * 1.93 + 11.0) - 0.8;      // duas oitavas, centrado em ~0
  float l = clamp(dot(entrada.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  float resposta = mix(0.3, 1.0, 4.0 * l * (1.0 - l));             // mais nos meios-tons, menos no preto e no branco
  saida = vec4(max(entrada.rgb + n * quantidade * resposta, 0.0), entrada.a);
}`;

export class GraoComSemente extends Effect {
  constructor({quantidade = 0.02, celula = 1.6}: {quantidade?: number; celula?: number} = {}) {
    super('GraoComSemente', frag, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, Uniform>([
        ['semente', new Uniform(0)],
        ['quantidade', new Uniform(quantidade)],
        ['celula', new Uniform(celula)],
      ]),
    });
  }
  set semente(v: number) {
    this.uniforms.get('semente')!.value = v % 4096; // número pequeno: precisão de float no shader
  }
}
```

- `resolution` é uniform que o `postprocessing` entrega a todo efeito; confira no pacote instalado.
- O grão, se ligado, **não pode cair sobre a tela do produto** em plano de produto: nesses planos ele fica desligado.
- Prova de vida para o fx-gate: no 1º `update` do efeito, `console.log('[FX] grao ativo')` (um `Set` de nomes já vistos
  evita repetir). Faça o mesmo com DOF, bloom e vinheta envolvendo o `update` da instância (ou o `render` do passe).

## Regras para shader nosso (qualquer efeito)

- Entrada só por uniform alimentado pelo quadro (`useCurrentFrame()`), nunca `time`.
- `x*x` em vez de `pow(x, 2.0)`; `pow`, `sqrt`, `log` só com argumento garantido ≥ 0; nada de divisão sem guarda (NaN
  vira bloco preto no Metal do Mac e passa batido no WebGL por software da nuvem).
- Sem textura de ruído baixada: gere no shader ou em canvas com semente.

## Antes de instalar os pacotes (checklist, sem instalar aqui)

1. `npm view postprocessing@<versão> peerDependencies` aceita `three` 0.186 (6.39.5 em diante, conferido em 20/12/2026).
2. `npm view @react-three/postprocessing@<versão> peerDependencies dependencies`: fiber ≥ 9.7 (temos 9.8.2), React 19;
   traz `n8ao` e `maath` como dependências.
3. Versões **exatas** no `package.json` (o estúdio não usa `^`), publicadas há mais de duas semanas.
4. Depois do `npm ci`: `npm ls three postprocessing @react-three/postprocessing` com uma cópia de cada. Uma cópia
   aninhada de `postprocessing` faz o composer descartar efeitos sem erro (falha de `instanceof`).
5. `npx tsc --noEmit`, still de um plano com e sem composer (tempo anotado) e `node scripts/testar-render.mjs`
   (determinismo: o veredito precisa continuar IDÊNTICO no 3D).
6. Registrar em `docs/decisoes.md` (pacote, versão, motivo, custo medido).
