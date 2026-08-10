import type { MetadataRoute } from "next";

import { resolveCanonical } from "@/composition/seo";
import { site } from "@/site";
import { englishPageSource, portuguesePageSource } from "@/site/pages/resume";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.deployEnvironment !== "production") {
    return [];
  }

  const languages = {
    "pt-BR": resolveCanonical(site.settings.baseUrl, portuguesePageSource.route),
    "en-US": resolveCanonical(site.settings.baseUrl, englishPageSource.route),
  };

  return [portuguesePageSource, englishPageSource].map((page) => ({
    url: resolveCanonical(site.settings.baseUrl, page.route),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
