import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders the Portuguese resume, navigation and structured data", async ({
  page,
}) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Johann Simon Hoffmann",
    }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://example.com/",
  );
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(
    1,
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /GitHub/ })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /Contato via WhatsApp/ })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/Tartaminos",
  );
  await expect(
    page.getByRole("link", { name: /Contato via WhatsApp/ }),
  ).toHaveAttribute("href", "https://wa.me/5519982828418");
  await expect(
    page.getByRole("link", { name: /Contato via WhatsApp/ }),
  ).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.locator('link[rel="alternate"][hreflang="en-US"]')).toHaveAttribute("href", "https://example.com/en/");
  expect(
    await page.locator("main > div > section").evaluateAll((sections) =>
      sections.map((section) => section.id),
    ),
  ).toEqual([
    "home",
    "about",
    "experience",
    "skills",
    "projects",
    "education",
    "contact",
  ]);
  await expect(page.locator("#experience ol")).toHaveCount(1);
  await expect(page.getByText("Estúdio Horizonte", { exact: true })).toHaveCount(0);
  const menuButton = page.getByRole("button", { name: "Menu", exact: true });
  if (await menuButton.isVisible()) await menuButton.click();
  await page.getByRole("link", { name: "Experiência" }).first().click();
  await expect(page.locator("#experience")).toBeInViewport();
  expect(
    await page
      .locator("header")
      .evaluate((header) => getComputedStyle(header).position),
  ).toBe("sticky");
  const anchorPosition = await page.evaluate(() => {
    const header = document.querySelector("header");
    const target = document.querySelector("#experience");
    return {
      headerBottom: header?.getBoundingClientRect().bottom ?? 0,
      targetTop: target?.getBoundingClientRect().top ?? -1,
    };
  });
  expect(anchorPosition.targetTop).toBeGreaterThanOrEqual(
    anchorPosition.headerBottom,
  );
  expect(runtimeErrors).toEqual([]);
});

