#!/usr/bin/env node
/* Retake the template pictures in assets/img/templates from the demos in templates/.

       node bin/shoot-templates.cjs [slug ...]        all 13 when no slug is given

   <slug>-1920 and -960 (the top of the home page), -phone (the same on a phone)
   and -moment (the template's own feature in use), each as jpg and webp, with
   the "Try it on" bar hidden and motion settled. The clock is fixed so a rerun
   on another day gives the same picture.

   Needs playwright-core, Google Chrome, ImageMagick (magick) and cwebp.
   PLAYWRIGHT and CHROME point somewhere else if need be. */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "assets/img/templates");
const { chromium } = require(process.env.PLAYWRIGHT || path.join(os.homedir(), ".cache/am-checks/node_modules/playwright-core"));
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const WEEKDAY = "2026-11-05T10:40:00+13:00"; // a Thursday, mid-morning
const EVENING = "2026-11-05T18:10:00+13:00"; // the same day, once the grill is lit

// Bring a part of the page to the top, clear of a fixed or sticky header.
const show = async (page, selector, gap = 0) => {
  await page.locator(selector).first().evaluate((el, gap) => {
    const head = [...document.querySelectorAll("body header, body > nav")].find((h) => /fixed|sticky/.test(getComputedStyle(h).position));
    const off = head ? head.getBoundingClientRect().height : 0;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - off - gap, behavior: "instant" });
  }, gap);
};
const click = (page, selector) => page.locator(selector).first().evaluate((el) => el.click());

// The moment picture: where the feature lives and what a visitor has done with it.
const SITES = {
  toolbelt: {},
  counter: {},
  pass: { time: EVENING },
  fieldhouse: {},
  "treatment-room": {},
  mirror: {},
  chapel: {},
  sandpit: {},
  lodge: {},
  ledger: {},
  storefront: {},
  folio: {},
  programme: {},
};
const MOMENTS = {
  // the line dragged across a finished job and its drawing
  toolbelt: { use: async (p) => {
    await show(p, ".leadjob", 0);
    await p.locator(".leadjob input[type=range]").first().evaluate((el) => {
      el.value = Number(el.min || 0) + (Number(el.max || 100) - Number(el.min || 0)) * 0.55;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
  } },
  // the board that follows the clock
  counter: { use: async (p) => {
    await show(p, "text=Look at another hour", 70);
  } },
  // three things on the docket
  pass: { page: "menu/", use: async (p) => {
    for (const id of ["half-chicken", "chicken-wrap", "chips"]) await click(p, `#${id} button`);
    await show(p, "#cat-chicken", 8);
  } },
  fieldhouse: { page: "plan/", use: async (p) => {
    await show(p, ".plan-page", 0);
  } },
  "treatment-room": { use: async (p) => {
    await click(p, "#chart >> text=Lower back");
    await click(p, "#chart >> text=At a particular moment");
    await show(p, "#chart", 0);
  } },
  mirror: { size: { width: 1440, height: 960 }, scale: 1, use: async (p) => {
    await p.selectOption("#w-service", { label: "a lived-in blonde" });
    await show(p, "#finder", 0);
  } },
  chapel: { use: async (p) => {
    await click(p, "#tab-3");
    await show(p, "#sunday", 0);
  } },
  sandpit: { use: async (p) => {
    await show(p, "#day", 0);
  } },
  lodge: { use: async (p) => {
    await show(p, "#stay-planner", 0);
  } },
  ledger: { use: async (p) => {
    await show(p, "#estimate", 0);
  } },
  storefront: { use: async (p) => {
    await click(p, "#finder fieldset >> nth=0 >> label >> nth=0");
    await click(p, "#q2 label >> nth=1");
    await show(p, "#q2", 30);
  } },
  // a book, two spreads in
  folio: { page: "work/tidal-studies/", use: async (p) => {
    await click(p, "[data-next]");
    await p.waitForTimeout(700);
    await click(p, "[data-next]");
  } },
  programme: { page: "timetable/", use: async (p) => {
    for (const id of ["s-d1-shipping", "s-d1-no"]) await click(p, `#${id} button`);
    await show(p, "#s-d1-shipping", 80);
  } },
};

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = innerHeight / 2;
    for (let y = 0; y < Math.min(document.body.scrollHeight, 6000); y += step) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 40));
    }
    scrollTo({ top: 0, behavior: "instant" });
    const soon = new Promise((r) => setTimeout(r, 5000));
    await Promise.race([soon, Promise.all([...document.images].filter((i) => i.getBoundingClientRect().top < 4000 && !i.complete)
      .map((i) => new Promise((r) => { i.onload = i.onerror = r; })))]);
  });
}

