# Poseidon

Poseidon analisa jogos de futebol do Brasil e do mundo: últimos 20 jogos de cada time, importância do jogo pela tabela (título, vaga, rebaixamento, mata-mata) e palpite de vitória, empate ou derrota (modelo de Poisson), com Over 2.5, Ambas marcam e odd justa.

Escalação: titular absoluto (verde), misto (laranja) ou reserva (vermelho) comparando com o time base dos últimos 10 jogos; estrelas (gols + assistências) e desfalques comentados; confronto direto com favorito pelo histórico.

Filtros: Super favoritos (odd até 1.40 ou 65%+ no modelo), Invictos 10+ jogos, Zebras fora (visitante com 6+ derrotas nos últimos 10 fora).

Ao vivo: índice de pressão, chance de gol em 10 min, bola piscando em vermelho (perto do gol) e verde (gol), filtros "Ao vivo" e "Pressionando".

Checklist profissional (docs/): decisão automática (Possível valor / Aguardar informações / Sem aposta), odds e EV por mercado e casa, janelas 5/10/20 casa-fora, chances criadas, escalação e lesões, descanso, banca com limites e Kelly/4, registro com ROI e yield, ficha da partida.

Pré-jogo: Poisson com correção Dixon-Coles, decaimento por data, ajuste pela força do adversário, mistura com odds (ESPN ou digitadas), entradas de maior acerto, comentários de importância, médias e combinações dos últimos 20 jogos.

- Dados: API pública da ESPN (sem chave), com opção de FlashLive Sports (Meus Resultados) ou API-Football.
- Atualiza os jogos sozinho a cada 1 minuto.
- `espn.js`: ponte para evitar bloqueio de CORS quando publicado no Netlify.

## Publicar
Conecte este repositório no Netlify (Add new site → Import from Git). Não precisa de build.
