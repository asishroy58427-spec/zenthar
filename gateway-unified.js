const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 7860;
const CORE = { host: '127.0.0.1', port: process.env.CORE_PORT || 8081 };
const WALLET = { host: '127.0.0.1', port: process.env.WALLET_PORT || 3001 };
const POOL = { host: '127.0.0.1', port: process.env.POOL_PORT || 3002 };

const ROOT = __dirname;
const STATIC = {
  '/': path.join(ROOT, 'zenthar-website', 'dist'),
  '/wallet': path.join(ROOT, 'zenthar-wallet-web', 'frontend', 'dist'),
  '/pool': path.join(ROOT, 'zenthar-pool-web', 'frontend', 'dist'),
};

function proxy(req, res, target, strip) {
  const url = strip ? (req.url.slice(strip.length) || '/') : req.url;
  const opts = { hostname: target.host, port: target.port, path: url, method: req.method, headers: { ...req.headers, host: target.host + ':' + target.port } };
  const preq = http.request(opts, (pres) => { res.writeHead(pres.statusCode, pres.headers); pres.pipe(res); });
  preq.on('error', (e) => { res.statusCode = 502; res.end('Bad gateway: ' + e.message); });
  req.pipe(preq);
}

function serveStatic(root, req, res) {
  let p = req.url.split('?')[0];
  // strip mount prefix
  for (const mount of Object.keys(STATIC)) {
    if (mount !== '/' && p.startsWith(mount)) { p = p.slice(mount.length) || '/'; break; }
  }
  if (p === '/' || p === '') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => {
    if (err) {
      fs.readFile(path.join(root, 'index.html'), (e2, d2) => {
        if (e2) { res.statusCode = 404; res.end('Not found'); return; }
        res.setHeader('Content-Type', 'text/html'); res.end(d2);
      });
      return;
    }
    const ext = path.extname(f).toLowerCase();
    const types = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.map':'application/json', '.zip':'application/zip' };
    res.setHeader('Content-Type', types[ext] || 'application/octet-stream');
    res.end(data);
  });
}

function resolveRoot(urlPath) {
  for (const mount of Object.keys(STATIC)) {
    if (mount === '/') continue;
    if (urlPath === mount || urlPath.startsWith(mount + '/')) return STATIC[mount];
  }
  return STATIC['/'];
}

const server = http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (p.startsWith('/api/')) return proxy(req, res, CORE, null);
  if (p.startsWith('/wallet-api/')) return proxy(req, res, WALLET, '/wallet-api');
  if (p.startsWith('/pool-api/')) return proxy(req, res, POOL, '/pool-api');
  // also proxy /api/mine/* already under /api/ -> core? pool has mine endpoints. Route /pool-api handles pool. But frontend calls /api/mine? Let's also route /api/mine to pool.
  if (p.startsWith('/api/mine')) return proxy(req, res, POOL, null);
  serveStatic(resolveRoot(p), req, res);
});

server.on('upgrade', (req, socket, head) => {
  const p = req.url.split('?')[0];
  let target = CORE;
  if (p.startsWith('/wallet')) target = WALLET;
  if (p.startsWith('/pool')) target = POOL;
  const opts = { hostname: target.host, port: target.port, path: req.url, method: req.method, headers: req.headers };
  const preq = http.request(opts);
  preq.on('upgrade', (pres, psocket, phead) => {
    socket.write('HTTP/1.1 101 Switching Protocols\r\n' + Object.keys(pres.headers).map(k=>k+': '+pres.headers[k]).join('\r\n') + '\r\n\r\n');
    psocket.pipe(socket); socket.pipe(psocket);
  });
  preq.on('error', () => socket.destroy());
  preq.end();
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Unified gateway listening on ' + PORT);
});
