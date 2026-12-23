// Uso (na pasta studio): node campanhas/2026-12-23-festa/captura/grupo.mjs → public/festa/telas/grupo-topo.png e grupo.png (3x)
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const {chromium} = createRequire(import.meta.url)('playwright');
const pasta = new URL('.', import.meta.url).pathname;
const fonte = "public/fontes/archivo.woff2";
const clipe = '<svg width="34" height="42" viewBox="0 0 34 42"><path d="M4 0h18l12 12v26a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#c9d3e6"/><path d="M22 0l12 12H26a4 4 0 0 1-4-4z" fill="#8d9ab1"/><path d="M7 20h20M7 26h20M7 32h13" stroke="#5a6780" stroke-width="2.6"/></svg>';
let html = readFileSync(pasta + 'grupo.html', 'utf8').replace(/^ANEXO\|(.*)\|(.*)\|(.*)$/gm, (_, n, c, a) => `<div class="m"><b style="color:${c}">${n}</b><div class="pdf">${clipe}<div>${a}<small>1 página</small></div></div></div>`);
html = html.replace('FONTE', fonte ? `data:font/woff2;base64,${readFileSync(fonte).toString('base64')}` : '');
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: 375, height: 700}, deviceScaleFactor: 3});
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const s = 'public/festa/telas/';
await p.locator('#topo').screenshot({path: s + 'grupo-topo.png'});
await p.locator('#conversa').screenshot({path: s + 'grupo.png'});
await b.close();
