import type {
  PageSection,
} from "@/domain/sections";
import type { NavigationItem } from "@/domain/content";
import type { SiteLocale } from "@/domain/site";

export interface PageSeo {
  readonly title?: string;
  readonly description?: string;
  readonly canonicalPath?: string;
  readonly image?: `/${string}`;
  readonly isIndexable?: boolean;
  readonly locale?: string;
  readonly alternateLanguages?: Readonly<
    Partial<Record<SiteLocale | "x-default", `/${string}` | "/">>
  >;
}

export interface PageDefinition {
  readonly id: string;
  readonly route: `/${string}` | "/";
  readonly title: string;
  readonly sections: readonly PageSection[];
  readonly navigation: readonly NavigationItem[];
  readonly seo?: PageSeo;
  readonly skipLinkLabel?: string;
}

export interface PageSource {
  readonly id: string;
  readonly route: `/${string}` | "/";
  readonly title: string;
  readonly explicitSections: readonly PageSection[];
  readonly seo?: PageSeo;
  readonly skipLinkLabel?: string;
}