test("renders the independently addressable English resume", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2, name: "Professional Experience" })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://example.com/en/");
  await expect(page.getByRole("link", { name: "Português (Brasil)" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "English (United States)" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("heading", { name: "Experiência profissional" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Contact via WhatsApp" })).toHaveAttribute(
    "href",
    "https://wa.me/5519982828418",
  );
  await expect(page.getByRole("link", { name: "Contact via WhatsApp" })).toHaveAttribute(
    "rel",
    "noopener noreferrer",
  );
});

test("renders one localized, preloaded portrait before the hero copy", async ({ page }) => {
  for (const [route, alt, viewportWidth] of [
    ["/", "Retrato de Johann Simon Hoffmann usando fones de ouvido.", 320],
    ["/en/", "Portrait of Johann Simon Hoffmann wearing headphones.", 1200],
  ] as const) {
    await page.setViewportSize({ width: viewportWidth, height: 800 });
    await page.goto(route);
    const portrait = page.locator('img[src="/images/johann.jpeg"]');
    await expect(portrait).toHaveCount(1);
    await expect(portrait).toHaveAttribute("alt", alt);
    await expect(portrait).toHaveAttribute("width", "960");
    await expect(portrait).toHaveAttribute("height", "1280");
    await expect(
      page.locator('head link[rel="preload"][as="image"][href="/images/johann.jpeg"]'),
    ).toHaveCount(1);
    await expect(page.locator("#home a")).toHaveCount(0);

    const geometry = await page.locator("#home").evaluate((hero) => {
      const image = hero.querySelector<HTMLImageElement>('img[src="/images/johann.jpeg"]');
      const eyebrow = hero.querySelector("p");
      if (!image || !eyebrow) return null;
      const imageBounds = image.getBoundingClientRect();
      const eyebrowBounds = eyebrow.getBoundingClientRect();
      return {
        imageBeforeEyebrow: Boolean(
          image.compareDocumentPosition(eyebrow) & Node.DOCUMENT_POSITION_FOLLOWING,
        ),
        imageBottom: imageBounds.bottom,
        eyebrowTop: eyebrowBounds.top,
        imageWidth: imageBounds.width,
        imageHeight: imageBounds.height,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        imageCenter: imageBounds.left + imageBounds.width / 2,
        viewportCenter: window.innerWidth / 2,
      };
    });

    expect(geometry).not.toBeNull();
    expect(geometry?.imageBeforeEyebrow).toBe(true);
    expect(geometry?.imageBottom).toBeLessThan(geometry?.eyebrowTop ?? 0);
    expect(geometry).toMatchObject({ naturalWidth: 960, naturalHeight: 1280 });
    expect(Math.abs((geometry?.imageWidth ?? 0) - (geometry?.imageHeight ?? 1))).toBeLessThanOrEqual(1);
    expect(geometry?.imageWidth).toBeLessThanOrEqual(
      Math.min(176, viewportWidth * 0.48) + 1,
    );
    expect(Math.abs((geometry?.imageCenter ?? 0) - (geometry?.viewportCenter ?? 1))).toBeLessThanOrEqual(2);
  }
});

test("centers every hero element on the container axis", async ({ page }) => {
  for (const [route, role, descriptionStart] of [
    [
      "/",
      "Engenheiro de Software | Backend | Java & Ruby on Rails",
      "Engenheiro de Software com mais de 5 anos",
    ],
    [
      "/en/",
      "Backend | Java & Ruby on Rails",
      "Software Engineer with 5+ years",
    ],
  ] as const) {
    for (const width of [768, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const hero = page.locator("#home");
      const container = hero.locator(":scope > div");
      const elements = [
        { name: "portrait", locator: hero.locator('img[src="/images/johann.jpeg"]') },
        { name: "eyebrow", locator: hero.getByText("Software Engineer", { exact: true }) },
        { name: "heading", locator: hero.getByRole("heading", { level: 1 }) },
        { name: "role", locator: hero.getByText(role, { exact: true }) },
        {
          name: "description",
          locator: hero.locator("p").filter({ hasText: descriptionStart }),
        },
      ];

      const containerGeometry = await container.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        return {
          center: bounds.left + bounds.width / 2,
          viewportCenter: window.innerWidth / 2,
        };
      });
      expect(
        Math.abs(containerGeometry.center - containerGeometry.viewportCenter),
        `${route} container at ${width}px`,
      ).toBeLessThanOrEqual(2);

      for (const element of elements) {
        await expect(element.locator, `${element.name} at ${route} ${width}px`).toHaveCount(1);
        const geometry = await element.locator.evaluate((node) => {
          const bounds = node.getBoundingClientRect();
          return { center: bounds.left + bounds.width / 2, width: bounds.width };
        });
        expect(geometry.width, `${element.name} width at ${route} ${width}px`).toBeGreaterThan(0);
        expect(
          Math.abs(geometry.center - containerGeometry.center),
          `${element.name} center at ${route} ${width}px`,
        ).toBeLessThanOrEqual(2);
      }
    }
  }
});

test("uses aligned guides, concrete fonts and balanced structural lists", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/");

  const layout = await page.evaluate(() => {
    function bounds(element: Element | null) {
      if (!element) return null;
      const rectangle = element.getBoundingClientRect();
      return { left: rectangle.left, right: rectangle.right, width: rectangle.width };
    }

    const listDetails = ["skills", "projects", "education"].map((id) => {
      const list = document.querySelector(`#${id} ul`);
      if (!list) return null;
      const listBounds = list.getBoundingClientRect();
      const rows = new Map<number, DOMRect[]>();
      for (const item of list.children) {
        const itemBounds = item.getBoundingClientRect();
        const rowKey = Math.round(itemBounds.top);
        rows.set(rowKey, [...(rows.get(rowKey) ?? []), itemBounds]);
      }
      const rowValues = [...rows.values()];
      const maximumRowSize = Math.max(...rowValues.map((row) => row.length));
      return {
        id,
        paddingInlineStart: getComputedStyle(list).paddingInlineStart,
        rows: rowValues.map((row) => ({
          count: row.length,
          widths: row.map((item) => item.width),
          center: (Math.min(...row.map((item) => item.left)) + Math.max(...row.map((item) => item.right))) / 2,
          listCenter: listBounds.left + listBounds.width / 2,
          isIncomplete: row.length < maximumRowSize,
        })),
      };
    });

    const achievement = document.querySelector("#experience ol li ul li");
    const bodyFont = getComputedStyle(document.body).fontFamily;
    const heading = document.querySelector("h1");
    const headingFont = heading ? getComputedStyle(heading).fontFamily : "";
    const achievementList = achievement?.parentElement;
    return {
      guides: {
        header: bounds(document.querySelector("header > div")),
        main: bounds(document.querySelector("#home > div")),
        footer: bounds(document.querySelector("footer > div")),
      },
      bodyFont,
      headingFont,
      achievement: achievement
        ? {
            display: getComputedStyle(achievement).display,
            listStyleType: getComputedStyle(achievement).listStyleType,
            parentPadding: achievementList
              ? Number.parseFloat(getComputedStyle(achievementList).paddingInlineStart)
              : 0,
          }
        : null,
      listDetails,
    };
  });

  const guides = Object.values(layout.guides);
  expect(guides.every(Boolean)).toBe(true);
  for (const guide of guides.slice(1)) {
    expect(Math.abs((guide?.left ?? 0) - (guides[0]?.left ?? 1))).toBeLessThanOrEqual(2);
    expect(Math.abs((guide?.right ?? 0) - (guides[0]?.right ?? 1))).toBeLessThanOrEqual(2);
  }
  expect(layout.bodyFont.toLowerCase()).toContain("system-ui");
  expect(layout.bodyFont.toLowerCase()).not.toContain("times");
  expect(layout.headingFont.toLowerCase()).toContain("georgia");
  expect(layout.achievement?.display).toBe("list-item");
  expect(layout.achievement?.listStyleType).not.toBe("none");
  expect(layout.achievement?.parentPadding).toBeGreaterThan(0);

  for (const details of layout.listDetails) {
    expect(details).not.toBeNull();
    expect(Number.parseFloat(details?.paddingInlineStart ?? "1")).toBe(0);
    for (const row of details?.rows ?? []) {
      expect(Math.max(...row.widths) - Math.min(...row.widths)).toBeLessThanOrEqual(2);
      if (row.isIncomplete) {
        expect(Math.abs(row.center - row.listCenter)).toBeLessThanOrEqual(2);
      }
    }
  }
});

