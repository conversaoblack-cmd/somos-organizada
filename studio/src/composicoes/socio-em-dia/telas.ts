import {staticFile} from 'remotion';

/**
 * Telas REAIS da "Sócio em dia" (H7), gravadas do produto (torcida fictícia Guarda Anil, azul e branco, sócio Bruno Almeida):
 * `public/socio-em-dia/telas/LEIA.md`. Coordenadas em px da captura 3× (1170×2532).
 *
 * Cada print vira uma PÁGINA no celular: `rolagem` sobe o conteúdo por baixo do cabeçalho fixo do app (`fixo`), como
 * o aparelho faz, para o trecho que importa começar logo abaixo da frase de cena (o texto nunca cobre a tela). Os
 * cabeçalhos medidos: "GUARDA VIOLETA" até y 195; com as abas da área do sócio (presas ao rolar), até 420.
 */
const T = (arquivo: string) => staticFile(`socio-em-dia/telas/${arquivo}`);

/** `fim`: onde a página acaba no quadro (px da captura; abaixo, repete um trecho vazio dela): o rodapé com a marca nunca entra */
export type Pagina = {src: string; rolagem: number; fixo: number; fim?: number};

export const PAGINA = {
  /** o e-mail real do lembrete (`emailRenovacaoPix`): começa com o remetente (escudo + "GUARDA VIOLETA", mesa r2: sem ele não
   * se lê "e-mail da torcida"); acaba antes do rodapé com a marca */
  email: {src: T('email-renovacao-hoje.png'), rolagem: 60, fixo: 0, fim: 1940},
  /** a carteirinha em dia na véspera (validade 19/12/2026): o cartão logo abaixo do cabeçalho */
  vespera: {src: T('carteirinha-em-dia-vespera.png'), rolagem: 585, fixo: 195},
  /** a MESMA carteirinha vencida (mesmo enquadre: a troca mostra só o que o produto muda) */
  vencida: {src: T('carteirinha-vencida.png'), rolagem: 585, fixo: 195},
  /**
   * a carteirinha vencida SEM o carimbo, só por baixo do carimbo que descola (o produto não mostra este estado: ele só
   * existe sob a camada). Derivada dos dois prints reais (`LEIA.md`): a área do carimbo refeita com a cor da vencida.
   */
  vencidaLimpa: {src: T('carteirinha-vencida-sem-carimbo.png'), rolagem: 585, fixo: 195},
  /** a mesma carteirinha depois do Pix: sem carimbo, ATIVO, válida até 21/01/2027 */
  voltou: {src: T('carteirinha-voltou.png'), rolagem: 585, fixo: 195},
  /** (as duas compras acabam depois de "Quantidade": é onde a cena termina de ler; o resumo do pedido fica fora do quadro)
   * a compra da Caravana para a Final com o sócio vencido: "Sua associação não está em dia" (já rolada na captura) */
  compraPausada: {src: T('ingresso-nao-esta-em-dia.png'), rolagem: 0, fixo: 0, fim: 1336},
  /** a mesma compra depois do Pix: "Preço de sócio liberado" */
  compraLiberada: {src: T('ingresso-preco-liberado.png'), rolagem: 0, fixo: 0, fim: 1300},
  /**
   * a aba Mensalidade vencida: "Mensalidade vencida · Pague R$ 33,00 pelo Pix…" e o botão "Pagar no Pix · R$ 33,00",
   * logo abaixo das abas (rolada no aparelho). Acaba no fim do card (mesa r2): o histórico e o selo "Pago" nunca entram. (O aviso da carteirinha tem o mesmo botão, mas embaixo dele vem a lista de benefícios com ✓:
   * dívida do produto, nunca no quadro.)
   */
  aviso: {src: T('mensalidade-vencida.png'), rolagem: 0, fixo: 0, fim: 1265},
  /** o Pix da mensalidade (R$ 33,00 e o QR) */
  pix: {src: T('pix-mensalidade.png'), rolagem: 200, fixo: 195},
} satisfies Record<string, Pagina>;

/** o carimbo VENCIDA recortado (alfa) do próprio print `carteirinha-vencida.png`: a camada que chega e que sai */
export const CARIMBO = {src: T('carimbo-vencida-recorte.png'), rolagem: 585, fixo: 195};

/** Pontos na TELA (px da captura já rolada: o que o quadro mostra). */
export const PONTO = {
  /** centro do e-mail entre o título e o botão */
  email: {x: 585, y: 640},
  /** a carteirinha do escudo ao selo */
  carteirinha: {x: 585, y: 640},
  /** o carimbo VENCIDA (centro medido na captura: 586, 1658,5; a página está rolada 585) */
  carimbo: {x: 586, y: 1658.5 - 585},
  /** a data "Vencimento 19/12/2026" do e-mail (captura 627, 1164; rolagem 60) */
  dataEmail: {x: 585, y: 1164 - 60},
  /** o remetente do e-mail (escudo + "GUARDA VIOLETA", captura y ≈ 240) */
  remetente: {x: 585, y: 240 - 60},
  /** o aviso "Preço de sócio liberado" (captura 699–975) */
  avisoLiberado: {x: 585, y: (699 + 975) / 2},
  /** o QR do Pix (captura 1110–1635; rolagem 200) */
  qr: {x: 585, y: (1110 + 1635) / 2 - 200},
  /** a compra: os dois preços e o aviso */
  compra: {x: 585, y: 720},
  /** o aviso "Sua associação não está em dia" / "Preço de sócio liberado" */
  avisoCompra: {x: 585, y: (729 + 1014) / 2},
  /** o card "Mensalidade vencida" (captura 534–1239) e o botão "Pagar no Pix" (captura 585, 932) */
  avisoMensalidade: {x: 585, y: (534 + 1239) / 2},
  botaoPix: {x: 585, y: 932},
  /** o dedo toca à direita do texto: "Pagar no Pix · R$ 33,00" fica legível enquanto a voz diz */
  toquePix: {x: 968, y: 938},
  /** o Pix: do valor ao QR */
  pix: {x: 585, y: 195 + (1020 - 395)},
  /** o centro da tela inteira */
  centro: {x: 585, y: 1266},
};
