// Síntese determinística de percussão de torcida e SFX (sem amostras de terceiros: zero licença).
// Tudo em Float32 mono a 48 kHz; aleatoriedade só por PRNG com semente.
import {TAXA} from './comum.mjs';

export function prng(semente = 1) {
  let s = semente >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Biquad (RBJ). tipo: 'lp' | 'hp' | 'bp' | 'peak'. */
export function biquad(x, tipo, f, q = 0.707, ganhoDb = 0) {
  const w = (2 * Math.PI * f) / TAXA;
  const cw = Math.cos(w);
  const sw = Math.sin(w);
  const a = sw / (2 * q);
  const A = Math.pow(10, ganhoDb / 40);
  let b0, b1, b2, a0, a1, a2;
  if (tipo === 'lp') [b0, b1, b2, a0, a1, a2] = [(1 - cw) / 2, 1 - cw, (1 - cw) / 2, 1 + a, -2 * cw, 1 - a];
  else if (tipo === 'hp') [b0, b1, b2, a0, a1, a2] = [(1 + cw) / 2, -(1 + cw), (1 + cw) / 2, 1 + a, -2 * cw, 1 - a];
  else if (tipo === 'bp') [b0, b1, b2, a0, a1, a2] = [a, 0, -a, 1 + a, -2 * cw, 1 - a];
  else [b0, b1, b2, a0, a1, a2] = [1 + a * A, -2 * cw, 1 - a * A, 1 + a / A, -2 * cw, 1 - a / A];
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}

const amostras = (s) => Math.round(s * TAXA);

function ruido(n, rnd) {
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = rnd() * 2 - 1;
  return x;
}

/** Tom com envelope de altura (de f0 a f1 em tPitch s) e decaimento exponencial (dec s). */
function tom(n, f0, f1, tPitch, dec, fase = 0) {
  const x = new Float32Array(n);
  let ph = fase;
  for (let i = 0; i < n; i++) {
    const t = i / TAXA;
    const f = f1 + (f0 - f1) * Math.exp(-t / tPitch);
    ph += (2 * Math.PI * f) / TAXA;
    x[i] = Math.sin(ph) * Math.exp(-t / dec);
  }
  return x;
}

function env(x, ataque, dec) {
  for (let i = 0; i < x.length; i++) {
    const t = i / TAXA;
    x[i] *= Math.min(1, t / Math.max(1e-4, ataque)) * Math.exp(-t / dec);
  }
  return x;
}

function soma(...partes) {
  const n = Math.max(...partes.map(([p]) => p.length));
  const y = new Float32Array(n);
  for (const [p, g] of partes) for (let i = 0; i < p.length; i++) y[i] += p[i] * g;
  return y;
}

/** Instrumentos de bateria de torcida. `v` = intensidade 0..1 (o golpe). */
export const INSTRUMENTOS = {
  // surdo de primeira (grave) e de segunda (um pouco mais agudo)
  surdo1: (rnd, v = 1) => {
    const n = amostras(0.9);
    const corpo = tom(n, 120, 52, 0.035, 0.26);
    const pele = env(biquad(ruido(n, rnd), 'lp', 900), 0.001, 0.02);
    return soma([corpo, 0.95 * v], [pele, 0.35 * v]);
  },
  surdo2: (rnd, v = 1) => {
    const n = amostras(0.8);
    const corpo = tom(n, 145, 68, 0.03, 0.22);
    const pele = env(biquad(ruido(n, rnd), 'lp', 1100), 0.001, 0.018);
    return soma([corpo, 0.85 * v], [pele, 0.3 * v]);
  },
  // caixa: esteira (ruído em banda) + corpo
  caixa: (rnd, v = 1) => {
    const n = amostras(0.32);
    const esteira = env(biquad(biquad(ruido(n, rnd), 'hp', 1800), 'peak', 4200, 1, 4), 0.0008, 0.11);
    const corpo = tom(n, 260, 185, 0.01, 0.07);
    return soma([esteira, 0.55 * v], [corpo, 0.45 * v]);
  },
  repique: (rnd, v = 1) => {
    const n = amostras(0.35);
    const corpo = tom(n, 420, 300, 0.012, 0.12);
    const ataque = env(biquad(ruido(n, rnd), 'bp', 3000, 1.2), 0.0005, 0.03);
    return soma([corpo, 0.6 * v], [ataque, 0.35 * v]);
  },
  tamborim: (rnd, v = 1) => {
    const n = amostras(0.12);
    const corpo = tom(n, 950, 760, 0.004, 0.035);
    const ataque = env(biquad(ruido(n, rnd), 'hp', 4000), 0.0003, 0.012);
    return soma([corpo, 0.5 * v], [ataque, 0.45 * v]);
  },
  ganza: (rnd, v = 1) => {
    const n = amostras(0.09);
    return soma([env(biquad(biquad(ruido(n, rnd), 'hp', 5000), 'lp', 11000), 0.006, 0.03), 0.22 * v]);
  },
};

/** Efeitos sonoros da peça (todos sintetizados). */
function pagina(rnd, dur, centro, pico) {
  const n = amostras(dur);
  const x = biquad(biquad(ruido(n, rnd), 'bp', centro, 0.6), 'lp', 4200);
  for (let i = 0; i < n; i++) x[i] *= Math.pow(Math.sin(Math.PI * Math.pow(i / n, pico)), 2) * 0.6;
  return x;
}

export const SFX = {
  // virada de placa: estalo seco de cartão + "flap" curto
  virada: (rnd) => {
    const n = amostras(0.16);
    const estalo = env(biquad(ruido(n, rnd), 'bp', 2600, 0.9), 0.0004, 0.012);
    const flap = env(biquad(ruido(n, rnd), 'bp', 900, 0.8), 0.004, 0.04);
    return soma([estalo, 0.7], [flap, 0.5]);
  },
  // placa acendendo: toque suave e brilhante (sem "moeda")
  acende: (rnd) => {
    const n = amostras(0.5);
    return soma([tom(n, 1320, 1320, 1, 0.18), 0.25], [tom(n, 1980, 1980, 1, 0.12), 0.12], [env(biquad(ruido(n, rnd), 'hp', 6000), 0.001, 0.01), 0.1]);
  },
  // QR liberado: duplo bipe agudo
  liberado: () => {
    const n = amostras(0.32);
    const y = new Float32Array(n);
    const b1 = env(tom(amostras(0.09), 1568, 1568, 1, 10), 0.002, 0.06);
    const b2 = env(tom(amostras(0.12), 2093, 2093, 1, 10), 0.002, 0.08);
    y.set(b1.map((v) => v * 0.35), 0);
    const off = amostras(0.12);
    for (let i = 0; i < b2.length; i++) y[off + i] += b2[i] * 0.35;
    return y;
  },
  // QR barrado: zumbido grave curto (quadrada filtrada)
  barrado: () => {
    const n = amostras(0.35);
    const x = new Float32Array(n);
    for (let i = 0; i < n; i++) x[i] = Math.sign(Math.sin((2 * Math.PI * 140 * i) / TAXA)) * 0.4;
    return env(biquad(x, 'lp', 1200), 0.004, 0.18);
  },
  // Pix aprovado / dinheiro que entra: acorde curto maior (sem moeda)
  entra: () => {
    const n = amostras(0.7);
    return soma([tom(n, 784, 784, 1, 0.25), 0.18], [tom(n, 988, 988, 1, 0.22), 0.14], [tom(n, 1175, 1175, 1, 0.2), 0.12], [tom(n, 1568, 1568, 1, 0.12), 0.06]);
  },
  // sopro de câmera: ruído com filtro varrendo
  sopro: (rnd) => {
    const n = amostras(0.8);
    const x = ruido(n, rnd);
    const y = new Float32Array(n);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const f = 300 + 3500 * Math.sin(Math.PI * t);
      const a = Math.exp((-2 * Math.PI * f) / TAXA);
      lp = (1 - a) * x[i] + a * lp;
      y[i] = lp * Math.sin(Math.PI * t) * 0.6;
    }
    return y;
  },
  // impacto grave (virada de capítulo): surdo grande + sub
  impacto: (rnd) => {
    const n = amostras(1.4);
    return soma([tom(n, 90, 38, 0.06, 0.6), 0.9], [env(biquad(ruido(n, rnd), 'lp', 400), 0.002, 0.08), 0.5]);
  },
  // placa acendendo (peça Sócios): estalo leve de relé/refletor, curto e seco, sem nota musical que dispute com a voz
  clique: (rnd) => {
    const n = amostras(0.09);
    const estalo = env(biquad(biquad(ruido(n, rnd), 'hp', 2200), 'peak', 3800, 1.4, 5), 0.0003, 0.004);
    const corpo = env(biquad(ruido(n, rnd), 'bp', 1100, 1.2), 0.0005, 0.012);
    return soma([estalo, 0.55], [corpo, 0.3]);
  },
  // dedo tocando a tela do celular: batida macia de vidro, médio-grave, ~40 ms
  toque: (rnd) => {
    const n = amostras(0.08);
    const corpo = tom(n, 520, 340, 0.006, 0.014);
    const ponta = env(biquad(ruido(n, rnd), 'bp', 2400, 1.5), 0.0003, 0.003);
    return soma([corpo, 0.5], [ponta, 0.25]);
  },
  // acento seco final: surdos de primeira e segunda + caixa juntos, cauda cortada em ~0,7 s (não é "impacto" de cinema)
  golpe: (rnd) => {
    const n = amostras(0.75);
    const y = soma([INSTRUMENTOS.surdo1(rnd, 1), 1], [INSTRUMENTOS.surdo2(rnd, 1), 0.8], [INSTRUMENTOS.caixa(rnd, 1), 0.75]).slice(0, n);
    const corte = amostras(0.25);
    for (let i = n - corte; i < n; i++) y[i] *= (n - i) / corte;
    return y;
  },
  // ---- "Sócio em dia" (r6): sons presos à matéria da cena
  // a luz da placa falhando: zumbido de rede cortado em pedaços, com um estalo de contato
  falha: (rnd) => {
    const n = amostras(0.13);
    const x = new Float32Array(n);
    for (let i = 0; i < n; i++) x[i] = Math.sign(Math.sin((2 * Math.PI * 120 * i) / TAXA)) * (Math.sin((2 * Math.PI * 23 * i) / TAXA) > -0.2 ? 0.5 : 0.05);
    return soma([env(biquad(x, 'bp', 900, 0.6), 0.001, 0.05), 0.6], [env(biquad(ruido(n, rnd), 'hp', 3200), 0.0003, 0.006), 0.35]);
  },
  // a placa apagando: o tom cai e morre abafado
  apaga: (rnd) => {
    const n = amostras(0.6);
    return soma([tom(n, 210, 48, 0.16, 0.17), 0.55], [env(biquad(ruido(n, rnd), 'lp', 520), 0.002, 0.09), 0.3]);
  },
  // tecla de celular: clique seco e curtinho
  tecla: (rnd) => {
    const n = amostras(0.045);
    return soma([env(biquad(ruido(n, rnd), 'bp', 1900 + 900 * rnd(), 1.6), 0.0003, 0.005), 0.5], [tom(n, 420, 300, 0.004, 0.007), 0.28]);
  },
  // a virada da marca (placa ↔ celular): ar comprimido que cresce até o perfil (0,30 s) e o estalo do cartão ao passar
  gira: (rnd) => {
    const n = amostras(0.62);
    const x = ruido(n, rnd);
    const y = new Float32Array(n);
    let lp = 0;
    let hp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / TAXA;
      const k = t < 0.3 ? Math.pow(t / 0.3, 2.4) : Math.exp(-(t - 0.3) / 0.075);
      const a = Math.exp((-2 * Math.PI * (260 + 3200 * k)) / TAXA);
      lp = (1 - a) * x[i] + a * lp;
      hp += 0.012 * (lp - hp);
      y[i] = (lp - hp) * k * 1.1;
    }
    const estalo = SFX.virada(rnd);
    const off = amostras(0.295);
    for (let i = 0; i < estalo.length && off + i < n; i++) y[off + i] += estalo[i] * 0.55;
    return y;
  },
  // página que sobe no vidro: sopro curto e macio; quatro tomadas diferentes (o mesmo sopro repetido cansa e denuncia)
  pagina: (rnd) => pagina(rnd, 0.34, 1500, 0.6),
  pagina2: (rnd) => pagina(rnd, 0.3, 1750, 0.52),
  pagina3: (rnd) => pagina(rnd, 0.38, 1320, 0.66),
  pagina4: (rnd) => pagina(rnd, 0.32, 1620, 0.56),
  // o carimbo batendo: madeira na mesa, o tapa da borracha e o peso embaixo
  carimbo: (rnd) => {
    const n = amostras(0.55);
    const tapa = env(biquad(ruido(n, rnd), 'bp', 1700, 0.7), 0.0004, 0.016);
    const madeira = soma([tom(n, 236, 188, 0.01, 0.045), 0.7], [tom(n, 412, 360, 0.008, 0.022), 0.3]);
    const peso = tom(n, 112, 46, 0.035, 0.16);
    return soma([tapa, 0.75], [madeira, 0.7], [peso, 0.85]);
  },
  // o adesivo descolando: grãos de cola soltando, cada vez mais juntos
  descola: (rnd) => {
    const n = amostras(0.42);
    const y = new Float32Array(n);
    let t = 0;
    while (t < 0.36) {
      const g = env(biquad(ruido(amostras(0.012), rnd), 'bp', 1800 + 3400 * (t / 0.36), 1.4), 0.0003, 0.003);
      const o = amostras(t);
      const v = (0.25 + 0.5 * Math.sin((Math.PI * t) / 0.36)) * (0.6 + 0.4 * rnd());
      for (let i = 0; i < g.length && o + i < n; i++) y[o + i] += g[i] * v;
      t += 0.004 + 0.012 * rnd() * (1 - t / 0.5);
    }
    return y;
  },
  // a faixa de luz subindo (0,67 s): só ar, que clareia e aperta até a chegada (sem nota: som físico, não melodia)
  varre: (rnd) => {
    const n = amostras(0.82);
    const x = ruido(n, rnd);
    const y = new Float32Array(n);
    let lp = 0;
    let hp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / TAXA;
      const k = t < 0.66 ? Math.pow(t / 0.66, 2.2) : Math.exp(-(t - 0.66) / 0.022);
      const a = Math.exp((-2 * Math.PI * (350 + 6800 * Math.pow(Math.min(1, t / 0.66), 1.6))) / TAXA);
      lp = (1 - a) * x[i] + a * lp;
      hp += (0.01 + 0.03 * Math.min(1, t / 0.66)) * (lp - hp);
      y[i] = (lp - hp) * k * (0.85 + 0.15 * Math.sin(2 * Math.PI * 31 * t)) * 1.1;
    }
    return y;
  },
  // o refletor do estádio ligando: o disjuntor bate, a carcaça responde e o reator zumbe (120 Hz = 2 × a rede de 60 Hz) e some
  refletor: (rnd) => {
    const n = amostras(1.2);
    const bate = env(biquad(ruido(n, rnd), 'bp', 2100, 0.8), 0.0003, 0.009);
    const segundo = new Float32Array(n);
    segundo.set(env(biquad(ruido(amostras(0.08), rnd), 'bp', 1300, 1.1), 0.0003, 0.012), amostras(0.021));
    const caixa = soma([tom(n, 164, 148, 0.02, 0.07), 0.8], [tom(n, 391, 380, 0.01, 0.028), 0.25]);
    const peso = tom(n, 84, 44, 0.05, 0.2);
    const reator = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / TAXA;
      const e = Math.min(1, t / 0.12) * Math.exp(-Math.max(0, t - 0.12) / 0.3);
      for (const [h, g] of [[1, 0.5], [2, 0.3], [3, 0.16], [5, 0.08]]) reator[i] += Math.sin(2 * Math.PI * 120 * h * t) * g * e;
    }
    return soma([bate, 0.75], [segundo, 0.4], [caixa, 0.6], [peso, 0.8], [reator, 0.11]);
  },
  // a mesma lâmpada, pequena e perto: o QR que vira luz (relé leve e um fio de ar)
  rele: (rnd) => {
    const n = amostras(0.4);
    const ar = biquad(biquad(ruido(n, rnd), 'hp', 1800), 'lp', 7000);
    for (let i = 0; i < n; i++) ar[i] *= Math.pow(Math.sin(Math.PI * Math.pow(i / n, 0.55)), 2);
    return soma([env(biquad(ruido(n, rnd), 'bp', 3100, 1.3), 0.0003, 0.004), 0.5], [tom(n, 300, 262, 0.008, 0.016), 0.3], [ar, 0.22]);
  },
  // ---- "Festa"
  // portão de ferro batendo: pancada surda, corpo de metal (parciais fora da série harmônica) e a tranca respondendo
  portao: (rnd) => {
    const n = amostras(1.3);
    const pancada = env(biquad(ruido(n, rnd), 'lp', 700), 0.001, 0.05);
    const metal = soma([tom(n, 187, 185, 1, 0.24), 0.5], [tom(n, 313, 311, 1, 0.19), 0.36], [tom(n, 497, 495, 1, 0.13), 0.24], [tom(n, 811, 808, 1, 0.08), 0.15], [tom(n, 1327, 1322, 1, 0.045), 0.08]);
    const tranca = new Float32Array(n);
    for (const [t, g] of [[0.085, 0.5], [0.13, 0.3], [0.21, 0.16]]) {
      const c = env(biquad(ruido(amostras(0.05), rnd), 'bp', 2300 + 700 * rnd(), 1.6), 0.0003, 0.007);
      const o = amostras(t);
      for (let i = 0; i < c.length; i++) tranca[o + i] += c[i] * g;
    }
    return soma([pancada, 0.9], [tom(n, 96, 44, 0.05, 0.2), 0.8], [metal, 0.42], [tranca, 0.5]);
  },
  // celular vibrando com mensagem no grupo: dois pulsos do motor contra a mão
  vibra: (rnd) => {
    const n = amostras(0.5);
    const y = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / TAXA;
      const p = (a) => (t > a && t < a + 0.16 ? Math.sin((Math.PI * (t - a)) / 0.16) ** 0.4 : 0);
      y[i] = (p(0) + p(0.24)) * (Math.sin(2 * Math.PI * 172 * t) * 0.6 + Math.sin(2 * Math.PI * 344 * t) * 0.3 + Math.sin(2 * Math.PI * 516 * t) * 0.16 + (rnd() - 0.5) * 0.06);
    }
    return y;
  },
  // encaixe: a peça assenta no lugar (dois contatos quase juntos e um corpo curto)
  encaixe: (rnd) => {
    const n = amostras(0.2);
    const a = env(biquad(ruido(n, rnd), 'bp', 2600, 1.2), 0.0003, 0.005);
    const b = new Float32Array(n);
    b.set(env(biquad(ruido(amostras(0.06), rnd), 'bp', 1500, 1.2), 0.0003, 0.009), amostras(0.034));
    return soma([a, 0.45], [b, 0.6], [tom(n, 205, 172, 0.012, 0.04), 0.5]);
  },
};

/** Coloca um som mono numa trilha estéreo (Float32 intercalado), com ganho e pan (-1..1). */
export function colocar(trilha, som, inicioS, ganho = 1, pan = 0) {
  const off = Math.round(inicioS * TAXA) * 2;
  const gl = ganho * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = ganho * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < som.length && off + i * 2 + 1 < trilha.length; i++) {
    trilha[off + i * 2] += som[i] * gl;
    trilha[off + i * 2 + 1] += som[i] * gr;
  }
}
