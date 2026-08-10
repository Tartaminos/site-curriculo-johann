import type { Metadata } from "next";

import type { PageDefinition } from "@/domain/pages";
import type { PersonStructuredData, SeoConfiguration } from "@/domain/seo";
import type { DeployEnvironment } from "@/domain/site";

function withTrailingSlash(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function resolveCanonical(baseUrl: string, path: string): string {
  return new URL(withTrailingSlash(path), baseUrl).toString();
}

interface MetadataInput {
  readonly baseUrl: string;
  readonly deployEnvironment: DeployEnvironment;
  readonly page: PageDefinition;
  readonly seo: SeoConfiguration;
}

export function resolveMetadata({
  baseUrl,
  deployEnvironment,
  page,
  seo,
}: MetadataInput): Metadata {
  const title = page.seo?.title ?? seo.defaultTitle;
  const description = page.seo?.description ?? seo.defaultDescription;
  const isIndexable =
    deployEnvironment === "production" && page.seo?.isIndexable !== false;
  const canonical = resolveCanonical(
    baseUrl,
    page.seo?.canonicalPath ?? page.route,
  );
  const image = page.seo?.image ?? seo.socialImage;
  const languages = page.seo?.alternateLanguages
    ? Object.fromEntries(
        Object.entries(page.seo.alternateLanguages).map(([locale, path]) => [
          locale,
          resolveCanonical(baseUrl, path),
        ]),
      )
    : undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: { default: title, template: seo.titleTemplate },
    description,
    alternates: { canonical, languages },
    robots: { index: isIndexable, follow: isIndexable },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      locale: page.seo?.locale ?? seo.locale,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export function createPersonStructuredData(person: PersonStructuredData) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${person.url}#person`,
    name: person.name,
    jobTitle: person.jobTitle,
    url: person.url,
    sameAs: person.sameAs,
    alumniOf: person.alumniOf?.map((name) => ({ "@type": "EducationalOrganization", name })),
  };
}

export function serializeJsonLd(value: object): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026");
}
