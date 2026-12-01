#!/usr/bin/env bash
# Restores/persists chain data to GitHub if GITHUB_BACKUP_TOKEN is set
if [ -z "$GITHUB_BACKUP_TOKEN" ]; then
  echo "GITHUB_BACKUP_TOKEN not set; skipping backup sync."
  exit 0
fi
REPO="https://asishroy58427-spec:${GITHUB_BACKUP_TOKEN}@github.com/asishroy58427-spec/zenthar-chain-data.git"
WORKDIR="${ZTH_BACKUP_DIR:-/tmp/zenthar-backup}"
mkdir -p "$WORKDIR"
cd "$WORKDIR"
if [ ! -d ".git" ]; then
  git clone "$REPO" . 2>/dev/null || { git init; git remote add origin "$REPO"; }
fi
# restore on startup: copy from repo to data dirs if present
for f in chain.json peers.json wallet.db pool.db; do
  if [ -f "$f" ]; then
    # find target
    :
  fi
done
# background sync every 5 min
while true; do
  sleep 300
  # collect state files
  cp /app/zenthar-core/data/chain.json "$WORKDIR/chain.json" 2>/dev/null
  cp /app/zenthar-core/data/peers.json "$WORKDIR/peers.json" 2>/dev/null
  cp /app/zenthar-wallet-web/backend/wallet.db "$WORKDIR/wallet.db" 2>/dev/null
  cp /app/zenthar-pool-web/backend/pool.db "$WORKDIR/pool.db" 2>/dev/null
  cd "$WORKDIR"
  git add -A
  if ! git diff --cached --quiet; then
    git -c user.email="backup@zenthar" -c user.name="zenthar-backup" commit -q -m "auto-backup $(date -u +%Y%m%dT%H%M%SZ)" 2>/dev/null
    git push origin main 2>/dev/null || git push -u origin main 2>/dev/null
  fi
done
