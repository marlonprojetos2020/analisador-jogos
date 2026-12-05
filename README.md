# Analisador de Jogos

App que analisa jogos de futebol do Brasil e do mundo: últimos 20 jogos de cada time, importância do jogo pela tabela (título, vaga, rebaixamento, mata-mata) e palpite de vitória, empate ou derrota (modelo de Poisson), com Over 2.5, Ambas marcam e odd justa.

- Dados: API pública da ESPN (sem chave), com opção de FlashLive Sports (Meus Resultados) ou API-Football.
- Atualiza os jogos sozinho a cada 1 minuto.
- `espn.js`: ponte para evitar bloqueio de CORS quando publicado no Netlify.

## Publicar
Conecte este repositório no Netlify (Add new site → Import from Git). Não precisa de build.
