# OrbitUs

Astrology for couples. Turborepo + pnpm monorepo.

## Apps

- `apps/web` — Next.js. Landing page (`app/(marketing)`, `/`) and web app (`app/(app)`, e.g. `/today`).
- `apps/mobile` — Expo / React Native (iOS + Android). Routes in `src/app`.

## Packages

- `packages/ui` — shared React components
- `packages/eslint-config`, `packages/typescript-config` — shared configs

Planned: `packages/engine` (kundli + astro math), `packages/ai`, `packages/db`.

## Commands

Uses pnpm 11 (`corepack enable` picks the pinned version).

```bash
pnpm install
pnpm dev            # all apps
pnpm --filter web dev
pnpm --filter mobile start
pnpm build && pnpm lint && pnpm check-types
```
