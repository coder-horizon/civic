# Local Development Setup

Guide for running Civic Flow AI locally (originally built on Replit).

## Prerequisites

- **Node.js 20+** and **npm**
- **PostgreSQL 16** — optional (the app runs without a database using in-memory storage with seed data)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5000](http://localhost:5000).

The `dev` script starts the Express server with Vite dev middleware — both the API and the React client are served from port 5000.

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `5000` | Server port |
| `NODE_ENV` | No | `development` | Set to `production` for prod builds |
| `DATABASE_URL` | Only for `db:push` | — | PostgreSQL connection string (e.g. `postgresql://user:pass@localhost:5432/civicflow`) |

No `.env` file is loaded automatically — export variables in your shell or add a `.env` loader if desired.

> **macOS note:** Port 5000 is often used by AirPlay Receiver. If you get `EADDRINUSE`, either disable AirPlay Receiver in System Settings > General > AirDrop & Handoff, or use a different port: `PORT=5001 npm run dev`.

## Available Scripts

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `NODE_ENV=development tsx server/index.ts` | Start Express + Vite dev server on port 5000 |
| `npm run dev:client` | `vite dev --port 5000` | Start Vite client only (no API server) |
| `npm run build` | `tsx script/build.ts` | Production build (client + server) |
| `npm run start` | `NODE_ENV=production node dist/index.cjs` | Run production build |
| `npm run check` | `tsc` | TypeScript type checking |
| `npm run db:push` | `drizzle-kit push` | Push Drizzle schema to PostgreSQL (requires `DATABASE_URL`) |

## Database Setup (When Needed)

The app runs on in-memory storage (`MemStorage`) seeded with sample data, so no database is required for development. When you're ready for persistence:

1. Install PostgreSQL 16 and start the service
2. Create a database:
   ```bash
   createdb civicflow
   ```
3. Set the connection string:
   ```bash
   export DATABASE_URL="postgresql://localhost:5432/civicflow"
   ```
4. Push the schema:
   ```bash
   npm run db:push
   ```

The schema (defined in `shared/schema.ts`) contains `users`, `cases`, `citizens`, and `departments` tables with full enum types.

## Current State

The backend API is wired up for core entities. The app functions fully with in-memory seed data.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/cases` | List all cases |
| `GET` | `/api/cases/:id` | Get case by ID |
| `POST` | `/api/cases` | Create a new case (validated with zod) |
| `PATCH` | `/api/cases/:id` | Update case status/assignee/priority |
| `GET` | `/api/citizens` | List all citizens |
| `GET` | `/api/citizens/:id` | Get citizen by ID |
| `GET` | `/api/departments` | List all departments |

### What's Working

| Layer | Status | File(s) |
|---|---|---|
| **Database schema** | Cases, citizens, departments tables with enums | `shared/schema.ts` |
| **Storage** | In-memory implementation with full CRUD for cases, read for citizens/departments | `server/storage.ts` |
| **API routes** | 7 endpoints — cases CRUD, citizens read, departments read | `server/routes.ts` |
| **Dashboard** | Cases fetched from API; stats still hardcoded | `client/src/pages/Dashboard.tsx` |
| **Case Management** | List, view, create, approve/reject/reassign — all via API | `client/src/pages/CasesList.tsx`, `CaseView.tsx`, `NewCase.tsx` |
| **Citizens** | List view fetched from API | `client/src/pages/Citizens.tsx` |
| **Insights** | Department pie chart from API | `client/src/pages/Insights.tsx` |
| **i18n** | Working — English, German, Macedonian | `client/src/lib/i18n.ts` |

### What's Still Stubbed / TODO

| Area | Status | Notes |
|---|---|---|
| **Dashboard stats** | Hardcoded | Total/processing/action-required counts are static numbers |
| **Dashboard activities** | Mock | `recentActivities` from `client/src/lib/mockData.ts` |
| **CaseView overview** | Partial | DOB, address, citizenship, description are hardcoded — not linked to citizen record |
| **CaseView documents** | Mock | 4 placeholder documents, no upload/download |
| **CaseView timeline** | Mock | 3 hardcoded timeline entries |
| **CaseView AI chat** | Mock | Fake `setTimeout` response |
| **Citizen CRUD** | Read-only | No create/update/delete endpoints |
| **Integrations page** | Mock | `integrationsList` from mockData, buttons non-functional |
| **Settings page** | UI shell | Tabs render, nothing persists |
| **Citizen Portal** | Layout only | Hero + service cards, all buttons non-functional |
| **Authentication** | Fake | Login button navigates directly to dashboard, no real auth |
| **Database persistence** | Not used | Drizzle + PostgreSQL configured but app uses MemStorage |

## Replit-Specific Items

These are safe to ignore when running locally:

- **`.replit`** — Replit run configuration, port mappings, Nix channel settings
- **`REPL_ID` check in `vite.config.ts`** — Replit plugins (`@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner`) are conditionally loaded only when `REPL_ID` is set, so they are automatically skipped locally
- **`@replit/vite-plugin-runtime-error-modal`** — Always loaded but harmless; shows an error overlay in development

## Production Build

```bash
npm run build
npm run start
```

The build step compiles the client (Vite) to `dist/public/` and bundles the server (esbuild) to `dist/index.cjs`. The `start` script runs the compiled server which serves the static client files.

## Recommended Next Steps

1. **Make dashboard stats dynamic** — Compute totals from the cases API response already being fetched
2. **Link citizen data to CaseView** — Pull DOB/address from citizen record when `applicantId` exists
3. **Add citizen CRUD** — Create/update/delete endpoints and wire up the Citizens page
4. **Move activities + integrations to backend** — New tables, API endpoints, replace remaining mock data
5. **Implement authentication** — Configure Passport.js with the existing `passport-local` dependency and session management (`express-session` + `connect-pg-simple` are already installed)
6. **Switch to PostgreSQL** — Implement `DatabaseStorage` class using Drizzle ORM, replacing `MemStorage`
7. **Add `.env` support** — Install `dotenv` or use Node's `--env-file` flag, create a `.env.example`
8. **Remove Replit dependencies** (optional) — Uninstall `@replit/vite-plugin-*` packages and clean up `vite.config.ts`
