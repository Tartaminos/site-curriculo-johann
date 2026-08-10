import { PageComposer } from "@/composition/page-composer";
import { createPersonStructuredData, resolveCanonical, serializeJsonLd } from "@/composition/seo";
import { resolvePage } from "@/composition/resolve-page";
import type { PageSource } from "@/domain/pages";
import { site } from "@/site";
import { GITHUB_URL } from "@/site/content/professional-links";

interface ResumePageProps {
  readonly jobTitle: string;
  readonly source: PageSource;
}

export function ResumePage({ jobTitle, source }: ResumePageProps) {
  const page = resolvePage(source);
  const url = resolveCanonical(site.settings.baseUrl, source.route);
  const structuredData = createPersonStructuredData({
    name: "Johann Simon Hoffmann",
    jobTitle,
    url,
    sameAs: [GITHUB_URL],
    alumniOf: ["Universidade de São Paulo — USP/ESALQ", "UNESP"],
  });

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        type="application/ld+json"
      />
      <PageComposer page={page} />
    </>
  );
}
