import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Resolve the "@/..." imports from tsconfig.json.
    tsconfigPaths: true,
    alias: {
      // `server-only` throws outside a React Server Components build. Tests run
      // server modules directly, so swap in the package's own empty entry.
      "server-only": fileURLToPath(new URL("./node_modules/server-only/empty.js", import.meta.url)),
    },
  },
  test: {
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    environment: "node",
    // Lets Testing Library clean up the DOM after each test automatically.
    globals: true,
    setupFiles: ["tests/unit/setup.ts"],
    // Never let a developer's real keys leak into unit tests.
    env: { DATABASE_URL: "", RESEND_API_KEY: "", BETTER_AUTH_SECRET: "" },
    restoreMocks: true,
  },
});
