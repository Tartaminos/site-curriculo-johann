import { describe, expect, it } from "vitest";

import { resolvePage } from "@/composition/resolve-page";
import { englishPageSource, portuguesePageSource } from "@/site/pages/resume";

describe("page resolver", () => {
  it("preserves the bilingual resume composition and localized navigation", () => {
    const portuguese = resolvePage(portuguesePageSource);
    const english = resolvePage(englishPageSource);
    const expectedSectionOrder = [
      "site-header",
      "hero",
      "about",
      "experience",
      "skills",
      "projects",
      "education",
      "contact",
      "site-footer",
    ];

    expect(portuguese.sections.map((section) => section.type)).toEqual(expectedSectionOrder);
    expect(english.sections.map((section) => section.type)).toEqual(expectedSectionOrder);
    expect(portuguese.navigation.map((item) => item.href)).toEqual([
      "#about",
      "#experience",
      "#skills",
      "#projects",
      "#education",
      "#contact",
    ]);
    expect(english.navigation.map((item) => item.href)).toEqual(
      portuguese.navigation.map((item) => item.href),
    );
  });

  it.each([
    ["experience", "requires at least one item"],
    ["skills", "requires at least one item"],
    ["projects", "requires at least one item"],
    ["education", "requires at least one item"],
  ] as const)("rejects an empty %s collection", (sectionType, message) => {
    const explicitSections = portuguesePageSource.explicitSections.map((section) =>
      section.type === sectionType ? { ...section, items: [] } : section,
    );

    expect(() => resolvePage({ ...portuguesePageSource, explicitSections })).toThrow(message);
  });

  it("rejects duplicate resume item identifiers", () => {
    const explicitSections = portuguesePageSource.explicitSections.map((section) =>
      section.type === "experience"
        ? { ...section, items: [section.items[0], section.items[0]] }
        : section,
    );

    expect(() => resolvePage({ ...portuguesePageSource, explicitSections })).toThrow(
      'duplicate item id "qat-global"',
    );
  });

  it("rejects incomplete data in every resume concept", () => {
    const invalidSections = [
      portuguesePageSource.explicitSections.map((section) =>
        section.type === "experience"
          ? { ...section, items: [{ ...section.items[0], achievements: [] }] }
          : section,
      ),
      portuguesePageSource.explicitSections.map((section) =>
        section.type === "skills"
          ? { ...section, items: [{ ...section.items[0], items: [] }] }
          : section,
      ),
      portuguesePageSource.explicitSections.map((section) =>
        section.type === "projects"
          ? { ...section, items: [{ ...section.items[0], technologies: [] }] }
          : section,
      ),
      portuguesePageSource.explicitSections.map((section) =>
        section.type === "education"
          ? { ...section, items: [{ ...section.items[0], institution: " " }] }
          : section,
      ),
    ];

    for (const explicitSections of invalidSections) {
      expect(() => resolvePage({ ...portuguesePageSource, explicitSections })).toThrow("incomplete");
    }
  });
});
