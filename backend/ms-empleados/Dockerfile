FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN rm -rf dist tsconfig.tsbuildinfo && npm run build && find src -name "*.json" -exec sh -c 'mkdir -p "dist/$(dirname "${1#src/}")" && cp "$1" "dist/${1#src/}"' _ {} \;

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 3001

CMD ["node", "dist/main.js"]