test("centers text only inside skill cards", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/");

  const alignment = await page.evaluate(() => {
    const skillHeadings = [...document.querySelectorAll("#skills h3")];
    const skillLists = skillHeadings.map((heading) => heading.nextElementSibling);
    const skillChips = skillLists.flatMap((list) =>
      list ? [...list.children] : [],
    );
    const projectCards = [...document.querySelectorAll("#projects article")];
    return {
      skillHeadingAlignments: skillHeadings.map(
        (heading) => getComputedStyle(heading).textAlign,
      ),
      skillListJustifications: skillLists.map((list) =>
        list ? getComputedStyle(list).justifyContent : "missing",
      ),
      skillChipAlignments: skillChips.map(
        (chip) => getComputedStyle(chip).textAlign,
      ),
      projectAlignments: projectCards.flatMap((card) =>
        [...card.querySelectorAll("h3, p")].map(
          (element) => getComputedStyle(element).textAlign,
        ),
      ),
    };
  });

  expect(alignment.skillHeadingAlignments.length).toBeGreaterThan(0);
  expect(alignment.skillHeadingAlignments.every((value) => value === "center")).toBe(true);
  expect(alignment.skillListJustifications.every((value) => value === "center")).toBe(true);
  expect(alignment.skillChipAlignments.every((value) => value === "center")).toBe(true);
  expect(alignment.projectAlignments.length).toBeGreaterThan(0);
  expect(
    alignment.projectAlignments.every((value) => value === "start" || value === "left"),
  ).toBe(true);
});

