# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем все зависимости (dev + prod)
RUN npm install

# Копируем исходники
COPY . .

# Компилируем TypeScript
RUN npm run build

# Stage 2: Run
FROM node:22-alpine

WORKDIR /app

# Копируем только продакшен-зависимости
COPY package*.json ./
RUN npm install --only=production

# Копируем dist и node_modules из билд-стейджа
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

# Проброс порта
EXPOSE 3000

# Команда запуска
CMD ["node", "dist/main.js"]
