import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
try {
  await page.goto(process.env.PORTFOLIO_URL || "http://localhost:3000");
  const video = page.locator("video");
  await page.waitForFunction(
    () => document.querySelector("video").readyState >= 2,
  );
  assert.equal(
    await video.evaluate((v) => v.paused),
    true,
    "Reduced motion must disable autoplay",
  );
  await page.getByRole("button", { name: "Play video", exact: true }).click();
  await page.waitForFunction(() => !document.querySelector("video").paused);
  await page.getByRole("button", { name: "Unmute video", exact: true }).click();
  assert.equal(
    await video.evaluate((v) => v.muted),
    false,
    "Unmute must change media state",
  );
  await page.getByRole("button", { name: "Mute video", exact: true }).click();
  assert.equal(await video.evaluate((v) => v.muted), true);
  await page.getByRole("button", { name: "Pause video", exact: true }).click();
  assert.equal(await video.evaluate((v) => v.paused), true);
  await page.screenshot({ path: "/tmp/portfolio-desktop.png" });
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "/tmp/portfolio-projects.png" });
  await page.screenshot({ path: "/tmp/portfolio-full.png", fullPage: true });
  assert.equal(await page.locator("#projects article").count(), 5);
  assert.equal(
    await page.locator("#projects a").first().getAttribute("href"),
    "https://github.com/Musa-010/funderr",
  );
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `Overflow at ${width}`,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "/tmp/portfolio-mobile.png" });
  await page.getByRole("button", { name: "Open menu" }).click();
  assert.equal(
    await page.evaluate(() => document.body.style.overflow),
    "hidden",
  );
  await page.keyboard.press("Shift+Tab");
  assert.equal(
    await page.evaluate(() =>
      document.activeElement.getAttribute("aria-label"),
    ),
    "Close menu",
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page
      .getByRole("button", { name: "Open menu" })
      .getAttribute("aria-expanded"),
    "false",
  );
  assert.equal(
    await page.evaluate(() =>
      document.activeElement.getAttribute("aria-label"),
    ),
    "Open menu",
  );
  assert.equal(await page.evaluate(() => document.body.style.overflow), "");
  for (const path of ["/cv/Musa-Khan-CV.pdf", "/robots.txt", "/sitemap.xml"]) {
    const response = await page.request.get(new URL(path, page.url()).href);
    assert.equal(response.status(), 200, path);
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS: video controls, reduced motion, mobile keyboard navigation, five breakpoints, project link, CV, SEO endpoints, and no page errors.",
  );
} finally {
  await browser.close();
}
