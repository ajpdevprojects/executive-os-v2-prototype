# Executive OS — V2 Design Prototype

**An interactive design prototype exploring a premium, keyboard-first operating system for Executive Assistants and Chiefs of Staff who support technical executives.**

This is a fully interactive Next.js application — real routing, real keyboard shortcuts, a real command palette, dark and light themes, responsive layouts — built entirely on mock data to validate a design direction before any production code was written. It is **not** a finished product, and it isn't wired to any backend, database, or authentication provider.

[**Live preview →**](#) _(add your deployed URL here)_

---

## What this is

Executive OS is a concept for a single-operator command system built around one idea: a task, a "waiting-on," a follow-up, and an executive's own promise are all the same underlying shape — *someone owes something to someone, by a time, and here is when to chase it.* Instead of a generic CRUD dashboard, the product is organized around the actual daily workflow of an EA: what needs attention right now, what a meeting needs to become before it can close, and how an inbox becomes tracked work rather than a pile of unread mail.

This repository is the **design validation layer** — a click-through prototype used to pressure-test the interaction design, information architecture, and visual language before committing to a production build. Every screen, every keyboard shortcut, and every interaction pattern here is what a production implementation is expected to match.

## Screens

| | |
|---|---|
| ![Landing](_screens/00-landing.png) | ![Mission Control](_screens/01-mission-control.png) |
| Landing — the product story, before you enter | Mission Control — the daily entry point |
| ![Meeting Workspace](_screens/04-meeting-workspace.png) | ![Command Palette](_screens/15-command-palette.png) |
| Meeting Workspace — agenda, notes, decisions, commitments | ⌘K Command Palette |
| ![Mobile](_screens/24-mission-control-mobile.png) | ![Landing, mobile](_screens/27-landing-mobile.png) |
| Responsive down to mobile | The landing page is responsive too |

More in [`_screens/`](_screens/) — 32 images covering every screen in dark and light themes, desktop/tablet/mobile.

## Highlights

- **Keyboard-first** — `⌘K` for a command palette that navigates and searches everything; `C` for a sub-5-second capture flow from anywhere; `?` for a full shortcuts reference.
- **Dark-first design system** — a complete token set (color, type, spacing, motion, elevation) with light as a fully-supported second theme, not an afterthought.
- **Workflow-first, not CRUD-first** — every screen is built to answer "what does this person need to know or do next," not just list records.
- **Fully responsive** — real breakpoint behavior at desktop, tablet, and mobile, including a slide-over navigation drawer.
- **Realistic mock data** — fixtures use a fixed reference date so the app looks identical on every load; nothing is randomly generated or dependent on the real calendar.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI primitives · [cmdk](https://cmdk.paco.me/) · [Lucide](https://lucide.dev/) icons

No backend, no database, no auth provider, no environment variables.

## Running locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page, or jump straight to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for Mission Control. That's the whole setup — there's nothing else to configure.

```bash
pnpm build   # production build — every route pre-renders as static content
```

## Project structure

```
app/page.tsx         the landing page — the product story, before you enter
app/(shell)/         every product screen, behind the persistent navigation shell
                      (Mission Control lives at /dashboard)
app/sign-in/         the one route outside the shell
components/landing/  landing-page-only building blocks (e.g. the flow-chain diagrams)
components/ui/       design system primitives — buttons, cards, dialogs, tables, badges…
components/shell/    sidebar, command palette, quick capture, keyboard shortcuts
lib/types.ts         domain model for the prototype's mock data
lib/mock-data.ts     realistic fixtures, fixed reference date
scripts/             regenerates the screenshot package in _screens/
```

## Regenerating the screenshots

```bash
pnpm dev &
node scripts/capture-screenshots.mjs
```

## Deploying

This is a stock Next.js app with zero required configuration — Vercel's default settings (no Root Directory override, no environment variables) work out of the box:

```bash
npx vercel
```

Or connect the repo in the Vercel dashboard and deploy directly.

## License

MIT — see [`LICENSE`](LICENSE). Free to use as a reference for your own dashboard/console-style products.

---

_Design prototype only. All data shown is fictional. Not affiliated with or connected to any production system._
