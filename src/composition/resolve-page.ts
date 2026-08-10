import type { NavigationItem } from "@/domain/content";
import type { PageDefinition, PageSource } from "@/domain/pages";
import type { PageSection } from "@/domain/sections";

function validateItems(
  section: Extract<
    PageSection,
    { readonly type: "experience" | "skills" | "projects" | "education" }
  >,
): void {
  if (section.items.length === 0) {
    throw new Error(`Section "${section.id}" requires at least one item.`);
  }

  const ids = new Set<string>();
  for (const item of section.items) {
    if (!item.id.trim()) {
      throw new Error(`Section "${section.id}" has an item with an empty id.`);
    }
    if (ids.has(item.id)) {
      throw new Error(`Section "${section.id}" has duplicate item id "${item.id}".`);
    }
    ids.add(item.id);
  }

  if (section.type === "experience") {
    for (const item of section.items) {
      if (
        !item.company.trim() ||
        !item.role.trim() ||
        !item.startDate.trim() ||
        item.achievements.length === 0 ||
        item.achievements.some((achievement) => !achievement.trim())
      ) {
        throw new Error(`Section "${section.id}" experience "${item.id}" is incomplete.`);
      }
    }
  }

  if (section.type === "skills") {
    for (const item of section.items) {
      if (!item.name.trim() || item.items.length === 0 || item.items.some((skill) => !skill.trim())) {
        throw new Error(`Section "${section.id}" skill group "${item.id}" is incomplete.`);
      }
    }
  }

  if (section.type === "projects") {
    for (const item of section.items) {
      if (
        !item.name.trim() ||
        !item.description.trim() ||
        item.technologies.length === 0 ||
        item.technologies.some((technology) => !technology.trim())
      ) {
        throw new Error(`Section "${section.id}" project "${item.id}" is incomplete.`);
      }
    }
  }

  if (section.type === "education") {
    for (const item of section.items) {
      if (!item.institution.trim() || !item.course.trim()) {
        throw new Error(`Section "${section.id}" education entry "${item.id}" is incomplete.`);
      }
    }
  }
}

function validateSections(pageId: string, sections: readonly PageSection[]): void {
  const ids = new Set<string>();
  for (const section of sections) {
    if (!section.id.trim()) {
      throw new Error(`Page "${pageId}" has a section with an empty id.`);
    }
    if (ids.has(section.id)) {
      throw new Error(`Page "${pageId}" has duplicate section id "${section.id}".`);
    }
    ids.add(section.id);

    switch (section.type) {
      case "experience":
      case "skills":
      case "projects":
      case "education":
        validateItems(section);
        break;
    }
  }

  if (sections[0]?.type !== "site-header") {
    throw new Error(`Page "${pageId}" must start with exactly one site header.`);
  }
  if (sections.at(-1)?.type !== "site-footer") {
    throw new Error(`Page "${pageId}" must end with exactly one site footer.`);
  }
  for (const [type, label] of [
    ["site-header", "site header"],
    ["hero", "primary hero"],
    ["site-footer", "site footer"],
  ] as const) {
    if (sections.filter((section) => section.type === type).length !== 1) {
      throw new Error(`Page "${pageId}" must contain exactly one ${label}.`);
    }
  }
}

function getNavigation(sections: readonly PageSection[]): readonly NavigationItem[] {
  const header = sections.find((section) => section.type === "site-header");
  if (!header || header.type !== "site-header") return [];

  const navigableIds = new Set(
    sections.filter((section) => section.isNavigable).map((section) => section.id),
  );
  const navigationIds = new Set<string>();
  for (const item of header.navigation) {
    if (!item.id.trim() || !item.label.trim() || !item.href.trim()) {
      throw new Error("Navigation item fields must not be empty.");
    }
    if (navigationIds.has(item.id)) {
      throw new Error(`Navigation contains duplicate item id "${item.id}".`);
    }
    navigationIds.add(item.id);
    if (item.href.startsWith("#") && !navigableIds.has(item.href.slice(1))) {
      throw new Error(
        `Navigation item "${item.id}" points to missing or non-navigable section "${item.href}".`,
      );
    }
  }
  return header.navigation;
}

export function resolvePage(source: PageSource): PageDefinition {
  validateSections(source.id, source.explicitSections);
  return {
    id: source.id,
    route: source.route,
    title: source.title,
    sections: source.explicitSections,
    navigation: getNavigation(source.explicitSections),
    seo: source.seo,
    skipLinkLabel: source.skipLinkLabel,
  };
}
