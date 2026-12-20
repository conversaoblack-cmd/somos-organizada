import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ENTRADA, FIRME, SAIDA} from '../../lib/movimento';
import {COR, FONTE} from '../../marca/tokens';
import {pontoNoResumo} from './PlanosProduto';
import {RESUMO} from './telas';
import {PLANO} from './tempos';

/**
 * O CAMINHO DO DINHEIRO (588–724), a cena clara da peça. Referência editorial do dono: "não ilustre a palavra solta
 * (falou em dinheiro, lá vem uma moeda girando); anime o caminho: quanto entrou, pra onde foi e quanto sobrou. Uma pausa
 * antes do resultado cria expectativa."
 *
 * Voz: "E cada pagamento" (590–615) "deixa" (616–631) · pausa · "de oito a dez por cento" (636–672) "no caixa da
 * torcida" (674–711).
 *  588  o resumo REAL da compra (Ingresso R$ 120,00 · Taxa R$ 12,00 · Total R$ 132,00) é redesenhado em cima da tela,
 *       no mesmo lugar; a luz clara abre a partir do "R$ 12,00" (corte invisível: escuro → claro, a virada da peça).
 *  600  as linhas do ingresso (R$ 120) e da taxa (R$ 12 = 10% do preço) sobem e viram as duas partes (mesa r4: partir do
 *       total de R$ 132 fazia a conta "12/132 = 9,1%" não fechar com os 10%).
 *  616  "deixa": cada parte ganha o seu destino: o ingresso paga o evento; a taxa de 10%.
 *  622  pra onde foi: o ingresso sai apagando; das taxas sai a parte das tarifas.
 *  631  pausa: o que sobrou vai para o centro e segura.
 *  636  o resultado: "8 a 10%" na caixa amarela; 674 "no caixa da torcida".
 * Números da tela real (sócio na Caravana para a Final); o "8 a 10%" é a faixa aprovada (`verdade-do-produto.md`).
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CLARO = COR.texto;
const TINTA = COR.fundo;
const CINZA = '#6E7480';

const T = {
  luzDe: PLANO.p8 + 1,
  luzAte: PLANO.p8 + 13,
  sobe: PLANO.p8 + 12,
  divide: 616,
  sai: 622,
  pausa: 631,
  resultado: 636,
  caixa: 674,
  fim: PLANO.p10,
} as const;

const p = (f: number, a: number, b: number, ease: (t: number) => number = ENTRADA) => ease(interpolate(f, [a, b], [0, 1], clamp));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const Texto: React.FC<{x: number; y: number; px: number; cor: string; peso?: 'titulo' | number; alinha?: 'centro' | 'esquerda' | 'direita'; opacidade?: number; children: React.ReactNode; blur?: number}> = ({
  x,
  y,
  px,
  cor,
  peso = 500,
  alinha = 'centro',
  opacidade = 1,
  children,
  blur = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(${alinha === 'centro' ? '-50%' : alinha === 'direita' ? '-100%' : '0'}, -50%)`,
      fontFamily: peso === 'titulo' ? FONTE.titulo : FONTE.corpo,
      fontWeight: peso === 'titulo' ? 400 : peso,
      fontSize: px,
      letterSpacing: peso === 'titulo' ? '-0.03em' : '-0.01em',
      color: cor,
      whiteSpace: 'nowrap',
      opacity: opacidade,
      filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
      fontVariantNumeric: 'tabular-nums',
    }}
  >
    {children}
  </div>
);

export const CaminhoDinheiro: React.FC = () => {
  const f = useCurrentFrame();
  // onde cada linha do resumo estava na tela do celular no corte
  const rot = (y: number) => pontoNoResumo({x: RESUMO.rotuloEsquerda, y});
  const val = (y: number) => pontoNoResumo({x: RESUMO.valorDireita, y});
  const {S} = rot(RESUMO.taxa);
  const kTela = (S * 1.8634) / 1170; // px do quadro por px da captura
  const taxaV = val(RESUMO.taxa);

  // luz clara abrindo a partir do "R$ 12,00"
  const luz = p(f, T.luzDe, T.luzAte, FIRME);
  const raio = luz * 2300;

  // estratégia r4: "R$ 12 é 9,1% de R$ 132": a conta parte do PREÇO. As linhas do ingresso e da taxa sobem e viram as
  // duas partes (R$ 120 + R$ 12 = 10% do preço); o total some com o resumo
  const sobe = p(f, T.sobe, T.divide - 2);
  const divide = p(f, T.divide, T.divide + 10);
  const sai = p(f, T.sai, T.pausa + 2, FIRME);
  const centro = p(f, T.pausa, T.resultado + 2, FIRME);
  const resultado = p(f, T.resultado, T.resultado + 8);
  const linhasResumo = 1 - p(f, T.sobe - 1, T.sobe + 5);

  const totalV = val(RESUMO.total);
  const ingV = val(RESUMO.ingresso);
  const partes = p(f, T.sobe - 1, T.sobe + 4);
  // as duas partes saem do lugar exato do valor na tela (alinhado à direita: o centro fica meia largura à esquerda)
  const ingX = mix(ingV.x - 2.5 * 40 * kTela, 370, sobe) - 120 * sai; // motion r5: o rótulo começava em x 98 (fora da zona)
  const parteY = mix(ingV.y, 720, sobe);
  const ingOp = partes * (1 - sai);
  const taxaX = mix(mix(taxaV.x - 2.2 * 40 * kTela, 790, sobe), 540, centro);
  const taxaY = mix(mix(taxaV.y, 720, sobe), 790, centro);
  const taxaOp = partes * (1 - resultado);
  const parteDe = (_y: number) => mix(40 * kTela, 92, sobe);
  // a parte das tarifas sai da taxa
  const tarifaX = mix(taxaX, 850, sai); // motion r5: ia até x 990
  const tarifaY = mix(taxaY + 30, 1060, sai);
  const tarifaOp = interpolate(f, [T.sai, T.sai + 3, T.pausa, T.pausa + 6], [0, 1, 1, 0], clamp);

  const fim = p(f, T.fim - 8, T.fim, SAIDA);
  const derivaY = -26 * interpolate(f, [T.resultado, T.fim], [0, 1], clamp) - 60 * fim;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* a luz clara da cena */}
      <AbsoluteFill
        style={{
          backgroundColor: 'transparent',
          clipPath: `circle(${raio}px at ${taxaV.x + 50}px ${taxaV.y}px)`,
        }}
      >
        <AbsoluteFill
          style={{
            backgroundColor: CLARO,
            backgroundImage: 'radial-gradient(ellipse 900px 1100px at 50% 38%, rgba(255,255,255,1) 0%, rgba(241,244,250,1) 50%, rgba(214,219,229,1) 100%)',
          }}
        />
      </AbsoluteFill>

        {/* o resumo da compra, no lugar exato da tela, só DENTRO da luz (fora dela a tela real continua: sem texto dobrado) */}
      {linhasResumo > 0.01 ? (
        <AbsoluteFill style={{clipPath: `circle(${raio}px at ${taxaV.x + 50}px ${taxaV.y}px)`}}>
          <Texto x={rot(RESUMO.ingresso).x} y={rot(RESUMO.ingresso).y} px={40 * kTela} cor={CINZA} alinha="esquerda" opacidade={linhasResumo}>
            Ingresso 1 · Sócio
          </Texto>
          <Texto x={ingV.x} y={ingV.y} px={40 * kTela} cor={TINTA} alinha="direita" opacidade={linhasResumo}>
            R$ 120,00
          </Texto>
          <Texto x={rot(RESUMO.taxa).x} y={rot(RESUMO.taxa).y} px={40 * kTela} cor={CINZA} alinha="esquerda" opacidade={linhasResumo}>
            Taxa de serviço (10%)
          </Texto>
          <Texto x={taxaV.x} y={taxaV.y} px={40 * kTela} cor={CINZA} alinha="direita" opacidade={linhasResumo}>
            R$ 12,00
          </Texto>
          <Texto x={rot(RESUMO.total).x} y={rot(RESUMO.total).y} px={50 * kTela} cor={TINTA} peso={700} alinha="esquerda" opacidade={linhasResumo}>
            Total
          </Texto>
          <Texto x={totalV.x} y={totalV.y} px={50 * kTela} cor={TINTA} peso={700} alinha="direita" opacidade={linhasResumo}>
            R$ 132,00
          </Texto>
        </AbsoluteFill>
      ) : null}

      <AbsoluteFill style={{transform: `translateY(${derivaY}px)`, opacity: 1 - fim}}>
        {/* "cada pagamento" → "cada pagamento deixa" */}
        <Texto x={540} y={500} px={56} cor={CINZA} peso={600} opacidade={sobe * (1 - fim)}>
          {f < T.divide ? 'cada pagamento' : 'cada pagamento deixa'}
        </Texto>

        {/* o que entrou e pra onde foi */}
        {ingOp > 0.01 ? (
          <>
            <Texto x={ingX} y={parteY} px={parteDe(0)} cor={TINTA} peso="titulo" opacidade={ingOp} blur={sai * 6}>
              R$ 120
            </Texto>
            <Texto x={ingX} y={parteY + 78} px={40} cor={CINZA} peso={600} opacidade={ingOp * divide}>
              ingresso → paga o evento
            </Texto>
          </>
        ) : null}
        {taxaOp > 0.01 ? (
          <>
            <Texto x={taxaX} y={taxaY} px={mix(parteDe(0), 110, centro)} cor={TINTA} peso="titulo" opacidade={taxaOp}>
              R$ 12
            </Texto>
            <Texto x={taxaX} y={taxaY + 78} px={40} cor={CINZA} peso={600} opacidade={taxaOp * divide * (1 - centro)}>
              taxa de 10%
            </Texto>
          </>
        ) : null}
        {tarifaOp > 0.01 ? (
          <Texto x={tarifaX} y={tarifaY} px={54} cor="#3A3F4A" peso={700} opacidade={tarifaOp} blur={sai * 3}>
            − tarifas
          </Texto>
        ) : null}

        {/* o resultado, depois da pausa */}
        {resultado > 0.01 ? (
          <div
            style={{
              position: 'absolute',
              left: 540,
              top: 790,
              transform: `translate(-50%, -50%) scale(${mix(0.86, 1, resultado)})`,
              opacity: resultado,
              backgroundColor: COR.amarelo,
              borderRadius: 22,
              padding: '6px 40px 14px',
              fontFamily: FONTE.titulo,
              fontSize: 188,
              letterSpacing: '-0.045em',
              lineHeight: 1,
              color: COR.sobreAmarelo,
              whiteSpace: 'nowrap',
              boxShadow: '0 24px 60px rgba(7,10,18,0.18)',
            }}
          >
            <span style={{opacity: interpolate(f, [636, 640], [0, 1], clamp)}}>8 </span>
            <span style={{opacity: interpolate(f, [642, 646], [0, 1], clamp)}}>a </span>
            <span style={{opacity: interpolate(f, [651, 655], [0, 1], clamp)}}>10%</span>
          </div>
        ) : null}
        <Texto x={540} y={1000} px={64} cor={TINTA} peso={700} opacidade={p(f, T.caixa - 2, T.caixa + 4)} blur={(1 - p(f, T.caixa - 2, T.caixa + 4)) * 8}>
          no caixa
        </Texto>
        <Texto x={540} y={1100} px={104} cor={COR.azul} peso="titulo" opacidade={p(f, 691, 698)} blur={(1 - p(f, 691, 698)) * 8}>
          da torcida
        </Texto>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
