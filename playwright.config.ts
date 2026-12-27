import { defineConfig, devices } from "@playwright/test";

const PORT = 3100; // not 3000, so a running `npm run dev` is left alone
const baseURL = `http://localhost:${PORT}`;

// Blank every service key. Next.js keeps variables that are already set (even
// empty ones) over .env.local, so end-to-end runs never touch the real
// database, never send email and run with admin sign-in switched off.
const offlineEnv = Object.fromEntries(
  [
    "DATABASE_URL",
    "IP_HASH_SECRET",
    "RESEND_API_KEY",
    "ENQUIRY_NOTIFY_TO",
    "BETTER_AUTH_SECRET",
    "BETTER_AUTH_URL",
    "GITHUB_CLIENT_ID",
    "GITHUB_CLIENT_SECRET",
    "ADMIN_EMAILS",
  ].map((key) => [key, ""]),
);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Tests run against a production build, as the Next.js docs recommend.
  // Run `npm run build` first (CI does it in an earlier step).
  webServer: {
    command: `npm run start -- --port ${PORT}`,
    url: baseURL,
    env: offlineEnv,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
