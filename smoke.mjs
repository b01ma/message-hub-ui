import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [1440, 390, 320]) {
    const mobile = width < 740;
    const page = await browser.newPage({ viewport: { width, height: 864 } });
    page.setDefaultTimeout(3000);
    await page.goto("http://127.0.0.1:5182");
    await page.waitForSelector(".row");
    const click = (s) => page.locator(s).first().click();
    const check = async () =>
      assert.equal(
        await page.evaluate(() =>
          [
            ...document.querySelectorAll("main,section,article,.bar,.tools"),
          ].every((e) => e.scrollWidth <= e.clientWidth + 1),
        ),
        true,
      );
    await check();
    if (mobile) await click(".row");
    await check();
    if (width > 320)
      await page.screenshot({ path: "test-results/" + width + ".png" });
    await click(".lake");
    await page.waitForSelector(".plan");
    await click(".primary");
    await page.fill("textarea", "Test draft");
    await click("form .primary");
    await page.waitForSelector("text=Draft · Test draft");
    if (mobile) await click('[aria-label="Back"]');
    await page.fill("input", "Varenna");
    assert.equal(await page.locator(".row").count(), 1);
    if (mobile) await click('[aria-label="Menu"]');
    await click('nav button:has-text("Agents")');
    await click(".primary");
    if (mobile) await click('[aria-label="Menu"]');
    await click('nav button:has-text("Approvals")');
    assert(await page.locator(".primary").isDisabled());
    await page.close();
    console.log(width, "passed");
  }
} finally {
  await browser.close();
}
