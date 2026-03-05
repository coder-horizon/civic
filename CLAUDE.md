# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Civic Flow AI is a government case processing platform with a React frontend and Express backend. It features a dashboard, case management, citizen management, a public citizen portal, insights/analytics, integrations, and settings — with i18n support (EN, DE, MK).

## Commands

- **Dev server:** `npm run dev` (starts Express + Vite on port 5000)
- **Client only:** `npm run dev:client` (Vite dev on port 5000)
- **Type check:** `npm run check` (tsc)
- **Build:** `npm run build` (production build via `script/build.ts`)
- **Start prod:** `npm run start`
- **DB push:** `npm run db:push` (drizzle-kit push, requires `DATABASE_URL`)

No test framework is configured.

## Architecture

**Monorepo structure with three top-level source directories:**

- `client/` — React 19 SPA (Vite, Tailwind v4, wouter routing)
- `server/` — Express 5 API server (tsx for dev, esbuild for prod)
- `shared/` — Shared types and Drizzle schema (`schema.ts`)

**Key path aliases** (in vite.config.ts and tsconfig.json):
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets/*` → `attached_assets/*`

**Server architecture:**
- `server/index.ts` — Express app setup, HTTP server, request logging
- `server/routes.ts` — API routes (all prefixed with `/api`)
- `server/storage.ts` — Storage interface (`IStorage`) with in-memory implementation (`MemStorage`). Swap to DB-backed impl for persistence.
- `server/vite.ts` — Vite dev middleware (dev only)
- `server/static.ts` — Static file serving (prod only)

**Client architecture:**
- Routing: wouter (`client/src/App.tsx`), protected routes wrapped in `AppLayout`
- State/data: TanStack React Query + Zustand (for i18n store)
- UI: shadcn/ui (new-york style) with Radix primitives, Lucide icons
- i18n: Custom Zustand store in `client/src/lib/i18n.ts`
- Mock data: `client/src/lib/mockData.ts` (currently frontend-only data)

**Database:**
- PostgreSQL via Drizzle ORM
- Schema defined in `shared/schema.ts`, validated with drizzle-zod + zod
- Drizzle config: `drizzle.config.ts` (migrations output to `./migrations`)

## Conventions

- All API routes must be under `/api` prefix
- UI components go in `client/src/components/ui/` (shadcn/ui managed)
- Page components go in `client/src/pages/`
- Use the `IStorage` interface pattern when adding new data operations
- Translations: add keys to all language objects in `client/src/lib/i18n.ts`
