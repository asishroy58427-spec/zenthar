FROM node:20-alpine
WORKDIR /app
COPY . .
RUN cd zenthar-core && npm install --omit=dev 2>/dev/null; \
    cd /app/zenthar-wallet-web/backend && npm install --omit=dev 2>/dev/null; \
    cd /app/zenthar-pool-web/backend && npm install --omit=dev 2>/dev/null
EXPOSE 7860
ENV PORT=7860
CMD ["./start-cloud.sh"]
