import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

// A local production build can advertise a different public origin.
const target = new URL(process.argv[2]).origin;
const origin = new URL(process.argv[3] ?? target).origin;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("**/*", route =>
    route.request().isNavigationRequest() ? route.continue() : route.abort(),
  );
  const robots = await page.request.get(target + "/robots.txt");
  assert((await robots.text()).includes("Sitemap: " + origin + "/sitemap.xml"));
  const sitemap = await page.request.get(target + "/sitemap.xml");
  const urls = await page.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    return Array.from(doc.querySelectorAll("loc"), loc => loc.textContent);
  }, await sitemap.text());
  assert.equal(urls.length, 18);
  assert.equal(new Set(urls).size, 18);
  const titles = new Set();
  const descriptions = new Set();
  for (const url of urls) {
    const { pathname, origin: host } = new URL(url);
    assert.equal(host, origin);
    const response = await page.goto(target + pathname);
    assert.equal(response.status(), 200, url);
    assert.equal(page.url(), target + pathname);
    assert.doesNotMatch(response.headers()["x-robots-tag"] ?? "", /noindex/i);
    const data = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      robots: Array.from(document.querySelectorAll('meta[name="robots"],meta[name="googlebot"]'), m => m.content),
      headings: document.querySelectorAll("h1").length,
      languages: Object.fromEntries(Array.from(document.querySelectorAll("link[hreflang]"), a => [a.hreflang, a.href])),
      schema: Array.from(document.querySelectorAll('script[type="application/ld+json"]'), s => JSON.parse(s.textContent)).flat(),
    }));
    const bare = pathname.replace(/^\/ro(?=\/|$)/, "") || "/";
    const ru = origin + bare;
    const ro = origin + "/ro" + (bare === "/" ? "" : bare);
    assert(urls.includes(ru) && urls.includes(ro), url);
    assert.equal(data.lang, url === ru ? "ru" : "ro");
    assert.deepEqual(data.languages, { ru, ro, "x-default": ru });
    assert.equal(data.canonical, url);
    assert.doesNotMatch(data.robots.join(), /noindex|nofollow/i);
    assert.equal(data.headings, 1, url);
    assert(data.title && data.description, url);
    titles.add(data.title);
    descriptions.add(data.description);
    const schema = type => data.schema.find(item => item["@type"] === type);
    const studio = schema("MedicalBusiness");
    assert(studio?.address && studio.telephone, url);
    assert.equal(studio["@id"], origin + "/#studio", url);
    assert(data.title.includes(url === ru ? "Кишинёве" : "Chișinău"), url);
    if (bare === "/") {
      assert.equal(schema("WebSite")?.publisher?.["@id"], studio["@id"]);
    } else {
      assert.equal(schema("Service")?.provider?.["@id"], studio["@id"]);
      assert.equal(schema("Service")?.url, url);
      assert(schema("BreadcrumbList"), url);
    }
    console.log(pathname, data.title);
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
  console.log("SEO checks passed for", urls.length, "pages");
} finally {
  await browser.close();
}
