#!/usr/bin/env node
/**
 * Grava/captura telas do PRODUTO REAL no ambiente local de demonstração (seção 6.6).
 * Pré-requisito: `bash testes-e2e/dev-local.sh` rodando (em segundo plano, timeout de 2 h) → http://127.0.0.1:5173/brasil
 *
 * Uso: node scripts/gravar-produto.mjs <roteiro.json> <pasta-de-saida> [--sem-video]
 *
 * roteiro.json:
 * {
 *   "base": "http://127.0.0.1:5173",
 *   "conta": "diretoria@brasil.test",          // opcional; senha de todas: senha123456 (testes-e2e/semear.mjs)
 *   "entrarEm": "/brasil/admin",               // página onde fica o formulário de login (com `conta`)
 *   "relogioFixo": "2026-12-18T14:00:00-03:00", // opcional: Date.now fixo no navegador (estado que depende do dia)
 *   "passos": [
 *     {"acao": "abrir", "url": "/brasil/admin"},
 *     {"acao": "esperar", "texto": "Eventos"},                 // espera um texto aparecer (ou "seletor")
 *     {"acao": "print", "nome": "painel"},                     // PNG 1170×2532
 *     {"acao": "print", "nome": "caixa", "regiao": {"texto": "Taxa de serviço (caixa)", "folga": 16}, "escala": 6},  // só a região, a 6×
 *     {"acao": "tocar", "nome": "novo-evento", "texto": "Novo evento"},  // ou "seletor"; grava o retângulo
 *     {"acao": "digitar", "seletor": "input[name=nome]", "texto": "Caravana"},   // "lento": 70 = letra por letra (vídeo)
 *     {"acao": "digitar", "rotulo": "CPF", "exato": true, "texto": "52998224725"},  // campo achado pelo rótulo (como os testes)
 *     {"acao": "rolar", "y": 600},                             // ou {"texto": "...", "margem": 80, "duracao": 1200}: suave até o alvo
 *     {"acao": "pausa", "ms": 800},
 *     {"acao": "tocar", "texto": "Pular", "exato": true, "opcional": true}  // toca se aparecer; não vira marca
 *   ],
 *   "cameraFalsa": "caminho/qr.y4m",           // opcional: vídeo que o navegador usa como câmera (leitor de QR real)
 *   "ocultar": [                                 // cobre o que não é assunto da cena (registrado no origem.json)
 *     {"seletor": "button[aria-label^='Ajuda']"},
 *     {"texto": "Ambiente de teste da Pagar.me", "subir": 1}
 *   ]
 * }
 *
 * Saída em <pasta>: <nome>.png (1170×2532 conferido com ffprobe), gravacao.mp4 (fluida, gravada em 1× e ampliada) e gravacao-nitida.mp4 (3×, ~9 quadros/s), ambas h264, 30 fps constantes, 1170×2532,
 * marcas.json (retângulo de cada toque em PIXELS DA CAPTURA + instante `ms` na gravação) e origem.json (de onde veio).
 * O retângulo vale para a tela NO INSTANTE do toque (depois de rolar até o alvo): bate com a gravação; para usar num
 * print, tire o print depois do toque.
 * No ambiente local o site mostra a faixa "Ambiente de teste da Pagar.me": cubra ou corte na peça (é estado de demonstração).
 *
 * Determinismo: viewport 390×844 a 3× (isMobile, touch), fuso America/Bahia, pt-BR, Math.random com semente,
 * animações CSS reduzidas. O estúdio só LÊ o produto; dado diferente = semente própria em studio/scripts/.
 * Dado fictício SEM rótulo na tela (decisão do dono, 16/10/2026, jurisprudência H4): o aviso vai no texto do post.
 */
