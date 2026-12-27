import { expect, test } from "@playwright/test";

// Admin sign-in is switched off on the e2e server, which is exactly the state
// a fresh clone or preview deployment is in.

for (const path of ["/admin", "/admin?status=new", "/admin/export"]) {
  test(`${path} sends signed-out visitors to the sign-in page`, async ({ request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toMatch(/\/admin\/login$/);
  });
}

test("the sign-in page explains when admin is not configured, and is hidden from search engines", async ({ page }) => {
  await page.goto("/admin/login");

  await expect(page.getByRole("heading", { level: 1, name: "Sign in to the admin" })).toBeVisible();
  await expect(page.getByText(/Admin sign-in isn’t configured/)).toBeVisible();
  await expect(page.getByRole("button", { name: /GitHub/ })).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the auth API is closed when admin is not configured", async ({ request }) => {
  const response = await request.get("/api/auth/get-session");
  expect(response.status()).toBe(404);
});
