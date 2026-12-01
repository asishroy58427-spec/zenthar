# Zenthar (ZTH) Whitepaper

## Abstract
Zenthar (ZTH) is a decentralized proof-of-work cryptocurrency forked from Bitcoin's architecture. It uses SHA-256 PoW, a UTXO ledger, 21,000,000 max supply, 3.125 ZTH block reward halving every 210,000 blocks (~4 years), and ~10-minute block target with difficulty retargeting every 2016 blocks.

## Consensus
- PoW: SHA-256 double hash of block header.
- Difficulty: nBits target; retarget every 2016 blocks to maintain 10-min spacing; clamped to [0.5x, 2x] per period (Zenthar: ±1 difficulty unit per retarget for bootstrap).
- Max supply: 21M. Reward: 3.125 ZTH, halves every 210k blocks.

## Wallet Security
- Non-custodial HD: BIP-39 mnemonic, BIP-32/44 derivation, secp256k1 ECDSA.
- Addresses: Base58 (prefix Z) and Bech32 (prefix zth1).
- Keystore: AES-256-GCM encrypted; PIN + email/OTP auth layers.

## Mining
- Stratum V1 over TCP (port 3333) and HTTPS endpoints (/api/mine/work, /api/mine/submit).
- Pool: PPLNS-style share tracking, VarDiff, automated payouts.

## Tokenomics
- Fair launch, no premine. Block reward to miners. Fees to miners post-halving.
