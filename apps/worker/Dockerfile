# Build from the repository root:  docker build -f apps/worker/Dockerfile -t hotel-os-worker .
FROM node:22-alpine AS base
RUN corepack enable
ENV TURBO_TELEMETRY_DISABLED=1

FROM base AS pruner
WORKDIR /repo
COPY . .
RUN pnpm dlx turbo@2.11.11 prune @hotel-os/worker --docker

FROM base AS builder
WORKDIR /repo
COPY --from=pruner /repo/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=pruner /repo/out/full/ .
COPY tsconfig.base.json ./
RUN pnpm turbo run build --filter=@hotel-os/worker...
RUN pnpm --filter=@hotel-os/worker deploy --prod /out/worker

FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=builder --chown=node:node /out/worker .
USER node
EXPOSE 3100
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD wget -qO- http://127.0.0.1:${WORKER_HEALTH_PORT:-3100}/health || exit 1
CMD ["node", "dist/main.js"]
