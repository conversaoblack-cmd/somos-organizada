# Copy · Festa (2026-12-23) · v1 · na mesa de copy (rodada 1)

Objeção: **"A festa a gente vende no Pix e na lista do grupo, e funciona."** Briefing em `01-briefing.md`.

**Regras do dono que valem aqui:** cada frase se entende sozinha, falada e no mudo, sem depender de pontuação; a palavra "sócio" não
aparece; marca só no fechamento, na tela (H4).

## A ideia em uma linha

Quem organiza a festa da torcida passa a noite na porta conferindo comprovante. Com a Somos, o Pix se confirma sozinho, cada ingresso
entra uma vez só, e a diretoria também curte a festa.

## Narração e frases de tela

Frase de tela = a frase inteira com **UMA** palavra destacada. `·` separa frases em sequência.

| # | Batida | O que derruba | Narração (texto exato da voz) | Frase de tela (**destaque**) | Prova no produto |
|---|---|---|---|---|---|
| 1 | Gancho (dor + "você") | "isso não é comigo" | Festa da sua torcida, e você na porta conferindo comprovante. | Festa da sua torcida, · e você na **porta** conferindo comprovante. | (o jeito de hoje; sem produto) |
| 2 | Objeção nomeada | "o meu jeito funciona" | Pix e lista funcionam até a porta abrir. | Pix e lista funcionam · até a porta **abrir**. | (o jeito de hoje) |
| 3 | Prova 1: a venda | "eu já vendo no Pix" | O torcedor compra pelo celular e o Pix se confirma sozinho. | O torcedor compra pelo celular · e o Pix se confirma **sozinho**. | "Pagamento confirmado!" (`PaginaPedido.tsx:335`) |
| 4 | Prova 2: a entrada | "e o ingresso repassado?" | Na porta, cada ingresso entra uma vez só. | Na porta, cada ingresso · entra **uma vez só**. | Porteiro lê o QR no celular: "Liberado", depois "Já utilizado" (`Portaria.tsx`) |
| 5 | Prova 3: o dinheiro | "e o dinheiro, fica com quem?" | O dinheiro cai direto na conta da torcida. | O dinheiro cai direto · na conta da **torcida**. | Pagar.me da própria torcida |
| 6 | Virada (responde ao gancho) | — | Ninguém confere comprovante. A diretoria também curte a festa. | Ninguém confere **comprovante**. · A diretoria também **curte** a festa. | Batidas 3 e 4: a venda se confirma e o porteiro só lê o QR |
| 7 | CTA com garantia | "depois eu vejo" / "e se não der certo?" | Cadastre sua torcida antes da próxima festa. Você só paga quando estiver no ar. | Cadastre sua **torcida** antes da próxima festa. · Link na bio. · Você só paga quando estiver **no ar**. | `saas.ts` |

Contagem por script em `contagem.txt`.

## Por que cada escolha

- **Gancho pessoal:** festa e porta no primeiro segundo, com "você". É cena que se vê, não conceito. A Caravana guardada usava a conta que
  não fecha (44 e 52); aqui a dor é perder a própria festa.
- **"Pix e lista funcionam até a porta abrir":** dá razão à diretoria antes de mostrar onde quebra, sem apontar culpado.
- **Provas na ordem da noite:** compra → porta → dinheiro.
- **Virada:** repete "comprovante" do gancho para fechar a história e diz o que a diretoria ganha, com emoção em vez de recurso.
- **CTA** da série, com o prazo do assunto ("antes da próxima festa").

## Ficou fora (vai para o post)

Capacidade e "Esgotado", ingresso no nome, convite do porteiro, cartão, taxa de 10%, modo demonstração.

## Texto do post (rascunho)

> Festa da sua torcida, e você na porta conferindo comprovante?
>
> Pix no grupo e lista no papel funcionam até a porta abrir. Com a Somos Organizada, o torcedor compra o ingresso pelo celular (Pix ou
> cartão) e o pagamento se confirma sozinho. Cada ingresso sai no nome de quem vai, com QR Code. Você define a capacidade e, quando
> lota, a venda fecha.
>
> Na entrada, quem você convidar para a portaria lê o QR Code com a câmera do celular, e cada ingresso entra uma vez só. O dinheiro
> cai direto na conta da torcida; a Somos não fica com porcentagem das vendas. A taxa de serviço de 10% é paga por quem compra, aparece
> antes de pagar e fica com a torcida: cobre as tarifas, e o que sobra vira caixa.
>
> Cadastre sua torcida antes da próxima festa. Aprovado o cadastro, você monta tudo em modo demonstração, de graça, e só paga quando
> estiver no ar. Link na bio.
>
> Telas reais do sistema com dados fictícios.

Comentário fixado: "Na última festa da sua torcida, quem ficou na porta? 👇"

## Condições para a gravação

- Torcida de demonstração com o módulo de sócios **desligado** (nenhum preço de sócio na tela) e evento de festa com nome fictício.
- Pix e leitura de verdade no ambiente local: a mesma compra que confirma é a que entra na portaria.
