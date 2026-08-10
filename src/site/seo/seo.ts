import type { SeoConfiguration } from "@/domain/seo";

export const seo = {
  defaultTitle: "Johann Simon Hoffmann | Engenheiro de Software",
  titleTemplate: "%s | Johann Simon Hoffmann",
  defaultDescription:
    "Engenheiro de Software com mais de 5 anos de experiência em backend e full stack.",
  locale: "pt_BR",
} as const satisfies SeoConfiguration;
