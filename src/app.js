// PLACEHOLDER SAMPLE — not the final course app
const { listItems, getItem } = require('./catalog');
const { version } = require('../package.json');

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  if (req.method !== 'GET') return send(res, 405, { error: 'method not allowed' });
  if (url.pathname === '/api/version') return send(res, 200, { version });
  if (url.pathname === '/api/items') return send(res, 200, listItems(url.searchParams.get('limit')));
  const m = url.pathname.match(/^\/api\/items\/(\d+)$/);
  if (m) {
    const item = getItem(m[1]);
    return item ? send(res, 200, item) : send(res, 404, { error: 'not found' });
  }
  return send(res, 404, { error: 'not found' });
}

module.exports = { handler };
