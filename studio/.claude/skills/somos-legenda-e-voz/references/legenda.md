# Legenda palavra por palavra (H5): especificação e implementação

Lei: H5 de `docs/jurisprudencia-do-dono.md`. Esta página detalha o resumo da seção 3 do SKILL.md.

## O que mudou em relação à legenda reprovada (16/10/2026)

| Antes (`src/biblioteca/Legenda.tsx`) | Agora |
|---|---|
| Faixa escura sólida (`FaixaTexto`, opacidade 0,94) | sem caixa; sombra suave |
| Frase inteira ou meia frase por bloco, até 2 linhas longas | 1 a 3 palavras por página |
| Bloco todo aparece de uma vez; a palavra dita "pula" 0,06 em | cada palavra entra no seu tempo; nada pula depois de entrar |
| Cores semânticas (azul, amarelo, vermelho) | uma só: amarelo `#FFCC00` na palavra-chave |
| Faixa alta ou baixa conforme a fala | um lugar só, sempre |
| Palavras com tempo repartido pelo tamanho | tempo real da palavra (meta ±2 quadros) |

O componente antigo fica como está (a apresentação v1–v3 está em stand-by). A legenda nova é um componente novo da
biblioteca; o nome e o arquivo são decisão de quem implementar (sugestão: `src/biblioteca/LegendaPalavra.tsx`).

## Geometria (9:16, 1080×1920)

Zona inferior em `src/formatos.json`: x 120–780, y 840–1250 (estreitada pelo trilho de ícones à direita).

| Medida | Valor | Origem |
|---|---|---|
| Borda esquerda | x = 120 | `zona.inferior.x` |
| Largura máxima da linha | 660 px | `zona.inferior.w` |
| Corpo | 76 px | escolhido; altura de maiúscula 52 px (mínimo do estúdio: 44 px de texto a 1080) |
| Entrelinha | 1,05 → 79,8 px por linha | display curto, sem colisão de acento em caixa normal |
| Topo da 1ª linha | y = 1250 − 2 × 79,8 ≈ 1090 | cabe sempre 2 linhas dentro da zona |
| Faixa ocupada | 1090–1170 (1 linha) ou 1090–1250 (2 linhas) | |

Outros formatos: corpo e entrelinha × `escala(width)`; borda = `zona.inferior.x`; largura = `zona.inferior.w`;
topo = `zona.inferior.y + zona.inferior.h − 2 × linha`. Nunca número fixo pensado só para 1080×1920.

Por que à esquerda e não centralizada: centralizar em x = 540 sem invadir o trilho dá só 480 px (2 × (780 − 540)); a 76 px
já não cabem "mensalidade" (483 px) nem "com lembrete" (515 px). Centralizar na zona (x = 450) deixa a legenda 90 px fora
do eixo das cenas. Alinhada à esquerda, a borda é fixa e as palavras crescem para a direita sem mover as anteriores.

### Larguras medidas (Archivo 800, tracking −0,01 em, 76 px)

| Texto | px | Texto | px |
|---|---|---|---|
| todo mês | 345 | mensalidade | 483 |
| caixa da | 313 | arrecadação | 478 |
| torcida | 267 | recebe direto | 497 |
| 8 a 10% | ≈ 290 | de cada venda | 536 |
| R$ 49,90 | ≈ 325 | mensalidades | 526 |
| carteirinha | 410 | aproximadamente | 687 (não cabe: reduzir a página) |

Média: 0,514 em por caractere (≈ 39 px a 76 px) → ≈ 15 caracteres por linha de 660 px. A conta por caracteres é só guia:
quem decide é a medida.

## Estilo

```
fontFamily: FONTE.corpo ("Archivo"), fontWeight: 800, fontSize: 76 × k, lineHeight: 1.05, letterSpacing: '-0.01em'
color: COR.texto (#F1F4FA); palavra-chave: COR.amarelo (#FFCC00)
textShadow: '0 2px 4px rgba(7,10,18,0.85), 0 0 14px rgba(7,10,18,0.6)'   // cor do fundo da marca, sem contorno duro
fontVariantNumeric: 'lining-nums'
textAlign: 'left', whiteSpace: 'normal' entre palavras, 'nowrap' dentro de cada palavra/número
```

- Caixa normal, como se fala. Caixa alta fica para o tipo grande das cenas (outro sistema de texto).
- Sem ponto final e sem vírgula na tela; "?" e "%" ficam.
- Palavra amarela: no máximo uma por frase falada, e não em toda frase. É a palavra que o dono quer que fique na cabeça
  (ex.: "todo mês", "uma vez só", "8 a 10%"). Mesmo corpo e peso; só a cor muda.
- Legibilidade sobre tela clara do produto: a cena não põe texto importante do app sob a faixa 1090–1250 (H1, H3). Se a
  tela do produto precisar passar por baixo, a composição escurece o fundo ali (vinheta da cena), nunca uma caixa atrás
  da legenda.

