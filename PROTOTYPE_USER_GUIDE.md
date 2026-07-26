# Prototype User Guide

A guide for exploring this interactive design prototype — what's real, what's mocked, and a suggested order to click through it in.

---

## How to install

Requires Node 22 and pnpm.

```bash
pnpm install
```

That's it. No environment variables, no database, no credentials, no network access needed after install completes — everything the app shows comes from `lib/mock-data.ts`.

## How to run

```bash
pnpm dev
```

Open **http://localhost:3000** (or whatever port it prints — pass `-p <port>` if 3000 is taken). That's the landing page — click "Enter Prototype" (or go straight to `/dashboard`) to reach Mission Control. Sign-in is illustrative only — there's nothing behind it to authenticate against; every route is reachable directly.

To stop: `Ctrl+C`.

## Route map

| Route | Screen |
|---|---|
| `/` | Landing page (product story, entry point) |
| `/dashboard` | Mission Control |
| `/inbox` | Inbox |
| `/meetings` | Meetings list |
| `/meetings/[id]` | Meeting Workspace (try `/meetings/m-vendorco`) |
| `/execution` | Execution (commitment tracker) |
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

The shortcuts sheet (`?`) also lists two-key navigation sequences (`G` then `M`, etc.) — those are **specified but not yet wired up**; see Known Limitations below.

## What is interactive

- **Navigation and routing** — real Next.js routing, not a slideshow. Every link and sidebar item actually navigates.
- **Command Palette** — real fuzzy search over the mock people/commitments/meetings/decisions/projects, real navigation, theme toggle.
- **Quick Capture** — opens, accepts text, confirms with a toast — doesn't persist anywhere (see below).
- **Execution triage** — assigning an owner from the Inbox tab moves the item to Active for the current session.
- **Side panels** (Execution, Inbox, Decisions, Projects) — open/close, show detail, and mutating actions (mark done, accept, record decision) update the visible list for the current session.
- **Meeting Workspace** — tabs switch real content; the Close-out button is genuinely disabled/enabled based on whether every captured action has an owner and a due date.
- **Theme toggle** — dark/light, persists across a reload.
- **Responsive layout** — resize your browser or use dev tools' device toolbar; the layout genuinely reflows at documented breakpoints (desktop ≥1024px, tablet 768–1023px, mobile <768px).

## What is mocked (by design)

- **All data** comes from `lib/mock-data.ts` — a fixed set of people, commitments, meetings, decisions, and messages, with a fixed reference date so the app looks identical on every load.
- **Nothing persists across a page reload.** Triage an inbox item, refresh — it's back in the inbox. This is an interaction prototype, not an app with a database.
- **No authentication, no backend, no network calls** of any kind after the initial page load.
- **Inbox categorization** (Waiting / Delegated / Reference / Needs triage) is a design hypothesis being visually validated, not logic tested against real data.
- **Weekly Review's "next week's priorities"** is placeholder text, not derived from anything.

## Known limitations

- Two-key navigation shortcuts (`G` then `M`, etc.) are listed but not functional yet.
- Meeting Workspace's context rail (readiness/attendees/related project) disappears entirely below 1024px rather than degrading to a toggleable drawer.
- Execution's Active table truncates title text somewhat aggressively at tablet width (834px).
- No bulk/multi-select actions anywhere yet — every action is one item at a time.
- Detail panels aren't URL-addressable — you can't bookmark or share a link to a specific open item.

## Recommended review order

1. **Landing page** (`/`) — the product story: why Executive OS exists, the six operating systems, the daily workflow. Click "Enter Prototype" when you're ready to go in.
2. **Mission Control** (`/dashboard`) — as you would each morning. Do the stat tiles and ranked lists answer "what needs attention" without extra clicking?
3. **Try `⌘K`** — type a person's name, a meeting title, or "vendorco." Does it feel fast? Does the result grouping make sense?
4. **Try `C`** — Quick Capture. Time yourself; speed is the entire point of this flow.
5. **Execution** (`/execution`) — switch the Inbox/Active/Done tabs, triage an item, open a detail panel, try "Mark done."
6. **Meetings → Meeting Workspace** (`/meetings` → "VendorCo Renewal Call") — switch tabs, look at the readiness findings and attendee panel, try closing the meeting out.
7. **Inbox** (`/inbox`) — browse the categories, open an item, try Accept/Dismiss.
8. **Decisions** (`/decisions`) — look at Pending/Decided/Log, try "Prepare digest."
9. **People, Projects, Executive Reference, Reports, Job Health, Settings** — lower-frequency screens, worth a pass each.
10. **Resize your browser** down to tablet and mobile on Mission Control and Execution.
11. **Toggle dark/light** and re-check a couple of screens.

If you only have a few minutes: steps 1–6 cover the daily-use core the whole design is organized around.
