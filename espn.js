// Ponte para a API pública da ESPN (evita bloqueio de CORS no navegador)
exports.handler = async (event) => {
  const u = (event.queryStringParameters || {}).u || '';
  if (!/^https:\/\/site\.api\.espn\.com\//.test(u)) {
    return { statusCode: 400, body: 'URL não permitida' };
  }
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const body = await r.text();
    return {
      statusCode: r.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=30'
      },
      body
    };
  } catch (e) {
    return { statusCode: 502, body: 'Falha ao acessar ESPN: ' + e.message };
  }
};
