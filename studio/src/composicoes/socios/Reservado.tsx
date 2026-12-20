import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COR} from '../../marca/tokens';

/**
 * Espaço reservado dos planos de produto (3 a 8). As telas reais estão sendo gravadas por outro agente (H7):
 * aqui NÃO se desenha tela nenhuma, só o nome do plano em texto pequeno de rascunho (sai na montagem).
 */
export const DESCRICAO_PLANOS: Record<number, string> = {
  3: 'PLANO 3 · celular frontal · página da torcida → planos → toque no plano',
  4: 'PLANO 4 · Z para dentro da tela · "A mensalidade será cobrada automaticamente no cartão."',
  5: 'PLANO 5 · macro sem moldura · carteirinha "Você está em dia"',
  6: 'PLANO 6 · celular girado 8–13° · compra de ingresso como sócio',
  7: 'PLANO 7 · Z para dentro · "Preço de sócio liberado"',
  8: 'PLANO 8 · recorte do painel · card "Taxa de serviço (caixa)"',
};

export const Reservado: React.FC<{plano: number}> = ({plano}) => (
  <AbsoluteFill style={{backgroundColor: COR.fundo, justifyContent: 'center', alignItems: 'center'}}>
    <div
      style={{
        width: 700,
        fontFamily: 'ui-monospace, "DejaVu Sans Mono", monospace',
        fontSize: 24,
        lineHeight: 1.5,
        color: COR.texto3,
        textAlign: 'center',
        opacity: 0.7,
      }}
    >
      [rascunho] {DESCRICAO_PLANOS[plano]}
      <br />
      gravação real em produção (agente 8)
    </div>
  </AbsoluteFill>
);
