# Filmagem da "Festa": origem e licença

Todos os clipes foram conferidos um a um em 23/12/2026: filmagem real (sem selo de IA) e livre (sem "Premium").

| Arquivo | Clipe | Licença | Trecho e tratamento |
|---|---|---|---|
| `filmagem/homem-na-porta.mp4` | Coverr, https://coverr.co/videos/the-silhouette-of-a-man-who-is-standing-in-a-tunnel-my36yvtg8f, com o show https://coverr.co/videos/live-music-concert-fhbyqqs1vm ao fundo | Coverr License (https://coverr.co/license): uso comercial livre, sem crédito obrigatório; a Coverr declara ter autorização de imagem das pessoas | a partir de 0,1 s; o dia lá fora vira o show desfocado em luz quente (`scripts/compor-porta-festa.py`); homem em silhueta, sem alteração |
| `filmagem/mao-luzes.mp4` | Coverr, https://coverr.co/videos/fingers-scrolling-on-a-smartphone-s8iwlc1th2 | idem | a partir de 1,0 s |
| `filmagem/mao-tela.mp4` | Coverr, https://coverr.co/videos/person-typing-on-a-smartphone-at-night-uqz7fiq4yx | idem | a partir de 5,2 s |
| `filmagem/bracos-pra-cima.mp4` | Coverr, https://coverr.co/videos/cheering-crowd-v9qvvmj7id | idem | a partir de 4,65 s |
| `filmagem/show-fundo.mp4` | Coverr, https://coverr.co/videos/live-music-concert-fhbyqqs1vm | idem | a partir de 0,3 s, escurecido |
| `filmagem/chegando-na-festa.mp4` | Mixkit, https://mixkit.co/free-stock-video/people-dancing-at-a-music-festival-4186/ | Mixkit Stock Video **Free** License (etiqueta `videoFree` na página do clipe): anúncio, rede social e uso comercial, sem crédito obrigatório | a partir de 0,2 s |

Todos em corte vertical, um quadro da câmera por quadro do vídeo (24/25 → 30 q/s).

- No Mixkit a licença muda por clipe: `videoRestricted` **não** pode ser usado. Confira a página de cada um.
- Proibido nas duas: revender ou redistribuir o arquivo bruto; na Coverr, também treinar IA e reivindicar Content ID.
- Não escrever nem insinuar que as pessoas filmadas são clientes, diretores ou torcedores reais.
- `telas/`: produto real no ambiente local de demonstração (torcida fictícia Guarda Anil, pessoa e CPF fictícios), módulo
  de sócios desligado; roteiros em `campanhas/2026-12-23-festa/captura/`. No leitor, tela, resultado e ingresso são
  prints reais; só a subida do ingresso diante da câmera é refeita a 30 q/s (a gravação saía a ~7). O Pix confirma pelo aviso (webhook), sem "Já paguei".
- `mix-previa.m4a`: voz (Lucas Z, take 1) + bateria CC0 de Felix Blume + efeitos sintetizados no estúdio (`audio/LICENCAS.md`).
- Termos gerais do Mixkit (https://mixkit.co/terms/) lidos em 23/12/2026: uso pessoal e comercial; proibido revender o arquivo e
  baixar em massa por robô. **Marca ou logotipo de terceiro que apareça no clipe não está liberado**: conferir o telão do palco.
- Os clipes não vão para o Git: `bash scripts/baixar-filmagem-festa.sh` baixa e corta igual.
