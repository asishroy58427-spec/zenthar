#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
LOG_DIR="${TMPDIR:-/tmp}/zenthar-logs"
mkdir -p "$LOG_DIR"
GATEWAY_PORT="${PORT:-7860}"
# wait for a port to be listening
wait_port() {
  local p=$1
  for i in $(seq 1 50); do
    if (echo > /dev/tcp/127.0.0.1/$p) 2>/dev/null; then return 0; fi
    sleep 0.2
  done
  echo "port $p not ready"; return 1
}
# start core
PORT=8081 nohup node zenthar-core/src/index.js > "$LOG_DIR/zth-core.log" 2>&1 &
wait_port 8081
# wallet backend
PORT=3001 CORE_URL=http://127.0.0.1:8081 nohup node zenthar-wallet-web/backend/src/index.js > "$LOG_DIR/zth-wallet.log" 2>&1 &
wait_port 3001
# pool backend
PORT=3002 CORE_URL=http://127.0.0.1:8081 nohup node zenthar-pool-web/backend/src/index.js > "$LOG_DIR/zth-pool.log" 2>&1 &
wait_port 3002
# unified gateway
PORT="$GATEWAY_PORT" node gateway-unified.js
