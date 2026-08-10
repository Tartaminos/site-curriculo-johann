import type { Metadata } from "next";

import { ResumePage } from "@/app/_components/resume-page";
import { resolveMetadata } from "@/composition/seo";
import { resolvePage } from "@/composition/resolve-page";
import { site } from "@/site";
import { englishPageSource } from "@/site/pages/resume";

const page = resolvePage(englishPageSource);

export const metadata: Metadata = resolveMetadata({ baseUrl: site.settings.baseUrl, deployEnvironment: site.deployEnvironment, page, seo: site.seo });

export default function EnglishHomePage() {
  return <ResumePage jobTitle="Software Engineer | Backend | Java & Ruby on Rails" source={englishPageSource} />;
}
