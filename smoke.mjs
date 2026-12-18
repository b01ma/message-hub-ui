import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [1440, 390, 320]) {
    const mobile = width < 740;
    const page = await browser.newPage({ viewport: { width, height: 864 } });
    page.setDefaultTimeout(3000);
    await page.goto("http://127.0.0.1:5182");
    await page.waitForSelector(".stats");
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
    const nav = async (name) => {
      if (mobile) await click('[aria-label="Menu"]');
      await page
        .getByRole("navigation")
        .getByRole("button", { name: new RegExp("^" + name + "(\\s|$)") })
        .click();
    };
    await page.screenshot({ path: "test-results/dashboard-" + width + ".png" });
    const gmailCount = Number(
      await page.locator(".distribution button b").first().textContent(),
    );
    await click(".distribution button");
    assert.equal(await page.locator(".row").count(), gmailCount);
    await nav("Contacts");
    await page.fill("input", "Elena");
    assert.equal(await page.locator(".person").count(), 1);
    await click(".person");
    await click("summary");
    await page.waitForSelector(".thread .mine");
    await check();
    await click(mobile ? '[aria-label="Back"]' : ".origin");
    await page.waitForSelector(".directory");
    await nav("Inbox");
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
    await click('button:has-text("Reject")');
    await nav("Security Centre");
    await page.waitForSelector("text=Rejected");
    await check();
    await click('button:has-text("Blocked & masked")');
    assert.equal(await page.locator(".event").count(), 2);
    if (mobile) await click('[aria-label="Menu"]');
    await click(".theme");
    if (mobile) await click('[aria-label="Close"]');
    await page.reload();
    await page.waitForSelector("main.dark .stats");
    await check();
    await page.screenshot({ path: "test-results/dark-" + width + ".png" });
    await click(".stats button");
    assert.equal(await page.locator(".row").count(), 4);
    await page.close();
    console.log(width, "passed");
  }
} finally {
  await browser.close();
}
