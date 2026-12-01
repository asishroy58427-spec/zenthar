# Zenthar (ZTH) — Phase 0: Phone Hardware Audit & Hashrate Analysis

## Device Specifications
- **Architecture:** aarch64 (ARM64) — Android (Linux 6.1.157-android14)
- **CPU:** 8 cores total
  - 4x ARM Cortex-A520 @ up to 1.80 GHz (efficiency)
  - 4x ARM Cortex-A720 @ up to 2.71 GHz (performance)
  - Features: NEON (ASIMD), SHA-1/SHA-2/SHA-3/SHA-512, AES, CRC32, atomics
- **RAM:** ~11.2 GB total (MemTotal 11723228 kB), ~5.2 GB available (MemAvailable), ~11.2 GB swap
- **Storage:** ~119 GB free on /data (213 GB total, 45% used)
- **Thermal:** ~54-56 °C under load (safe; throttling begins ~70-80 °C)

## Hashing Capability (SHA-256 double-hash, Bitcoin-style PoW)
- Measured with zenthar-miner on this device: **~200-225 kH/s** using 2 threads
- Estimated per-thread: ~100-115 kH/s
- Estimated full 8-thread: ~800 kH/s - 1.0 MH/s (not recommended thermally)
- ARM NEON SHA-2 acceleration available (sha2/sha512 flags present)

## Difficulty Tiers & Required Hashrate
Zenthar uses Bitcoin-derived difficulty (nBits target). Hashrate required to find a block in ~10 min:
| Tier | Difficulty | Target (leading zeros) | Required Hashrate (10-min block) |
|------|-----------|----------------------|---------------------------------|
| Bootstrap (first blocks) | 1-4 | 1-4 hex zeros | < 1 kH/s (any phone) |
| Current Zenthar (High) | 5 | 5 hex zeros | ~1-5 MH/s network |
| Medium (testnet-like) | 8 | 8 hex zeros | ~1-5 GH/s network |
| Bitcoin-like (production) | ~70+ (trillions) | ~19 hex zeros | ~100+ EH/s network (ASIC farms) |

On this phone solo at 200 kH/s and difficulty 5: expected block every few minutes (observed: ~1 block/min in early chain). Under **High Difficulty** (difficulty >= 5 with rapid retargeting every 2016 blocks / ~10 min target), solo mining on a single phone is marginal; pool mining aggregates hashrate and pays via PPLNS.

## Time-to-Block Estimates (this device, difficulty 5)
- Solo @ 200 kH/s: ~1-3 minutes per block (early chain, low height)
- Pool (aggregate): depends on pool hashrate; payouts per PPLNS over round
- At higher difficulty (8+): solo becomes impractical on phone; use pool or ASIC

## Safe Build Flags (to avoid crashing the device)
- Use `make -j2` or `make -j4` MAX (never -j8 on 8 cores with 11GB; leaves headroom for OS/thermal)
- Set `MAKEFLAGS="-j2"`; prefer clang over gcc on Termux
- Keep swap enabled (11 GB available) but monitor `free -h`
- Build in /data (not /tmp/system) for space; use `$TMPDIR`
- Thermal: pause builds if temp > 70 °C; use `cpulimit` or reduce threads
- For npm installs: `npm install --prefer-offline` to reduce memory
- Do NOT run heavy builds while mining; stop miner first

## Conclusion
This device is suitable for running a Zenthar node, wallet, pool, and miner at bootstrap/high-difficulty tiers, and for development. It is NOT suitable for Bitcoin-mainnet-level difficulty solo mining.
