// Flagship screenshot package generator. Run against the live dev server
// (mock data only). Captures desktop dark for every screen, plus selected
// light/tablet/mobile/interactive-state variants for the flagship set.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "_screens");
mkdirSync(OUT, { recursive: true });
const BASE = process.env.PROTO_BASE_URL ?? "http://localhost:3200";

const DESKTOP = { width: 1440, height: 900 };
const TABLET = { width: 834, height: 1112 };
const MOBILE = { width: 390, height: 844 };

async function shot(page, file, { fullPage = false } = {}) {
  await page.screenshot({ path: path.join(OUT, file), fullPage });
  console.log("captured", file);
}

async function main() {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });

  // ---- Desktop, dark (default) — one per screen ----
  {
    const ctx = await browser.newContext({ viewport: DESKTOP });
    const page = await ctx.newPage();
    const screens = [
      ["/", "00-landing.png"],
      ["/dashboard", "01-mission-control.png"],
      ["/execution", "02-execution.png"],
      ["/meetings", "03-meetings-list.png"],
      ["/meetings/m-vendorco", "04-meeting-workspace.png"],
      ["/inbox", "05-cto-inbox.png"],
      ["/decisions", "06-decisions.png"],
      ["/people", "07-people.png"],
      ["/projects", "08-projects.png"],
      ["/reference", "09-executive-reference.png"],
      ["/reports", "10-daily-brief.png"],
      ["/jobs", "12-job-health.png"],
      ["/settings", "13-settings.png"],
      ["/sign-in", "14-sign-in.png"],
    ];
    for (const [url, file] of screens) {
      await page.goto(BASE + url, { waitUntil: "networkidle" });
      await page.waitForTimeout(150);
      await shot(page, file);
    }

    // Weekly Review tab within Reports
    await page.goto(BASE + "/reports", { waitUntil: "networkidle" });
    await page.getByRole("tab", { name: "Weekly Review" }).click();
    await page.waitForTimeout(150);
    await shot(page, "11-weekly-review.png");

    // Execution: Inbox tab + a selected row's side panel
    await page.goto(BASE + "/execution", { waitUntil: "networkidle" });
    await page.getByRole("tab", { name: /^Inbox/ }).click();
    await page.waitForTimeout(150);
    await shot(page, "02b-execution-inbox-tab.png");
    await page.getByRole("tab", { name: /^Active/ }).click();
    await page.waitForTimeout(150);
    await page.getByText("VendorCo security review sign-off").click();
    await page.waitForTimeout(250);
    await shot(page, "02c-execution-detail-panel.png");

    // Command palette
    await page.goto(BASE + "/dashboard", { waitUntil: "networkidle" });
    await page.keyboard.press("Meta+k");
    await page.waitForTimeout(250);
    await shot(page, "15-command-palette.png");
    await page.keyboard.press("Escape");

    // Universal search typed state
    await page.keyboard.press("Meta+k");
    await page.waitForTimeout(150);
    await page.keyboard.type("vendorco");
    await page.waitForTimeout(200);
    await shot(page, "16-universal-search.png");
    await page.keyboard.press("Escape");

    // Quick capture
    await page.keyboard.press("c");
    await page.waitForTimeout(250);
    await shot(page, "17-capture-modal.png");
    await page.keyboard.press("Escape");

    // Keyboard shortcuts overlay
    await page.keyboard.press("?");
    await page.waitForTimeout(200);
    await shot(page, "18-keyboard-shortcuts.png");
    await page.keyboard.press("Escape");

    // CTO Inbox side panel
    await page.goto(BASE + "/inbox", { waitUntil: "networkidle" });
    await page.getByText("Re: Renewal terms").click();
    await page.waitForTimeout(250);
    await shot(page, "05b-cto-inbox-detail.png");

    await ctx.close();
  }

  // ---- Light mode (flagship subset) ----
  {
    const ctx = await browser.newContext({ viewport: DESKTOP });
    const page = await ctx.newPage();
    await page.addInitScript(() => window.localStorage.setItem("eos-theme", "light"));
    for (const [url, file] of [
      ["/dashboard", "19-mission-control-light.png"],
      ["/execution", "20-execution-light.png"],
      ["/meetings/m-vendorco", "21-meeting-workspace-light.png"],
    ]) {
      await page.goto(BASE + url, { waitUntil: "networkidle" });
      await page.waitForTimeout(150);
      await shot(page, file);
    }
    await ctx.close();
  }

  // ---- Tablet ----
  {
    const ctx = await browser.newContext({ viewport: TABLET });
    const page = await ctx.newPage();
    for (const [url, file] of [
      ["/dashboard", "22-mission-control-tablet.png"],
      ["/execution", "23-execution-tablet.png"],
    ]) {
      await page.goto(BASE + url, { waitUntil: "networkidle" });
      await page.waitForTimeout(150);
      await shot(page, file);
    }
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    await shot(page, "28-landing-tablet.png");
    await ctx.close();
  }

  // ---- Mobile ----
  {
    const ctx = await browser.newContext({ viewport: MOBILE, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    await shot(page, "27-landing-mobile.png");

    await page.goto(BASE + "/dashboard", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    await shot(page, "24-mission-control-mobile.png");

    await page.goto(BASE + "/execution", { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    await shot(page, "25-execution-mobile.png");

    // Mobile nav drawer open
    await page.goto(BASE + "/dashboard", { waitUntil: "networkidle" });
    await page.getByLabel("Open navigation").click();
    await page.waitForTimeout(250);
    await shot(page, "26-mobile-nav-drawer.png");

    await ctx.close();
  }

  await browser.close();
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
