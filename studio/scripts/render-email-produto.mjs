// Gera o HTML REAL de um e-mail do produto (functions/lib/email/modelos.js, build do functions) com a torcida fictícia,
// para virar tela da peça (H7). Só lê o produto. Uso: node scripts/render-email-produto.mjs <escudo-png-data-url>
import {createRequire} from 'node:module';
import {readFileSync, writeFileSync} from 'node:fs';
process.env.URL_APP = 'https://somosorganizada.com.br';
const require = createRequire('/home/user/somos-organizada/functions/package.json');
const m = require('/home/user/somos-organizada/functions/lib/email/modelos.js');
const svg = readFileSync('/home/user/somos-organizada/studio/marca/demo/escudo-guarda-violeta.svg');
// O e-mail não mostra SVG em produção (a logo vem PNG do Storage); aqui o escudo da torcida fictícia vem como PNG gerado do mesmo SVG
const torcida = {nome: 'Guarda Violeta', slug: 'brasil', tema: {corPrimaria: '#7C3AED', corSecundaria: '#F5F3FF', logoUrl: process.argv[2]}};
for (const hoje of [true, false]) {
  const msg = m.emailRenovacaoPix({torcida, url: 'https://somosorganizada.com.br/brasil/socio', nome: 'Bruno Almeida', email: 'bruno@exemplo.test', vence: new Date('2026-12-19T12:00:00-03:00'), total: 3300, hoje});
  writeFileSync(`${process.env.SAIDA ?? '.'}/renovacao-${hoje ? 'hoje' : 'antes'}.html`, msg.html);
  console.log(msg.assunto);
}
