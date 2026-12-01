# Zenthar Architecture

## Components
1. zenthar-core: Node daemon (8081) — blockchain, UTXO, mempool, P2P, REST/RPC, explorer API.
2. zenthar-wallet: Backend (3001) + React PWA (5173) — HD wallet, auth, send/receive.
3. zenthar-pool: Backend (3002) + Stratum (3333) + React dashboard (5174).
4. zenthar-miner: Cross-platform CLI miner (Node.js).
5. zenthar-web: Official website (5175).

## Unified (Docker): single gateway on 7860 routing /, /wallet, /pool, /api/*, /wallet-api/*, /pool-api/*.

## Data flow
Miner -> Pool (Stratum/HTTPS) -> Core (blocktemplate/submitblock) -> Chain -> Explorer/Wallet.
