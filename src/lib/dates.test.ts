import { describe, expect, it } from "vitest";
import {
  addDays,
  formatLongDate,
  getGreeting,
  isDateKey,
  parseDateKey,
  toDateKey,
} from "./dates";

// Vitest runs this file once west and once east of UTC (see vitest.config.mts).
const isWestOfUtc = new Date(2026, 10, 30).getTimezoneOffset() > 0;

describe("test environment", () => {
  it("runs in a time zone other than UTC", () => {
    expect(new Date(2026, 10, 30).getTimezoneOffset()).not.toBe(0);
  });
});

describe("toDateKey", () => {
  it("formats a date as YYYY-MM-DD with zero padding", () => {
    expect(toDateKey(new Date(2026, 0, 5, 12))).toBe("2026-01-05");
  });

  it("pads years below 1000 to four digits", () => {
    const date = new Date(0);
    date.setFullYear(50, 0, 1);
    expect(toDateKey(date)).toBe("0050-01-01");
  });

  it("uses the local calendar day, not the UTC day", () => {
    // An instant whose UTC day differs from its local day: late evening west
    // of UTC (next day in UTC), early morning east of it (previous day).
    const instant = new Date(2026, 10, 30, isWestOfUtc ? 22 : 2, 30);
    expect(instant.toISOString().slice(0, 10)).not.toBe("2026-11-30");
    expect(toDateKey(instant)).toBe("2026-11-30");
  });
});

describe("parseDateKey", () => {
  it("returns local midnight of that day", () => {
    const date = parseDateKey("2026-11-30");
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(10);
    expect(date.getDate()).toBe(30);
    expect(date.getHours()).toBe(0);
  });

  it("round-trips with toDateKey", () => {
    expect(toDateKey(parseDateKey("2028-02-29"))).toBe("2028-02-29");
  });

  it("keeps years below 100 instead of mapping them to the 1900s", () => {
    expect(parseDateKey("0050-01-01").getFullYear()).toBe(50);
  });
});

describe("isDateKey", () => {
  it.each(["2026-11-30", "2028-02-29", "1999-12-31", "0050-01-01"])("accepts %s", (value) => {
    expect(isDateKey(value)).toBe(true);
  });

  it.each([
    "2026-02-30", // not a real day
    "2027-02-29", // not a leap year
    "2026-13-01",
    "2026-1-5",
    "2026-11-30T00:00:00Z",
    "",
    "not a date",
  ])("rejects %s", (value) => {
    expect(isDateKey(value)).toBe(false);
  });

  it.each([null, undefined, 20261130, {}, []])("rejects non-string %s", (value) => {
    expect(isDateKey(value)).toBe(false);
  });
});

describe("addDays", () => {
  it("moves forward and backward within a month", () => {
    expect(addDays("2026-11-15", 3)).toBe("2026-11-18");
    expect(addDays("2026-11-15", -3)).toBe("2026-11-12");
  });

  it("crosses month and year boundaries", () => {
    expect(addDays("2026-11-30", 1)).toBe("2026-12-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-01-01", -1)).toBe("2026-12-31");
  });

  it("handles leap days", () => {
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  });

  it("returns the same day for zero", () => {
    expect(addDays("2026-11-30", 0)).toBe("2026-11-30");
  });

  it("keeps years below 100", () => {
    expect(addDays("0050-01-01", 1)).toBe("0050-01-02");
  });
});

describe("formatLongDate", () => {
  it("spells out the weekday, month and day", () => {
    expect(formatLongDate("2026-11-30")).toBe("Monday, November 30");
    expect(formatLongDate("2027-01-01")).toBe("Friday, January 1");
  });

  it.each(["garbage", "2026-02-30", ""])(
    "returns an invalid key %j unchanged instead of throwing",
    (value) => {
      expect(formatLongDate(value)).toBe(value);
    },
  );
});

describe("getGreeting", () => {
  const at = (hour: number) => new Date(2026, 10, 30, hour, 0);

  it.each([
    [0, "Good evening"],
    [4, "Good evening"],
    [5, "Good morning"],
    [11, "Good morning"],
    [12, "Good afternoon"],
    [17, "Good afternoon"],
    [18, "Good evening"],
    [23, "Good evening"],
  ])("at %i:00 says %s", (hour, expected) => {
    expect(getGreeting(at(hour))).toBe(expected);
  });
});
