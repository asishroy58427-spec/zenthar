#!/bin/bash
set -e
cd "$(dirname "$0")"
# start core
(cd zenthar-core && node src/index.js &) 
sleep 2
# wallet backend
(cd zenthar-wallet-web/backend && CORE_URL=http://127.0.0.1:8081 JWT_SECRET=change-me node src/index.js &)
sleep 2
# pool backend
(cd zenthar-pool-web/backend && CORE_URL=http://127.0.0.1:8081 node src/index.js &)
sleep 2
# unified gateway
node gateway-unified.js
