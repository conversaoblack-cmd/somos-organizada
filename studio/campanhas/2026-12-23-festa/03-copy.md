# Copy · Festa (2026-12-23) · v11 · APROVADA pelo dono em 23/12/2026 (v9: 9,36 na rodada 12; v10 e v11 sem nota própria: a v11 troca as frases 1 e 2 a pedido do dono)

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

Versões anteriores em `auditoria-copy/`.

## A ideia em uma linha

A diretoria começa presa na porta da festa, conferindo comprovante. O sistema assume a conferência, alguém escalado lê o QR, e a diretoria
sai da porta para curtir a festa.

## Narração e frases de tela

Frase de tela = a frase inteira, numa entrada só, com **UM** destaque. `·` separa frases completas em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (só a perda) | "isso não é comigo" | Sua diretoria sempre perde a festa da torcida. | Sua diretoria **sempre perde** a festa da torcida. | (o jeito de hoje; sem produto) |
| 2 | O motivo (o jeito de hoje) | "o meu jeito funciona" | Fica na porta, conferindo lista do grupo e comprovante. | Fica **na porta**, conferindo lista do grupo e comprovante. | (o jeito de hoje) |
| 3 | Prova 1: a venda | "eu já vendo no Pix" | Agora o sistema vende, confere o Pix e libera o ingresso. | Agora o **sistema** vende, confere o Pix e libera o ingresso. | A compra na página da torcida gera o Pix; o sistema confere o valor e emite o ingresso com QR (`ingressos.ts:270-276`, `webhook.ts:78-98`, `processamento.ts:87-152`, `PaginaPedido.tsx:71,335`) |
| 4 | Prova 2: a porta | "e quem fica na porta?" / "e o ingresso repassado?" | Você escala alguém pra ler o QR na porta. Cada ingresso entra uma vez só. | Você **escala** alguém pra ler o QR na porta. · Cada ingresso entra **uma vez só**. | A diretoria convida quem fica na portaria; a pessoa só vê o leitor, no celular dela: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx:59-60`, `ingressos.ts:446,480-509`, `Portaria.tsx`) |
| 5 | Virada (desfaz a cena do gancho) | — | Sua diretoria sai da porta e curte a festa. | Sua diretoria **sai da porta** e curte a festa. | Batidas 3 e 4: com alguém escalado na portaria, a diretoria não precisa estar lá |
| 6 | CTA com prazo e garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida antes da próxima festa. Você só paga quando a torcida estiver no ar. | Cadastre sua **torcida** antes da próxima festa. · Você só paga quando a torcida estiver **no ar**. ("Link na bio" fixo no botão durante toda a batida) | `saas.ts:271-302` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Uma cena só, com começo e fim:** a porta. A diretoria está nela no gancho e sai dela na virada.
- **Gancho curto, motivo depois (pedido do dono, v11):** "Lista no grupo não confere o Pix" custava entender e o gancho tinha 11 palavras. Agora a frase 1 é só a perda e a 2 mostra a diretoria presa na porta; "conferindo" volta como "confere o Pix" na resposta.
- **"Você escala alguém pra ler o QR na porta":** a decisão da diretoria vem no começo da frase. a porta continua com gente da torcida, escolhida pela diretoria. É o que torna a virada verdadeira.
- **O dinheiro fica no post:** não derruba esta objeção e cortava a história entre a porta e a festa.
- **CTA:** motivo para agir já na voz; o lugar do toque fica no botão, como na Sócio em dia.

## Ficou fora (vai para o post)

Dinheiro na conta da torcida, capacidade e "Esgotado", ingresso no nome, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Sua diretoria sempre perde a festa da torcida. Fica na porta, conferindo lista do grupo e comprovante.
>
> Cadastre sua torcida antes da próxima festa: link na bio.
>
> No aniversário da torcida, na feijoada ou na festa de pré-temporada, lista no grupo não confere o Pix. Com a Somos Organizada, o torcedor compra pelo celular, no Pix ou no cartão, e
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
