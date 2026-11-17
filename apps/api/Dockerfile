# Build from the repository root:  docker build -f apps/api/Dockerfile -t hotel-os-api .
FROM node:22-alpine AS base
RUN corepack enable
ENV TURBO_TELEMETRY_DISABLED=1

# 1. Keep only the files the api and its workspace dependencies need.
FROM base AS pruner
WORKDIR /repo
COPY . .
RUN pnpm dlx turbo@2.11.11 prune @hotel-os/api --docker

# 2. Install (cached by lockfile), build, then create a production-only bundle.
FROM base AS builder
WORKDIR /repo
COPY --from=pruner /repo/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=pruner /repo/out/full/ .
COPY tsconfig.base.json ./
RUN pnpm turbo run build --filter=@hotel-os/api...
RUN pnpm --filter=@hotel-os/api deploy --prod /out/api

# 3. Small runtime image, non-root.
FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=builder --chown=node:node /out/api .
USER node
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD wget -qO- http://127.0.0.1:${API_PORT:-4000}/health || exit 1
CMD ["node", "dist/main.js"]