## Tempo

| Evento | Regra |
|---|---|
| Palavra entra | `round(startMs/1000 × fps) − 2` quadros (lead 2). Com tempos só do whisper (que adianta ~0,12 s em média), lead 0 a 1 |
| Animação de entrada | 3 quadros: opacidade 0 → 1 e `translateY` 0,12 em → 0, `Easing.out(Easing.cubic)`; sem escala (escala encavala as vizinhas) |
| Página some | no quadro em que a próxima página entra, ou `fim da última palavra + 400 ms`, o que vier antes |
| Saída | corte seco (preferido) ou 2 quadros de opacidade |
| Gancho | página que começa até o quadro 3 entra cheia no quadro 0 |
| Leitura | cada página ≥ 0,5 s na tela e ≤ 17 caracteres/s (caracteres da página ÷ tempo visível); se não bater, junte com a vizinha |

## Paginação (1 a 3 palavras)

Nova página quando qualquer uma vale:
1. a palavra anterior termina em `.`, `?`, `!`, `,`, `;` ou `:`;
2. pausa ≥ 450 ms entre o fim da anterior e o início desta;
3. a página já tem 3 palavras;
4. a página passaria de 24 caracteres ou de 2 linhas medidas;
5. começa uma fala nova (`narracao.falas[i]`), ou o `legenda` marcou ` / ` (quebra manual).

Não começa página com palavra de uma letra solta no fim da anterior ("a", "e", "o") se der para levá-la junto (evita "o" sozinho
na tela). Número e valor são **uma palavra só** para a paginação ("8 a 10%", "R$ 49,90", "10%").

## Implementação com `@remotion/captions`

Fatos do pacote instalado (4.0.535, lido em `node_modules/@remotion/captions/dist/create-tiktok-style-captions.js`):
- `createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds, breakOnSilenceAfterMilliseconds})` devolve
  `{pages: [{text, startMs, durationMs, tokens: [{text, fromMs, toMs}]}]}`;
- só abre página nova numa palavra cujo `text` **começa com espaço**; `pageBreakAfter: true` numa `Caption` força o fim da
  página; `durationMs` vai até o início da página seguinte (atravessa pausas: limite você mesmo);
- os tokens saem na mesma ordem das captions (sem os vazios) e **perdem campos extras** (`cor`): recupere pelo índice.

Esboço (referência, não é arquivo do projeto; confira a API com a skill `remotion-docs` antes de implementar):

```tsx
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {escala, formatoPorTamanho} from '../formatos';
import {COR, FONTE} from '../marca/tokens';
import type {BlocoLegenda} from './Legenda';

const LEAD = 2, ENTRADA = 3, APOS_MS = 400, PAUSA_MS = 450, MAX_PAL = 3, MAX_CAR = 24;

type Pagina = {de: number; ate: number; palavras: {texto: string; de: number; amarela: boolean}[]};

export function paginar(blocos: BlocoLegenda[], fps: number, lead = LEAD): Pagina[] {
  const q = (ms: number) => Math.round((ms / 1000) * fps);
  const lista = blocos.flatMap((b) => b.palavras.map((p, i) => ({p, ultimaDoBloco: i === b.palavras.length - 1})));
  const caps: Caption[] = [];
  let n = 0, car = 0;
  lista.forEach(({p, ultimaDoBloco}, i) => {
    const texto = p.text.trim();
    const prox = lista[i + 1]?.p;
    n += 1; car += texto.length + (n > 1 ? 1 : 0);
    const quebra = ultimaDoBloco || /[.,;:?!]$/.test(texto) || n >= MAX_PAL ||
      (prox ? car + 1 + prox.text.trim().length > MAX_CAR || prox.startMs - p.endMs >= PAUSA_MS : true);
    caps.push({text: ' ' + texto, startMs: p.startMs, endMs: p.endMs, timestampMs: p.timestampMs, confidence: 1, pageBreakAfter: quebra});
    if (quebra) (n = 0), (car = 0);
  });
  const {pages} = createTikTokStyleCaptions({captions: caps, combineTokensWithinMilliseconds: 60_000, breakOnSilenceAfterMilliseconds: PAUSA_MS});
  let k = 0; // índice na lista original, para recuperar a cor
  const paginas = pages.map((pg) => ({
    palavras: pg.tokens.map((t) => {
      const {p} = lista[k++];
      return {texto: t.text.trim().replace(/[.,;:!]$/, ''), de: Math.max(0, q(t.fromMs) - lead), amarela: p.cor === 'amarelo'};
    }),
    fimFala: q(pg.tokens[pg.tokens.length - 1].toMs + APOS_MS),
  }));
  return paginas.map((pg, i) => {
    const de = pg.palavras[0].de <= ENTRADA ? 0 : pg.palavras[0].de;
    const ate = Math.min(pg.fimFala, paginas[i + 1]?.palavras[0].de ?? Infinity);
    return {de, ate, palavras: pg.palavras};
  });
}

export const LegendaPalavra: React.FC<{blocos: BlocoLegenda[]}> = ({blocos}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const paginas = useMemo(() => paginar(blocos, fps), [blocos, fps]);
  const pg = paginas.find((p) => frame >= p.de && frame < p.ate);
  if (!pg) return null;
  const k = escala(width);
  const z = formatoPorTamanho(width, height).zona.inferior;
  const linha = 76 * k * 1.05;
  return (
    <div style={{position: 'absolute', left: z.x, top: z.y + z.h - 2 * linha, width: z.w, textAlign: 'left',
      fontFamily: FONTE.corpo, fontWeight: 800, fontSize: 76 * k, lineHeight: 1.05, letterSpacing: '-0.01em',
      textShadow: '0 2px 4px rgba(7,10,18,0.85), 0 0 14px rgba(7,10,18,0.6)'}}>
      {pg.palavras.map((w, j) => {
        const t = pg.de === 0 && w.de <= ENTRADA ? 1 :
          interpolate(frame, [w.de, w.de + ENTRADA], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
        return (
          <React.Fragment key={j}>
            {j > 0 ? ' ' : null}
            <span style={{display: 'inline-block', whiteSpace: 'nowrap', opacity: t, transform: `translateY(${(1 - t) * 0.12}em)`,
              color: w.amarela ? COR.amarelo : COR.texto}}>{w.texto}</span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
```

