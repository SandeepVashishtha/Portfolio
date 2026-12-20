#!/usr/bin/env node
/**
 * Capture a fresh screenshot of every project's live site into public/.
 *
 *   npm run screenshots                 # all projects
 *   npm run screenshots -- eventra      # only projects whose name contains "eventra"
 *
 * Uses your installed Chrome (or Edge) through playwright-core, so no browser download.
 * Each image is saved to the path already in the project's `image` field in data.js,
 * so the cards pick it up with no other change. Review the images, then commit them.
 *
 * To shoot a different page than the live link (an inner page, a demo view), add
 *   screenshotUrl: "https://…"
 * to that project in data.js. The card's "Live demo" button still uses `url`.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = path.join(ROOT, "src", "app", "utils", "data.js");
const PUBLIC_DIR = path.join(ROOT, "public");

const VIEWPORT = { width: 1280, height: 800 };
const SCALE = 2; // retina-sharp; set to 1 for smaller files
const SETTLE_MS = 2500; // extra wait for animations / fonts / late data
const TIMEOUT_MS = 45000; // sleeping free-tier hosts can be slow to wake

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

async function loadProjects() {
  // data.js is an ES module inside a CommonJS package, so import its source directly
  const source = await readFile(DATA_FILE, "utf8");
  const mod = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
  return mod.default.projects || [];
}

async function launch() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // try the next installed browser
    }
  }
  throw new Error("Couldn't start Chrome or Edge. Install one of them, or run: npx playwright install chromium");
}

async function main() {
  const filter = process.argv.slice(2).join(" ").toLowerCase();
  const projects = (await loadProjects()).filter(
    (p) => (p.screenshotUrl || p.url || p.live) && (!filter || p.name.toLowerCase().includes(filter))
  );

  if (projects.length === 0) {
    console.log(filter ? `No project with a live URL matches "${filter}".` : "No projects with a live URL.");
    return;
  }

  const browser = await launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: SCALE,
    colorScheme: "dark", // sites that support dark mode will use it
    reducedMotion: "reduce",
  });

  let failed = 0;
  for (const project of projects) {
    // Optional per-project override, e.g. screenshotUrl: "https://app.example.com/dashboard"
    const url = project.screenshotUrl || project.url || project.live;
    const imagePath = project.image || `/${slug(project.name)}.png`;
    const out = path.join(PUBLIC_DIR, imagePath.replace(/^\//, ""));
    const page = await context.newPage();
    process.stdout.write(`• ${project.name} — ${url} … `);
    try {
      await page.goto(url, { waitUntil: "load", timeout: TIMEOUT_MS });
      // Wait for the network to go quiet, but don't fail on sites that keep a connection open
      await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(SETTLE_MS);
      await page.screenshot({ path: out, type: "png" });
      console.log(`saved ${path.relative(ROOT, out)}`);
      if (!project.image) console.log(`  ↳ add  image: "${imagePath}"  to this project in data.js`);
    } catch (err) {
      failed++;
      console.log(`FAILED (${err.message.split("\n")[0]})`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log(failed ? `\nDone with ${failed} failure(s); those images were left unchanged.` : "\nDone. Review the images, then commit them.");
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

