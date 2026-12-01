FROM node:20
WORKDIR /app
# install build tools and git for native modules and sync-backup.sh
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates python3 make g++ && rm -rf /var/lib/apt/lists/*
COPY . .
# backend deps
RUN cd /app/zenthar-core && npm install --omit=dev && \
    cd /app/zenthar-wallet-web/backend && npm install --omit=dev && \
    cd /app/zenthar-pool-web/backend && npm install --omit=dev
# build frontends
RUN cd /app/zenthar-wallet-web/frontend && npm install && npm run build && \
    cd /app/zenthar-pool-web/frontend && npm install && npm run build && \
    cd /app/zenthar-website && npm install && npm run build
# executable scripts
RUN chmod +x /app/start-cloud.sh /app/sync-backup.sh
EXPOSE 7860
ENV PORT=7860
CMD ["/app/start-cloud.sh"]
