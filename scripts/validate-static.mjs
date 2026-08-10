import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const outputDirectory = path.resolve(process.cwd(), "out");
const requiredFiles = [
  "index.html",
  "en/index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "flags/br.svg",
  "flags/us.svg",
  "images/johann.jpeg",
];

for (const relativePath of requiredFiles) {
  if (!existsSync(path.join(outputDirectory, relativePath))) {
    throw new Error(`Static output is missing "${relativePath}".`);
  }
}

for (const removedPath of [
  "demo",
  "brand/brand-mark.svg",
  "images/portfolio/colecao-de-bolos.webp",
  "images/portfolio/estante-sob-medida.webp",
  "images/portfolio/jardim-de-patio.webp",
]) {
  if (existsSync(path.join(outputDirectory, removedPath))) {
    throw new Error(`Static output still contains removed template content "${removedPath}".`);
  }
}

for (const [relativePath, language, portraitAlt] of [
  ["index.html", "pt-BR", "Retrato de Johann Simon Hoffmann usando fones de ouvido."],
  ["en/index.html", "en-US", "Portrait of Johann Simon Hoffmann wearing headphones."],
]) {
  const html = readFileSync(path.join(outputDirectory, relativePath), "utf8");
  for (const expected of [
    `lang="${language}"`,
    'rel="canonical"',
    'type="application/ld+json"',
    '"@type":"Person"',
    'id="main-content"',
    'src="/images/johann.jpeg"',
    `alt="${portraitAlt}"`,
    'href="https://wa.me/5519982828418"',
    'rel="noopener noreferrer"',
  ]) {
    if (!html.includes(expected)) {
      throw new Error(`Static ${language} home does not include ${expected}.`);
    }
  }

  for (const forbidden of ["Estúdio Horizonte", '"@type":"LocalBusiness"']) {
    if (html.includes(forbidden)) {
      throw new Error(`Static ${language} home includes forbidden content ${forbidden}.`);
    }
  }
}

const sitemap = readFileSync(path.join(outputDirectory, "sitemap.xml"), "utf8");
if (sitemap.includes("/demo/")) {
  throw new Error("Sitemap must not include demonstration routes.");
}

process.stdout.write("Static output validation passed.\n");
