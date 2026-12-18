import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 820 } });
    page.setDefaultTimeout(4000);
    const errors = [];
    page.on("pageerror", () => errors.push("page error"));
    await page.goto("http://127.0.0.1:8787/#hub");
    await page.getByText("Demo API", { exact: true }).waitFor();
    const rows = page.locator(".connected .row");
    assert.equal(await rows.count(), 3);
    await page.locator(".live select").selectOption("demo");
    await page.locator(".live input").fill("assemblea");
    await rows.first().click();
    await page.waitForSelector(".live article h1");
    assert.equal(await rows.count(), 1);
    assert.equal(await page.locator(".live form").count(), 0);
    assert(
      await page.evaluate(() =>
        [...document.querySelectorAll("main,section,article,.connected")].every(
          (e) => e.scrollWidth <= e.clientWidth + 1,
        ),
      ),
    );
    await page.screenshot({ path: "test-results/hub-" + width + ".png" });
    await page.locator(".return").click();
    await page.locator(".live input").fill("");
    await rows.last().click();
    await page.waitForSelector(".live article h1");
    assert.match(
      await page.locator(".live h1").innerText(),
      /possible prompt injection/,
    );
    await page.route("**/api/v1/channels", (route) => route.abort());
    await page.getByLabel("Refresh inbox").click();
    await page.waitForSelector('.live [role="alert"]');
    assert.equal(await rows.count(), 0);
    await page.unroute("**/api/v1/channels");
    await page.getByText("Retry").click();
    await rows.first().waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log(width, "API demo passed");
  }
} finally {
  await browser.close();
}
