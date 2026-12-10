# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Min Thiha's personal portfolio (minthiha.dev): a single-page Next.js 14 (App Router) site in TypeScript and Tailwind, statically exported and deployed on Vercel. Pushing `main` deploys the live site. `README.md` is the unmodified `create-next-app` boilerplate.

## Commands

```bash
pnpm dev                           # http://localhost:3000
pnpm build                         # static export to out/, fails on type and lint errors
pnpm lint
./node_modules/.bin/tsc --noEmit   # type check
python3 -m http.server -d out      # serve a production build (pnpm start does not work with static export)
```

- There are no tests.
- `node_modules` was installed with pnpm 10. A newer global pnpm refuses with `ERR_PNPM_UNEXPECTED_STORE`; use `npx pnpm@10` to change dependencies.

## Architecture

**Static export only.** No API routes, server actions, middleware or image optimization (`images.unoptimized` is set).

**Design: "an engineer's index".** Light only: paper surfaces, index cards, ruled lines, Fraunces headlines with IBM Plex Sans and Mono. Two print inks: `blue` for actions and links, `red` only for what is current. Tokens are in `tailwind.config.ts`; shared classes in `app/globals.css`.

**Content** is all in `data/portfolio.ts`. Facts come from the owner's master resume or direct confirmation; do not invent roles, dates, figures or claims. `aiWorkflow.exploring` holds interests, not shipped experience. The owner's phone number is not published. Setting `profile.resumeUrl` turns the cover's second button into a resume download.

**Tags link the page.** `components/trace.tsx` holds one "traced" technology; roles, project cards, the cover chart and the toolbox all react to it by matching `tags` strings exactly. A toolbox item is clickable only if some role or project carries the same tag. `roleId` on a project links it to its experience entry.

**Motion** uses no animation library: CSS, plus the View Transitions API through `lib/transition.ts` (instant fallback). The project card and its dialog share a `view-transition-name`, which must be on only one of them at a time. Everything must respect `prefers-reduced-motion` (movement behind `motion-safe:` or the media query; state changes still happen, instantly). `Reveal` hides content only after hydration and only below the fold, through one shared observer. `components/reading.tsx` holds the single scroll measurement (section, record entry being read) plus the hovered and jumped-to entry; the header year, chart bars, record entries and section heading rules all read from it, so do not add scroll listeners elsewhere. The filter tab indicator is a `view-transition-name: filter-ink` span inside the active tab; the dialog has a CSS fallback under `@supports not (view-transition-name: none)`.

**Hardcoded dates.** `lib/timeline.ts` fixes the chart range and `LATEST_YEAR` so server and client markup match; move them forward with new content. Navigation and the header year counter rely on the ids in `sections` and on experience `id`s, listed newest first.

`public/og.png` is a pre-rendered social preview; regenerate it if the name, title or stack line changes.
