# Copy · Festa (2026-12-23) · v8 · aprovada pelas cinco cadeiras (r8) · aguarda o dono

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
| 1 | Gancho (perda + a cena) | "isso não é comigo" | Sua diretoria perde a festa da torcida conferindo comprovante. | Sua diretoria **perde** a festa da torcida conferindo comprovante. | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo não prova quem pagou. | Lista no grupo não **prova** quem pagou. | (o jeito de hoje) |
| 3 | Prova 1: a venda | "eu já vendo no Pix" | O sistema vende, confere o Pix e libera o ingresso. | O **sistema** vende, confere o Pix e libera o ingresso. | A compra na página da torcida gera o Pix; o sistema confirma e o ingresso sai com QR (`ingressos.ts:270-276`, `webhook.ts:78-98`, `processamento.ts:87-152`, `PaginaPedido.tsx:71,335`) |
| 4 | Prova 2: a porta | "e quem fica na porta?" / "e o ingresso repassado?" | Você escala quem lê o QR do ingresso na porta. Cada ingresso entra uma vez só. | Você **escala** quem lê o QR do ingresso na porta. · Cada ingresso entra **uma vez só**. | A diretoria convida quem fica na portaria; a pessoa só vê o leitor, no celular dela: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx:59-60`, `Portaria.tsx`) |
| 5 | Virada (responde ao gancho) | — | Sua diretoria curte a festa sem conferir comprovante. | Sua diretoria **curte** a festa sem conferir comprovante. | Batidas 3 e 4 |
| 6 | CTA com prazo e garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida no link da bio antes da próxima festa. Você só paga quando sua torcida estiver no ar. | Cadastre sua **torcida** no link da bio antes da próxima festa. · Você só paga quando sua torcida estiver **no ar**. | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho afirmado, no presente:** "sua diretoria" escolhe o público nas duas primeiras palavras e a perda vem na terceira. Não depende de
  interrogação, não acusa uma pessoa e não repete a abertura da Sócio em dia ("Quem da sua diretoria vai cobrar?").
- **"Lista no grupo não prova quem pagou":** nomeia o jeito de hoje e o motivo de existir comprovante na porta, sem culpado e sem falar
  mal do Pix.
- **"O sistema vende, confere o Pix e libera o ingresso":** a ordem real, em uma frase: a compra acontece no sistema (ele não confere o Pix do
  tesoureiro) e o ingresso só sai depois do pagamento.
- **O verbo "conferir" costura a peça:** a diretoria confere (gancho) → o sistema confere (prova) → ninguém da diretoria confere (virada).
- **"Você escala quem lê o QR":** a porta continua com gente da torcida, escolhida pela diretoria.
- **Virada:** a frase do gancho com o sinal trocado (perde → curte; conferindo → sem conferir). Promete o que as provas mostram: some o
  comprovante, não a pessoa na porta.
- **O dinheiro fica no post:** não derruba esta objeção e cortava a história entre a porta e a festa.
- **CTA:** um passo, com o lugar do toque também na voz; a garantia é a da série, agora dizendo o que fica no ar.

## Ficou fora (vai para o post)

Dinheiro na conta da torcida, capacidade e "Esgotado", ingresso no nome, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Sua diretoria perde a festa da torcida conferindo comprovante.
>
> Cadastre sua torcida antes da próxima festa: link na bio.
>
> No aniversário da torcida, na feijoada ou na festa de pré-temporada, lista no grupo não prova quem pagou. Com a Somos Organizada, o torcedor compra pelo celular, no Pix ou no cartão, e
> recebe o ingresso assim que o pagamento é confirmado, no nome de quem vai e com QR Code. Você define a capacidade e, quando lota, a
> venda fecha.
>
> Na entrada, quem você convidar por e-mail para a portaria lê o QR Code com a câmera do celular e confere o nome no documento. Cada ingresso entra uma
> vez só. O celular de quem lê precisa de internet.
>
> O dinheiro cai direto na conta da torcida, e a Somos não fica com porcentagem das vendas. A taxa de serviço de 10% é paga por quem
> compra, aparece antes de pagar e fica com a torcida: ajuda a cobrir as tarifas, e o que sobra vira caixa.
>
> Festa de subsede: o valor do ingresso cai na conta dela, já com as tarifas descontadas, e a taxa fica com a torcida. A venda abre
> quando a conta da subsede estiver ativa.
>
> Para começar: somosorganizada.com.br/cadastro, no link da bio. O cadastro termina com um vídeo de
> verificação gravado na sede, com documento e pelo menos duas testemunhas da diretoria ou do conselho, e a equipe confere, normalmente em até 1 dia útil. Aprovado, você monta tudo em
> modo demonstração, de graça, antes de ligar a conta de recebimento da torcida na Pagar.me. A Pagar.me também confere a conta, de algumas
> horas a alguns dias: cadastre com folga antes da festa. Mensalidade fixa, e você só paga quando
> sua torcida estiver no ar.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na festa da sua torcida, a entrada hoje é na lista, no comprovante ou no QR? Conta aqui 👇"

## Condições para a gravação

- Torcida de demonstração com o módulo de sócios **desligado** e festa com nome fictício. Mesmo assim o cartão "Sócio" aparece na página do
  evento: a gravação **começa no quadro "Comprar ingresso"**. Não mostrar o quadro "Como funciona" da página Portaria (cita sócios).
- Pix confirmado pelo aviso de verdade (sem "Já paguei"); a mesma compra que confirma é a que entra na portaria.
- A virada não fica sobre a tela "Liberado" (ela pede "Confira o documento com foto").
- Nenhum quadro mostra a faixa "Demonstração", o botão de simular o Pix nem "Ambiente de teste"; não abrir "Entrar" na compra (a janela cita
  sócios). O gancho mostra a porta do salão ou da sede, não a arquibancada.
- Conferir o aviso automático da Pagar.me antes de gravar (sem ele a tela do Pix não muda sozinha). Quem lê o QR em cena é alguém escalado,
  nunca da diretoria.

## Um ajuste sugerido na r8 (decisão do dono; sem nota própria)

| Batida | v8 (avaliada) | Ajuste | Quem sugeriu |
|---|---|---|---|
| 4 | "Você escala quem lê o QR do ingresso na porta." | "Na porta, quem você escalar lê o QR do ingresso." | roteirista e marketing: "ingresso na porta" também quer dizer ingresso vendido na hora. Mesmas 10 palavras, total 70 |
