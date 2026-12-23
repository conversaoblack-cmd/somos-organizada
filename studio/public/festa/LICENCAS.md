# Filmagem da "Festa": origem e licença

Todos os clipes foram conferidos um a um em 23/12/2026: filmagem real (sem selo de IA) e livre (sem "Premium").

| Arquivo | Clipe | Licença | Trecho e tratamento |
|---|---|---|---|
| `filmagem/homem-na-porta.mp4` | Coverr, https://coverr.co/videos/the-silhouette-of-a-man-who-is-standing-in-a-tunnel-my36yvtg8f, com https://coverr.co/videos/hanging-out-at-a-concert-vkky1jzmqb ao fundo (público e uma bandeira lisa balançando em contraluz) e, na frente do palco, Mixkit https://mixkit.co/free-stock-video/brazilian-flag-waving-on-top-of-a-flagpole-42080/ (bandeira num mastro) | Coverr License (https://coverr.co/license): uso comercial livre, sem crédito obrigatório; a Coverr declara ter autorização de imagem das pessoas | a partir de 0,1 s; o dia lá fora vira a festa desfocada em luz quente (`scripts/compor-porta-festa.py`); homem em silhueta, sem alteração |
| `filmagem/mao-grupo.mp4` | Coverr, https://coverr.co/videos/scrolling-on-green-screen-iphone-ztvfqojxjx (mão rolando um celular de tela verde), com https://coverr.co/videos/hanging-out-at-a-concert-vkky1jzmqb desfocado ao fundo | idem | a partir do começo; a tela verde recebe a conversa inventada `telas/grupo.png` (nomes fictícios; os comprovantes são anexos fechados, sem nenhum dado), que rola com o polegar; o jardim vira a festa e a luz vira noite (`scripts/compor-celular-festa.py`); a mão não é alterada |
| `filmagem/show-fundo.mp4` | Coverr, https://coverr.co/videos/hanging-out-at-a-concert-vkky1jzmqb | idem | quadros 135 a 274, ida e volta; luz quente, desfocado e escurecido |
| `filmagem/travessia.mp4` | Coverr, https://coverr.co/videos/the-silhouette-of-a-man-who-is-standing-in-a-tunnel-my36yvtg8f (porta), `coverr-cheering-crowd-1136` (público de costas) e https://coverr.co/videos/hanging-out-at-a-concert-vkky1jzmqb (palco e bandeira ao fundo) e, na frente do palco, Mixkit https://mixkit.co/free-stock-video/brazilian-flag-waving-on-top-of-a-flagpole-42080/ (bandeira num mastro) | idem | a mesma porta sem o homem; a câmera atravessa o vão e segue dentro da festa, sem corte (`scripts/compor-porta-festa.py travessia`). Do público usam-se os quadros 149 a 160, em vai e vem, e só x ≤ 905: fora disso há mãos com um dedo só erguido ou fechando um "OK", que não podem entrar. Uma pessoa escondida atrás do cabelo (sobravam um pedaço de mão e um risco de óculos) fica fora do recorte. No fundo, uma nuca desfocada foi coberta com a luz do palco. Um quadro bem desfocado vira o fundo das telas (`fundo-telas.jpg`) |

O clipe do Mixkit é **Mixkit Stock Video Free License** (conferido na página). A bandeira do Brasil entra só como silhueta em contraluz: cor e desenho somem, fica o pano.

Todos em corte vertical, um quadro da câmera por quadro do vídeo (24/25 → 30 q/s).

- No Mixkit a licença muda por clipe: `videoRestricted` **não** pode ser usado. Confira a página de cada um.
- Proibido nas duas: revender ou redistribuir o arquivo bruto; na Coverr, também treinar IA e reivindicar Content ID.
- Não escrever nem insinuar que as pessoas filmadas são clientes, diretores ou torcedores reais.
- `telas/`: produto real no ambiente local de demonstração (torcida fictícia Guarda Anil, pessoa e CPF fictícios), módulo
  de sócios desligado; roteiros em `campanhas/2026-12-23-festa/captura/`. No leitor, tela, resultado e ingresso são
  prints reais (a tela vazia do leitor vem de uma gravação anterior do mesmo dia; a data dela fica fora do recorte); a chegada do ingresso diante da câmera é refeita a 30 q/s (a gravação saía a ~7): o QR é o print real; o corpo do celular em volta dele, o foco e a luz são compostos. O convite é enviado de verdade no ambiente local, que não tem provedor de e-mail (nada sai). O Pix confirma pelo aviso (webhook), sem "Já paguei".
- `mix-previa.m4a`: voz (Lucas Z, take 1) + bateria CC0 de Felix Blume + efeitos sintetizados no estúdio (`audio/LICENCAS.md`).
- Termos gerais do Mixkit (https://mixkit.co/terms/) lidos em 23/12/2026: uso pessoal e comercial; proibido revender o arquivo e
  baixar em massa por robô. **Marca ou logotipo de terceiro que apareça no clipe não está liberado**: conferir o telão do palco.
- Os clipes não vão para o Git: `bash scripts/baixar-filmagem-festa.sh` baixa e corta igual.