test("keeps the localized SDD project evidence with the existing migration copy", async ({
  page,
}) => {
  for (const content of [
    {
      route: "/",
      heading: "Migração de módulos ExtJS para React",
      description: "Migração individual de 4 a 5 módulos legados para React em aproximadamente três meses.",
      tags: ["SDD", "Agentes de IA"],
      existingHighlight: "Continuidade funcional durante a migração",
      newHighlight: "Desenvolvimento orientado por especificações (SDD) com apoio de agentes de IA",
    },
    {
      route: "/en/",
      heading: "ExtJS to React module migration",
      description: "Independent migration of 4 to 5 legacy modules to React in approximately three months.",
      tags: ["SDD", "AI agents"],
      existingHighlight: "Functional continuity throughout migration",
      newHighlight: "Spec-driven development (SDD) with support from AI agents",
    },
  ] as const) {
    await page.goto(content.route);
    const card = page
      .getByRole("heading", { level: 3, name: content.heading, exact: true })
      .locator("..");

    await expect(card.getByText(content.description, { exact: true })).toHaveCount(1);
    for (const tag of content.tags) {
      await expect(card.getByText(tag, { exact: true })).toHaveCount(1);
    }
    await expect(card.getByText(content.existingHighlight, { exact: true })).toHaveCount(1);
    await expect(card.getByText(content.newHighlight, { exact: true })).toHaveCount(1);
  }
});

test("switches header layout only at the 576px and 832px boundaries", async ({ page }) => {
  for (const width of [575, 576, 831, 832]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const state = await page.evaluate(() => {
      const elementBounds = (element: Element | null) => {
        const rectangle = element?.getBoundingClientRect();
        return rectangle
          ? { centerY: rectangle.top + rectangle.height / 2, height: rectangle.height }
          : { centerY: 0, height: 0 };
      };
      const links = [...document.querySelectorAll("header a")];
      return {
        headerHeight: document.querySelector("header")?.getBoundingClientRect().height ?? 0,
        brand: elementBounds(links.find((link) => link.textContent?.trim() === "Johann") ?? null),
        github: elementBounds(links.find((link) => link.textContent?.includes("GitHub")) ?? null),
        portuguese: elementBounds(links.find((link) => link.getAttribute("aria-label") === "Português (Brasil)") ?? null),
        english: elementBounds(links.find((link) => link.getAttribute("aria-label") === "English (United States)") ?? null),
        menu: elementBounds(document.querySelector('button[aria-controls="mobile-menu"]')),
        desktopNavigation: elementBounds(document.querySelector('nav[aria-label="Navegação principal"]')),
      };
    });

    if (width === 575) {
      expect(state.headerHeight).toBeGreaterThan(100);
      const brandTop = state.brand.centerY - state.brand.height / 2;
      const githubTop = state.github.centerY - state.github.height / 2;
      const firstRowBottom = Math.max(
        state.brand.centerY + state.brand.height / 2,
        state.github.centerY + state.github.height / 2,
      );
      const secondRowTop = Math.min(
        state.portuguese.centerY - state.portuguese.height / 2,
        state.english.centerY - state.english.height / 2,
        state.menu.centerY - state.menu.height / 2,
      );
      expect(Math.abs(brandTop - githubTop)).toBeLessThanOrEqual(2);
      expect(Math.abs(state.portuguese.centerY - state.english.centerY)).toBeLessThanOrEqual(2);
      expect(Math.abs(state.portuguese.centerY - state.menu.centerY)).toBeLessThanOrEqual(2);
      expect(secondRowTop).toBeGreaterThanOrEqual(firstRowBottom);
    } else {
      expect(state.headerHeight).toBeLessThan(100);
    }

    if (width === 576 || width === 831) {
      const centers = [state.brand, state.github, state.portuguese, state.english, state.menu].map(
        (control) => control.centerY,
      );
      expect(Math.max(...centers) - Math.min(...centers)).toBeLessThanOrEqual(2);
      expect(state.menu.height).toBeGreaterThan(0);
      expect(state.desktopNavigation.height).toBe(0);
    }

    if (width === 832) {
      expect(state.menu.height).toBe(0);
      expect(state.desktopNavigation.height).toBeGreaterThan(0);
      const centers = [
        state.brand,
        state.github,
        state.portuguese,
        state.english,
        state.desktopNavigation,
      ].map((control) => control.centerY);
      expect(Math.max(...centers) - Math.min(...centers)).toBeLessThanOrEqual(2);
    }
  }
});

