import type { DeployEnvironment, SiteSettings } from "@/domain/site";

function requireText(field: string, value: string): void {
  if (!value.trim()) throw new Error(`${field} must not be empty.`);
}

export function validateSiteConfiguration(settings: SiteSettings): void {
  requireText("site.name", settings.name);
  requireText("site.themeId", settings.themeId);

  if (settings.themeId !== "default") {
    throw new Error(`site.themeId "${settings.themeId}" is not supported.`);
  }

  const baseUrl = new URL(settings.baseUrl);
  if (!["http:", "https:"].includes(baseUrl.protocol) || baseUrl.pathname !== "/") {
    throw new Error("site.baseUrl must be an absolute HTTP(S) origin without a path.");
  }
}

export function resolveDeployEnvironment(
  value: string | undefined = process.env.SITE_DEPLOY_ENV,
): DeployEnvironment {
  const environment = value ?? "local";
  switch (environment) {
    case "local":
    case "preview":
    case "production":
      return environment;
    default:
      throw new Error("SITE_DEPLOY_ENV must be one of: local, preview, production.");
  }
}

export function validateProductionUrl(environment: DeployEnvironment, baseUrl: string): void {
  if (environment !== "production") return;
  const hostname = new URL(baseUrl).hostname;
  if (hostname === "example.com" || hostname === "localhost" || hostname.endsWith(".test")) {
    throw new Error("site.baseUrl must use the definitive public domain for production.");
  }
}
