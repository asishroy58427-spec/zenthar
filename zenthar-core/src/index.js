const express = require('express');
const cors = require('cors');
const { Blockchain } = require('./blockchain');
const C = require('./crypto');

const PORT = process.env.ZTH_PORT || 8081;
const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const bc = new Blockchain();

// SSE clients
const sseClients = new Set();
function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try { res.write(msg); } catch (e) { sseClients.delete(res); }
  }
}

app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  sseClients.add(res);
  req.on('close', () => sseClients.delete(res));
});

// Status
app.get('/api/status', (req, res) => {
  res.json({
    name: 'Zenthar',
    ticker: 'ZTH',
    height: bc.height,
    difficulty: bc.difficulty,
    lastBlockHash: bc.latest.hash,
    mempoolSize: bc.mempool.length,
    peers: 0
  });
});

app.get('/api/blocks', (req, res) => {
  const limit = parseInt(req.query.limit || '20', 10);
  res.json(bc.getBlocks(limit));
});

app.get('/api/block/:id', (req, res) => {
  const id = req.params.id;
  let b = null;
  if (/^\d+$/.test(id)) b = bc.getBlockByHeight(parseInt(id, 10));
  else b = bc.getBlockByHash(id);
  if (!b) return res.status(404).json({ error: 'not found' });
  res.json(b);
});

app.get('/api/balance/:address', (req, res) => {
  res.json({ address: req.params.address, balance: bc.getBalance(req.params.address) });
});

app.get('/api/utxos/:address', (req, res) => {
  res.json(bc.getUtxos(req.params.address));
});

app.get('/api/history/:address', (req, res) => {
  res.json(bc.getHistory(req.params.address));
});

app.get('/api/tx/:id', (req, res) => {
  const r = bc.getTransaction(req.params.id);
  if (!r) return res.status(404).json({ error: 'not found' });
  res.json(r);
});

app.post('/api/tx', (req, res) => {
  const tx = req.body;
  const r = bc.addTransaction(tx);
  if (!r.ok) return res.status(400).json(r);
  broadcast('tx', { txId: r.txId });
  res.json(r);
});

// block template for pool
app.get('/api/blocktemplate', (req, res) => {
  const miner = req.query.miner || req.query.address;
  if (!miner) return res.status(400).json({ error: 'miner address required' });
  const tpl = bc.getBlockTemplate(miner);
  res.json(tpl);
});

app.post('/api/submitblock', (req, res) => {
  const r = bc.submitBlock(req.body);
  if (!r.ok) return res.status(400).json(r);
  broadcast('block', { height: r.height, hash: r.hash });
  res.json(r);
});

// JSON-RPC 2.0 endpoint (Bitcoin-like)
app.post('/', (req, res) => {
  const { method, params, id } = req.body || {};
  let result = null, error = null;
  try {
    switch (method) {
      case 'getblockcount': result = bc.height; break;
      case 'getbestblockhash': result = bc.latest.hash; break;
      case 'getdifficulty': result = bc.difficulty; break;
      case 'getbalance': result = bc.getBalance(params[0]); break;
      case 'sendrawtransaction': {
        const r = bc.addTransaction(params[0]);
        if (!r.ok) throw new Error(r.reason);
        result = r.txId;
        broadcast('tx', { txId: r.txId });
        break;
      }
      case 'getblocktemplate': {
        result = bc.getBlockTemplate(params[0]);
        break;
      }
      case 'submitblock': {
        const r = bc.submitBlock(params[0]);
        if (!r.ok) throw new Error(r.reason);
        result = r;
        broadcast('block', { height: r.height, hash: r.hash });
        break;
      }
      default: error = { code: -32601, message: 'Method not found' };
    }
  } catch (e) { error = { code: -1, message: e.message }; }
  res.json({ jsonrpc: '2.0', id: id != null ? id : null, result, error });
});

// helper: generate keypair
app.post('/api/keygen', (req, res) => {
  const kp = C.generateKeyPair();
  const addr = C.addressFromPublicKey(kp.publicKey);
  res.json({ ...kp, address: addr });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Zenthar Core node listening on port ${PORT}`);
  console.log(`Height: ${bc.height}, Difficulty: ${bc.difficulty}`);
});

// periodic save
setInterval(() => bc.save(), 30000);
