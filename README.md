# OrbitUs

Astrology for couples. Turborepo + Bun monorepo.

## Apps

- `apps/web` — Next.js. Landing page (`app/(marketing)`, `/`) and web app (`app/(app)`, e.g. `/today`).
- `apps/mobile` — Expo / React Native (iOS + Android). Routes in `src/app`.

## Packages

- `packages/ui` — shared React components
- `packages/eslint-config`, `packages/typescript-config` — shared configs

Planned: `packages/engine` (kundli + astro math), `packages/ai`, `packages/db`.

## Commands

Uses Bun 1.4 with the hoisted linker (`bunfig.toml`), so the Expo app gets one copy of each native module.

```bash
bun install
bun dev             # all apps
bun run --filter web dev
cd apps/mobile && bunx expo start
bun run build && bun run lint && bun run check-types
```
