import { describe, expect, it } from "vitest";

import {
  createPersonStructuredData,
  resolveMetadata,
  resolveCanonical,
  serializeJsonLd,
} from "@/composition/seo";
import { resolvePage } from "@/composition/resolve-page";
import { seo } from "@/site/seo/seo";
import {
  englishPageSource,
  portuguesePageSource,
} from "@/site/pages/resume";

describe("SEO helpers", () => {
  it("normalizes canonical URLs with trailing slashes", () => {
    expect(resolveCanonical("https://example.org", "/about")).toBe(
      "https://example.org/about/",
    );
    expect(resolveCanonical("https://example.org", "/")).toBe(
      "https://example.org/",
    );
  });

  it("prevents JSON-LD from closing its script element", () => {
    const serialized = serializeJsonLd({ value: "</script><script>" });
    expect(serialized).not.toContain("<");
    expect(JSON.parse(serialized)).toEqual({ value: "</script><script>" });
  });

  it.each([
    [
      portuguesePageSource,
      "Johann Simon Hoffmann | Engenheiro de Software",
      "https://example.com/",
      "pt_BR",
    ],
    [
      englishPageSource,
      "Johann Simon Hoffmann | Software Engineer",
      "https://example.com/en/",
      "en_US",
    ],
  ] as const)(
    "builds localized canonical, alternate and Open Graph metadata",
    (source, title, canonical, locale) => {
      const metadata = resolveMetadata({
        baseUrl: "https://example.com",
        deployEnvironment: "production",
        page: resolvePage(source),
        seo,
      });

      expect(metadata.title).toEqual({ default: title, template: seo.titleTemplate });
      expect(metadata.alternates).toEqual({
        canonical,
        languages: {
          "pt-BR": "https://example.com/",
          "en-US": "https://example.com/en/",
          "x-default": "https://example.com/",
        },
      });
      expect(metadata.openGraph).toMatchObject({ title, url: canonical, locale });
      expect(metadata.robots).toEqual({ index: true, follow: true });
    },
  );

  it("emits Person structured data without inherited business schema", () => {
    const person = createPersonStructuredData({
      name: "Johann Simon Hoffmann",
      jobTitle: "Software Engineer",
      url: "https://example.com/en/",
      sameAs: ["https://github.com/Tartaminos"],
      alumniOf: ["UNESP"],
    });

    expect(person).toEqual({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://example.com/en/#person",
      name: "Johann Simon Hoffmann",
      jobTitle: "Software Engineer",
      url: "https://example.com/en/",
      sameAs: ["https://github.com/Tartaminos"],
      alumniOf: [{ "@type": "EducationalOrganization", name: "UNESP" }],
    });
    expect(JSON.stringify(person)).not.toContain("LocalBusiness");
  });
});