import {execSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {chromium} from 'playwright-core';
import {rodar, sonda} from './lib/ff.mjs';

// ALTURA_JANELA (px CSS): janela mais baixa, p. ex. para o rodapé fixo de um modal caber no recorte
export const VIEWPORT = {width: 390, height: Number(process.env.ALTURA_JANELA) || 844};
export const ESCALA = 3;
export const CAPTURA = {width: VIEWPORT.width * ESCALA, height: VIEWPORT.height * ESCALA};
const SENHA_DEMO = 'senha123456';
// nuvem: o Chromium muda de versão quando a máquina é trocada (1194, 1243…): procura o mais novo em /opt/pw-browsers
const PW = '/opt/pw-browsers';
const CHROMIUM_NUVEM = existsSync(PW)
  ? readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse().flatMap((d) => [`${PW}/${d}/chrome-linux64/chrome`, `${PW}/${d}/chrome-linux/chrome`])
  : [];
const CHROMIUMS = [
  process.env.CHROMIUM,
  ...CHROMIUM_NUVEM,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean);

// PRNG com semente (mulberry32) injetado antes de qualquer script da página
const SEMENTE_JS = `(() => { let s = 0x50D0A; Math.random = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();`;

/**
 * Cobre (esconde) elementos que não são assunto da cena: botão flutuante de suporte, faixa de "ambiente de teste".
 * Equivale a cobrir/cortar na edição (seção 6.6) e fica registrado no origem.json. Nunca use para esconder estado
 * do produto que mude o sentido da tela.
 */
function instalarOcultar(regras) {
  // a navegação dentro do app (React) recria a faixa: um observador reaplica as regras a cada mudança da página
  window.__regrasOcultar = regras;
  window.__aplicarOcultar = () => {
    if (!document.body) return;
    for (const r of window.__regrasOcultar) {
      if (r.seletor) document.querySelectorAll(r.seletor).forEach((el) => el.style.setProperty('visibility', 'hidden', 'important'));
      if (r.texto) {
        const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
        let el;
        while ((el = andar.nextNode())) {
          if (el.children.length === 0 && el.textContent && el.textContent.includes(r.texto)) {
            // esconde o bloco da faixa inteira (o pai com fundo), não só o texto
            const alvo = r.subir ? Array.from({length: r.subir}).reduce((x) => x.parentElement ?? x, el) : el;
            alvo.style.setProperty('display', 'none', 'important');
          }
        }
      }
    }
  };
  if (!window.__observadorOcultar) {
    window.__observadorOcultar = new MutationObserver(() => window.__aplicarOcultar());
    // observa o próprio document: no script de início da página o <html> ainda não existe
    window.__observadorOcultar.observe(document, {childList: true, subtree: true, characterData: true});
  }
  window.__aplicarOcultar();
}

async function aplicarOcultar(page, ocultar) {
  if (!ocultar?.length) return;
  await page.evaluate(`(${instalarOcultar.toString()})(${JSON.stringify(ocultar)})`);
}

/**
 * O "clip" do Page.captureScreenshot é medido no DOCUMENTO (Chromium 1243): com a página rolada, {x: 0, y: 0} pega o
 * topo do documento, que está fora da janela e sai preto (e o screencast da fluida pegava esse estado torto). Toda
 * captura soma a posição atual da janela (visual viewport) ao retângulo pedido em px CSS da janela.
 */
/**
 * Uma captura por vez: o print (e a região em escala alta) concorrendo com o laço da nítida fazia o screencast da
 * fluida soltar quadros "ampliados" (o canto da captura 3× no lugar da tela inteira).
 */
let filaDeCaptura = Promise.resolve();
/** Intervalos (ms da gravação) das capturas de região em escala alta: a fluida descarta os quadros deles. */
const janelasDeRegiao = [];
function emFila(tarefa) {
  const vez = filaDeCaptura.then(tarefa, tarefa);
  filaDeCaptura = vez.catch(() => {});
  return vez;
}

async function clipNaJanela(cdp, {x = 0, y = 0, width = VIEWPORT.width, height = VIEWPORT.height} = {}, scale = ESCALA) {
  const v = (await cdp.send('Page.getLayoutMetrics')).cssVisualViewport;
  return {x: v.pageX + x, y: v.pageY + y, width, height, scale};
}

/** Primeiro alvo VISÍVEL (no celular, o menu lateral escondido repete textos como "Visão geral"). */
function localizar(page, passo) {
  let l;
  // no "digitar", "texto" é o que se digita: rótulo e papel vêm antes dele
  if (passo.seletor) l = page.locator(passo.seletor);
  else if (passo.rotulo) l = page.getByLabel(passo.rotulo, {exact: passo.exato ?? false});
  else if (passo.papel) l = page.getByRole(passo.papel, {name: passo.nomeAcessivel, exact: passo.exato ?? false});
  else if (passo.texto) l = page.getByText(passo.texto, {exact: passo.exato ?? false});
  else throw new Error(`passo sem alvo: ${JSON.stringify(passo)}`);
  return l.filter({visible: true}).first();
}

async function executar(page, passo, {base, t0, marcas, prints, pasta, ocultar, capturar}) {
  switch (passo.acao) {
    case 'abrir':
      await page.goto(base + passo.url, {waitUntil: 'load'});
      await page.waitForTimeout(passo.ms ?? 600);
      await aplicarOcultar(page, ocultar);
      break;
    case 'esperar':
      await localizar(page, passo).waitFor({state: 'visible', timeout: passo.timeout ?? 15000});
      break;
    case 'pausa':
      await page.waitForTimeout(passo.ms ?? 500);
      break;
    case 'rolar': {
      // destino: "y" fixo, ou o alvo (texto/seletor) a "margem" px CSS do topo da janela
      let y = passo.y ?? 0;
      if (passo.texto || passo.seletor || passo.papel || passo.rotulo) {
        const r = await localizar(page, passo).boundingBox();
        if (!r) throw new Error(`alvo da rolagem invisível: ${passo.texto ?? passo.seletor}`);
        y = (await page.evaluate(() => window.scrollY)) + r.y - (passo.margem ?? 0);
      }
      if (passo.duracao) {
        // rolagem lida no vídeo: curva suave (entra e sai devagar) com a duração pedida, quadro a quadro do navegador.
        // Segura a fila de capturas: a captura 3× trava o compositor ~100 ms e a fluida caía para ~10 quadros/s na
        // rolagem. A nítida fica parada no quadro de antes e retoma no fim (rolagem é assunto da fluida).
        await emFila(() => page.evaluate(
          ([destino, ms]) =>
            new Promise((fim) => {
              const de = window.scrollY;
              const t0 = performance.now();
              const passoQuadro = (agora) => {
                const p = Math.min(1, (agora - t0) / ms);
                const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
                window.scrollTo({top: de + (destino - de) * e, behavior: 'instant'});
                if (p < 1) requestAnimationFrame(passoQuadro);
                else fim();
              };
              requestAnimationFrame(passoQuadro);
            }),
          [y, passo.duracao],
        ));
      } else await page.evaluate((destino) => window.scrollTo({top: destino, behavior: 'instant'}), y);
      await page.waitForTimeout(200);
      break;
    }
    case 'digitar': {
      const campo = localizar(page, passo);
      if (passo.lento) {
        // no vídeo, a pessoa digita: letra por letra (passo.lento = ms entre teclas)
        await campo.scrollIntoViewIfNeeded();
        await campo.focus();
        await campo.fill('');
        await campo.pressSequentially(passo.texto ?? '', {delay: passo.lento});
      } else await campo.fill(passo.texto ?? '');
      await page.waitForTimeout(passo.depoisMs ?? 0);
      break;
    }
    case 'print': {
      await aplicarOcultar(page, ocultar);
      await page.evaluate(() => document.fonts.ready);
      const arq = `${passo.nome}.png`;
      if (passo.regiao) {
        // REGIÃO em escala alta (linha 3 da skill somos-celular-e-telas): o trecho que a voz cita, recapturado a
        // "escala"× (padrão 6) para o recorte de ~900 px no quadro sem ampliar a fonte. A região é o retângulo do alvo
        // (texto/seletor/rótulo, na tela agora) com "folga" px CSS em volta, ou {x, y, w, h} em px CSS da janela.
        const reg = passo.regiao;
        let clip;
        if (reg.texto || reg.seletor || reg.rotulo || reg.papel) {
          // "subir": n sobe n elementos a partir do alvo (ex.: do rótulo "Taxa de serviço (caixa)" até o cartão inteiro)
          const base = localizar(page, reg);
          const r = await (reg.subir ? base.locator(`xpath=${Array(reg.subir).fill('..').join('/')}`) : base).boundingBox();
          if (!r) throw new Error(`região invisível: ${reg.texto ?? reg.seletor}`);
          const f = reg.folga ?? 12;
          const sobe = reg.subirAte ?? 0; // px CSS a mais para cima (ex.: o título acima do bloco)
          clip = {x: Math.max(0, r.x - f), y: Math.max(0, r.y - f - sobe), width: r.width + 2 * f, height: r.height + 2 * f + sobe};
          if (reg.larguraToda) clip = {...clip, x: 0, width: VIEWPORT.width};
        } else clip = {x: reg.x, y: reg.y, width: reg.w, height: reg.h};
        clip.width = Math.min(clip.width, VIEWPORT.width - clip.x);
        clip.height = Math.min(clip.height, VIEWPORT.height - clip.y);
        const escala = passo.escala ?? 6;
        const cdpRegiao = await page.context().newCDPSession(page);
        // a captura em escala alta faz o screencast da fluida soltar quadros com a REGIÃO ampliada no lugar da tela:
        // a janela de tempo dela é anotada e os quadros da fluida desse intervalo são descartados no fim
        const r = await emFila(async () => {
          const de = Date.now() - t0;
          try {
            return await cdpRegiao.send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false, clip: await clipNaJanela(cdpRegiao, clip, escala)});
          } finally {
            janelasDeRegiao.push({de, ate: Date.now() - t0});
          }
        });
        await cdpRegiao.detach().catch(() => {});
        writeFileSync(join(pasta, arq), Buffer.from(r.data, 'base64'));
        prints.push({nome: passo.nome, arquivo: arq, ms: Date.now() - t0, escala, regiaoCss: clip, regiaoNaCaptura3x: Object.fromEntries(Object.entries(clip).map(([k, v]) => [k, Math.round(v * ESCALA)]))});
        break;
      }
      // gravando vídeo: captura direta em 3× (o page.screenshot do Playwright mexe na emulação da tela por um instante
      // e o screencast solta quadros tortos); sem vídeo: o print normal, com animações paradas e sem cursor
      if (capturar) writeFileSync(join(pasta, arq), await capturar());
      else await page.screenshot({path: join(pasta, arq), animations: 'disabled', caret: 'hide'});
      prints.push({nome: passo.nome, arquivo: arq, ms: Date.now() - t0});
      break;
    }
    case 'tocar': {
      const alvo = localizar(page, passo);
      if (passo.opcional) {
        // ex.: tour do 1º acesso (só aparece uma vez por conta): toca se existir, sem marcar
        const ok = await alvo.waitFor({state: 'visible', timeout: passo.timeout ?? 3000}).then(() => true, () => false);
        if (ok) {
          await alvo.tap();
          await page.waitForTimeout(passo.depoisMs ?? 600);
        }
        break;
      }
      await alvo.scrollIntoViewIfNeeded();
      const r = await alvo.boundingBox();
      if (!r) throw new Error(`alvo invisível: ${passo.nome}`);
      marcas.push({
        nome: passo.nome,
        // retângulo em pixels da CAPTURA (1170×2532), arredondado
        x: Math.round(r.x * ESCALA),
        y: Math.round(r.y * ESCALA),
        w: Math.round(r.width * ESCALA),
        h: Math.round(r.height * ESCALA),
        ms: Date.now() - t0,
      });
      if (passo.soMarcar) break;
      await alvo.tap();
      await page.waitForTimeout(passo.depoisMs ?? 600);
      break;
    }
    case 'pagarPix': {
      // Só no ambiente local: o torcedor "paga" o Pix do pedido aberto na tela (/{slug}/pedido/{id}) na Pagar.me
      // simulada (:4010), como o testes-e2e/navegador faz. Fora do 127.0.0.1 recusa.
      if (!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(base)) throw new Error('pagarPix só roda no ambiente local');
      const m = /\/([^/]+)\/pedido\/([^/?#]+)/.exec(new URL(page.url()).pathname);
      if (!m) throw new Error(`pagarPix: a tela não é de pedido (${page.url()})`);
      const FS = 'http://127.0.0.1:8080/v1/projects/demo-somos/databases/(default)/documents';
      const ler = async (c) => (await fetch(`${FS}/${c}`, {headers: {Authorization: 'Bearer owner'}})).json();
      const tid = (await ler(`slugs/${m[1]}`)).fields?.torcidaId?.stringValue;
      let orderId = null;
      for (let i = 0; i < 40 && !orderId; i++) {
        orderId = (await ler(`torcidas/${tid}/pedidos/${m[2]}`)).fields?.pagarme?.mapValue?.fields?.orderId?.stringValue ?? null;
        if (!orderId) await page.waitForTimeout(250);
      }
      if (!orderId) throw new Error(`pagarPix: pedido ${m[2]} sem orderId`);
      const r = await fetch(`http://127.0.0.1:4010/__pagar/${orderId}`, {method: 'POST'});
      if (!r.ok) throw new Error(`pagarPix: Pagar.me simulada respondeu ${r.status}`);
      if (passo.aviso) {
        // "aviso": true → a Pagar.me simulada AVISA o sistema (webhook real do produto), como em produção: a tela do Pix
        // vira "Pagamento confirmado!" sozinha, sem o toque em "Já paguei". O token fica só na memória, nunca no log.
        const token = (await ler(`torcidas/${tid}/privado/pagarme`)).fields?.webhookToken?.stringValue;
        if (!token) throw new Error('pagarPix: torcida sem webhook configurado no ambiente local');
        const w = await fetch(`http://127.0.0.1:5001/demo-somos/southamerica-east1/pagarmeWebhook/${tid}/${token}`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({id: `hook_${m[2]}`, type: 'order.paid', data: {id: orderId}}),
        });
        if (!w.ok) throw new Error(`pagarPix: o aviso da Pagar.me respondeu ${w.status}`);
      }
      await page.waitForTimeout(passo.ms ?? 300);
      break;
    }
    default:
      throw new Error(`ação desconhecida: ${passo.acao}`);
  }
}

