#!/usr/bin/env node
/**
 * Semente PRÓPRIA do estúdio (seção 6.6): roda DEPOIS do testes-e2e/semear.mjs, só no emulador local, e transforma a
 * torcida de demonstração (slug "brasil", que fica igual) na torcida FICTÍCIA "Guarda Violeta" (ou outra de IDENTIDADES): nome, escudo, cores,
 * textos, pessoas com nomes brasileiros comuns, planos com valores plausíveis e o movimento do mês (vendas pagas de
 * verdade pelo próprio produto, para os números do painel não ficarem com cara de teste).
 * - Nome conferido como inexistente (busca da direção de arte, 20/12/2026). Sem rótulo na tela (jurisprudência H4):
 *   o aviso de dado fictício vai no texto do post.
 * - Não altera nada em testes-e2e/ (só usa os pacotes instalados lá) nem produção: recusa qualquer host que não seja local.
 * - Cores: roxo e branco (não remetem a clube grande do Brasil; sem verde; não colidem com a semântica do vídeo).
 * - Idempotente: rodar de novo só reaplica identidade e nomes; o movimento do mês é criado uma vez (marca em _estudio/).
 * Uso: node scripts/semente-estudio.mjs   (com `bash testes-e2e/dev-local.sh` no ar; Pagar.me simulada na 4010)
 *      TORCIDA_ESTUDIO=anil node scripts/semente-estudio.mjs   (a "Guarda Anil", azul e branco no azul da marca: peça
 *      "Sócio em dia", 22/12/2026; sem a variável continua a Guarda Violeta, da qual a peça "Sócios" depende)
 *      CONTA_ADESAO=outra@exemplo.test node scripts/semente-estudio.mjs   (conta nova para regravar a adesão; troque a conta e o CPF nos roteiros)
 */
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';

if (!process.env.FIRESTORE_EMULATOR_HOST) process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
if (!process.env.FIREBASE_AUTH_EMULATOR_HOST) process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
for (const h of [process.env.FIRESTORE_EMULATOR_HOST, process.env.FIREBASE_AUTH_EMULATOR_HOST]) {
  if (!/^(127\.0\.0\.1|localhost):/.test(h)) throw new Error('só roda contra o emulador local');
}
const require = createRequire(new URL('../../testes-e2e/package.json', import.meta.url));
const {initializeApp: adminApp} = require('firebase-admin/app');
const {getAuth: adminAuth} = require('firebase-admin/auth');
const {getFirestore, FieldValue, Timestamp} = require('firebase-admin/firestore');
const {initializeApp} = require('firebase/app');
const {getAuth, connectAuthEmulator, signInAnonymously, createUserWithEmailAndPassword} = require('firebase/auth');
const {getFirestore: getFs, connectFirestoreEmulator, doc, getDoc} = require('firebase/firestore');
const {getFunctions, connectFunctionsEmulator, httpsCallable} = require('firebase/functions');

const PROJETO = 'demo-somos';
const PAGARME = 'http://127.0.0.1:4010';
const SENHA = 'senha123456';
// Identidades fictícias do estúdio (nome conferido como inexistente na web antes de usar; ver o LEIA.md das telas)
const IDENTIDADES = {
  violeta: {
    nome: 'Guarda Violeta',
    escudo: 'escudo-guarda-violeta.svg',
    tema: {corPrimaria: '#7C3AED', corSecundaria: '#F5F3FF', corFundo: '#0B0714', corTexto: '#F4F2FA'},
  },
  // azul e branco no azul da marca (#2E6BFF): a carteirinha em dia fica da cor da "placa acesa" do 3D
  anil: {
    nome: 'Guarda Anil',
    escudo: 'escudo-guarda-anil.svg',
    tema: {corPrimaria: '#2E6BFF', corSecundaria: '#E8EEFF', corFundo: '#070A12', corTexto: '#F1F4FA'},
  },
};
const ID = IDENTIDADES[process.env.TORCIDA_ESTUDIO ?? 'violeta'];
if (!ID) throw new Error(`TORCIDA_ESTUDIO desconhecida: ${process.env.TORCIDA_ESTUDIO} (use ${Object.keys(IDENTIDADES).join(' ou ')})`);
export const NOME_TORCIDA = ID.nome;

adminApp({projectId: PROJETO});
const db = getFirestore();
const aAuth = adminAuth();
const svg = readFileSync(new URL(`../marca/demo/${ID.escudo}`, import.meta.url));
const logoUrl = `data:image/svg+xml;base64,${svg.toString('base64')}`;

