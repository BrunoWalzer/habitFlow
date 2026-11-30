import { defineConfig } from "vitest/config";

// Run tests in a non-UTC time zone so that any accidental use of UTC-based
// date helpers (e.g. `toISOString()`) shows up as a failing test instead of
// a bug that only appears late in the evening for real users.
process.env.TZ = "America/Sao_Paulo";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
