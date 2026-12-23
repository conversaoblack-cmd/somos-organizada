# Copy · Festa (2026-12-23) · v3 · na mesa de copy (rodada 3)

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

Histórico: v1 r1 8,85 · v2 r2 9,05 (só clareza abaixo de 9: 8,8). Versões em `auditoria-copy/rodada-N/copy-vN.md`.

## Da v2 para a v3 (mesa r2: o que as cadeiras pediram em comum)

| Batida | v2 | v3 | Quem pediu e por quê |
|---|---|---|---|
| 1 | "Você perdeu a festa da torcida conferindo comprovante na porta." | "Você **perdeu** a festa que organizou, conferindo comprovante na porta." | as 5 cadeiras: a frase podia ser lida como recado ao torcedor que faltou; agora fala com quem organiza, sem perder "perdeu" nem "você" |
| 3 e 4 | "O torcedor paga no Pix e o ingresso sai sozinho. O dinheiro cai na conta da torcida." | "**Agora** o Pix cai na conta da torcida. O torcedor recebe o ingresso **na hora**." | marketing: sem "Agora", parecia ainda o jeito antigo; produto, roteirista, torcida, estratégia: "sai sozinho" não dizia quem recebe |
| 5 | "O porteiro lê o QR, e cada ingresso entra uma vez só." | "O porteiro lê o QR. Cada ingresso entra **uma vez só**." | produto, roteirista: a 2ª entrada dependia da 1ª |
| Tela | frases partidas em duas entradas | **cada frase entra inteira** | roteirista, estratégia: nenhuma entrada depende da anterior |

## A ideia em uma linha

Quem organiza a festa da torcida passa a noite na porta conferindo comprovante. Com a Somos, o Pix se confirma sozinho, cada ingresso
entra uma vez só, e a diretoria também curte a festa.

## Narração e frases de tela

Frase de tela = a frase inteira, numa entrada só, com **UM** destaque. `·` separa frases completas em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (perda + quem organizou) | "isso não é comigo" | Você perdeu a festa que organizou, conferindo comprovante na porta. | Você **perdeu** a festa que organizou, conferindo comprovante na porta. | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo só funciona até a porta abrir. | Lista no grupo só funciona até a porta **abrir**. | (o jeito de hoje) |
| 3 | Prova 1: dinheiro e ingresso | "eu já vendo no Pix" / "e o dinheiro, fica com quem?" | Agora o Pix cai na conta da torcida. O torcedor recebe o ingresso na hora. | Agora o Pix cai na conta da **torcida**. · O torcedor recebe o ingresso **na hora**. | Pagar.me da própria torcida; "Pagamento confirmado!" e o ingresso com QR (`PaginaPedido.tsx:71,335`, `processamento.ts:108-152`) |
| 4 | Prova 2: a entrada | "e quem fica na porta?" | O porteiro lê o QR. Cada ingresso entra uma vez só. | O **porteiro** lê o QR. · Cada ingresso entra **uma vez só**. | Leitor no celular do porteiro convidado: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx`, `Portaria.tsx`) |
| 5 | Virada (responde ao gancho) | — | Ninguém precisa conferir comprovante. Você também curte a festa. | Ninguém precisa conferir **comprovante**. · Você também **curte** a festa. | Batidas 3 e 4 |
| 6 | CTA com garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida antes da próxima festa. Você só paga quando estiver no ar. | Cadastre sua **torcida** antes da próxima festa. · Você só paga quando estiver **no ar**. ("Link na bio" fixo no botão durante toda a batida) | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho:** a perda no 1º segundo ("Você perdeu a festa") e, logo em seguida, com quem se fala ("que organizou"). A cena (comprovante,
  porta) fecha a frase.
- **"Lista no grupo só funciona até a porta abrir":** nomeia o jeito de hoje e onde ele quebra, sem culpado e sem falar mal do Pix.
- **Provas na ordem da noite:** paga, cai na conta, recebe o ingresso, entra. "Agora" marca a troca do jeito antigo para o novo. O porteiro ocupa o lugar que era da diretoria.
- **Virada:** "comprovante", "você" e "festa" voltam do gancho com o sinal trocado: perdeu → curte.
- **CTA** da série, com o prazo do assunto ("antes da próxima festa").

## Ficou fora (vai para o post)

Capacidade e "Esgotado", ingresso no nome, convite do porteiro, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Você perdeu a festa que organizou, conferindo comprovante na porta?
>
> Lista no grupo só funciona até a porta abrir. Com a Somos Organizada, o torcedor compra pelo celular, no Pix ou no cartão, e
> recebe o ingresso assim que o pagamento é confirmado, no nome de quem vai e com QR Code. Você define a capacidade e, quando lota, a
> venda fecha.
>
> Na entrada, o porteiro que você convidar lê o QR Code com a câmera do celular e confere o nome no documento. Cada ingresso entra uma
> vez só.
>
> O dinheiro cai direto na conta da torcida. Quando a festa é de uma subsede, o valor do ingresso cai na conta da subsede, que precisa
> estar ativa para a venda abrir. A Somos não fica com porcentagem das vendas. A taxa de serviço de 10% é paga por quem compra, aparece antes de pagar e fica com a torcida: cobre as tarifas,
> e o que sobra vira caixa.
>
> Cadastre sua torcida antes da próxima festa: link na bio (somosorganizada.com.br/cadastro). O cadastro termina com um vídeo de
> verificação gravado na sede, e a equipe confere, normalmente em até 1 dia útil. Aprovado, você monta tudo em
> modo demonstração, de graça, antes de ligar a conta de recebimento da torcida na Pagar.me. Mensalidade fixa, e você só paga quando
> estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na última festa da sua torcida, quem ficou na porta? 👇"

## Condições para a gravação

- Torcida de demonstração com o módulo de sócios **desligado** e festa com nome fictício. Mesmo assim o cartão "Sócio" aparece na página do
  evento: a gravação **começa no quadro "Comprar ingresso"**. Não mostrar o quadro "Como funciona" da página Portaria (cita sócios).
- Pix confirmado pelo aviso de verdade (sem "Já paguei"); a mesma compra que confirma é a que entra na portaria.
- A virada não fica sobre a tela "Liberado" (ela pede "Confira o documento com foto").
