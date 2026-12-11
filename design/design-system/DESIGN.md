---
version: alpha
name: OrbitUs
description: Surya Chandra design language for OrbitUs, a couples astrology and relationship app for India. Rules every agent follows when building OrbitUs UI.
---

# OrbitUs DESIGN.md

This file is the contract for any agent (Claude Code, subagents, designers' tools) that writes OrbitUs UI. The YAML blocks are normative values; the prose explains how to apply them. The live reference with previews is the **OrbitUs Design System** artifact; if this file and the system ever disagree, the system's `tokens.json` wins and this file must be regenerated.

**Before you write any UI:**
1. Use shadcn/ui components and Tailwind classes bound to the tokens below. Never write a hex value, a px font size or a shadow in a component.
2. Check the screen against the Do's and Don'ts at the end before you hand it over.
3. If a token you need doesn't exist, stop and ask. Don't invent one.

## Overview

OrbitUs reads two people's charts through three lenses (Vedic Kundli and Guna Milan, Western zodiac, relationship science) and helps couples understand each other with daily readings, an AI Guru, a role-play simulator and a shared journal. Audience: Indian couples, 22–40, dating, engaged or newly married, reading in English, Hindi or Hinglish.

Personality: **warm, grown-up, calm**. Think a thoughtful elder sibling at golden hour. The sun (Surya) and the moon (Chandra) are a couple that orbit each other: that is the whole idea, and the illustration carries it.

Not: childish or cartoonish, mystical-spooky (no purple nebulae, no tarot-gothic), clinical (no dashboards of red and green), or a copy of Headspace.

## Colors

Two themes: `day` (light, shadcn `:root`) and `night` (dark, shadcn `.dark`). Names are shadcn/ui CSS variable names plus brand extensions that follow the same `name` / `name-foreground` pattern.

```yaml
colors:
  primary: "{colors.day.primary}"
  day:
    background: "#FFFFFF"
    foreground: "#1D1C31"
    card: "#FFFFFF"
    card-foreground: "#1D1C31"
    popover: "#FFFFFF"
    popover-foreground: "#1D1C31"
    primary: "#26245E"
    primary-foreground: "#FFFFFF"
    primary-hover: "#343375"
    secondary: "#F4F3F8"
    secondary-foreground: "#1D1C31"
    muted: "#F4F3F8"
    muted-foreground: "#56566B"
    accent: "#EFEFFB"
    accent-foreground: "#1D1C31"
    destructive: "#AC312A"
    destructive-foreground: "#FFFFFF"
    border: "#E8E6EF"
    input: "#8A8796"
    ring: "#26245E"
    chart-1: "#B5700F"
    chart-2: "#017272"
    chart-3: "#26245E"
    chart-4: "#DB6143"
    chart-5: "#6E6FB0"
    sidebar: "#FFFFFF"
    sidebar-foreground: "#1D1C31"
    sidebar-primary: "#26245E"
    sidebar-primary-foreground: "#FFFFFF"
    sidebar-accent: "#EFEFFB"
    sidebar-accent-foreground: "#1D1C31"
    sidebar-border: "#E8E6EF"
    sidebar-ring: "#26245E"
    hero: "#F4A437"
    hero-foreground: "#1D1C31"
    saffron: "#F4A437"
    saffron-tint: "#FBEBCF"
    sindoor: "#DB6143"
    sindoor-tint: "#FEE5DC"
    chandra: "#CDCEEE"
    chandra-tint: "#EFEFFB"
    rose: "#C2577A"
    rose-tint: "#FBE8EF"
    success: "#017272"
    success-foreground: "#FFFFFF"
    success-tint: "#DBF3F0"
  night:
    background: "#0D0F14"
    foreground: "#ECEAE6"
    card: "#151820"
    card-foreground: "#ECEAE6"
    popover: "#1C2029"
    popover-foreground: "#ECEAE6"
    primary: "#F5AE4B"
    primary-foreground: "#0D0F14"
    primary-hover: "#F5B75B"
    secondary: "#1C2029"
    secondary-foreground: "#ECEAE6"
    muted: "#1C2029"
    muted-foreground: "#A3A7B3"
    accent: "#232733"
    accent-foreground: "#ECEAE6"
    destructive: "#E47D70"
    destructive-foreground: "#0D0F14"
    border: "#232733"
    input: "#646A7A"
    ring: "#F5AE4B"
    chart-1: "#F5AE4B"
    chart-2: "#30B4AD"
    chart-3: "#CDCEEE"
    chart-4: "#E47D70"
    chart-5: "#9B9DDB"
    sidebar: "#111318"
    sidebar-foreground: "#ECEAE6"
    sidebar-primary: "#F5AE4B"
    sidebar-primary-foreground: "#0D0F14"
    sidebar-accent: "#232733"
    sidebar-accent-foreground: "#ECEAE6"
    sidebar-border: "#232733"
    sidebar-ring: "#F5AE4B"
    hero: "#151820"
    hero-foreground: "#ECEAE6"
    saffron: "#F5AE4B"
    saffron-tint: "#2A2419"
    sindoor: "#DB6143"
    sindoor-tint: "#2A1D1B"
    chandra: "#CDCEEE"
    chandra-tint: "#1F2230"
    rose: "#E58AA8"
    rose-tint: "#2A1C24"
    success: "#30B4AD"
    success-foreground: "#0D0F14"
    success-tint: "#142624"
```

Roles:
- `background` ground; `card` content surfaces with a 1px `border`; `popover` menus.
- `primary` is the **only** tap colour (Raat indigo by day, saffron by night). One `default` button per view. Hover is `primary-hover`.
- `hero` appears **once per screen**: today's reading or the match score. By day an "Indigo sky": flat brand indigo #26245E with a few faint stars, white text, saffron actions and the night art (Vinay, 10 Dec; no gradients). By night a flat ink card (#151820, same as `card`) with the star horizon: faint stars low in the card and two small saffron constellations. No gradients or glows on night surfaces; only the sun and moon glow.
- Lens colours: Vedic `saffron` / `saffron-tint`, Western `chandra` / `chandra-tint`, Relationship health `rose` / `rose-tint`. Lens colours never mean a state, and states never borrow a lens colour: `success` teal is success only, info notices use `secondary`.
- Cards carry `shadow-card` by day; by night they are flat and separate by surface step (#0D0F14 ground, #151820 card, #1C2029 raised) and a 1px `border`.
- `success` (peacock) for strong and healthy; `destructive` for errors, low scores, safety. Always with a word or icon.
- `foreground` body text; `muted-foreground` meta. Saffron, sindoor and chandra are **never** text colours.
- `input` for control edges (3:1+); `border` for decorative hairlines only; `ring` for focus.
- Charts: `chart-1` to `chart-5`, in order.

Contrast is verified (WCAG 2.x): every text token is 4.5:1+ on each ground its note lists, in both themes; `input` and `ring` are 3:1+.

## Typography

Fraunces for display (always with `font-variation-settings: "SOFT" 50, "WONK" 0`), Anek Latin for UI and body, Anek Devanagari for Hindi body, Tiro Devanagari Hindi for Hindi titles. Load with `next/font/google`.

```yaml
typography:
  hero-numeral: {fontFamily: Fraunces, fontSize: 64px, fontWeight: 600, lineHeight: 64px, letterSpacing: -0.02em, fontVariation: "'SOFT' 50, 'WONK' 0, 'opsz' 144"}
  display: {fontFamily: Fraunces, fontSize: 44px, fontWeight: 600, lineHeight: 48px, letterSpacing: -0.01em, fontVariation: "'SOFT' 50, 'WONK' 0"}
  title-1: {fontFamily: Fraunces, fontSize: 32px, fontWeight: 600, lineHeight: 38px, fontVariation: "'SOFT' 50, 'WONK' 0"}
  title-2: {fontFamily: Fraunces, fontSize: 24px, fontWeight: 600, lineHeight: 30px, fontVariation: "'SOFT' 50, 'WONK' 0"}
  title-3: {fontFamily: Fraunces, fontSize: 20px, fontWeight: 600, lineHeight: 26px, fontVariation: "'SOFT' 50, 'WONK' 0"}
  body-lg: {fontFamily: Anek Latin, fontSize: 17px, fontWeight: 400, lineHeight: 26px}
  body: {fontFamily: Anek Latin, fontSize: 15px, fontWeight: 400, lineHeight: 22px}
  label: {fontFamily: Anek Latin, fontSize: 15px, fontWeight: 600, lineHeight: 20px}
  meta: {fontFamily: Anek Latin, fontSize: 13px, fontWeight: 500, lineHeight: 18px}
  body-hi: {fontFamily: Anek Devanagari, fontSize: 16px, fontWeight: 400, lineHeight: 26px}
  title-hi: {fontFamily: Tiro Devanagari Hindi, fontSize: 26px, fontWeight: 400, lineHeight: 36px}
```

- `display` only on the web hero. Screens open with `title-1`; cards use `title-3`.
- `hero-numeral` for the one big number on a screen: the guna score, the streak count, the day's date. Large Fraunces uses a high optical size, small titles a low one.
- Readings and Guru answers use `body-lg`.
- Sentence case for everything, including buttons and tabs. Never all caps, never letter-spaced eyebrow labels above headings.
- Minimum size 13px. Score numbers use tabular figures (`tabular-nums`).
- Hindi: set `lang="hi"`; it gets `body-hi` metrics. Hinglish stays in Latin styles.

## Layout

```yaml
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  space-16: 64px
```

- 4px grid; use Tailwind's matching steps (`p-5` = 20px).
- Mobile: single column, 20px side margins, sections 32px apart, floating tab bar 20px from the edges.
- Web: 12-column grid, max content width 1200px, 24px gutters; the tab bar becomes the shadcn `Sidebar` at 1024px and up.
- One hero card first, then cards in reading order. Don't build dashboards of equal tiles.

## Elevation & Depth

- Day: depth comes from `card` on `background` plus a 1px `border`. `shadow-card` is optional for floating cards only.
- Night: depth comes from small surface steps (`background` → `card` → `popover`). Night stays quiet: near-black indigo grounds with low saturation, so saffron and the illustration carry the colour. No shadows on cards.
- Sheets, dialogs and the tab bar use `shadow-sheet`.
- No hard offset shadows, glows, glassmorphism or gradients.

## Shapes

```yaml
rounded:
  radius: 20px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

- shadcn `--radius: 1.25rem`; the scale derives from it exactly as shadcn's `@theme` does.
- Cards, sheets, the hero: `rounded-lg`. Inputs, selects, popovers, chat bubbles: `rounded-md`. Buttons, chips, tabs, badges, the tab bar, progress bars: `rounded-full`. App icon: `rounded-xl`.
- The circle is the brand shape (sun, moon, orbit, score ring). Use it for avatars and scores, not as decoration.

## Motion & Micro-interaction

```yaml
motion:
  easing:
    ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"      # default for UI
    ease-in-out: "cubic-bezier(0.77, 0, 0.175, 1)"  # movement across the screen
    ease-drawer: "cubic-bezier(0.32, 0.72, 0, 1)"   # sheets and drawers
  press: {duration: 160ms, transform: scale(0.97), timingFunction: ease-out}
  state-change: {duration: 120ms, timingFunction: ease-out}
  surface-enter: {duration: 220ms, timingFunction: ease-out}
  surface-exit: {duration: 160ms, timingFunction: ease-out}
  sheet: {duration: 400ms, timingFunction: ease-drawer}
  score-fill: {duration: 900ms, timingFunction: ease-out}
  stagger: 40-80ms between items, one entrance per container
```

- Never `ease-in` on UI. UI motion stays under 300ms; sheets and the score fill are the exceptions.
- Press feedback on every pressable thing: buttons, chips, mood faces, tabs. Hover effects only under `(hover: hover) and (pointer: fine)`.
- No entrance motion on things used many times a day: tab switches, the command palette, toggles, the bell.
- Signature moments, the only places for delight: linking with a partner (the pair meet, one ring pulse), completing today's orbit (the day's star joins the constellation), and the 7, 21 and 108 day milestones (the constellation draws in).
- Heroes play once on arrival, then only breathe slowly. Pause them off screen and when the tab is hidden.
- Honour `prefers-reduced-motion`: drop movement, keep gentle opacity and colour changes.

## Voice & Content Strategy

- Warm, plain, a little wise. Address the couple as "you two" or by first name. Short sentences, active verbs.
- **Guidance, not verdict.** Every astrology score names its system ("26 of 36 gunas · Ashtakoota") and is followed by the guidance notice. Never predict break-ups, never use fear words ("dosha will ruin", "danger", "doomed").
- When tradition and research disagree, show both: "Low in tradition. Research finds no link to health."
- Buttons: verb first, sentence case: "Match our charts", "Ask Guru", "Save entry". Never "Submit", "Click here", "OK".
- Errors say what happened and what to do: "February has 28 or 29 days. Check the date."
- Empty states: one line of warmth plus one action, with the illustration.
- Languages: English, हिंदी, Hinglish. Translate meaning, not words. Dates as "Tue 8 Dec"; times as "6:40 AM"; Indian number grouping (1,00,000).
- Safety: when distress or abuse signals appear, show the destructive notice with Tele-MANAS 14416, women's helpline 181 and emergency 112. Never auto-dismiss it.
- No emoji in UI copy or Guru replies.

## Components

Build on shadcn/ui. Restyle with tokens only. The design system artifact has a live preview and guidelines for each.

```yaml
components:
  button-default: {backgroundColor: "{colors.day.primary}", textColor: "{colors.day.primary-foreground}", rounded: "{rounded.full}", height: 44px, padding: 0 20px, typography: "{typography.label}"}
  button-default-hover: {backgroundColor: "{colors.day.primary-hover}"}
  button-outline: {backgroundColor: "{colors.day.card}", textColor: "{colors.day.foreground}", rounded: "{rounded.full}", height: 44px}
  card: {backgroundColor: "{colors.day.card}", textColor: "{colors.day.card-foreground}", rounded: "{rounded.lg}", padding: 20px}
  hero-card: {backgroundColor: "#26245E", textColor: "#FFFFFF", rounded: "{rounded.lg}", padding: 20px}  # day "Indigo sky"; night uses colors.night.hero. The `hero` token stays saffron for the one hero button.
  input: {backgroundColor: "{colors.day.card}", textColor: "{colors.day.foreground}", rounded: "{rounded.md}", height: 44px, padding: 0 16px}
  badge-vedic: {backgroundColor: "{colors.day.saffron-tint}", textColor: "{colors.day.foreground}", rounded: "{rounded.full}", height: 24px}
  badge-western: {backgroundColor: "{colors.day.chandra-tint}", textColor: "{colors.day.foreground}", rounded: "{rounded.full}", height: 24px}
  badge-health: {backgroundColor: "{colors.day.rose-tint}", textColor: "{colors.day.foreground}", rounded: "{rounded.full}", height: 24px}
  tabs-list: {backgroundColor: "{colors.day.secondary}", rounded: "{rounded.full}", padding: 4px}
  tabs-trigger-active: {backgroundColor: "{colors.day.primary}", textColor: "{colors.day.primary-foreground}", rounded: "{rounded.full}", height: 40px}
  chat-bubble-guru: {backgroundColor: "{colors.day.accent}", textColor: "{colors.day.accent-foreground}", rounded: "{rounded.lg}", typography: "{typography.body-lg}"}
  chat-bubble-me: {backgroundColor: "{colors.day.primary}", textColor: "{colors.day.primary-foreground}", rounded: "{rounded.lg}"}
  tab-bar: {backgroundColor: "{colors.day.card}", rounded: "{rounded.full}", height: 64px}
```

| Component | shadcn base | Use |
|---|---|---|
| Button | `button` | Variants `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; change base radius to `rounded-full`, height 44 (`h-11`). |
| Badge | `badge` | Add `vedic`, `western`, `health`, `success` variants. Tag every score with its lens. |
| Card | `card` | One idea per card. Lens shown by a 3px top edge and glyph; tints only when a screen groups by lens. |
| HeroCard | `card` + illustration | Once per screen, first. Day: flat indigo sky #26245E with faint stars, light text, saffron actions, night art. Night: flat ink card with the star horizon. No gradients (bundle.css). |
| Input | `input`, `label`, `form` | Visible label, helper, `aria-invalid` errors. |
| LensTabs | `tabs` | Pill segmented control for lens and language. |
| Notice | `alert` | `guidance`, `success`, `destructive` (safety) variants. |
| GunaScore | custom (SVG) | 112px ring, number in `hero-numeral`, "of 36 gunas" as a sans label, band word, system. |
| KootaRow | custom + `progress` | Eight kootas in order with tradition vs research note. |
| GuruChat | custom | Guru bubbles `accent`, user bubbles `primary`, quick-reply chips. |
| MoodScale | `radio-group` | Five faces with words. |
| TabBar | custom; `sidebar` on web | Home, Match, Guru, Journal, You. |
| Dialog, Sheet, Select, Switch, Toast (`sonner`) | shadcn defaults | Inherit tokens; sheets `rounded-t-xl`, `shadow-sheet`. |

## Do's and Don'ts

Do:
- Use shadcn token classes (`bg-background`, `text-muted-foreground`, `border-input`, `ring-ring`) for every colour.
- Keep one `hero` and one `default` button per screen.
- Tag every score and insight with its lens, and follow astrology scores with the guidance notice.
- Use the Surya Chandra illustration for heroes and empty states, day and night files by theme.
- Check both themes before you hand over a screen. Night is designed, not inverted.
- Give every icon-only control an `aria-label`, every input a visible label, every target 44×44.

Don't:
- Write hex, rgb or arbitrary Tailwind values (`bg-[#F4A437]`, `text-[17px]`).
- Use saffron, sindoor or chandra for text, or white text on saffron.
- Put pink, purple gradients, neon, glassmorphism, emoji, confetti or cartoon mascots in the UI. That is the "kiddish" look we rejected.
- Add coloured left borders to cards, eyebrow labels above headings, or all-caps text.
- Use red and green alone to mean bad and good.
- Use fear language about doshas, Manglik status or low scores.
- Copy Headspace's illustrations, layouts or orange. Our warmth is saffron with Raat indigo.
- Invent new tokens or components without updating the design system first.
