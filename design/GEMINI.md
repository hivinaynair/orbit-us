# OrbitUs: instructions for the agent building the UI

Read this file first, then `design/design-system/DESIGN.md`, then `design/SCREENS.md` for the screen you are building. All paths below are relative to `design/`.

## What OrbitUs is

A couples app for an Indian audience first. People check their match, do a short daily ritual together, and get advice. Astrology is the voice and the flavour; relationship science (attachment, Gottman, Joel et al. 2020 predictors) drives scores and advice. The person picks the lenses they want: Vedic (Guna Milan, Porutham), Western zodiac, and relationship health.

## Stack (decided)

- Web: Next.js (App Router), Tailwind v4 (as in `apps/landing`), shadcn/ui. Hosted on Vercel, Singapore region.
- Mobile: React Native with Expo, built after the web app. Motion kit for it: `design-system/motion/motion.tsx` (Reanimated 4 + Gesture Handler).
- Backend: a decoupled API that both the web app and the mobile apps call directly. Neon Postgres in Singapore. Better Auth.
- Repo: Turborepo monorepo `orbit-us` on Bun. `apps/landing` (live marketing site, already built), `apps/web` (the Next.js app), `apps/mobile` (Expo app, later), `packages/ui` (shared components, `@repo/ui`). Biome is the linter and formatter, not ESLint or Prettier. React is pinned to 19.3.0 across apps. Read `apps/web/AGENTS.md` before touching Next.js: the installed version differs from your training data.
- This pack lives at `/design` in the repo. It is reference material: never import from it at runtime, and copy assets you need into the app (`apps/web/public`, `packages/ui`).

## Hard rules

1. **Tokens only.** Every colour, radius, font, shadow and easing comes from `design-system/globals.css` (shadcn CSS variables plus `hero`, `success`, `saffron`, `sindoor`, `chandra`, `rose` and their `-tint`s). No raw hex values in components. If you need a value that is not a token, stop and say so instead of inventing one.
2. **Light theme only for now.** Build the `:root` (day) theme. Do not build or tune dark mode yet; keep components token-driven so the `.dark` block in `globals.css` can be switched on later without code changes.
3. **The boards are the spec.** `boards/*.dc.html` hold the exact copy, layout, spacing and states. Match them. The PNGs in `screens/` show how they render. Where a board and DESIGN.md disagree, DESIGN.md wins on tokens and the board wins on layout and copy.
4. **Engines compute, AI explains.** Scores, nakshatras, kootas, Manglik, porutham, transits and timing come from deterministic code (astronomy-engine with Lahiri ayanamsa, not Swiss Ephemeris, which is AGPL). The language model only explains facts it is given and never invents a number. Every content card names its source with one of these labels: From your charts today, Research-backed, From your journal, For reflection, Tradition, Just for fun.
5. **Three kinds of users, all first class.**
   - One-time check: no account. Two people's birth details, result straight away, nothing stored. Saving asks them to sign in and to confirm the other person's okay.
   - Solo daily: one account. The partner is just data the person enters (nickname, birth date, time or unknown, city), or "Just me for now". Both paths are complete experiences.
   - Both partners: inviting the partner is optional, offered after the match and from Today. It is never a required onboarding step.
6. **Safety and privacy are features.** Distress or abuse in Guru or the journal stops coaching and shows Indian helplines. India DPDP: a standalone consent notice, one switch per optional purpose, withdrawing as easy as giving, self-serve export, delete with a 7-day undo. 18+ only. Data stays in Singapore.
7. **No dashboard look on web.** Web has its own layout: a full-width slim top bar with ⌘K search (no sidebar), a 1240px content grid, two- or three-pane pages. Do not port the mobile screens to web as they are.
8. **Gamification stays gentle.** "Today's orbit" has 4 steps. The couple streak counts only when both finish. Milestones at 7, 21 (Saptapadi) and 108 days. Two rest days a month. No points, gems or leaderboards. Never shame a missed day.
9. **Motion.** Follow the Motion section of DESIGN.md: ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, press scale 0.97, no `ease-in`, no entrance motion on things used many times a day, hover only under `(hover: hover) and (pointer: fine)`, and honour `prefers-reduced-motion` (keep fades, drop movement). The landing motion boards (`Motion_1` to `Motion_6`) show timelines for the marketing site.
10. **Accessibility.** Body text is at least 13px (most is 15 to 16). Touch targets at least 44px. Buttons placed side by side share one height. Every illustration has an `alt` or is marked decorative.

## Copy and names

- Product name: OrbitUs. Sample partner in the designs: "Arjun". Use "their", not "he/his", in UI copy about a partner.
- Languages: English, Hindi and Hinglish for readings, Guru and read-aloud. Hindi uses Tiro Devanagari Hindi for display text and Anek Devanagari for UI.
- Pricing copy: "Free now, Plus later". Guru has a soft limit of 15 questions a day.
- Avoid: the word "incompatible", percentage meters for love, MBTI-from-sign, crystals, claims of a custom-trained model.

## Assets

- Logos: `design-system/logos/` (app icon, logo, wordmark, small marks; SVG and PNG; use the `-day` files).
- Illustrations: `design-system/illustrations/`. The sun and moon couple in ten poses (together, celebrate, cuddle, worried, listening, sleeping, waving, reading, apart, nakshatras). Use the `-day` files. `suryachandra.js` generates them, including animated versions; `SCREENS.md` shows which board uses which pose.
- Fonts: Fraunces (SOFT 50, WONK 0) for display, Anek Latin and Anek Devanagari for UI, Tiro Devanagari Hindi for Hindi display. Load with `next/font/google`.

## How to read a board file

Boards are HTML components from the design tool. The `<x-dc>` wrapper, `{{...}}` holes, `<sc-if>` blocks and `<dc-import>` tags are design-tool markup: read them as structure, not as code to copy. The inline `style` attributes and the CSS variables they use are the real values. `support.js` is the design tool's runtime and is not included. Images point to `boards/assets/`.
