import type {Frase} from './LegendaFrase';

/**
 * O texto de cena da peça (ver `LegendaFrase.tsx`). Uma palavra destacada por frase: a que muda o sentido.
 * `y` = centro do bloco: no mundo da arquibancada, no meio do quadro; nas telas do produto, em cima (o celular fica
 * embaixo, o texto nunca cobre o que se lê na tela). O "ganho" (590–724) não está aqui: a cena do caminho do dinheiro
 * escreve o próprio texto. O fechamento também escreve o seu.
 */
export const Y_MUNDO = 820;
export const Y_PRODUTO = 360;

export const FRASES: Frase[] = [
  {bloco: 'gancho', linhas: ['Quantos', '{torcedores|branco}', 'a sua torcida tem?'], y: Y_MUNDO, ate: 64},
  {bloco: 'gancho', linhas: ['E quantos são', '{sócios?|azul}'], y: Y_MUNDO, ate: 109},
  {bloco: 'virada', linhas: ['Agora, qualquer torcedor', 'vira {sócio|azul}'], y: Y_PRODUTO, ate: 172},
  {bloco: 'virada', linhas: ['pelo celular,', 'de qualquer lugar.'], y: Y_PRODUTO, ate: 232},
  {bloco: 'adimplencia', linhas: ['A mensalidade', 'se cobra {sozinha,|branco}'], y: Y_PRODUTO, ate: 288},
  {bloco: 'adimplencia', linhas: ['todo mês.'], y: 310, ate: 316},
  {bloco: 'adimplencia', linhas: ['Sem {ninguém|branco}', 'correr atrás.'], y: Y_PRODUTO, ate: 362},
  // roteirista r4: "preço de sócio" ficava inteiro só 6 quadros; segura até 422 e a frase seguinte entra em "todo"
  {bloco: 'beneficios', linhas: ['E o sócio paga', '{preço de sócio|amarelo}'], y: Y_PRODUTO, ate: 422},
  {bloco: 'beneficios', linhas: ['em todo evento', 'e caravana,'], y: Y_PRODUTO, ate: 468, de: 428},
  {bloco: 'beneficios', linhas: ['direto no celular.'], y: Y_PRODUTO, ate: 513},
  // torcida e marketing r4: riscar "CPF" lia como "sem identificação"; o que acaba é a LISTA (o ingresso segue nominal).
  // Sai em 576 (motion r4: não passar por cima do cabeçalho quando a câmera desce)
  {bloco: 'beneficios', linhas: ['Acabou a {lista|risco@560}', 'de CPF.'], y: Y_PRODUTO, ate: 576},
  {bloco: 'virada-do-custo', linhas: ['O que era {custo,|risco@763}', 'agora é {receita.|caixa}'], y: 860, ate: 800},
  // fechamento (mesa r4): a ação e a garantia na linguagem nova, centradas, embaixo da marca
  {bloco: 'fechamento', linhas: ['Cadastre sua {torcida|amarelo}'], y: 900, ate: 921},
  {bloco: 'fechamento', linhas: ['Você só paga quando', 'estiver {no ar.|amarelo}'], y: 930, ate: 1100, de: 927},
];
