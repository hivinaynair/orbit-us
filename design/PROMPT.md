# Prompts for the building agent

Open the orbit-us repo in your agent (Antigravity, Claude Code, Cursor) and start with the first prompt. Then give one follow-up per flow. Smaller steps keep it accurate.

## First prompt

```
You're building OrbitUs, a couples compatibility and daily-ritual app for an Indian audience.

Before writing any code, read design/AGENTS.md, then design/design-system/DESIGN.md, then design/SCREENS.md. Those files are the source of truth. When this prompt and those files disagree, the files win. Also read apps/web/AGENTS.md before writing Next.js code.

Stack: a Turborepo monorepo on Bun. The web app is Next.js in apps/web, with Tailwind v4 and shadcn/ui; shared components go in packages/ui. Use the tokens from design/design-system/globals.css only, and never hard-code colours, fonts or spacing. Light theme only.

How to work:
1. First, set up the design foundation in apps/web: tokens, fonts (Fraunces, Anek Latin, Anek Devanagari, Tiro Devanagari Hindi), the logo and illustration components (from design/design-system/logos and illustrations), and motion presets that follow the Motion section of DESIGN.md (design/design-system/motion/motion.tsx is the React Native version, for later).
2. Then build the screens one flow at a time, starting with web onboarding (W1 in design/SCREENS.md). For each screen, open its HTML source in design/boards and its screenshot in design/screens and match them closely. The HTML is a reference to port into clean React components, not code to paste in.
3. After each flow, stop. List the screens you built and anything you couldn't match, then wait for my review.

Use mock data for now, and don't build backend logic until I ask. Respect reduced motion. Don't invent features or copy that aren't in the spec.
```

## Follow-ups, one at a time

1. Now build the quick match check flow (W1_QuickCheck, W1_QuickResult, W1_QuickSave).
2. Now build W2 Today and the daily orbit.
3. Now build W3 Match: the three lenses, the health quiz, Try a situation and Porutham.
4. Now build W4 Guru and Practise, including the safety states.
5. Now build W5 Journal and patterns.
6. Now build W6 Explore.
7. Now build W7 You, privacy and safety.
8. Now build W8 system states, updates and ⌘K search.
9. (Later) Now build the mobile app in apps/mobile from M1 to M8, using design/design-system/motion/motion.tsx.
