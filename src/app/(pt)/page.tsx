import type { Metadata } from "next";

import { ResumePage } from "@/app/_components/resume-page";
import { resolveMetadata } from "@/composition/seo";
import { resolvePage } from "@/composition/resolve-page";
import { site } from "@/site";
import { portuguesePageSource } from "@/site/pages/resume";

const page = resolvePage(portuguesePageSource);

export const metadata: Metadata = resolveMetadata({ baseUrl: site.settings.baseUrl, deployEnvironment: site.deployEnvironment, page, seo: site.seo });

export default function PortugueseHomePage() {
  return <ResumePage jobTitle="Engenheiro de Software | Backend | Java & Ruby on Rails" source={portuguesePageSource} />;
}
