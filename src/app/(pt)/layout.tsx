import { site } from "@/site";
import { resolveThemeCss } from "@/styles/resolve-theme";

import "../globals.css";

export default function PortugueseRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head><style>{`:root{${resolveThemeCss(site.theme)}}`}</style></head>
      <body>{children}</body>
    </html>
  );
}

