# syntax=docker/dockerfile:1
FROM node:20-alpine3.23 AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine

# Подтягиваем security-fix'ы Alpine пакетов (zlib/expat и т.п.)
RUN apk --no-cache upgrade

# Vite автоматически копирует содержимое public/ (favicons, manifest, robots, sitemap) в dist/
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
