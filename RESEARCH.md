# Zenthar (ZTH) — Phase 1: Deep Research & Architecture Design

## 1. Bitcoin / PoW Mechanics & Rewards
- **Consensus:** SHA-256 Proof-of-Work, longest-chain rule, difficulty retarget every 2016 blocks (~2 weeks at 10-min target) to maintain ~10-min block spacing.
- **Ledger:** UTXO (Unspent Transaction Output) set; transactions consume inputs and create outputs; coinbase creates new coins.
- **Block structure:** header (version, prevHash, merkleRoot, timestamp, bits/nBits, nonce) + transactions; Merkle tree of txids.
- **P2P:** gossip protocol, inv/getdata, mempool, block propagation, DNS seeds.
- **Rewards:** post-2024 halving = 3.125 BTC/block (was 6.25, 12.5, 25, 50); halves every 210,000 blocks (~4 years); max 21M supply; coinbase subsidy + transaction fees; fees dominate as subsidy shrinks.
- **Pool schemes:** PPLNS (pay per last N shares, luck-based, no pool risk), PPS (pay per share, pool bears variance, fee), SOLO (full block reward to finder).
- **B-Coin / altcoins:** typically Bitcoin forks changing genesis, ports, magic bytes, address prefixes, difficulty, reward curve; some use Scrypt/X11/etc.; Zenthar stays SHA-256 for hardware compatibility.

## 2. Zenthar Consensus Parameters
- Ticker: ZTH; 8 decimals (1 ZTH = 100,000,000 satoshi-like units)
- Block reward: 3.125 ZTH, halving every 210,000 blocks
- Block target: ~10 minutes; difficulty retarget every 2016 blocks
- Max supply: 21,000,000 ZTH
- Magic bytes, ports, data dir: Zenthar-specific (see core)
- Address prefixes: Base58 starting with `Z`; Bech32 starting with `zth1`

## 3. Website / UX Research
- Modern L1 sites (Bitcoin.org, Ethereum.org, Solana.com): dark mode, minimalist, live telemetry (block height, hash rate, difficulty, supply), block explorer, wallet onboarding, one-click miner download, docs/whitepaper.
- Zenthar adopts: dark cyber theme, live stats dashboard, explorer, wallet, pool dashboard, miner downloads (Android/Linux/Windows).

## 4. Wallet Architecture & Security
- Non-custodial HD wallet: BIP-39 (12/24-word mnemonic), BIP-32/BIP-44 derivation, secp256k1 ECDSA, Base58Check/Bech32 addresses.
- Keystore: AES-256-GCM encrypted local file; PIN + email/OTP auth layers; never store plaintext keys server-side.
- Replay/MITM protection: signed transactions, nonces, HTTPS, JWT session tokens.

## 5. Mining Pool & Cross-Platform Miner
- Stratum V1: JSON-RPC over TCP; methods mining.subscribe, mining.authorize, mining.notify (job), mining.submit; VarDiff adjusts per-worker share difficulty; pool validates shares and pays out.
- Cross-platform miner: Node.js implementation supporting Termux/ARM64, Linux x86_64/ARM, Windows; CPU thread control to manage thermals; real-time hashrate/shares/difficulty display.
