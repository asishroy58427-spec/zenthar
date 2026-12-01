# Zenthar (ZTH) — Cryptocurrency Ecosystem

Five completely separate applications. Run each in its own terminal.

## 1. zenthar-core (Blockchain Node) — port 8081
```
cd zenthar-core
npm install
npm start
```
Env: `ZTH_PORT`, `ZTH_DATA_DIR`. RPC/REST on 8081. SSE at /api/events.

## 2. zenthar-wallet-web (Web Wallet) — backend 3001, frontend 5173
Backend:
```
cd zenthar-wallet-web/backend
npm install
npm rebuild better-sqlite3   # if native binding missing
CORE_URL=http://127.0.0.1:8081 JWT_SECRET=change-me node src/index.js
```
SMTP (optional, real email delivery): set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`. Without SMTP, OTP is printed to console and returned as devCode.
Frontend:
```
cd zenthar-wallet-web/frontend
npm install
npm run dev
```

## 3. zenthar-pool-web (Mining Pool + Stratum) — backend 3002 + stratum 3333, frontend 5174
Backend:
```
cd zenthar-pool-web/backend
npm install
npm rebuild better-sqlite3
CORE_URL=http://127.0.0.1:8081 node src/index.js
```
Frontend:
```
cd zenthar-pool-web/frontend
npm install
npm run dev
```

## 4. zenthar-website (Official Website) — port 5175
```
cd zenthar-website
npm install
npm run dev
```

## 5. zenthar-miner (CLI Miner)
```
cd zenthar-miner
npm install
# edit config.json: pool, wallet (your ZTH address), worker, threads
node src/index.js
```
Flags: `--pool host:port --wallet ADDR --worker NAME --threads N --config file`.

## Ports summary
- 8081: core REST/RPC
- 3001: wallet backend
- 5173: wallet frontend
- 3002: pool backend
- 3333: stratum (TCP)
- 5174: pool frontend
- 5175: official website

## Security layers (wallet)
1. Email + 6-digit OTP (registration/login).
2. 6-digit PIN required to unlock wallet, view private key/seed, and send ZTH.
## Public Deployment (live)
- Official Website: https://zenthar-zenthar.hf.space
- Zenthar Wallet: https://zenthar-zenthar.hf.space/wallet
- Mining Pool Dashboard: https://zenthar-zenthar.hf.space/pool
- Block Explorer / Core API: https://zenthar-zenthar.hf.space/api/status
- Stratum (mining): stratum+tcp://127.0.0.1:3333 (local network; phone host)
- Source: local repositories under this directory (5 components)

## Notes
- Stratum TCP endpoint is not tunneled publicly (HTTP-only tunnel); miners on the same network connect to port 3333 on the host.
- Tunnels use localtunnel (loca.lt) and may change if restarted.
