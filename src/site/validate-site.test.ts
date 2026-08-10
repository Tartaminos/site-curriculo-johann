import { describe, expect, it } from "vitest";

import type { SiteSettings } from "@/domain/site";
import {
  resolveDeployEnvironment,
  validateProductionUrl,
  validateSiteConfiguration,
} from "@/site/validate-site";

const settings: SiteSettings = {
  name: "Example",
  baseUrl: "https://example.org",
  themeId: "default",
};

describe("site validation", () => {
  it("accepts a complete configuration", () => {
    expect(() => validateSiteConfiguration(settings)).not.toThrow();
  });

  it("rejects an invalid base URL and empty name", () => {
    expect(() => validateSiteConfiguration({ ...settings, baseUrl: "/relative" })).toThrow();
    expect(() => validateSiteConfiguration({ ...settings, name: "  " })).toThrow("site.name");
  });

  it("resolves only known deploy environments", () => {
    expect(resolveDeployEnvironment(undefined)).toBe("local");
    expect(resolveDeployEnvironment("preview")).toBe("preview");
    expect(() => resolveDeployEnvironment("staging")).toThrow("SITE_DEPLOY_ENV");
  });

  it("rejects demonstration domains in production", () => {
    expect(() => validateProductionUrl("production", "https://example.com")).toThrow(
      "definitive public domain",
    );
    expect(() => validateProductionUrl("preview", "https://example.com")).not.toThrow();
    expect(() => validateProductionUrl("production", "https://resume.example.org")).not.toThrow();
  });
});
