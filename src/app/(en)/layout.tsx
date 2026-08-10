import { site } from "@/site";
import { resolveThemeCss } from "@/styles/resolve-theme";

import "../globals.css";

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <head><style>{`:root{${resolveThemeCss(site.theme)}}`}</style></head>
      <body>{children}</body>
    </html>
  );
}

