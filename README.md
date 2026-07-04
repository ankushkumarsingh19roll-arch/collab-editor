# Real-Time AI Collaborative Document Editor

Monorepo containing:
- `apps/web` — Next.js 15 App Router frontend + REST API routes
- `apps/realtime-server` — Standalone Node WebSocket + LangGraph AI server
- `packages/shared-types` — Shared TypeScript types (WebSocket events, document, room, AI)
- `packages/database` — Shared Prisma schema/client

## Status

This is the **scaffold only** (folder structure + configs). Code for each module
(Prisma schema, auth, WebSocket server, CRDT sync, editor, chat, LangGraph agents,
API routes, frontend pages, Docker) is being built step by step in your
conversation with Claude — ask for "Continue" to keep receiving the remaining
files, then drop each one into its matching path below as it's delivered.

## Getting Started

```bash
# 1. Install pnpm + turbo globally if you don't have them
npm install -g pnpm turbo

# 2. Install all workspace dependencies
pnpm install

# 3. Copy env templates and fill in real values
cp apps/web/.env.example apps/web/.env.local
cp apps/realtime-server/.env.example apps/realtime-server/.env

# 4. Start Postgres (via Docker) — once docker-compose.yml is added
docker compose up -d postgres

# 5. Run Prisma migrations — once schema.prisma is added
pnpm db:migrate

# 6. Start both apps in dev mode
pnpm dev
```

`apps/web` runs on `http://localhost:3000`, `apps/realtime-server` on `ws://localhost:4001`.

## Folder Structure

See the full structure in the project conversation (Step 1). Key top-level dirs:

```
collab-editor/
├── apps/web/              Next.js app (UI + REST API)
├── apps/realtime-server/  WebSocket + LangGraph AI server
├── packages/shared-types/ Shared TS types
├── packages/database/     Shared Prisma schema
├── docker/                Dockerfiles + compose
└── .vscode/                Recommended settings & extensions
```

## Recommended VS Code Extensions

Open the folder in VS Code — it will prompt you to install the recommended
extensions from `.vscode/extensions.json` automatically.
