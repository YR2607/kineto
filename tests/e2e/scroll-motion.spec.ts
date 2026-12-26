import { expect, test } from "@playwright/test";

test("the studio photo follows scroll in both directions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const photo = page.locator("#first-visit img");
  const offset = () =>
    photo.evaluate((img) => new DOMMatrix(getComputedStyle(img).transform).f);

  await expect.poll(offset).toBeLessThan(0);
  const initial = await offset();
  await photo.evaluate((img) =>
    img.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await expect.poll(offset).toBeGreaterThan(initial + 2);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(offset).toBeCloseTo(initial, 1);
});

test("reduced motion keeps scroll effects off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#first-visit");
  await expect(page.locator("#first-visit-title")).toBeInViewport();
  for (const selector of [".hero-photo img", "#first-visit img", ".visit-step", "#directions li"]) {
    await expect(page.locator(selector).first()).toHaveCSS("animation-name", "none");
  }
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("text and cards stay still while scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const path of ["/", "/services/back-pain"]) {
    await page.goto(path);
    const animated = await page
      .locator("main :is(h1, h2, h3, p, li, article, details)")
      .evaluateAll((nodes) =>
        nodes
          .filter((node) => getComputedStyle(node).animationName !== "none")
          .map((node) => node.outerHTML.slice(0, 80)),
      );
    expect(animated).toEqual([]);
  }
});
