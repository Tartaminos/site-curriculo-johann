import { siteSettings } from "@/site/config/site-settings";
import { seo } from "@/site/seo/seo";
import { validateSeoConfiguration } from "@/site/seo/validate-seo";
import { defaultTheme } from "@/site/theme/default-theme";
import {
  resolveDeployEnvironment,
  validateProductionUrl,
  validateSiteConfiguration,
} from "@/site/validate-site";

validateSiteConfiguration(siteSettings);
validateSeoConfiguration(seo);

const deployEnvironment = resolveDeployEnvironment();
validateProductionUrl(deployEnvironment, siteSettings.baseUrl);

export const site = {
  settings: siteSettings,
  seo,
  theme: defaultTheme,
  deployEnvironment,
} as const;