/** Miniaturas cinza (26×56 ou o tamanho pedido) de uma sequência de JPEGs numerados, numa chamada só do FFmpeg. */
function miniaturas(padrao, filtro = '', W = 26, H = 56) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-f', 'image2', '-framerate', '1', '-i', padrao, '-vf', `${filtro}scale=${W}:${H}:flags=area,format=gray`, '-f', 'rawvideo', '-'], {maxBuffer: 512 * 1024 * 1024});
  if (r.status !== 0) throw new Error(`ffmpeg (miniaturas) saiu com ${r.status}: ${String(r.stderr).slice(-800)}`);
  const buf = r.stdout;
  const lista = [];
  for (let i = 0; i + W * H <= buf.length; i += W * H) lista.push(buf.subarray(i, i + W * H));
  return lista;
}

function descartarAmpliados(quadros, nitidos, pasta) {
  const fluida = miniaturas(join(pasta, 'q%05d.jpg'));
  const inteira = miniaturas(join(pasta, 'n%05d.jpg'));
  const canto = miniaturas(join(pasta, 'n%05d.jpg'), 'crop=iw/3:ih/3:0:0,');
  // e o contrário: na troca de página sai um quadro com a tela inteira reduzida a 1/3 no canto, o resto preto
  const reduzida = miniaturas(join(pasta, 'n%05d.jpg'), 'scale=iw/3:ih/3,pad=iw*3:ih*3:0:0:black,');
  // nitidez (energia de borda a 195×422): na hora do print em escala alta o screencast às vezes solta um quadro
  // borrado (rasterizado em baixa resolução), que as miniaturas pequenas não distinguem
  const [MW, MH] = [195, 422];
  const borda = (m) => { let t = 0; for (let y = 0; y < MH - 1; y++) for (let x = 0; x < MW - 1; x++) { const i = y * MW + x; t += Math.abs(m[i] - m[i + 1]) + Math.abs(m[i] - m[i + MW]); } return t / (MW * MH); };
  const nitidezFluida = miniaturas(join(pasta, 'q%05d.jpg'), '', MW, MH).map(borda);
  const nitidezNitida = miniaturas(join(pasta, 'n%05d.jpg'), '', MW, MH).map(borda);
  const dif = (a, b) => { let t = 0; for (let i = 0; i < a.length; i++) t += Math.abs(a[i] - b[i]); return t / a.length; };
  const fora = [];
  const diag = [];
  quadros.forEach((q, i) => {
    if (!fluida[i]) return;
    let j = 0;
    for (let k = 1; k < nitidos.length; k++) if (Math.abs(nitidos[k].ms - q.ms) < Math.abs(nitidos[j].ms - q.ms)) j = k;
    // a nítida mais próxima e as vizinhas (a página pode ter mudado entre as duas)
    const viz = [j - 1, j, j + 1].filter((k) => inteira[k]);
    const dInteira = Math.min(...viz.map((k) => dif(fluida[i], inteira[k])));
    const dCanto = Math.min(...viz.map((k) => dif(fluida[i], canto[k])));
    const dReduzida = Math.min(...viz.map((k) => dif(fluida[i], reduzida[k])));
    const referencia = Math.max(...viz.map((k) => nitidezNitida[k] ?? 0));
    const borrado = referencia > 0 && nitidezFluida[i] < 0.6 * referencia;
    if (Math.min(dCanto, dReduzida) < dInteira || borrado) fora.push(q.arq);
    if (process.env.GUARDAR_QUADROS) diag.push({i, ms: Math.round(q.ms), nitida: j, dInteira: +dInteira.toFixed(1), dCanto: +dCanto.toFixed(1), dReduzida: +dReduzida.toFixed(1), nitidez: +nitidezFluida[i].toFixed(2), referencia: +referencia.toFixed(2)});
  });
  if (process.env.GUARDAR_QUADROS) writeFileSync(join(pasta, 'ampliados.json'), JSON.stringify(diag));
  return fora;
}

