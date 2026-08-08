# AGENTS.md — CHANTIK Super Admin Console (`admin-frontend/`)

Super-admin/owner console for the CHANTIK SaaS platform (org metrics, tenants, audit logs). One of three independent git repos in the workspace — see `/home/m7r/Projects/Labs/chantik.io/AGENTS.md` for workspace context, `backend/` for the API, `PLAN.md`/`UNIFIED-ASSESSMENT.md` for the roadmap.

## Stack & Serving
- Bun + Vite + React 19 + TypeScript + Tailwind v4 (config-less) + shadcn/ui (`base-nova` style, lucide icons). No test framework.
- **There is no standalone serving path**: the unified backend (`backend/`, Bun/Hono, port 8080) serves the compiled `dist/` at `/admin/*` with SPA fallback. `bun run dev` (Vite on 5173) has **no proxy configured** — relative `/api/v1/...` fetches 404 in dev. Test the real thing: `bun run build`, then start `cd ../backend && bun run dev` and open `http://localhost:8080/admin/`.
- `vite.config.ts` `base: '/admin/'` is mandatory — it matches the backend mount and keeps assets from colliding with the client frontend served at `/`.
- Backend serves `ADMIN_FRONTEND_DIR` (default `../admin-frontend/dist`) — after changing frontend code, rebuild before restarting the backend.

## Commands
- `bun install` — Bun only, never npm/yarn (workspace-wide rule).
- `bun run build` — `tsc -b && vite build`. This is the verification command (typecheck + bundle).
- `bun run lint` — oxlint (`.oxlintrc.json`, rules-of-hooks enforced).
- `bunx shadcn add <component>` — add shadcn/ui components.

## Gotchas
- **No `innerHTML` for dynamic content — hard user mandate** ("anti pattern and risky"). Build real components and pass data as props/state; never interpolate API responses into HTML strings. React only.
- **TypeScript 6.x**: `baseUrl` is deprecated (TS5101) — `@/*` alias is configured via `paths` only in `tsconfig.app.json` + `resolve.alias` in `vite.config.ts`. Both must be updated when adding new path aliases.
- `noUnusedLocals` / `noUnusedParameters` are on — an unused import fails `bun run build`.
- Tailwind v4: theme is CSS-first (`@import "tailwindcss"` + `@theme`/CSS vars in `src/index.css`), not `tailwind.config.js`. Dark theme = `.dark` block; body background is hardcoded `#020617` (dark slate). Brand accents are orange.
- shadcn components live in `src/components/ui/`, styled via `cn()` from `@/lib/utils`.
- API client (`src/lib/api.ts`) sends `x-user-id: 'super-admin'` on every request — this only works because the backend dev auth bypass accepts that header. **In production the bypass is gated off** (`NODE_ENV === 'production'`); real admin auth must replace this before any prod deploy.
- UI copy is French (chantik UI convention).
- Own git repo, branch `main`, conventional commits (`feat:`, `fix:`, `chore:`). `dist/` and `node_modules/` are gitignored.
