# Executive OS V2 — Prototype User Guide

This is the guide for personally reviewing the interactive design prototype before approving production implementation. It's a companion to `README.md` (quick install/run) and the full design package in `../docs/` — this document is the one to read before you start clicking around.

---

## How to install

Requires Node 22 and pnpm (same toolchain as the production repo, but this is a fully separate install — nothing here touches the production app).

```bash
cd prototype
pnpm install
```

That's it. No environment variables, no database, no credentials, no network access needed after `pnpm install` completes — everything the app shows is in `lib/mock-data.ts`.

## How to run

```bash
pnpm dev
```

Open **http://localhost:3000** (or whatever port it prints — pass `-p <port>` to `pnpm dev` if 3000 is taken). Sign-in is illustrative only — there's nothing behind it to authenticate against; every route is reachable directly.

To stop: `Ctrl+C` in the terminal running `pnpm dev`.

## Route map

| Route | Screen |
|---|---|
| `/` | Mission Control (home) |
| `/inbox` | CTO Inbox |
| `/meetings` | Meetings list |
| `/meetings/[id]` | Meeting Workspace (try `/meetings/m-vendorco`) |
| `/execution` | Execution (Commitment Ledger) |
| `/decisions` | Decisions |
| `/projects` | Projects |
| `/people` | People |
| `/reference` | Executive Reference |
| `/reports` | Reports (Daily Brief / Weekly Review tabs) |
| `/jobs` | Job Health |
| `/settings` | Settings |
| `/sign-in` | Sign-in (illustrative) |

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `⌘K` / `Ctrl+K` | Open Command Palette (navigate, search, run actions) |
| `C` | Quick Capture (from anywhere, when not typing in a field) |
| `?` | Keyboard shortcuts sheet |
| `Esc` | Close the topmost dialog/panel/palette |

The Keyboard Shortcuts sheet (`?`) also lists two-key navigation sequences (`G` then `M`, etc.) — those are **specified but not yet wired up** in this prototype; see Known Limitations below.

## What is interactive

- **Navigation and routing** — real Next.js routing, not a slideshow. Every link, sidebar item, and breadcrumb actually navigates.
- **Command Palette** — real fuzzy search over the mock people/commitments/meetings/decisions/projects, real navigation, theme toggle.
- **Quick Capture** — opens, accepts text, "captures" (confirmation toast) — doesn't persist anywhere (see below).
- **Execution triage** — assigning an owner from the Inbox tab actually moves the item to Active in the current session.
- **Side panels** (Execution, CTO Inbox, Decisions, Projects) — open/close, show detail, and mutating actions (mark done, accept, record decision) update the visible list in the current session.
- **Meeting Workspace** — tabs switch real content; the Close-out button is genuinely disabled/enabled based on whether every captured action has an owner and a due date.
- **Theme toggle** — dark/light, persists across a reload (via `localStorage`).
- **Responsive layout** — actually resize your browser window or use dev tools' device toolbar; the layout genuinely reflows at the documented breakpoints (desktop ≥1024px, tablet 768–1023px, mobile <768px).

## What is mocked (not real, by design)

- **All data** comes from `lib/mock-data.ts` — a fixed set of people, commitments, meetings, decisions, and proposals with a fixed "now" timestamp (so the app looks the same every time you load it, not dependent on today's real date).
- **Nothing persists across a page reload.** Triage an inbox item, refresh — it's back in the inbox. This is a UX/interaction prototype, not a working app with a database.
- **No authentication, no backend, no network calls** of any kind after the initial page load.
- **CTO Inbox categorization** (Waiting on CTO / Delegated / Reference / Needs triage) is a hypothesis being visually validated, not logic that's been tested against real mail.
- **Weekly Review's "next week's priorities"** is placeholder text, not derived from anything.

## Known limitations

- Two-key navigation shortcuts (`G` then `M`, etc.) are listed in the shortcuts sheet but not functional yet.
- Meeting Workspace's context rail (readiness/attendees/related project) disappears entirely below 1024px width rather than degrading to a toggleable drawer — a known gap, not a bug you need to report.
- Execution's Active table truncates title text somewhat aggressively at tablet width (834px) — also known, see `docs/V2_DESIGN_REVIEW.md` §4.
- No bulk/multi-select actions anywhere yet — every action is one item at a time.
- Detail panels aren't URL-addressable — you can't bookmark or share a link to a specific open commitment/decision.

Full list, plus the reasoning behind each, is in `../docs/V2_DESIGN_REVIEW.md` §4 and `../docs/V2_SELF_REVIEW.md`.

## Recommended review order

Mirrors how the app is actually meant to be used day to day, so the workflow makes sense as you go rather than jumping between unrelated screens:

1. **Mission Control** (`/`) — start here, exactly as you would each morning. Note whether the four stat tiles and the ranked lists actually answer "what needs me today" without extra clicking.
2. **Try `⌘K`** — type a person's name, a meeting title, "vendorco." Confirm it feels fast and confirm the result grouping makes sense.
3. **Try `C`** — Quick Capture. Time yourself; the whole point of this flow is that it's fast.
4. **Execution** (`/execution`) — switch the Inbox/Active/Done tabs, triage an inbox item, open a detail panel, try "Mark done."
5. **Meetings → Meeting Workspace** (`/meetings` → click into "VendorCo Renewal Call") — switch tabs, look at the readiness findings and attendee panel, try to close the meeting out (it should be blocked or allowed depending on whether every action has an owner/due date).
6. **CTO Inbox** (`/inbox`) — browse the categories, open an item, try Accept/Dismiss.
7. **Decisions** (`/decisions`) — look at Pending/Decided/Log, try "Prepare digest."
8. **People, Projects, Executive Reference, Reports, Job Health, Settings** — lower-frequency screens, worth a pass each but less critical to the core workflow.
9. **Resize your browser** down to tablet and mobile widths on Mission Control and Execution — confirm the layout still reads well.
10. **Toggle dark/light** (Settings, or the Command Palette action) and re-check a couple of screens.

If you only have a few minutes: do steps 1–5. That's the daily-use core the whole product is organized around.