const q = await db.collection('torcidas').where('slug', '==', 'brasil').limit(1).get();
if (q.empty) throw new Error('Torcida de demonstração (slug "brasil") não encontrada: rode o dev-local.sh primeiro');
const ref = q.docs[0].ref;
const tid = ref.id;

// ── 1. Identidade: nome, textos, escudo e cores. Contato sai (o da semente tem número e @ que não são nossos). ──
await ref.update({
  nome: NOME_TORCIDA,
  textos: {
    titulo: NOME_TORCIDA,
    subtitulo: 'Desde 1990 na arquibancada. Eventos, caravanas e o programa oficial de sócios.',
    sobre: 'Presente em 12 distritos. Ser sócio é manter a nossa história viva e a estrutura de pé.',
  },
  contato: FieldValue.delete(),
  tema: {...ID.tema, logoUrl},
});

// ── 2. Planos com valores plausíveis (mensalidade de organizada: dezenas de reais) ──
for (const [id, valor] of [['mensal', 3000], ['anual', 30000], ['infantil', 1500]]) {
  await ref.collection('planos').doc(id).update({valor});
}

// ── 3. Pessoas: nomes brasileiros comuns no lugar dos apelidos da semente dos testes ──
const NOMES = {
  'Matheus Presidente': 'Marcos Oliveira',
  'Rafael Torcedor': 'Rafael Santos Lima',
  'Juliana Arquibancada': 'Juliana Costa Ribeiro',
  'Pedro Mirim': 'Pedro Henrique Souza',
  'Lucas Recém-chegado': 'Lucas Almeida Rocha',
  'Acompanhante 1 de Ana': 'Mariana Souza',
  'Acompanhante 1 de Carla': 'Thiago Dias',
  'Acompanhante 2 de Carla': 'Renata Dias',
  'Acompanhante 1 de Diego': 'Camila Alves',
  'Acompanhante 1 de Elaine': 'Felipe Rocha',
  'Acompanhante 2 de Elaine': 'Patrícia Rocha',
  'Acompanhante 3 de Elaine': 'Gustavo Rocha',
};
const trocar = (s) => (typeof s === 'string' ? Object.entries(NOMES).reduce((t, [de, para]) => t.split(de).join(para), s) : s);
const lote = db.bulkWriter();
for (const m of (await ref.collection('membros').get()).docs) if (NOMES[m.get('nome')]) lote.update(m.ref, {nome: NOMES[m.get('nome')]});
for (const s of (await ref.collection('socios').get()).docs) if (NOMES[s.get('nome')]) lote.update(s.ref, {nome: NOMES[s.get('nome')]});
for (const p of (await ref.collection('pedidos').get()).docs) {
  const upd = {};
  const c = p.get('comprador');
  if (c && NOMES[c.nome]) upd['comprador.nome'] = NOMES[c.nome];
  const tit = p.get('titulares');
  if (Array.isArray(tit) && tit.some((t) => NOMES[t.nome])) upd.titulares = tit.map((t) => ({...t, nome: NOMES[t.nome] ?? t.nome}));
  if (Object.keys(upd).length) lote.update(p.ref, upd);
}
for (const i of (await ref.collection('ingressos').get()).docs) if (NOMES[i.get('titularNome')]) lote.update(i.ref, {titularNome: NOMES[i.get('titularNome')]});
for (const l of (await ref.collection('lancamentos').get()).docs) {
  const d = trocar(l.get('descricao'));
  if (d !== l.get('descricao')) lote.update(l.ref, {descricao: d});
}
for (const s of (await db.collection('suporte').where('torcidaId', '==', tid).get()).docs) lote.update(s.ref, {torcidaNome: NOME_TORCIDA});
await lote.close();
for (const u of (await aAuth.listUsers(1000)).users) if (NOMES[u.displayName]) await aAuth.updateUser(u.uid, {displayName: NOMES[u.displayName]});

