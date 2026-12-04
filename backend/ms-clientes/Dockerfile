# --- Etapa 1: Build (compilación y generación de Prisma) ---
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma.config.ts ./
COPY src/prisma ./src/prisma

RUN npm ci
RUN DATABASE_URL="postgresql://user:pass@localhost:5432/db" npx prisma generate

COPY . .
RUN rm -rf dist tsconfig.tsbuildinfo \
  && npm run build \
  && npm prune --omit=dev

# --- Etapa 2: Runtime endurecido (sin root) ---
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache dumb-init

COPY --chown=node:node --from=builder /app/package*.json ./
COPY --chown=node:node --from=builder /app/prisma.config.ts ./
COPY --chown=node:node --from=builder /app/src/prisma ./src/prisma
COPY --chown=node:node --from=builder /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/dist ./dist

USER node

EXPOSE 3002

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/main.js"]