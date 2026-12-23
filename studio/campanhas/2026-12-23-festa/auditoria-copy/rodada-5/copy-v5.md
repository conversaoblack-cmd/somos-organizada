# Copy · Festa (2026-12-23) · v5 · na mesa de copy (rodada 5)

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

Versões anteriores em `auditoria-copy/rodada-N/copy-vN.md`.

## A ideia em uma linha

Em toda festa da torcida alguém da diretoria perde a festa na porta, conferindo comprovante. Com a Somos, o Pix se confirma sozinho e
libera o ingresso, quem a diretoria escalar só lê o QR, e a diretoria também curte a festa.

## Narração e frases de tela

Frase de tela = a frase inteira, numa entrada só, com **UM** destaque. `·` separa frases completas em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (pergunta + perda) | "isso não é comigo" | Quem da sua diretoria vai perder a festa da torcida conferindo comprovante? | Quem da sua diretoria vai **perder** a festa da torcida conferindo comprovante? | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo só funciona até a porta abrir. | Lista no grupo só funciona até a porta **abrir**. | (o jeito de hoje) |
| 3 | Prova 1: a venda | "eu já vendo no Pix" | Agora o Pix se confirma sozinho e libera o ingresso. | Agora o Pix se confirma **sozinho** e libera o ingresso. | "Pagamento confirmado!" e o ingresso com QR (`PaginaPedido.tsx:71,335`, `processamento.ts:93-152`) |
| 4 | Prova 2: a porta | "e quem fica na porta?" / "e o ingresso repassado?" | Quem você escalar lê o QR do ingresso. Cada ingresso entra uma vez só. | Quem você **escalar** lê o QR do ingresso. · Cada ingresso entra **uma vez só**. | A diretoria convida quem fica na portaria; a pessoa só vê o leitor, no celular dela: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx:59-60`, `Portaria.tsx`) |
| 5 | Virada (responde ao gancho) | — | Sua diretoria também curte a festa. | Sua diretoria também **curte** a festa. | Batidas 3 e 4 |
| 6 | CTA com prazo e garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida no link da bio antes da próxima festa. Você só paga quando estiver no ar. | Cadastre sua **torcida** no link da bio antes da próxima festa. · Você só paga quando estiver **no ar**. | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho em pergunta:** "sua diretoria" escolhe o público no 1º segundo, "perder a festa" é a perda, "conferindo comprovante" é a cena.
  Fala da próxima festa, que ainda dá para mudar.
- **"Lista no grupo só funciona até a porta abrir":** nomeia o jeito de hoje e onde ele quebra, sem culpado e sem falar mal do Pix.
- **"Se confirma sozinho e libera o ingresso":** o que o Pix de hoje não faz, dito em uma frase.
- **"Quem você escalar":** a porta continua com gente da torcida, escolhida pela diretoria, com fala de futebol.
- **Virada:** responde ao gancho com as mesmas palavras (sua diretoria, festa) e o sinal trocado: perder → curtir.
- **O dinheiro saiu da voz:** não derruba esta objeção e cortava a história entre a porta e a festa. Fica no post.
- **CTA:** um passo, com o lugar do toque também na voz.

## Ficou fora (vai para o post)

Dinheiro na conta da torcida, capacidade e "Esgotado", ingresso no nome, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Quem da sua diretoria vai perder a festa da torcida conferindo comprovante?
>
> Lista no grupo só funciona até a porta abrir. Com a Somos Organizada, o torcedor compra pelo celular, no Pix ou no cartão, e
> recebe o ingresso assim que o pagamento é confirmado, no nome de quem vai e com QR Code. Você define a capacidade e, quando lota, a
> venda fecha.
>
> Na entrada, quem você escalar para a portaria lê o QR Code com a câmera do celular e confere o nome no documento. Cada ingresso entra uma
> vez só.
>
> O dinheiro cai direto na conta da torcida, e a Somos não fica com porcentagem das vendas. A taxa de serviço de 10% é paga por quem
> compra, aparece antes de pagar e fica com a torcida: ajuda a cobrir as tarifas, e o que sobra vira caixa. Quando a festa é de uma
> subsede, o valor do ingresso cai na conta dela, já com as tarifas descontadas, e a taxa vai inteira para a torcida. A conta da subsede
> precisa estar ativa para a venda abrir.
>
> Cadastre sua torcida antes da próxima festa: link na bio (somosorganizada.com.br/cadastro). O cadastro termina com um vídeo de
> verificação gravado na sede, com documento e pelo menos duas testemunhas, e a equipe confere, normalmente em até 1 dia útil. Aprovado, você monta tudo em
> modo demonstração, de graça, antes de ligar a conta de recebimento da torcida na Pagar.me. Mensalidade fixa, e você só paga quando
> estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na festa da sua torcida, a entrada hoje é na lista, no comprovante ou no QR? 👇"

## Condições para a gravação

- Torcida de demonstração com o módulo de sócios **desligado** e festa com nome fictício. Mesmo assim o cartão "Sócio" aparece na página do
  evento: a gravação **começa no quadro "Comprar ingresso"**. Não mostrar o quadro "Como funciona" da página Portaria (cita sócios).
- Pix confirmado pelo aviso de verdade (sem "Já paguei"); a mesma compra que confirma é a que entra na portaria.
- A virada não fica sobre a tela "Liberado" (ela pede "Confira o documento com foto").
