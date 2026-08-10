import type { ReactNode } from "react";

import type { PageSection } from "@/domain/sections";
import { AboutSection } from "@/sections/about/about";
import { ContactSection } from "@/sections/contact/contact";
import { EducationSection } from "@/sections/education/education";
import { ExperienceSection } from "@/sections/experience/experience";
import { HeroSection } from "@/sections/hero/hero";
import { ProjectsSection } from "@/sections/projects/projects";
import { SiteFooterSection } from "@/sections/site-footer/site-footer";
import { SiteHeaderSection } from "@/sections/site-header/site-header";
import { SkillsSection } from "@/sections/skills/skills";

export function renderSection(section: PageSection): ReactNode {
  switch (section.type) {
    case "site-header":
      return <SiteHeaderSection {...section} />;
    case "hero":
      return <HeroSection {...section} />;
    case "about":
      return <AboutSection {...section} />;
    case "contact":
      return <ContactSection {...section} />;
    case "site-footer":
      return <SiteFooterSection {...section} />;
    case "experience":
      return <ExperienceSection {...section} />;
    case "skills":
      return <SkillsSection {...section} />;
    case "projects":
      return <ProjectsSection {...section} />;
    case "education":
      return <EducationSection {...section} />;
  }
}
