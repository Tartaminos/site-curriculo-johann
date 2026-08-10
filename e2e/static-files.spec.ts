import { expect, test } from "@playwright/test";

test("exports robots, sitemap, curriculum assets and a real 404", async ({
  request,
}) => {
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/flags/br.svg",
    "/flags/us.svg",
    "/images/johann.jpeg",
  ]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
  }

  const missing = await request.get("/route-that-does-not-exist/");
  expect(missing.status()).toBe(404);

  for (const removedPath of [
    "/demo/services/",
    "/demo/commerce/",
    "/demo/professional/",
    "/brand/brand-mark.svg",
    "/images/portfolio/estante-sob-medida.webp",
  ]) {
    const response = await request.get(removedPath);
    expect(response.status(), removedPath).toBe(404);
  }
});
