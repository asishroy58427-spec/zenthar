const http = require('http');
const fs = require('fs');
const path = require('path');
const httpProxy = (req, res, target, stripPrefix) => {
  const url = stripPrefix ? req.url.replace(stripPrefix, '') || '/' : req.url;
  const opts = {
    hostname: target.host, port: target.port, path: url, method: req.method,
    headers: { ...req.headers, host: target.host + ':' + target.port },
  };
  const preq = http.request(opts, (pres) => {
    res.writeHead(pres.statusCode, pres.headers);
    pres.pipe(res);
  });
  preq.on('error', (e) => { res.statusCode = 502; res.end('Bad gateway: ' + e.message); });
  req.pipe(preq);
};
const serveStatic = (root, req, res) => {
  let p = req.url.split('?')[0];
  if (p === '/' || p === '') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => {
    if (err) {
      // SPA fallback
      fs.readFile(path.join(root, 'index.html'), (e2, d2) => {
        if (e2) { res.statusCode = 404; res.end('Not found'); return; }
        res.setHeader('Content-Type', 'text/html'); res.end(d2);
      });
      return;
    }
    const ext = path.extname(f).toLowerCase();
    const types = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.map':'application/json' };
    res.setHeader('Content-Type', types[ext] || 'application/octet-stream');
    res.end(data);
  });
};

const args = process.argv.slice(2);
// format: port staticDir backendHost backendPort [prefix]
const port = parseInt(args[0]);
const staticDir = args[1];
const bh = args[2];
const bp = parseInt(args[3]);
const prefix = args[4] || null; // if backend mounted under prefix, strip

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api/') || req.url === '/api') {
    httpProxy(req, res, { host: bh, port: bp }, null);
  } else if (prefix && req.url.startsWith(prefix)) {
    httpProxy(req, res, { host: bh, port: bp }, prefix);
  } else {
    serveStatic(staticDir, req, res);
  }
});
// websocket upgrade
server.on('upgrade', (req, socket, head) => {
  const opts = { hostname: bh, port: bp, path: req.url, method: req.method, headers: req.headers };
  const preq = http.request(opts);
  preq.on('upgrade', (pres, psocket, phead) => {
    socket.write('HTTP/1.1 101 Switching Protocols\r\n' + Object.keys(pres.headers).map(k=>k+': '+pres.headers[k]).join('\r\n') + '\r\n\r\n');
    psocket.pipe(socket); socket.pipe(psocket);
  });
  preq.on('error', () => socket.destroy());
  preq.end();
});
server.listen(port, () => console.log('Gateway listening on', port));
