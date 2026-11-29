# ARCANORA web app — container for Google Cloud Run (build context: repository root).
# Only the app, the curated knowledge base and tarot source layers are included; books/ and OCR texts never are.
FROM node:22-alpine AS build
WORKDIR /repo
COPY web/package.json web/package-lock.json ./web/
RUN cd web && npm ci
COPY web ./web
COPY public-kb ./public-kb
COPY research/tarot ./research/tarot
RUN cd web && npm run build

FROM node:22-alpine
ENV NODE_ENV=production PORT=8080 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=build /repo/web/.next/standalone ./
COPY --from=build /repo/web/.next/static ./web/.next/static
COPY --from=build /repo/web/public ./web/public
WORKDIR /app/web
USER node
EXPOSE 8080
CMD ["node", "server.js"]