Pontos que o esboço deixa para quem implementar:
- **Palavra larga demais:** medir com `measureText` de `@remotion/layout-utils` (não está instalado; se entrar, na mesma
  versão 4.0.535 de todas as `@remotion/*`) depois que as fontes carregarem (`src/marca/fontes.ts`); corpo da página =
  `min(76, 76 × 660 / maior largura)`, piso 64. Também serve para trocar a regra de 24 caracteres por "cabe em 2 linhas".
- **Número como uma palavra:** depende do pipeline (abaixo). No componente, o `nowrap` já impede a quebra dentro do token.
- **Testes:** `paginar` é função pura; teste em `scripts/testes/` com casos de pausa, pontuação, 3 palavras, número e gancho.

### Determinismo

- Tudo sai de `legenda.json` importado estático e do número do quadro. Sem `Date`, sem `Math.random`, sem `useState`/efeito
  para animar, sem `setTimeout`.
- Converta ms → quadro uma vez (`Math.round`) dentro de `paginar`; compare quadros inteiros no render.
- Se a peça envolver a voz num `<Sequence from|playbackRate>`, a legenda vai no mesmo `<Sequence>` (regra da
  `remotion-captions`). Não use `BasicCaptions` nem captions inline: a fonte da verdade é o JSON gerado por `narrar.mjs`.

## Tempo real das palavras (a pendência de precisão)

H5 pede ±2 quadros (±67 ms a 30 fps). Situação hoje: `alinhar-take.mjs` usa o whisper para ordenar e achar os cortes
entre falas, mas o tempo das palavras **dentro** da fala sai de `distribuirPalavras` (proporcional ao tamanho, pulando
pausas) — `docs/limitacoes.md` registra isso. Bom para prévia; insuficiente para a legenda palavra por palavra.

Caminhos, do mais preciso ao menos (escolha registrada em `docs/decisoes.md` quando for implementado):
1. **Alinhamento forçado com o texto conhecido** (ex.: o serviço de forced alignment da ElevenLabs: áudio do dono + `texto`
   → tempo por palavra/caractere). Precisa da chave pelo ambiente (nunca no chat) e de custo aprovado pelo dono; conferir
   endpoint e preço na documentação atual antes.
2. **Whisper por palavra** (o `transcrever()` já pede `-ml 1 -sow`; preferir `ggml-large-v3-turbo`): usar o início de cada
   palavra do whisper casada com o roteiro pelo alinhamento que já existe; forçar ordem crescente (início ≥ anterior + 50 ms);
   **encaixar cada início no começo de voz mais próximo** (subida de energia) até ±120 ms. Erro típico do whisper: ~0,12 s,
   adiantado.
3. **Proporcional** (atual): só para prévia e cronometragem.

Número na legenda × fala: "8 a 10%" (1 token na tela) contra "de oito a dez por cento" (6 palavras faladas). O mapeamento
precisa juntar o trecho falado num token só (início de "oito", fim de "cento"). Hoje `analisarLegenda` separa por espaço
(inclusive espaço inquebrável), então é mudança no pipeline. Até lá, escreva o número sem espaço na legenda quando der
("10%") e confira o aviso "a legenda tem N palavras e a fala M" do `alinhar-take`.

Conferência manual (enquanto não houver medida automática): em 5 palavras-chave da peça, compare o quadro de entrada da
legenda com o início da palavra na forma de onda (ou ouvindo quadro a quadro no Studio). Diferença aceitável: legenda 0 a
2 quadros **antes**; depois da fala, nunca.
