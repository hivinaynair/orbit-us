# OrbitUs design handoff

Everything another coding agent (Claude, Gemini in Antigravity, Cursor, anyone) needs to build the OrbitUs UI without access to claude.ai. Light theme only.

## Start here

1. `AGENTS.md`: rules and context (also copied as `GEMINI.md`). `PROMPT.md` has the starter prompt and per-flow follow-ups for the building agent.
2. `design-system/DESIGN.md`: the design contract: colours, type, spacing, radius, elevation, motion, components, do's and don'ts.
3. `design-system/globals.css`: drop-in shadcn/Tailwind v4 tokens for `:root` (day) and `.dark` (on hold).
4. `SCREENS.md`: every screen, page by page, with the designer's behaviour notes, a link to its source and its screenshot.
5. `FEATURES.md`: what each feature does and where it lives.

## Folders

| Folder | What is in it |
|---|---|
| `boards/` | 391 HTML boards from the design canvas: 191 mobile (M1 to M8), 192 web app (W1 to W8), the landing page, 6 landing motion boards and `Hero_B_Product` (imported by the motion boards). Images under `boards/assets/`. |
| `screens/` | PNG of every board, one folder per page (`m1` … `w8`, `landing2`, `motion`). Mobile at 2x, web at 1x. |
| `design-system/` | DESIGN.md, globals.css, `tokens.json` (design-tool tokens), `j-tokens.json` (full token set), `logos/`, `illustrations/` (sun and moon poses, day and night, SVG and PNG, plus the `suryachandra.js` generator), `motion/motion.tsx` (React Native motion kit). |

## Build order suggestion

1. Tokens, fonts and base components (Button, Card, Input, Sheet, Toast, SourceLabel, GunaScore, MoodScale) from DESIGN.md.
2. W1 sign-in and onboarding, including the quick match with no account.
3. W2 Today and the daily orbit.
4. W3 Match, then W4 Guru, W5 Journal, W6 Explore, W7 You, W8 system states.
5. Mobile (M1 to M8) in React Native after web.

The marketing site (`Landing_v2`) is already live from `apps/landing`; its board and motion boards are here for reference.

Source of truth: the design canvas on claude.ai (owner: Vinay). This pack is a snapshot from 11 Dec 2026.
