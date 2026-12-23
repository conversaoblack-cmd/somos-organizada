# Copy · Festa (2026-12-23) · v2 · na mesa de copy (rodada 2)

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

## Da v1 para a v2 (mesa r1: o que as cadeiras pediram em comum)

| Batida | v1 | v2 | Quem pediu e por quê |
|---|---|---|---|
| 1 | "Festa da sua torcida, e você na porta conferindo comprovante." | "Você **perdeu** a festa da torcida conferindo comprovante na porta." | roteirista, marketing: abria neutro (parecia convite) e a dor só chegava depois de 2 s |
| 2 | "Pix e lista funcionam até a porta abrir." | "Lista no grupo só funciona até a porta abrir." | produto, torcida: o Pix era problema aqui e solução na batida seguinte; no mudo, a 1ª entrada elogiava o jeito antigo |
| 3 | "O torcedor compra pelo celular e o Pix se confirma sozinho." | "O torcedor paga no Pix e o ingresso sai sozinho." | marketing: quem já vende no Pix não via novidade; produto: faltava dizer o que se compra |
| 4 e 5 | porta, depois dinheiro | dinheiro logo depois do Pix, porta colada na virada | roteirista, estratégia: o dinheiro cortava a história entre a porta e a festa |
| 5 | "Na porta, cada ingresso entra uma vez só." | "O porteiro lê o QR, e cada ingresso entra uma vez só." | as 5 cadeiras: ninguém dizia quem fica na porta no lugar da diretoria |
| 6 | "Ninguém confere comprovante. A diretoria também curte a festa." | "Ninguém **precisa** conferir comprovante. **Você** também curte a festa." | as 5 cadeiras: a 1ª frase soava como porta sem controle; marketing: "você" fecha com o "você" do gancho |

Não aplicado: tirar o dinheiro da voz (marketing; estratégia e roteirista preferem manter) e "no link da bio" falado (fica na tela: +4 palavras).

## A ideia em uma linha

Quem organiza a festa da torcida passa a noite na porta conferindo comprovante. Com a Somos, o Pix se confirma sozinho, cada ingresso
entra uma vez só, e a diretoria também curte a festa.

## Narração e frases de tela

Frase de tela = a frase inteira com **UMA** palavra destacada. `·` separa frases em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (perda + "você") | "isso não é comigo" | Você perdeu a festa da torcida conferindo comprovante na porta. | Você **perdeu** a festa da torcida · conferindo comprovante na porta. | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo só funciona até a porta abrir. | Lista no grupo só funciona até a porta **abrir**. (uma entrada só) | (o jeito de hoje) |
| 3 | Prova 1: a venda | "eu já vendo no Pix" | O torcedor paga no Pix e o ingresso sai sozinho. | O torcedor paga no Pix · e o ingresso sai **sozinho**. | "Pagamento confirmado!" e o ingresso com QR (`PaginaPedido.tsx:71,335`) |
| 4 | Prova 2: o dinheiro | "e o dinheiro, fica com quem?" | O dinheiro cai na conta da torcida. | O dinheiro cai na conta da **torcida**. | Pagar.me da própria torcida |
| 5 | Prova 3: a entrada | "e quem fica na porta?" | O porteiro lê o QR, e cada ingresso entra uma vez só. | O porteiro lê o QR, · e cada ingresso entra **uma vez só**. | Leitor no celular do porteiro convidado: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx`, `Portaria.tsx`) |
| 6 | Virada (responde ao gancho) | — | Ninguém precisa conferir comprovante. Você também curte a festa. | Ninguém precisa conferir **comprovante**. · Você também **curte** a festa. | Batidas 3 e 5 |
| 7 | CTA com garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida antes da próxima festa. Você só paga quando estiver no ar. | Cadastre sua **torcida** antes da próxima festa. · Link na bio. · Você só paga quando estiver **no ar**. | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho:** a perda ("Você perdeu a festa") na 1ª palavra que importa; a cena (comprovante, porta) explica logo depois. Risco assumido:
  quem não ficou na porta pode não se reconhecer; quem decide a compra da festa quase sempre ficou.
- **"Lista no grupo só funciona até a porta abrir":** nomeia o jeito de hoje e onde ele quebra, sem culpado e sem falar mal do Pix.
- **Provas na ordem da noite:** paga → cai na conta → entra. O porteiro ocupa o lugar que era da diretoria.
- **Virada:** "comprovante", "você" e "festa" voltam do gancho com o sinal trocado: perdeu → curte.
- **CTA** da série, com o prazo do assunto ("antes da próxima festa").

## Ficou fora (vai para o post)

Capacidade e "Esgotado", ingresso no nome, convite do porteiro, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Você perdeu a festa da torcida conferindo comprovante na porta?
>
> Lista no grupo só funciona até a porta abrir. Com a Somos Organizada, o torcedor compra o ingresso pelo celular, no Pix ou no cartão, e
> o ingresso sai sozinho quando o pagamento é confirmado, no nome de quem vai e com QR Code. Você define a capacidade e, quando lota, a
> venda fecha.
>
> Na entrada, o porteiro que você convidar lê o QR Code com a câmera do celular e confere o nome no documento. Cada ingresso entra uma
> vez só.
>
> O dinheiro cai direto na conta da torcida (ou na conta da subsede, quando a festa é dela e a conta está ligada). A Somos não fica com
> porcentagem das vendas. A taxa de serviço de 10% é paga por quem compra, aparece antes de pagar e fica com a torcida: cobre as tarifas,
> e o que sobra vira caixa.
>
> Cadastre sua torcida antes da próxima festa: link na bio (somosorganizada.com.br/cadastro). Aprovado o cadastro, você monta tudo em
> modo demonstração, de graça, antes de ligar a conta de recebimento da torcida na Pagar.me. Mensalidade fixa, e você só paga quando
> estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na última festa da sua torcida, quem ficou na porta? 👇"

## Condições para a gravação

- Torcida de demonstração com o módulo de sócios **desligado** (nenhum preço de sócio na tela) e evento de festa com nome fictício.
- Pix confirmado pelo aviso de verdade (sem "Já paguei"); a mesma compra que confirma é a que entra na portaria.
- A virada não fica sobre a tela "Liberado" (ela pede "Confira o documento com foto").
