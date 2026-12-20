import {entryIds, expectSecureUrl} from "../test-helpers";
import {newestFirst} from "./work/work-entries";
import {describe, expect, it} from "vitest";
import {workText} from "./work";

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const sortStartPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

describe("work text model", () => {
  it("keeps shared page copy complete", () => {
    const copy = [
      ...Object.values(workText.hero),
      ...Object.values(workText.sections),
      ...Object.values(workText.footer),
    ];

    for (const value of copy) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  it("registers every work entry", () => {
    const entries = entryIds(new URL("./work/entries/", import.meta.url), ".ts");
    const experienceIds = workText.experiences.map((experience) => experience.id).sort();

    expect(entries).toEqual(experienceIds);
  });

  it("enforces experience structure, uniqueness, links, and landing-page data", () => {
    const experienceIds = new Set<string>();
    const companyNames = new Set<string>();

    expect(workText.experiences.length).toBeGreaterThan(0);

    for (const experience of workText.experiences) {
      expect(experience.id).toMatch(idPattern);
      expect(experience.sortStart).toMatch(sortStartPattern);
      expect(experience.dateRange.trim().length).toBeGreaterThan(0);
      expect(experience.role.trim().length).toBeGreaterThan(0);
      expect(experience.company.trim().length).toBeGreaterThan(0);
      expect(experience.location.trim().length).toBeGreaterThan(0);
      expect(experience.description.trim().length).toBeGreaterThan(0);
      expect(experienceIds.has(experience.id), `Duplicate experience id: ${experience.id}`).toBe(
        false
      );
      expect(
        companyNames.has(experience.company),
        `Duplicate company name: ${experience.company}`
      ).toBe(false);
      experienceIds.add(experience.id);
      companyNames.add(experience.company);

      if (experience.logoSrc) {
        expect(experience.logoSrc).toMatch(/^\/[^/]/);
      }

      if (experience.showOnLandingPage) {
        expect(experience.landingPageDescription.trim().length).toBeGreaterThan(0);
        expect(experience.logoSrc.trim().length).toBeGreaterThan(0);
      }

      expect(experience.tags.length).toBeGreaterThan(0);
      expect(new Set(experience.tags.map((tag) => tag.label)).size).toBe(experience.tags.length);

      for (const tag of experience.tags) {
        expect(tag.label.trim().length).toBeGreaterThan(0);

        if ("href" in tag && tag.href) {
          expectSecureUrl(tag.href, `${experience.id}.tags.href`);
        }
      }
    }
  });

  it("orders experiences from newest to oldest", () => {
    const entries = [
      {id: "previous-year", sortStart: "2025-12"},
      {id: "first", sortStart: "2026-02"},
      {id: "january", sortStart: "2026-01"},
      {id: "second", sortStart: "2026-02"},
    ];
    expect(newestFirst(entries).map(({id}) => id)).toEqual([
      "first",
      "second",
      "january",
      "previous-year",
    ]);
    expect(workText.experiences).toEqual(newestFirst(workText.experiences));
  });
});