async function open(browser, slug, sub, size, scale, phone) {
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: scale, reducedMotion: "reduce",
    timezoneId: "Pacific/Auckland", locale: "en-NZ", isMobile: phone, hasTouch: phone });
  const problems = [];
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() !== "GET") return route.abort(); // nothing is ever sent
    if (url.hostname === "branch.test") {
      let file = decodeURIComponent(url.pathname);
      if (file.endsWith("/")) file += "index.html";
      const full = path.join(ROOT, file);
      if (fs.existsSync(full) && fs.statSync(full).isFile()) {
        return route.fulfill({ status: 200, contentType: TYPES[path.extname(full)] || "application/octet-stream", body: fs.readFileSync(full) });
      }
      problems.push("missing " + file);
      return route.fulfill({ status: 404, body: "" });
    }
    if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return route.continue();
    return route.abort();
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => problems.push(e.message));
  await page.clock.setFixedTime(new Date(SITES[slug].time || WEEKDAY));
  await page.goto(`https://branch.test/templates/${slug}/${sub}`, { waitUntil: "load" });
  await page.addStyleTag({ content: "tio-control,[data-tio-space]{display:none!important}:root{--tio-bar:0px!important}html{scrollbar-width:none;scroll-behavior:auto!important}" });
  await settle(page);
  return { context, page, problems };
}

function save(png, name, width, height) {
  const fit = [png, "-resize", `${width}x${height}^`, "-gravity", "north", "-extent", `${width}x${height}`];
  const jpg = path.join(OUT, name + ".jpg");
  execFileSync("magick", [...fit, "-strip", "-interlace", "Plane", "-quality", "80", jpg]);
  const lossless = png + ".fit.png";
  execFileSync("magick", [...fit, "-strip", lossless]);
  execFileSync("cwebp", ["-quiet", "-q", "74", lossless, "-o", path.join(OUT, name + ".webp")]);
}

async function shoot(browser, slug, tmp) {
  const site = SITES[slug];
  const problems = [];
  const take = async (sub, size, scale, phone, before) => {
    const s = await open(browser, slug, sub, size, scale, phone);
    if (before) await before(s.page);
    await s.page.waitForTimeout(900);
    const png = path.join(tmp, `${slug}-${Math.random().toString(36).slice(2)}.png`);
    await s.page.screenshot({ path: png, animations: "disabled" });
    problems.push(...s.problems);
    await s.context.close();
    return png;
  };
  const desktop = await take("", { width: 1200, height: 1407 }, 1.6, false, site.top);
  save(desktop, slug + "-1920", 1920, 2250);
  save(desktop, slug + "-960", 960, 1125);
  save(await take("", { width: 390, height: 844 }, 2, true, site.top), slug + "-phone", 600, 1298);
  const m = MOMENTS[slug];
  save(await take(m.page || "", m.size || { width: 1200, height: 800 }, m.scale || 1.2, false, m.use), slug + "-moment", 1440, 960);
  console.log(slug + (problems.length ? ": " + [...new Set(problems)].join("; ") : ": done"));
}

(async () => {
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((s) => !SITES[s]);
  if (unknown.length) throw new Error("unknown slug " + unknown.join(", "));
  const slugs = wanted.length ? wanted : Object.keys(SITES);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "shoot-templates-"));
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  try {
    const queue = [...slugs];
    await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await shoot(browser, queue.shift(), tmp); }));
  } finally {
    await browser.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})();
