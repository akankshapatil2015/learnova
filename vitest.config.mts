import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// On Windows, Node treats "d:\\" and "D:\\" as different paths. If Vitest was launched
// from a lower-case drive (as VS Code terminals often do) while this config resolves
// to upper case, test files get a second copy of Vitest and fail with "failed to find
// the runner". Spell the root with the same drive letter Vitest itself was loaded from.
const configDir = fileURLToPath(new URL(".", import.meta.url));
const launchDrive = process.argv[1]?.match(/^([a-zA-Z]):/)?.[1];
const root = launchDrive ? configDir.replace(/^[a-zA-Z]:/, `${launchDrive}:`) : configDir;

export default defineConfig({
  root,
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
    // Globals let the setup file register hooks without importing "vitest", which
    // breaks on Windows when the terminal's drive letter is lowercase (d:\ vs D:\).
    globals: true,
    setupFiles: ["tests/unit/setup.ts"],
    // Never let a developer's real keys leak into unit tests.
    env: { DATABASE_URL: "", RESEND_API_KEY: "", BETTER_AUTH_SECRET: "" },
    restoreMocks: true,
  },
});
