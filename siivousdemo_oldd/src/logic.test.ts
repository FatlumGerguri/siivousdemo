import { describe, it, expect } from "vitest";
import type { Cleaner, Shift } from "./data";
import { overLaps, markSick, checkReplacement, assign, markHealthy } from "./logic";

const cleaners: Cleaner[] = [
  { id: "c1", name: "A", sick: false },
  { id: "c2", name: "B", sick: false },
  { id: "c3", name: "C", sick: false },
];

const shifts: Shift[] = [
  { id: "s1", site: "X", start: 7, end: 9, cleanerId: "c1", status: "valmis" },
  { id: "s2", site: "X", start: 9, end: 12, cleanerId: "c1", status: "suunniteltu" },
  { id: "s3", site: "Y", start: 10, end: 13, cleanerId: "c2", status: "suunniteltu" },
];

describe("overLaps", () => {
  it("päällekkäiset vuorot", () => {
    expect(overLaps(shifts[1], shifts[2])).toBe(true);
  });
  it("peräkkäiset vuorot eivät mene päällekkäin", () => {
    expect(overLaps({ ...shifts[0] }, { ...shifts[1] })).toBe(false);
  });
});

describe("markSick", () => {
  const result = markSick("c1", cleaners, shifts);
  it("merkitsee siivoojan sairaaksi", () => {
    expect(result.cleaners.find((c) => c.id === "c1")?.sick).toBe(true);
  });
  it("jättää keskeneräisen vuoron ilman tekijää", () => {
    const s2 = result.shifts.find((s) => s.id === "s2");
    expect(s2?.cleanerId).toBeNull();
    expect(s2?.status).toBe("ei_tekijaa");
  });
  it("ei koske valmiiseen vuoroon", () => {
    expect(result.shifts.find((s) => s.id === "s1")?.cleanerId).toBe("c1");
  });
});

describe("checkReplacement", () => {
  const afterSick = markSick("c1", cleaners, shifts);
  const open = afterSick.shifts.find((s) => s.id === "s2")!;
  const options = checkReplacement(open, afterSick.cleaners, afterSick.shifts);
  it("sairas ei kelpaa", () => {
    expect(options.find((o) => o.cleaner.id === "c1")?.ok).toBe(false);
  });
  it("päällekkäisen vuoron omaava ei kelpaa", () => {
    expect(options.find((o) => o.cleaner.id === "c2")?.ok).toBe(false);
  });
  it("vapaa siivooja kelpaa", () => {
    expect(options.find((o) => o.cleaner.id === "c3")?.ok).toBe(true);
  });
});

describe("assign", () => {
  it("antaa vuoron uudelle tekijälle ja palauttaa tilaan suunniteltu", () => {
    const afterSick = markSick("c1", cleaners, shifts);
    const result = assign("s2", "c3", afterSick.shifts);
    const s2 = result.find((s) => s.id === "s2");
    expect(s2?.cleanerId).toBe("c3");
    expect(s2?.status).toBe("suunniteltu");
  });
});

describe("markHealthy", () => {
  it("palauttaa siivoojan töihin", () => {
    const sick = markSick("c1", cleaners, shifts).cleaners;
    expect(markHealthy("c1", sick).find((c) => c.id === "c1")?.sick).toBe(false);
  });
});
