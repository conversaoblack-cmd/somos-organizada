# Dívidas do produto encontradas pelo estúdio

O estúdio **não edita o produto**. Bug, texto ou estado estranho que um vídeo expuser entra aqui e o dono é avisado; a
sessão do produto decide o que fazer.

| Data | O que | Onde (rota/tela) | Como reproduzir | Impacto no vídeo | Contorno usado | Avisado ao dono |
|---|---|---|---|---|---|---|
| 20/12/2026 | Tela "Agora você é sócio!" abre com a página ainda rolada: o escudo do topo fica meio escondido sob o cabeçalho (o "Pagamento confirmado!" do ingresso abre no topo) | `/{torcida}/associar/{plano}` → pagamento com cartão → Assinar (`web/src/modulos/publico/CheckoutSocio.tsx`, bloco `if (concluido)`, sem rolar para o topo) | celular 390×844, rolar até o botão "Assinar" (scrollY ≈ 600) e assinar | o escudo sai cortado no `adesao-sucesso.png` e no bloco 4×; a frase da mensalidade sai inteira | recorte só do título e da frase (`adesao-sucesso-frase-6x.png`) | relatório do agente de captura ao coordenador (20/12/2026) |

## Promessas da página inicial que o código não confirma (15/10/2026, levantamento do estúdio)

Não são bugs de tela; são frases da landing (`web/src/landing/Landing.tsx`) que o vídeo **não** pode repetir sem ajuste.
Avisado ao dono em 15/10/2026. A sessão do produto decide se muda o texto ou o produto.

1. "Um caixa que toda a torcida pode conferir" (linha 642): não há prestação de contas pública; só painel + planilha.
2. "QR assinado digitalmente: cópia e print são barrados" (linha 347): print de QR válido ainda não usado entra uma vez;
   o que barra é o uso único e a conferência do nome com documento.
3. "Carteirinha digital com QR Code": nenhuma tela valida o QR da carteirinha; a portaria o recusa ("Este QR é a
   carteirinha de sócio, não um ingresso.", `functions/src/api/ingressos.ts:462`).
4. "Cadastro em 5 minutos" e o passo 1 dos "4 passos" não citam o vídeo de verificação obrigatório.
5. "Um passo a passo com vídeo mostra onde pegar as chaves da Pagar.me": o vídeo é o tour do painel, não do site da Pagar.me.

## Observações (não são bugs)

- **Faixas claras na margem direita da carteirinha** (conferido em 22/12/2026): são a faixa da cor secundária da torcida,
  desenhada de propósito em `fundoCartao` (`web/src/modulos/conta/Carteirinha.tsx`). Com secundária quase branca (Guarda
  Violeta, `#F5F3FF`) elas leem como "defeito" num macro do vídeo; no estúdio, escolher a secundária da torcida de
  demonstração pensando nisso.

- 15/10/2026: no ambiente local de demonstração, o site da torcida mostra a faixa "Ambiente de teste da Pagar.me" no topo
  e o painel mostra avisos "Pagar.me em modo de teste" e "Confirmação automática dos pagamentos ainda não chegou". É estado
  de demonstração; na peça, cortar ou cobrir.
- 15/10/2026: o tour do painel ("Bem-vindo ao painel da torcida") aparece só no 1º acesso de cada conta (gravado no
  servidor). Roteiros de captura usam o passo `opcional` para pulá-lo.
- 15/10/2026: nenhuma mensagem de erro no console do produto nas capturas de teste (`origem.json` → `errosNoConsole: []`).
- 21/12/2026 (mesa de copy da "Sócio em dia"): com a carteirinha **vencida**, a lista de benefícios do plano continua
  aparecendo com o ícone de check (`web/src/modulos/conta/Carteirinha.tsx:760-770`), embora o carimbo diga "Vencida" e o
  preço de sócio seja negado no servidor. Para o sócio atrasado, parece que os benefícios seguem valendo. Sugestão ao
  produto: lista em cinza ou com "pausado até o pagamento" quando a situação for vencida/inadimplente. Na peça, a lista
  fica fora do quadro.
- 22/12/2026 (captura da "Sócio em dia"): a confirmação do Pix de **renovação** da mensalidade diz "Pagamento
  confirmado! **Bem-vindo!** Sua carteirinha digital já está disponível." (texto de adesão nova). Para quem só renovou,
  o esperado seria "Sua carteirinha voltou a valer". Na peça, só o título entra no quadro.
- 22/12/2026 (mesa visual r4 da "Sócio em dia"): na compra de ingresso, ao rolar, o cabeçalho fixo deixa o título
  "Comprar ingresso" aparecer fantasma atrás do nome da torcida ("GUARDA ANIL"). Sugestão ao produto: fundo opaco no
  cabeçalho fixo da compra. Na peça, a página entra já rolada (cabeçalho fora do quadro).
- 23/12/2026 (mesa de copy da "Festa"): com o módulo de sócios **desligado**, a página do evento e o cartão do evento continuam mostrando o
  preço "Sócio" ao lado de "Público" (`web/src/modulos/publico/PaginaEvento.tsx:217-222`, `CartaoEvento.tsx:70-73`), embora a escolha já
  respeite o módulo. Sugestão ao produto: esconder o preço de sócio quando o módulo estiver desligado. Na peça, a gravação começa em
  "Comprar ingresso".
- 23/12/2026 (mesa visual r7 da "Festa"): depois de convidar um porteiro, a janela "Convite enviado" diz "{nome} já tem acesso ao painel" e, logo
  abaixo, que a pessoa ainda vai criar a senha pelo e-mail. As duas frases se contradizem. Sugestão ao produto: "{nome} recebeu o convite".
