# syntax=docker/dockerfile:1
# ── Multi-stage Dockerfile for the Next.js storefront (apps/web) ─────────────
# Build context = repo root (pnpm workspace). Built via apps/web/cloudbuild.yaml.
# NEXT_PUBLIC_* are inlined at BUILD time, so NEXT_PUBLIC_API_URL /
# NEXT_PUBLIC_REDZAM_HOST must be passed as build args.

# ---- Stage 1: build ---------------------------------------------------------
FROM node:24-slim AS build
RUN corepack enable && corepack prepare pnpm@11.19.0 --activate
WORKDIR /repo

# Build-time public env (inlined into the client bundle by Next)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_REDZAM_HOST
ARG NEXT_PUBLIC_REDZAM_WORKSPACE_ID
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_REDZAM_HOST=$NEXT_PUBLIC_REDZAM_HOST
ENV NEXT_PUBLIC_REDZAM_WORKSPACE_ID=$NEXT_PUBLIC_REDZAM_WORKSPACE_ID

# Install workspace deps for the web app (+ its workspace deps)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/design-system/package.json packages/design-system/package.json
COPY packages/sdk/package.json packages/sdk/package.json
COPY packages/tsconfig/package.json packages/tsconfig/package.json
RUN pnpm install --frozen-lockfile --filter web... --ignore-scripts

# Copy sources needed to build the web app
COPY apps/web apps/web
COPY packages/design-system packages/design-system
COPY packages/sdk packages/sdk
COPY packages/tsconfig packages/tsconfig

WORKDIR /repo/apps/web
RUN pnpm run build

# ---- Stage 2: runtime -------------------------------------------------------
FROM node:24-slim AS runtime
ENV NODE_ENV=production
# Next standalone server honors PORT/HOSTNAME; Cloud Run injects PORT=8080.
ENV HOSTNAME=0.0.0.0
WORKDIR /app

# Standalone output bundles a minimal server + only the node_modules it needs.
COPY --from=build /repo/apps/web/.next/standalone ./
COPY --from=build /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build /repo/apps/web/public ./apps/web/public

EXPOSE 8080
# In a monorepo the standalone entry is nested under apps/web.
CMD ["node", "apps/web/server.js"]