export async function gravar(roteiro, pasta, {video = true} = {}) {
  const exe = CHROMIUMS.find((c) => existsSync(c));
  if (!exe) throw new Error('Chromium não encontrado: defina CHROMIUM=/caminho/do/chrome');
  mkdirSync(pasta, {recursive: true});
  const tmpVideo = join(pasta, '.video');
  rmSync(tmpVideo, {recursive: true, force: true});

  // câmera falsa (portaria): o Chromium "filma" um vídeo .y4m/.mjpeg; o leitor real do produto decodifica o QR dele
  const camera = roteiro.cameraFalsa ? resolve(roteiro.cameraFalsa) : null;
  if (camera && !existsSync(camera)) throw new Error(`cameraFalsa não existe: ${camera}`);
  const argsCamera = camera ? ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${camera}`] : [];
  // LANG do processo: o campo de data do Chromium formata pelo idioma do sistema (sem isso sai "11/07/2026, 01:00 PM")
  const browser = await chromium.launch({executablePath: exe, env: {...process.env, LANG: 'pt_BR.UTF-8', LANGUAGE: 'pt_BR', LC_ALL: 'pt_BR.UTF-8'}, args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--lang=pt-BR', '--disable-spell-checking', ...argsCamera]});
  const context = await browser.newContext({
    ...(camera ? {permissions: ['camera']} : {}),
    viewport: VIEWPORT,
    deviceScaleFactor: ESCALA,
    isMobile: true,
    hasTouch: true,
    locale: 'pt-BR',
    timezoneId: 'America/Bahia',
    colorScheme: 'dark',
    reducedMotion: roteiro.movimentoReduzido ? 'reduce' : 'no-preference',
  });
  await context.addInitScript(SEMENTE_JS);
  // relógio fixo (só Date; os timers e a animação seguem): mostra um estado real que depende do dia (ex.: a carteirinha em
  // dia na véspera do vencimento) sem mexer no produto
  if (roteiro.relogioFixo) await context.clock.setFixedTime(new Date(roteiro.relogioFixo));
  // regras de ocultar desde a 1ª pintura de cada página (sem isso a faixa de teste aparecia nos primeiros quadros)
  if (roteiro.ocultar?.length) await context.addInitScript(`(${instalarOcultar.toString()})(${JSON.stringify(roteiro.ocultar)})`);
  // corretor ortográfico do navegador desligado: a nuvem só tem dicionário em inglês e sublinharia "Ônibus" de vermelho
  // (configuração do aparelho, não estado do produto; registrado no origem.json)
  await context.addInitScript(() => {
    document.addEventListener('focusin', (e) => { if (e.target && 'spellcheck' in e.target) e.target.spellcheck = false; }, true);
  });
  // busca de CEP respondida no próprio aparelho (como em testes-e2e/navegador/lib.mjs): a gravação não depende da
  // internet nem da hora do ViaCEP. roteiro.viacep = {"41820020": {"logradouro": "...", "bairro": "...", "localidade": "...", "uf": "BA"}}
  if (roteiro.viacep) {
    await context.route(/^https:\/\/viacep\.com\.br\//, (rota) => {
      const cep = (rota.request().url().match(/ws\/(\d{8})/) ?? [])[1];
      const corpo = roteiro.viacep[cep] ? {cep, ...roteiro.viacep[cep]} : {erro: true};
      return rota.fulfill({status: 200, contentType: 'application/json', headers: {'Access-Control-Allow-Origin': '*'}, body: JSON.stringify(corpo)});
    });
  }
  const page = await context.newPage();
  const base = roteiro.base ?? 'http://127.0.0.1:5173';
  const t0 = Date.now();
  const marcas = [];
  const prints = [];
  const consoleErros = [];
  page.on('console', (m) => m.type() === 'error' && consoleErros.push(m.text()));

  // DUAS gravações ao mesmo tempo (lição de 15/10/2026):
  // - gravacao.mp4 (fluida): screencast do Chromium (CDP), ~30–60 quadros/s, mas SEMPRE em 1× (390×844) — o
  //   screencast ignora o 3× do aparelho (só alguns quadros logo depois de um print saem em 3×; misturar os dois
  //   tamanhos dava quadros "ampliados"). Por isso ele é fixado em 1× e ampliado no fim: serve para a tela do celular.
  // - gravacao-nitida.mp4: capturas em 3× (clip com scale 3) em laço, ~9 quadros/s: texto nítido para os recortes
  //   ampliados (digitação, telas de resultado). Animação curta (gaveta do menu, aviso) sai em degraus.
  // O recordVideo do Playwright gravava em 1× no canto de um quadro cinza.
  const quadros = [];
  const nitidos = [];
  const gravando = [];
  let cdp = null;
  let parar = false;
  let laco = null;
  let capturar = null;
  if (video) {
    mkdirSync(tmpVideo, {recursive: true});
    cdp = await context.newCDPSession(page);
    cdp.on('Page.screencastFrame', ({data, metadata, sessionId}) => {
      const ms = metadata?.timestamp ? metadata.timestamp * 1000 - t0 : Date.now() - t0;
      const arq = join(tmpVideo, `q${String(quadros.length).padStart(5, '0')}.jpg`);
      quadros.push({arq, ms, meta: metadata});
      writeFileSync(arq, Buffer.from(data, 'base64'));
      gravando.push(cdp.send('Page.screencastFrameAck', {sessionId}).catch(() => {}));
    });
    await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 95, maxWidth: VIEWPORT.width, maxHeight: VIEWPORT.height, everyNthFrame: 1});
    const cdpNitido = await context.newCDPSession(page);
    // captura da janela inteira conferida: se a página rolou entre medir a janela e capturar (o toque do Playwright rola
    // o alvo para a vista), o clip cai fora da tela e sai preto ou com o cabeçalho no meio; aí a captura não vale
    const capturaConferida = async (formato) => {
      const clip = await clipNaJanela(cdpNitido);
      const r = await cdpNitido.send('Page.captureScreenshot', {...formato, captureBeyondViewport: false, clip});
      const v = (await cdpNitido.send('Page.getLayoutMetrics')).cssVisualViewport;
      return v.pageX === clip.x && v.pageY === clip.y ? r : null;
    };
    capturar = async () => {
      for (let tentativa = 0; tentativa < 5; tentativa++) {
        const r = await emFila(() => capturaConferida({format: 'png'}));
        if (r) return Buffer.from(r.data, 'base64');
        await new Promise((ok) => setTimeout(ok, 120));
      }
      throw new Error('a página não parou de rolar para o print');
    };
    laco = (async () => {
      while (!parar) {
        // o instante conta de quando a captura começa de fato (depois da fila), não de quando entrou nela
        let antes = 0;
        let fechou = false;
        const r = await emFila(async () => {
          antes = Date.now() - t0;
          return capturaConferida({format: 'jpeg', quality: 92});
        }).catch(() => ((fechou = true), null));
        if (fechou) break;
        if (!r) continue; // rolou no meio: descarta este quadro (o anterior cobre)
        const arq = join(tmpVideo, `n${String(nitidos.length).padStart(5, '0')}.jpg`);
        writeFileSync(arq, Buffer.from(r.data, 'base64'));
        nitidos.push({arq, ms: (antes + (Date.now() - t0)) / 2});
      }
    })();
  }

  if (roteiro.conta) {
    await page.goto(base + (roteiro.entrarEm ?? '/brasil/admin'), {waitUntil: 'load'});
    await page.locator('input[autocomplete="email"], input[autocomplete="username"]').first().fill(roteiro.conta);
    await page.locator('input[autocomplete="current-password"]').first().fill(roteiro.senha ?? SENHA_DEMO);
    await page.locator('form button[type="submit"]').first().click();
    // o Firestore mantém conexão aberta: "networkidle" nunca chega; espera o formulário sumir
    await page.locator('input[autocomplete="current-password"]').first().waitFor({state: 'detached', timeout: 20000});
    await page.waitForTimeout(800);
    await aplicarOcultar(page, roteiro.ocultar);
  }

  for (const [n, passo] of (roteiro.passos ?? []).entries()) {
    try {
      await executar(page, passo, {base, t0, marcas, prints, pasta, ocultar: roteiro.ocultar, capturar});
      if (process.env.DEPURAR) console.log(`  passo ${n + 1} ${passo.acao} ${passo.nome ?? passo.texto ?? passo.url ?? ''} · ${Date.now() - t0} ms · scrollY ${await page.evaluate(() => scrollY)}`);
    } catch (e) {
      // print do estado na falha: sem isso, "Timeout" não diz nada
      await page.screenshot({path: join(pasta, `erro-passo-${n + 1}.png`)}).catch(() => {});
      await context.close();
      await browser.close();
      throw new Error(`passo ${n + 1} (${passo.acao} ${passo.nome ?? passo.texto ?? passo.url ?? ''}): ${e.message.split('\n')[0]} · veja erro-passo-${n + 1}.png`);
    }
  }

  const fimMs = Date.now() - t0;
  parar = true;
  if (cdp) {
    await cdp.send('Page.stopScreencast').catch(() => {});
    await Promise.all(gravando);
    await laco;
  }
  await context.close();
  await browser.close();

  // quadros com instante próprio → 30 fps constantes; o 1º cobre desde o início, então o tempo do vídeo = ms das marcas
  const montarVideo = (lista, nome) => {
    lista.sort((a, b) => a.ms - b.ms);
    const linhas = [];
    lista.forEach((q, i) => {
      const de = i === 0 ? 0 : q.ms;
      const ate = i + 1 < lista.length ? lista[i + 1].ms : fimMs;
      linhas.push(`file '${q.arq}'`, `duration ${Math.max(0.001, (ate - de) / 1000).toFixed(4)}`);
    });
    linhas.push(`file '${lista[lista.length - 1].arq}'`);
    const arqLista = join(tmpVideo, `${nome}.txt`);
    writeFileSync(arqLista, linhas.join('\n') + '\n');
    rodar('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', arqLista, '-vf', `scale=${CAPTURA.width}:${CAPTURA.height}:flags=lanczos,fps=30`, '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-an', join(pasta, nome)]);
    return nome;
  };
  // quadros "ampliados" da fluida: enquanto a captura 3× (clip com scale) está no ar, o screencast às vezes solta um
  // quadro com o canto de cima à esquerda da tela (1/3) ampliado, ou a tela inteira reduzida a 1/3 nesse canto. O
  // metadata não acusa; compara cada quadro com a nítida mais próxima (inteira × canto × reduzida) e descarta o que
  // não parece a tela inteira, e o quadro borrado (nitidez < 60% da nítida). O quadro anterior cobre o buraco.
  const descartados = video && quadros.length && nitidos.length ? descartarAmpliados(quadros, nitidos, tmpVideo) : [];
  for (const q of quadros) if (janelasDeRegiao.some((j) => q.ms >= j.de - 100 && q.ms <= j.ate + 300) && !descartados.includes(q.arq)) descartados.push(q.arq);
  if (descartados.length) {
    const fora = new Set(descartados);
    for (let i = quadros.length - 1; i >= 0; i--) if (fora.has(quadros[i].arq)) quadros.splice(i, 1);
  }
  const gravacao = video && quadros.length ? montarVideo(quadros, 'gravacao.mp4') : null;
  const gravacaoNitida = video && nitidos.length ? montarVideo(nitidos, 'gravacao-nitida.mp4') : null;
  if (process.env.GUARDAR_QUADROS) writeFileSync(join(tmpVideo, 'quadros.json'), JSON.stringify({quadros: quadros.map(({arq, ms, meta}) => ({arq, ms, meta})), nitidos}, null, 1));
  else rmSync(tmpVideo, {recursive: true, force: true});

  // confere a dimensão REAL de tudo (lição: captura com altura errada estica o cartão)
  const dimensoes = {};
  for (const p of prints) {
    const s = sonda(join(pasta, p.arquivo)).streams[0];
    dimensoes[p.arquivo] = [s.width, s.height];
    if (p.regiaoCss) {
      const esperado = [Math.round(p.regiaoCss.width * p.escala), Math.round(p.regiaoCss.height * p.escala)];
      if (Math.abs(s.width - esperado[0]) > 2 || Math.abs(s.height - esperado[1]) > 2) throw new Error(`${p.arquivo} saiu ${s.width}×${s.height} (esperado ${esperado.join('×')})`);
      continue;
    }
    if (s.width !== CAPTURA.width || s.height !== CAPTURA.height) throw new Error(`${p.arquivo} saiu ${s.width}×${s.height}`);
  }
  for (const g of [gravacao, gravacaoNitida].filter(Boolean)) {
    const s = sonda(join(pasta, g)).streams.find((x) => x.codec_type === 'video');
    dimensoes[g] = [s.width, s.height];
  }

  let commit = null;
  try {
    commit = execSync('git rev-parse HEAD', {encoding: 'utf8'}).trim();
  } catch {}
  writeFileSync(join(pasta, 'marcas.json'), JSON.stringify({captura: CAPTURA, escala: ESCALA, marcas}, null, 2) + '\n');
  writeFileSync(
    join(pasta, 'origem.json'),
    JSON.stringify(
      {
        fonte: 'produto real, ambiente local de demonstração (testes-e2e/dev-local.sh)',
        avisoNoPost: 'Telas reais do sistema com dados fictícios.',
        base,
        conta: roteiro.conta ?? null,
        commitDoProduto: commit,
        gravadoEm: new Date().toISOString(),
        viewport: VIEWPORT,
        escala: ESCALA,
        navegador: exe,
        dimensoes,
        prints,
        ocultado: roteiro.ocultar ?? [],
        configuracaoDoAparelho: [
          'idioma pt-BR',
          'corretor ortográfico desligado',
          ...(camera ? [`câmera falsa: ${camera}`] : []),
          ...(roteiro.viacep ? [`busca de CEP respondida no aparelho (ViaCEP simulado): ${Object.keys(roteiro.viacep).join(', ')}`] : []),
        ],
        quadrosDaFluida: video ? {usados: quadros.length, descartadosAmpliados: descartados.length} : null,
        errosNoConsole: consoleErros,
      },
      null,
      2,
    ) + '\n',
  );
  return {marcas, prints, dimensoes, consoleErros};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [arqRoteiro, pasta] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  if (!arqRoteiro || !pasta) {
    console.error('Uso: node scripts/gravar-produto.mjs <roteiro.json> <pasta-de-saida> [--sem-video]');
    process.exit(2);
  }
  const roteiro = JSON.parse(readFileSync(arqRoteiro, 'utf8'));
  const r = await gravar(roteiro, resolve(pasta), {video: !process.argv.includes('--sem-video')});
  console.log(`Gravado em ${pasta}: ${r.prints.length} prints, ${r.marcas.length} toques`);
  for (const [a, d] of Object.entries(r.dimensoes)) console.log(`  ${a}: ${d.join('×')}`);
  if (r.consoleErros.length) console.log(`  ATENÇÃO: ${r.consoleErros.length} erro(s) no console do produto → avaliar studio/docs/dividas-do-produto.md`);
}
