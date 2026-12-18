import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && /hydration|react error/i.test(msg.text()))
      errors.push(msg.text());
  });
  await page.addInitScript(() => {
    localStorage.setItem("codezeniths-theme", "graphite");
    localStorage.setItem("codezeniths-theme-mode", "dark");
  });
  if (process.argv[3] === "workspace/web/out") {
    // Block hydration to verify the inline script independently.
    await page.route("**/*.js*", (route) => route.abort());
    await page.goto(process.argv[2]);
    assert.equal(
      await page.locator("html.dark[data-theme=graphite] button").textContent(),
      "onyx light",
    );
    await page.unrouteAll();
  }
  await page.goto(process.argv[2]);
  const button = page.locator("html.dark[data-theme=graphite] button");
  await button.filter({ hasText: "graphite dark" }).waitFor({ timeout: 10000 });
  assert.equal(
    await button.evaluate(
      (el) => el.ownerDocument.defaultView.getComputedStyle(el).padding,
    ),
    "37px",
  );
  await button.click();
  await page.getByText("graphite light").waitFor({ timeout: 5000 });
  assert.equal(
    await page.evaluate(() => localStorage.getItem("codezeniths-theme-mode")),
    "light",
  );
  const blocked = await browser.newPage({ colorScheme: "dark" });
  blocked.on("pageerror", (e) => errors.push(e.message));
  await blocked.addInitScript(() =>
    Object.defineProperty(globalThis, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    }),
  );
  await blocked.goto(process.argv[2]);
  await blocked.getByText("onyx dark").waitFor({ timeout: 5000 });
  await blocked.emulateMedia({ colorScheme: "light" });
  await blocked.getByText("onyx light").click({ timeout: 5000 });
  await blocked.getByText("onyx dark").waitFor({ timeout: 5000 });
  assert.deepEqual(errors, []);
  console.log("Browser theme check passed");
} finally {
  await browser.close();
}
