# syntax=docker/dockerfile:1

# ---------- Stage 1: build (install deps + build the SPA) ----------
FROM node:20-alpine AS build
WORKDIR /app

# Bun is the package manager for this repo. Corepack does not manage bun, so
# install the bun binary via npm (bun publishes an npm package with prebuilt
# musl binaries for Alpine).
RUN npm install -g bun

# Deterministic install from the committed lockfile
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copy the rest of the source and build (tsc -b && vite build -> dist/)
COPY . .
RUN bun run build

# ---------- Stage 2: serve (Caddy static file server) ----------
FROM caddy:2-alpine AS serve
WORKDIR /srv

# Copy the built SPA and the Caddyfile
COPY --from=build /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile

EXPOSE 80