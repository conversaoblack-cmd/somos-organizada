# Copy · Festa (2026-12-23) · v4 · APROVADA pela mesa (r4, todos ≥ 9) · aguarda o dono

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

Histórico: v1 r1 8,85 · v2 r2 9,05 (só clareza abaixo de 9: 8,8) · v3 r3 9,08 (só argumento abaixo de 9: 8,8). · v4 r4 **9,15, todos ≥ 9**. Versões em `auditoria-copy/rodada-N/copy-vN.md`.

## Da v3 para a v4 (mesa r3: o que as cadeiras pediram em comum)

| Batida | v3 | v4 | Quem pediu e por quê |
|---|---|---|---|
| 1 | "Você perdeu a festa que organizou, conferindo comprovante na porta." | "Você **perdeu** a festa da torcida na porta, conferindo comprovante." | torcida: nada dizia que a festa é da torcida até os 11 s; as 5 cadeiras: a frase dependia da vírgula ("organizou conferindo comprovante"). Agora se lê igual sem ela |
| 3 | "Agora o Pix cai na conta da torcida. O torcedor recebe o ingresso na hora." | "Agora quem paga no Pix recebe o ingresso **na hora**. O dinheiro cai na conta da **torcida**." | roteirista e estratégia (frase idêntica), marketing, torcida: faltava dizer que é o pagamento que libera o ingresso; "Agora o Pix cai na conta da torcida" insinuava que antes caía em outro lugar |

## A ideia em uma linha

Quem organiza a festa da torcida passa a noite na porta conferindo comprovante. Com a Somos, o Pix se confirma sozinho, cada ingresso
entra uma vez só, e a diretoria também curte a festa.

## Narração e frases de tela

Frase de tela = a frase inteira, numa entrada só, com **UM** destaque. `·` separa frases completas em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (perda + a cena) | "isso não é comigo" | Você perdeu a festa da torcida na porta, conferindo comprovante. | Você **perdeu** a festa da torcida na porta, conferindo comprovante. | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Lista no grupo só funciona até a porta abrir. | Lista no grupo só funciona até a porta **abrir**. | (o jeito de hoje) |
| 3 | Prova 1: pagou, recebeu | "eu já vendo no Pix" / "e o dinheiro, fica com quem?" | Agora quem paga no Pix recebe o ingresso na hora. O dinheiro cai na conta da torcida. | Agora quem paga no Pix recebe o ingresso **na hora**. · O dinheiro cai na conta da **torcida**. | "Pagamento confirmado!" e o ingresso com QR (`PaginaPedido.tsx:71,335`, `processamento.ts:93-152`); Pagar.me da própria torcida |
| 4 | Prova 2: a entrada | "e quem fica na porta?" | O porteiro lê o QR. Cada ingresso entra uma vez só. | O **porteiro** lê o QR. · Cada ingresso entra **uma vez só**. | Leitor no celular do porteiro convidado: "Liberado", depois "Já utilizado" (`PortariaEquipe.tsx`, `Portaria.tsx`) |
| 5 | Virada (responde ao gancho) | — | Ninguém precisa conferir comprovante. Você também curte a festa. | Ninguém precisa conferir **comprovante**. · Você também **curte** a festa. | Batidas 3 e 4 |
| 6 | CTA com garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida antes da próxima festa. Você só paga quando estiver no ar. | Cadastre sua **torcida** antes da próxima festa. · Você só paga quando estiver **no ar**. ("Link na bio" fixo no botão durante toda a batida) | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho:** a perda no 1º segundo ("Você perdeu a festa da torcida") e a cena logo depois (porta, comprovante): só quem trabalha na festa
  fica na porta conferindo comprovante, então a frase escolhe o público sozinha.
- **"Lista no grupo só funciona até a porta abrir":** nomeia o jeito de hoje e onde ele quebra, sem culpado e sem falar mal do Pix.
- **Provas na ordem da noite:** paga, recebe o ingresso, o dinheiro cai na conta, entra. "Agora" marca a troca do jeito antigo para o novo. O porteiro ocupa o lugar que era da diretoria.
- **Virada:** "comprovante", "você" e "festa" voltam do gancho com o sinal trocado: perdeu → curte.
- **CTA** da série, com o prazo do assunto ("antes da próxima festa").

## Ficou fora (vai para o post)

Capacidade e "Esgotado", ingresso no nome, convite do porteiro, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Você perdeu a festa da torcida na porta, conferindo comprovante?
>
> Lista no grupo só funciona até a porta abrir. Com a Somos Organizada, o torcedor compra pelo celular, no Pix ou no cartão, e
> recebe o ingresso assim que o pagamento é confirmado, no nome de quem vai e com QR Code. Você define a capacidade e, quando lota, a
> venda fecha.
>
> Na entrada, o porteiro que você convidar lê o QR Code com a câmera do celular e confere o nome no documento. Cada ingresso entra uma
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

## Dois ajustes que a mesa r4 sugeriu em comum (decisão do dono; não passaram por nova rodada)

| Batida | v4 (avaliada) | Ajuste | Quem sugeriu |
|---|---|---|---|
| 1 | "Você perdeu a festa da torcida na porta, conferindo comprovante." | "Você perdeu a festa da torcida conferindo comprovante na porta." | marketing, produto (não depende da vírgula) |
| 3 | "Agora quem paga no Pix recebe o ingresso na hora." | "Agora o Pix se confirma sozinho e libera o ingresso." | marketing (texto); roteirista, torcida e estratégia pedem a mesma ideia: ninguém confere o Pix |

Com os dois: 70 palavras, igual à v4. "O porteiro lê o QR **do ingresso**" (roteirista, marketing, produto) fica fora da voz: iria a 72 palavras, acima de 30 s. A
imagem mostra o ingresso sendo lido.
