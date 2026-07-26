# Deployment

This is a static Next.js application with no backend, no database, and no environment variables — deployment is close to zero-config on any platform that supports Next.js.

## Vercel (recommended)

**Dashboard**
1. Import this repository into Vercel.
2. Leave every setting at its default — Framework Preset auto-detects as Next.js, Root Directory is the repo root, no environment variables needed.
3. Deploy.

**CLI**
```bash
npx vercel        # first deploy, follow the prompts
npx vercel --prod # production deploy
```

## Why this deploys cleanly

- Every route in the app pre-renders as static content at build time (`pnpm build` confirms this — check the route summary it prints, every entry is marked `○` Static or `● SSG`).
- No API routes, no server actions that touch external services, no secrets.
- All application data lives in `lib/mock-data.ts`, bundled at build time.

## Other static hosts

Because every route is fully static, this also deploys cleanly to Netlify, Cloudflare Pages, GitHub Pages (with `next export`-style static hosting), or any platform with first-class Next.js support — Vercel is the reference recommendation, not a requirement.

## Post-deploy checklist

- [ ] All routes load: `/`, `/inbox`, `/meetings`, `/meetings/m-vendorco`, `/execution`, `/decisions`, `/projects`, `/people`, `/reference`, `/reports`, `/jobs`, `/settings`, `/sign-in`
- [ ] Sidebar navigation, Command Palette (`⌘K`), Quick Capture (`C`), and Keyboard Shortcuts (`?`) all work
- [ ] Dark/light theme toggle works and persists on reload
- [ ] Responsive layout holds at desktop, tablet, and mobile widths
