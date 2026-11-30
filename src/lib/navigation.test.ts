import { describe, expect, it } from "vitest";
import { isNavItemActive } from "./navigation";

describe("isNavItemActive", () => {
  it("marks Today active only on the root path", () => {
    expect(isNavItemActive("/", "/")).toBe(true);
    expect(isNavItemActive("/habits", "/")).toBe(false);
  });

  it("marks a section active on its own path and nested paths", () => {
    expect(isNavItemActive("/habits", "/habits")).toBe(true);
    expect(isNavItemActive("/habits/new", "/habits")).toBe(true);
  });

  it("does not match paths that merely share a prefix", () => {
    expect(isNavItemActive("/habits-archive", "/habits")).toBe(false);
    expect(isNavItemActive("/progress", "/habits")).toBe(false);
  });
});
