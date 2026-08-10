import type { SiteLocale } from "@/domain/site";

export interface Action {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly kind: "internal" | "external" | "phone" | "email";
  readonly newWindowLabel?: string;
}

export interface LanguageOption {
  readonly locale: SiteLocale;
  readonly label: string;
  readonly href: "/" | "/en/";
  readonly flagSrc: `/${string}`;
  readonly isCurrent: boolean;
}

export interface ProfessionalExperience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly startDate: string;
  readonly endDate?: string;
  readonly location?: string;
  readonly workModel?: string;
  readonly summary?: string;
  readonly achievements: readonly string[];
}

export interface SkillGroup {
  readonly id: string;
  readonly name: string;
  readonly items: readonly string[];
}

export interface TechnicalProject {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly repositoryUrl?: string;
  readonly liveUrl?: string;
  readonly highlights?: readonly string[];
}

export interface EducationEntry {
  readonly id: string;
  readonly institution: string;
  readonly course: string;
  readonly degree?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly description?: string;
}

export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}
