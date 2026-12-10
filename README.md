# OrbitUs

Astrology for couples. Turborepo + Bun monorepo.

## Apps

- `apps/landing` — Next.js marketing site (orbitus landing page, port 3001).
- `apps/web` — Next.js. Old landing page (`app/(marketing)`, `/`) and web app (`app/(app)`, e.g. `/today`).
- `apps/mobile` — Expo / React Native (iOS + Android). Routes in `src/app`.

## Packages

- `packages/ui` — shared React components
- `packages/typescript-config` — shared TypeScript configs

Linting and formatting use [Biome](https://biomejs.dev) (`biome.json` at the root). `bun run check` checks everything, `bun run check:fix` fixes and formats.

Planned: `packages/engine` (kundli + astro math), `packages/ai`, `packages/db`.

## Commands

Uses Bun 1.4 with the hoisted linker (`bunfig.toml`), so the Expo app gets one copy of each native module.

```bash
bun install
bun dev             # all apps
bun run --filter web dev
bun run --filter landing dev
cd apps/mobile && bunx expo start
bun run build && bun run lint && bun run check-types
```
