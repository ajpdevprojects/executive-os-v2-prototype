# Executive OS V2 — Interactive Design Prototype

Standalone, isolated Next.js application. **Not connected to the production backend, not part of the root pnpm workspace, not deployed anywhere.** Mock data only (`lib/mock-data.ts`), shaped 1:1 against the real production types so every screen traces directly to a real backend query — see `../docs/V2_SCREEN_MAP.md`.

This prototype is the UI source of truth for V2 implementation, per the Founder-approved design validation phase. See `../docs/V2_DESIGN_REVIEW.md` for the full design package and approval gate.

## Running locally

```bash
cd prototype
pnpm install   # isolated install — own pnpm-workspace.yaml, own lockfile
pnpm dev       # http://localhost:3000 by default
```

No environment variables, no database, no auth required — it's a static mock-data app.

## Structure

```
app/(shell)/            every authenticated screen, behind the persistent nav shell
app/sign-in/             the one unauthenticated route
components/ui/           design system primitives (see docs/V2_DESIGN_SYSTEM.md)
components/shell/        sidebar, topbar, command palette, capture modal, keyboard shortcuts
lib/types.ts             domain types mirroring the real backend 1:1
lib/mock-data.ts         realistic fixtures, fixed anchor date (no hydration mismatch)
scripts/capture-screenshots.mjs   regenerates the flagship screenshot package into _screens/
```

## Regenerating the screenshot package

```bash
pnpm dev &                          # start the dev server first
node scripts/capture-screenshots.mjs
```

Screenshots land in `_screens/`, numbered to match the flagship list in `../docs/V2_DESIGN_REVIEW.md`.

## Why standalone

This directory intentionally has its own `pnpm-workspace.yaml`, `package.json`, and lockfile so `pnpm install`/`pnpm build`/CI at the repository root never sees it — the production app, its schema, and its CI gates are completely unaffected by anything in this directory. See `../docs/V2_UX_INITIATIVE_PLAN.md` §5 for why this isolation matters.
