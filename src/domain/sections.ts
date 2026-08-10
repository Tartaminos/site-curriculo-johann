import type {
  Action,
  EducationEntry,
  LanguageOption,
  NavigationItem,
  ProfessionalExperience,
  SkillGroup,
  TechnicalProject,
} from "@/domain/content";
import type { ImageAsset } from "@/domain/assets";

interface SectionBase {
  readonly id: string;
  readonly isNavigable?: boolean;
}

export interface SiteHeaderSection extends SectionBase {
  readonly type: "site-header";
  readonly variant: "standard" | "compact";
  readonly businessName: string;
  readonly homeHref?: "/" | "/en/";
  readonly navigationLabel?: string;
  readonly mobileNavigationLabel?: string;
  readonly menuLabel?: string;
  readonly closeMenuLabel?: string;
  readonly languages?: readonly LanguageOption[];
  readonly languageNavigationLabel?: string;
  readonly logo?: ImageAsset;
  readonly navigation: readonly NavigationItem[];
  readonly action?: Action;
}

export interface HeroSection extends SectionBase {
  readonly type: "hero";
  readonly variant: "centered" | "split";
  readonly eyebrow?: string;
  readonly title: string;
  readonly role?: string;
  readonly description: string;
  readonly actions: readonly Action[];
  readonly image?: ImageAsset;
}

export interface AboutSection extends SectionBase {
  readonly type: "about";
  readonly variant: "text" | "media";
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly image?: ImageAsset;
}

export interface ContactSection extends SectionBase {
  readonly type: "contact";
  readonly variant: "compact";
  readonly title: string;
  readonly description?: string;
  readonly action: Action;
}

export interface SiteFooterSection extends SectionBase {
  readonly type: "site-footer";
  readonly variant: "standard" | "compact";
  readonly businessName: string;
  readonly description?: string;
  readonly legalNotice?: string;
}

export interface ExperienceSection extends SectionBase {
  readonly type: "experience";
  readonly variant: "timeline" | "stacked";
  readonly title: string;
  readonly description?: string;
  readonly items: readonly ProfessionalExperience[];
}

export interface SkillsSection extends SectionBase {
  readonly type: "skills";
  readonly variant: "groups" | "compact";
  readonly title: string;
  readonly description?: string;
  readonly items: readonly SkillGroup[];
}

export interface ProjectsSection extends SectionBase {
  readonly type: "projects";
  readonly variant: "grid" | "featured";
  readonly title: string;
  readonly description?: string;
  readonly items: readonly TechnicalProject[];
  readonly repositoryLabel: string;
  readonly liveLabel: string;
  readonly newWindowLabel: string;
}

export interface EducationSection extends SectionBase {
  readonly type: "education";
  readonly variant: "list" | "timeline";
  readonly title: string;
  readonly description?: string;
  readonly items: readonly EducationEntry[];
}

export type PageSection =
  | SiteHeaderSection
  | HeroSection
  | AboutSection
  | ContactSection
  | SiteFooterSection
  | ExperienceSection
  | SkillsSection
  | ProjectsSection
  | EducationSection;

export type SectionType = PageSection["type"];