// ── 4. Movimento do mês: sócios e compras pagas, feitos pelas mesmas funções do produto (uma vez só) ──
const marca = db.doc(`_estudio/movimento-${tid}`);
if (!(await marca.get()).exists) {
  // matrícula de torcida grande (o contador da semente começa em 1)
  await ref.update({proximaMatricula: 2291});
  let n = 0;
  const navegador = () => {
    const app = initializeApp({projectId: PROJETO, apiKey: 'demo', authDomain: 'demo'}, `estudio${n++}`);
    const auth = getAuth(app);
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings: true});
    const fs = getFs(app);
    connectFirestoreEmulator(fs, '127.0.0.1', 8080);
    const fns = getFunctions(app, 'southamerica-east1');
    connectFunctionsEmulator(fns, '127.0.0.1', 5001);
    return {auth, fs, chamar: async (acao, dados) => (await httpsCallable(fns, 'api')({acao, dados})).data};
  };
  const pagarPedido = async (b, pedidoId) => {
    const pd = await getDoc(doc(b.fs, `torcidas/${tid}/pedidos/${pedidoId}`));
    await fetch(`${PAGARME}/__pagar/${pd.get('pagarme').orderId}`, {method: 'POST'});
    await b.chamar('verificarPedido', {tid, pedidoId});
  };
  // CPF válido determinístico (dígitos verificadores calculados)
  let semente = 0x5eed;
  const aleatorio = () => ((semente = (semente * 1103515245 + 12345) & 0x7fffffff), semente / 0x7fffffff);
  const cpf = () => {
    const d = Array.from({length: 9}, () => Math.floor(aleatorio() * 10));
    for (const k of [10, 11]) {
      const s = d.reduce((acc, x, i) => acc + x * (k - i), 0);
      d.push(((s * 10) % 11) % 10);
    }
    return d.join('');
  };
  const PRIMEIROS = ['João', 'Ana', 'Carlos', 'Fernanda', 'Bruno', 'Larissa', 'Diego', 'Aline', 'Vinícius', 'Bianca', 'André', 'Priscila',
    'Leandro', 'Tatiane', 'Rodrigo', 'Jéssica', 'Eduardo', 'Vanessa', 'Wellington', 'Daniela', 'Ricardo', 'Simone', 'Alex', 'Natália',
    'Fábio', 'Luana', 'Márcio', 'Carolina', 'Paulo', 'Gabriela', 'Igor', 'Sabrina', 'Henrique', 'Letícia', 'Caio', 'Débora'];
  const SOBRENOMES = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Ferreira', 'Costa', 'Rodrigues', 'Almeida', 'Nascimento',
    'Carvalho', 'Araújo', 'Ribeiro', 'Barbosa', 'Gomes', 'Cardoso', 'Teixeira', 'Moreira', 'Conceição', 'Batista', 'Mendes'];
  const nomeDe = (i) => `${PRIMEIROS[i % PRIMEIROS.length]} ${SOBRENOMES[(i * 7 + 3) % SOBRENOMES.length]}`;
  const sedes = (await ref.collection('sedes').get()).docs.map((s) => s.id);
  const endereco = {cep: '40301110', logradouro: 'Rua do Paraíso', numero: '45', bairro: 'Nazaré', cidade: 'Salvador', uf: 'BA'};

  // 36 sócios novos no mês (mensal, alguns anuais), todos pagos no Pix
  for (let i = 0; i < 36; i++) {
    const b = navegador();
    const nome = nomeDe(i);
    await createUserWithEmailAndPassword(b.auth, `socio${i + 1}@exemplo.test`, SENHA);
    const r = await b.chamar('aderirSocio', {
      tid, planoId: i % 6 === 5 ? 'anual' : 'mensal', sedeId: sedes[i % sedes.length], metodo: 'pix',
      dados: {nome, cpf: cpf(), telefone: `7198${String(1000000 + i * 7919).slice(-7)}`, nascimento: `19${80 + (i % 20)}-0${1 + (i % 9)}-1${i % 9}`, endereco},
    });
    await pagarPedido(b, r.pedidoId);
  }

  // compras pagas nos eventos da sede principal (valor público), 1 a 4 ingressos por compra
  const eventos = Object.fromEntries((await ref.collection('eventos').where('status', '==', 'publicado').get()).docs.map((e) => [e.get('nome'), e.id]));
  const compras = [
    ['Caravana para a Final', 14], ['Clássico — Bloco da Torcida', 12], ['Festa de 36 anos da Torcida', 10],
  ];
  let k = 100;
  for (const [evento, qtdCompras] of compras) {
    if (!eventos[evento]) throw new Error(`evento não encontrado: ${evento}`);
    for (let c = 0; c < qtdCompras; c++) {
      const b = navegador();
      await signInAnonymously(b.auth);
      const qtd = 1 + ((c * 5 + k) % 4);
      const titulares = Array.from({length: qtd}, (_, j) => ({nome: nomeDe(k + j * 13), cpf: cpf()}));
      const comprador = {...titulares[0], email: `compra${k}@exemplo.test`, telefone: `7199${String(2000000 + k * 104729).slice(-7)}`};
      const r = await b.chamar('criarPedidoIngresso', {tid, eventoId: eventos[evento], metodo: 'pix', comprador, titulares});
      await pagarPedido(b, r.pedidoId);
      k++;
    }
  }
  await marca.set({criadoEm: FieldValue.serverTimestamp(), socios: 36, compras: compras.reduce((s, [, q]) => s + q, 0)});
}

