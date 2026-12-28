# ---------- Этап сборки ----------
FROM node:22-alpine AS build
WORKDIR /app

# Сначала копируем файлы зависимостей для использования кэша
COPY package*.json ./
RUN npm ci

# Копируем исходный код и собираем
COPY . .
RUN npm run build

# ---------- Этап выполнения ----------
FROM node:22-alpine AS runtime
WORKDIR /app

# Создаём непривилегированного пользователя
RUN addgroup -S svelte && adduser -S svelte -G svelte

# Копируем результаты сборки и файлы зависимостей
COPY --from=build --chown=svelte:svelte /app/build ./build
COPY --from=build --chown=svelte:svelte /app/package*.json ./

# Устанавливаем только производственные зависимости
RUN npm ci --omit=dev && npm cache clean --force

USER svelte

# Ключевая настройка: HOST должен быть 0.0.0.0
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NODE_ENV=production

EXPOSE 3000

# Healthcheck для оркестраторов (опционально)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 || exit 1

CMD ["node", "build/index.js"]