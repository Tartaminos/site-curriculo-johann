import type { SiteSettings } from "@/domain/site";

export const siteSettings = {
  name: "Johann Simon Hoffmann",
  baseUrl: process.env.SITE_BASE_URL ?? "https://example.com",
  themeId: "default",
} as const satisfies SiteSettings;
