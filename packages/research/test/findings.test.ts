import { expect, test } from "bun:test";
import { FINDINGS } from "../src";
import crossref from "./crossref.json";

const works = crossref.works as Record<
  string,
  { title: string; year: number; firstAuthor: string; retracted: boolean }
>;

test("ids are unique and kebab-case", () => {
  const ids = FINDINGS.map((f) => f.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("every finding has a DOI or a URL, and practitioner/null labels are explicit", () => {
  for (const f of FINDINGS) {
    expect(Boolean(f.doi || f.url)).toBe(true);
    if (!f.doi) expect(f.evidence).toBe("practitioner");
  }
});

test.each(FINDINGS.filter((f) => f.doi).map((f) => [f.id, f] as const))(
  "%s: DOI resolves on Crossref, first author and year match the citation, not retracted",
  (_, f) => {
    const w = works[(f.doi ?? "").toLowerCase()];
    expect(w).toBeDefined();
    expect(w?.retracted).toBe(false);
    const author = (w?.firstAuthor ?? "").normalize("NFKD").replace(/\p{M}/gu, "");
    const cite = f.citation.normalize("NFKD").replace(/\p{M}/gu, "");
    expect(cite).toContain(author);
    // Online-first year may be one earlier than the print year we cite.
    const year = Number(cite.match(/\b(19|20)\d\d\b/)?.[0]);
    expect(Math.abs(year - (w?.year ?? 0))).toBeLessThanOrEqual(1);
  },
);

test("no claim promises prediction from astrology", () => {
  for (const f of FINDINGS.filter((x) => x.area === "Astrology")) expect(f.evidence).toBe("null");
});