test("keeps language control geometry stable when the active locale changes", async ({ page }) => {
  for (const width of [320, 576, 832]) {
    async function readHeaderState(route: "/" | "/en/") {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(route);
      return page.evaluate(() => {
        function geometry(element: Element | null) {
          const bounds = element?.getBoundingClientRect();
          return bounds
            ? {
                x: bounds.x,
                y: bounds.y,
                width: bounds.width,
                height: bounds.height,
                centerY: bounds.top + bounds.height / 2,
              }
            : { x: 0, y: 0, width: 0, height: 0, centerY: 0 };
        }
        const portuguese = document.querySelector('header a[aria-label="Português (Brasil)"]');
        const english = document.querySelector('header a[aria-label="English (United States)"]');
        return {
          portuguese: {
            geometry: geometry(portuguese),
            current: portuguese?.getAttribute("aria-current") ?? null,
            flag: geometry(portuguese?.querySelector("img") ?? null),
          },
          english: {
            geometry: geometry(english),
            current: english?.getAttribute("aria-current") ?? null,
            flag: geometry(english?.querySelector("img") ?? null),
          },
          github: geometry(
            [...document.querySelectorAll("header a")].find((link) =>
              link.textContent?.includes("GitHub"),
            ) ?? null,
          ),
          menu: geometry(document.querySelector('button[aria-controls="mobile-menu"]')),
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      });
    }

    const portugueseRoute = await readHeaderState("/");
    const englishRoute = await readHeaderState("/en/");
    const expectedWidth = width === 320 ? 44 : 56;

    for (const state of [portugueseRoute, englishRoute]) {
      expect(state.overflow).toBe(false);
      expect(state.portuguese.geometry).toMatchObject({ width: expectedWidth, height: 44 });
      expect(state.english.geometry).toMatchObject({ width: expectedWidth, height: 44 });
      expect(state.portuguese.flag).toMatchObject({ width: 24, height: 16 });
      expect(state.english.flag).toMatchObject({ width: 24, height: 16 });

      const centeredControls = width === 320
        ? [state.portuguese.geometry, state.english.geometry, state.menu]
        : width === 576
          ? [state.github, state.portuguese.geometry, state.english.geometry, state.menu]
          : [state.github, state.portuguese.geometry, state.english.geometry];
      const centers = centeredControls.map((control) => control.centerY);
      expect(Math.max(...centers) - Math.min(...centers)).toBeLessThanOrEqual(2);
    }

    expect(portugueseRoute.portuguese.current).toBe("page");
    expect(portugueseRoute.english.current).toBeNull();
    expect(englishRoute.portuguese.current).toBeNull();
    expect(englishRoute.english.current).toBe("page");
    expect(englishRoute.portuguese.geometry).toEqual(portugueseRoute.portuguese.geometry);
    expect(englishRoute.english.geometry).toEqual(portugueseRoute.english.geometry);
  }
});

test("language selector navigates between independent static documents", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "English (United States)" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
  await page.getByRole("link", { name: "Português (Brasil)" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});

test("has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? ""),
  );
  expect(serious).toEqual([]);
});

