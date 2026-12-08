# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Min Thiha's personal portfolio (minthiha.dev): a single-page Next.js 14 (App Router) site in TypeScript and Tailwind, statically exported and deployed on Vercel. `README.md` is the unmodified `create-next-app` boilerplate.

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

**Content** is all in `data/portfolio.ts`. Facts come from the owner's master resume or direct confirmation; do not invent roles, dates, figures or claims. `aiWorkflow.exploring` holds interests, not shipped experience, and must stay labelled that way. The owner's phone number is not published. Setting `profile.resumeUrl` turns the hero's second button into a resume download.

**Timeline.** `lib/timeline.ts` derives clips from `experience` for the hero. `TIMELINE_END` and `yearMarks` are hardcoded so server and client markup match; move them forward when adding later dates. `components/timeline/CareerTimeline.tsx` owns playhead state and picks the view: the three.js `TimelineScene` (lazy loaded, only at 768px and up with WebGL2 and motion allowed) or the DOM `TimelineFlat`. Both are decorative to assistive tech; the range input and role list below them are the accessible interface.

**Motion** animates only `transform` and `opacity`, and must respect `prefers-reduced-motion`. `Reveal` hides content only after hydration and only below the fold, so the static HTML stays readable.

**Design tokens** are in `tailwind.config.ts` (dark only, one accent taken from the logo blue). Shared classes (`shell`, `btn-*`, `tag`) are in `app/globals.css`. Navigation targets section ids `work`, `experience`, `skills`, `contact`.

`public/og.png` is a pre-rendered social preview; regenerate it if the name, title or stack line changes.
