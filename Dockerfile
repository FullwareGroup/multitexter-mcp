FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY README.md documentation.md .env.example ./

ENV NODE_ENV=production
EXPOSE 3001

CMD ["node", "src/cli/index.js", "serve"]