test("mobile menu is operable and the page does not overflow at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Fechar menu" }).click();
  await expect(menu).toBeFocused();

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});

test("sticky header remains pinned after a real page scroll", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, document.body.scrollHeight);
  });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(800);

  const headerGeometry = await page.locator("header").evaluate((header) => {
    const bounds = header.getBoundingClientRect();
    return { top: bounds.top, bottom: bounds.bottom };
  });

  expect(Math.abs(headerGeometry.top)).toBeLessThanOrEqual(1);
  expect(headerGeometry.bottom).toBeGreaterThan(0);
});

test("mobile menu remains fully operable in a short landscape viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();

  const mobileNavigation = page.getByRole("navigation", {
    name: "Navegação móvel",
  });
  const panelGeometry = await mobileNavigation.evaluate((navigation) => {
    const panel = navigation.parentElement;
    if (!panel) return null;
    const bounds = panel.getBoundingClientRect();
    return {
      top: bounds.top,
      bottom: bounds.bottom,
      clientHeight: panel.clientHeight,
      scrollHeight: panel.scrollHeight,
      overflowY: getComputedStyle(panel).overflowY,
    };
  });

  expect(panelGeometry).not.toBeNull();
  expect(panelGeometry).toMatchObject({ overflowY: "auto" });
  expect(panelGeometry?.top).toBeGreaterThanOrEqual(0);
  expect(panelGeometry?.bottom).toBeLessThanOrEqual(320);
  expect(panelGeometry?.scrollHeight).toBeGreaterThan(
    panelGeometry?.clientHeight ?? Number.POSITIVE_INFINITY,
  );

  const close = page.getByRole("button", { name: "Fechar menu" });
  await close.scrollIntoViewIfNeeded();
  await expect(close).toBeInViewport();
  await close.click();
  await expect(menu).toBeFocused();
});

test("200% root font at 320px keeps the page and header controls in bounds", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200%; }" });

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBe(dimensions.clientWidth);

  const controls = [
    { name: "brand", locator: page.getByRole("link", { name: "Johann", exact: true }) },
    { name: "GitHub", locator: page.getByRole("link", { name: /GitHub/ }) },
    { name: "PT", locator: page.getByRole("link", { name: "Português (Brasil)" }) },
    { name: "EN", locator: page.getByRole("link", { name: "English (United States)" }) },
    { name: "Menu", locator: page.getByRole("button", { name: "Menu", exact: true }) },
  ];
  const controlBounds = [];

  for (const control of controls) {
    const bounds = await control.locator.evaluate((element) => {
      const rectangle = element.getBoundingClientRect();
      return {
        left: rectangle.left,
        right: rectangle.right,
        top: rectangle.top,
        bottom: rectangle.bottom,
      };
    });
    expect(bounds.left).toBeGreaterThanOrEqual(0);
    expect(bounds.right).toBeLessThanOrEqual(dimensions.clientWidth);
    expect(bounds.bottom).toBeGreaterThan(bounds.top);
    controlBounds.push({ ...bounds, name: control.name });
  }

  for (let index = 0; index < controlBounds.length; index += 1) {
    for (let comparison = index + 1; comparison < controlBounds.length; comparison += 1) {
      const first = controlBounds[index];
      const second = controlBounds[comparison];
      const intersects =
        first.left < second.right &&
        first.right > second.left &&
        first.top < second.bottom &&
        first.bottom > second.top;

      expect(intersects, `${first.name} intersects ${second.name}`).toBe(false);
    }
  }

  const secondRowControls = controlBounds.filter((control) =>
    ["PT", "EN", "Menu"].includes(control.name),
  );
  const secondRowCenters = secondRowControls.map(
    (control) => (control.top + control.bottom) / 2,
  );
  expect(secondRowControls).toHaveLength(3);
  expect(Math.max(...secondRowCenters) - Math.min(...secondRowCenters)).toBeLessThanOrEqual(2);
  for (const language of secondRowControls.filter((control) => control.name !== "Menu")) {
    expect(language.right - language.left).toBe(44);
    expect(language.bottom - language.top).toBe(44);
  }
});

