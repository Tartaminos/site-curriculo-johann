import type { SiteLocale } from "@/domain/site";

export const siteLocales = ["pt-BR", "en-US"] as const satisfies readonly SiteLocale[];

export const localeRoutes = {
  "pt-BR": "/",
  "en-US": "/en/",
} as const satisfies Readonly<Record<SiteLocale, "/" | "/en/">>;

