export type ThemeId = "default";

export type DeployEnvironment = "local" | "preview" | "production";

export type SiteLocale = "pt-BR" | "en-US";

export interface SiteSettings {
  readonly name: string;
  readonly baseUrl: string;
  readonly themeId: ThemeId;
}