test("200% text wraps skills and projects only at semantic boundaries", async ({
  page,
}) => {
  for (const route of ["/", "/en/"]) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(route);
    await page.addStyleTag({ content: "html { font-size: 200%; }" });

    const rendering = await page.evaluate(() => {
      const targets = [
        ...document.querySelectorAll("#skills ul ul > li"),
        ...document.querySelectorAll("#projects article > p"),
        ...document.querySelectorAll("#projects article > ul > li"),
      ];

      function measureCharacters(element: Element) {
        const sourceParts: string[] = [];
        const renderedCharacters: Array<{
          character: string;
          left: number;
          sourceIndex: number;
          top: number;
        }> = [];
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        let sourceLength = 0;
        let textNode = walker.nextNode();

        while (textNode) {
          const value = textNode.textContent ?? "";
          sourceParts.push(value);
          for (let index = 0; index < value.length; index += 1) {
            const character = value[index];
            if (/\s/u.test(character)) continue;

            const range = document.createRange();
            range.setStart(textNode, index);
            range.setEnd(textNode, index + 1);
            const bounds = range.getBoundingClientRect();
            if (bounds.width > 0 && bounds.height > 0) {
              renderedCharacters.push({
                character,
                left: bounds.left,
                sourceIndex: sourceLength + index,
                top: bounds.top,
              });
            }
          }
          sourceLength += value.length;
          textNode = walker.nextNode();
        }

        return { renderedCharacters, source: sourceParts.join("") };
      }

      const brokenWords = targets.flatMap((element) => {
        const { renderedCharacters, source } = measureCharacters(element);
        const violations = [];
        for (let index = 1; index < renderedCharacters.length; index += 1) {
          const previous = renderedCharacters[index - 1];
          const current = renderedCharacters[index];
          if (Math.abs(current.top - previous.top) <= 1) continue;

          const boundary = source.slice(previous.sourceIndex, current.sourceIndex + 1);
          if (/[\s\u002d\u2010-\u2015]/u.test(boundary)) continue;

          violations.push({
            boundary: `${previous.character}|${current.character}`,
            text: element.textContent?.trim() ?? "",
          });
        }
        return violations;
      });

      const highlightLists = [
        ...document.querySelectorAll("#projects article ul[role='list']"),
      ];
      const highlightGeometry = highlightLists.flatMap((list) =>
        [...list.children].map((item) => {
          const { renderedCharacters } = measureCharacters(item);
          const lineStarts: number[] = [];
          for (const character of renderedCharacters) {
            const lineIndex = renderedCharacters
              .filter((candidate) => candidate.sourceIndex < character.sourceIndex)
              .findIndex((candidate) => Math.abs(candidate.top - character.top) <= 1);
            if (lineIndex === -1) lineStarts.push(character.left);
          }

          const itemBounds = item.getBoundingClientRect();
          const cardBounds = item.closest("article")?.parentElement?.getBoundingClientRect();
          const markerStyle = getComputedStyle(item, "::before");
          const markerOffset = Number.parseFloat(markerStyle.insetInlineStart);
          const markerContent = markerStyle.content.replace(/^['"]|['"]$/gu, "");
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          if (context) {
            context.font = `${markerStyle.fontStyle} ${markerStyle.fontWeight} ${markerStyle.fontSize} ${markerStyle.fontFamily}`;
          }
          const markerMetrics = context?.measureText(markerContent);
          const markerOrigin = itemBounds.left + markerOffset;
          return {
            cardLeft: cardBounds?.left ?? Number.POSITIVE_INFINITY,
            lineStarts,
            listDisplay: getComputedStyle(item).display,
            markerContent,
            markerLeft:
              markerOrigin - (markerMetrics?.actualBoundingBoxLeft ?? 0),
            markerRight:
              markerOrigin + (markerMetrics?.actualBoundingBoxRight ?? 0),
          };
        }),
      );

      const achievement = document.querySelector("#experience ol li ul li");
      const achievementList = achievement?.parentElement;
      return {
        brokenWords,
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        targetCount: targets.length,
        highlightListCount: highlightLists.length,
        highlightListStyles: highlightLists.map((list) => ({
          listStyleType: getComputedStyle(list).listStyleType,
          role: list.getAttribute("role"),
        })),
        highlightGeometry,
        achievement: achievement
          ? {
              display: getComputedStyle(achievement).display,
              listStyleType: getComputedStyle(achievement).listStyleType,
              parentPadding: achievementList
                ? Number.parseFloat(getComputedStyle(achievementList).paddingInlineStart)
                : 0,
            }
          : null,
      };
    });

    expect(rendering.targetCount, `${route} wrapping targets`).toBeGreaterThan(0);
    expect(rendering.scrollWidth, `${route} horizontal overflow`).toBe(
      rendering.clientWidth,
    );
    expect(rendering.brokenWords, `${route} mid-word line breaks`).toEqual([]);
    expect(rendering.highlightListCount, `${route} semantic highlight lists`).toBeGreaterThan(0);
    expect(rendering.highlightListStyles).toEqual(
      Array.from({ length: rendering.highlightListCount }, () => ({
        listStyleType: "none",
        role: "list",
      })),
    );
    expect(
      rendering.highlightGeometry.some((highlight) => highlight.lineStarts.length > 1),
      `${route} includes a wrapped highlight`,
    ).toBe(true);
    for (const highlight of rendering.highlightGeometry) {
      expect(highlight.listDisplay).toBe("list-item");
      expect(highlight.markerContent).toBe("•");
      expect(highlight.markerLeft, `${route} marker inside card`).toBeGreaterThanOrEqual(
        highlight.cardLeft,
      );
      expect(highlight.markerRight, `${route} marker before highlight text`).toBeLessThan(
        Math.min(...highlight.lineStarts),
      );
      expect(
        Math.max(...highlight.lineStarts) - Math.min(...highlight.lineStarts),
        `${route} wrapped highlight line alignment`,
      ).toBeLessThanOrEqual(1);
    }
    expect(rendering.achievement, `${route} experience achievement`).not.toBeNull();
    expect(rendering.achievement?.display).toBe("list-item");
    expect(rendering.achievement?.listStyleType).not.toBe("none");
    expect(rendering.achievement?.parentPadding ?? 0).toBeGreaterThan(0);
  }
});

test("short mobile anchors expose the target heading below the sticky header", async ({
  page,
}) => {
  for (const viewport of [
    { width: 568, height: 320 },
    { width: 320, height: 320 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.getByRole("link", { name: "Experiência" }).click();

    await expect
      .poll(async () => {
        const geometry = await page.evaluate(() => {
          const header = document.querySelector("header");
          const heading = document.querySelector("#experience h2");
          if (!header || !heading) return null;
          return {
            headerBottom: header.getBoundingClientRect().bottom,
            headingTop: heading.getBoundingClientRect().top,
            headingBottom: heading.getBoundingClientRect().bottom,
            viewportHeight: window.innerHeight,
          };
        });
        return Boolean(
          geometry &&
            geometry.headingTop >= geometry.headerBottom &&
            geometry.headingBottom <= geometry.viewportHeight,
        );
      })
      .toBe(true);

    const geometry = await page.evaluate(() => {
      const header = document.querySelector("header");
      const heading = document.querySelector("#experience h2");
      return {
        headerBottom: header?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
        headingTop: heading?.getBoundingClientRect().top ?? Number.NEGATIVE_INFINITY,
        headingBottom: heading?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
        viewportHeight: window.innerHeight,
      };
    });
    expect(geometry.headingTop).toBeGreaterThanOrEqual(geometry.headerBottom);
    expect(geometry.headingBottom).toBeLessThanOrEqual(geometry.viewportHeight);
  }
});