// ── 5. A Pagar.me "avisa" o sistema (webhook real da Pagar.me simulada para a function pagarmeWebhook, como no
// testes-e2e/fluxo.test.mjs): some do painel a pendência "Confirmação automática dos pagamentos ainda não chegou",
// que numa torcida em operação não existe. O aviso de pedido já pago é idempotente no produto.
if (!(await ref.get()).get('pagamentos.webhookRecebidoEm')) {
  const token = (await ref.collection('privado').doc('pagarme').get()).get('webhookToken');
  const pago = (await ref.collection('pedidos').where('status', '==', 'pago').limit(1).get()).docs[0];
  const orderId = pago?.get('pagarme.orderId');
  if (!token || !orderId) throw new Error('sem token do webhook ou pedido pago para o aviso da Pagar.me');
  const r = await fetch(`http://127.0.0.1:5001/${PROJETO}/southamerica-east1/pagarmeWebhook/${tid}/${token}`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({id: 'hook_estudio_1', type: 'order.paid', data: {id: orderId}}),
  });
  if (r.status !== 200) throw new Error(`webhook respondeu ${r.status}`);
}

// ── 6. Guarda Anil ("Sócio em dia"): o sócio Bruno Almeida (socio5) é sócio desde a adesão de 19/11/2026 21:08 (Bahia).
// O movimento do mês cria a ficha com a data do dia da semente; a carteirinha mostra "Sócio desde" = mês/ano de
// socios/{uid}.criadoEm, e "SÓCIO DESDE dez/2026" com "VÁLIDA ATÉ 19/12/2026" num plano Mensal não fecha (mesa de
// avaliadores, 22/12/2026). Mesmo instante na ficha e no pedido de adesão (criadoEm/pagoEm; o histórico de pagamentos
// mostra "Adesão · Pix 19/11/2026, 21:08"). Só a adesão (renovacao=false): a renovação paga na gravação fica como está.
// A validade (validoAte) não entra aqui: é o estado de cada gravação (PATCH antes de gravar; ver o LEIA.md das telas).
if (process.env.TORCIDA_ESTUDIO === 'anil') {
  const ADESAO_BRUNO = Timestamp.fromDate(new Date('2026-11-19T21:08:00-03:00'));
  const bruno = await aAuth.getUserByEmail('socio5@exemplo.test');
  const ficha = ref.collection('socios').doc(bruno.uid);
  if ((await ficha.get()).get('nome') !== 'Bruno Almeida') throw new Error('socio5 não é o Bruno Almeida: a semente mudou?');
  await ficha.update({criadoEm: ADESAO_BRUNO});
  const adesoes = (await ref.collection('pedidos').where('socioUid', '==', bruno.uid).get()).docs
    .filter((p) => p.get('status') === 'pago' && p.get('renovacao') === false);
  for (const p of adesoes) await p.ref.update({criadoEm: ADESAO_BRUNO, pagoEm: ADESAO_BRUNO});
  console.log(`  Bruno Almeida (socio5): criadoEm e adesão (${adesoes.length} pedido) em 19/11/2026 21:08 (Bahia)`);
}

// conta do torcedor que vira sócio na gravação (só a conta: a adesão é feita pela tela, no vídeo). A adesão só vale uma
// vez por conta (e o preço de sócio, uma vez por evento): para regravar, CONTA_ADESAO=outra@exemplo.test cria outra
// conta com o mesmo nome e os roteiros de captura/ passam a usá-la.
const EMAIL_NOVO = process.env.CONTA_ADESAO ?? 'gabriel.santos@exemplo.test';
try {
  await aAuth.getUserByEmail(EMAIL_NOVO);
} catch {
  await aAuth.createUser({email: EMAIL_NOVO, password: SENHA, emailVerified: true, displayName: 'Gabriel Ferreira Santos'});
}

const stats = (await ref.collection('stats').get()).docs.map((s) => ({id: s.id, ...s.data()}));
console.log(`${NOME_TORCIDA} (${tid}): nome, escudo, cores, pessoas e planos do estúdio aplicados.`);
console.log(`  Conta para a adesão gravada: ${EMAIL_NOVO} (senha ${SENHA})`);
for (const s of stats) console.log(`  stats/${s.id}: taxaServico ${s.taxaServico ?? '—'} · receitaIngressos ${s.receitaIngressos ?? '—'} · receitaSocios ${s.receitaSocios ?? '—'}`);
process.exit(0);
