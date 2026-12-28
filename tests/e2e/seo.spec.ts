import { expect, test } from "@playwright/test";

const SITE = "https://learnova-akanksha.vercel.app";

// Metadata is the same at every screen size, so these run once.
test.skip(({ isMobile }) => isMobile, "metadata does not depend on the viewport");

test("the home page has a canonical URL, share tags and structured data", async ({ page }) => {
  await page.goto("/");
  const head = page.locator("head");

  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE);
  await expect(head.locator('meta[name="description"]')).toHaveAttribute("content", /upskill their teams/);
  await expect(head.locator('meta[property="og:title"]')).toHaveAttribute("content", /Learnova for Enterprise/);
  await expect(head.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(`^${SITE}/opengraph-image`));
  await expect(head.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /.+/);
  await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(head.locator('meta[name="twitter:image"]')).toHaveAttribute("content", new RegExp(`^${SITE}/`));
  await expect(head.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);

  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "");
  expect(jsonLd["@graph"].map((node: { "@type": string }) => node["@type"])).toEqual(["Organization", "WebSite"]);
});

test("the share image is a 1200×630 PNG", async ({ page, request }) => {
  await page.goto("/");
  // Fetch the image the page actually advertises, from this server rather than production.
  const advertised = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
  const response = await request.get(advertised.pathname + advertised.search);

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
  const png = await response.body();
  // Width and height sit at bytes 16–23 of a PNG's header chunk.
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test("robots.txt keeps crawlers out of the admin and points at the sitemap", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /admin");
  expect(robots).toContain("Disallow: /api/");
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test("the sitemap lists only the public home page", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>[^<]+<\/loc>/g)).toEqual([`<loc>${SITE}</loc>`]);
});

test("admin pages are titled, unindexed and not given the home page's canonical", async ({ page }) => {
  await page.goto("/admin/login");
  await expect(page).toHaveTitle("Admin · Learnova");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});
