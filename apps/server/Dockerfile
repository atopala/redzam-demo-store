# syntax=docker/dockerfile:1
# ── Multi-stage Dockerfile for the NestJS API (apps/server) ──────────────────
# Build context MUST be the repo root (pnpm workspace needs the lockfile +
# workspace manifests). Built via apps/server/cloudbuild.yaml.
# Cloud Run injects PORT=8080; main.ts already reads process.env.PORT.

# ---- Stage 1: build ---------------------------------------------------------
FROM node:24-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates python3 make g++ && rm -rf /var/lib/apt/lists/*
RUN corepack enable && corepack prepare pnpm@11.19.0 --activate
WORKDIR /repo

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/server/package.json apps/server/package.json

# Install deps. --ignore-scripts skips the server's postinstall (prisma generate),
# which would fail here since the schema isn't copied yet.
RUN pnpm install --frozen-lockfile --filter @react-shop/api... --ignore-scripts

# Copy the server source, generate the Prisma client, and build.
COPY apps/server apps/server
WORKDIR /repo/apps/server
RUN pnpm exec prisma generate
RUN pnpm run build

# bcrypt ships a native addon that --ignore-scripts skipped. Fetch its prebuilt
# binary (falling back to a source build via the python3/make/g++ installed above)
# so the runtime can load bcrypt_lib.node.
WORKDIR /repo/apps/server/node_modules/bcrypt
RUN npx node-pre-gyp install --fallback-to-build
WORKDIR /repo

# ---- Stage 2: runtime -------------------------------------------------------
FROM node:24-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production
WORKDIR /repo

# Copy the full installed workspace (incl. the generated Prisma client that now
# lives in node_modules/@prisma/client) and the built server output.
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/apps/server/node_modules ./apps/server/node_modules
COPY --from=build /repo/apps/server/dist ./apps/server/dist
COPY --from=build /repo/apps/server/generated ./apps/server/generated
COPY --from=build /repo/apps/server/package.json ./apps/server/package.json

WORKDIR /repo/apps/server
EXPOSE 8080
CMD ["node", "dist/src/main"]
