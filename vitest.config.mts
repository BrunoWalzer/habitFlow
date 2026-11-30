import { defineConfig } from "vitest/config";

// Every test runs twice: once in a time zone behind UTC and once ahead of it.
// Date bugs such as using `toISOString()` to get a calendar day only show up
// for part of the day, and on a different part depending on the side of UTC
// (late evening west of UTC, early morning and local midnight east of it).
const TIME_ZONES = ["America/Sao_Paulo", "Asia/Tokyo"];

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    projects: TIME_ZONES.map((timeZone) => ({
      extends: true,
      test: {
        name: timeZone,
        environment: "node",
        include: ["src/**/*.test.{ts,tsx}"],
        env: { TZ: timeZone },
      },
    })),
  },
});
