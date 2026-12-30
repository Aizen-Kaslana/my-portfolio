import { expect, test } from "@playwright/test";

import { BASE_URL } from "./environment";

const pages = [
  { path: "/", id: "/", en: "/en" },
  { path: "/en", id: "/", en: "/en" },
  { path: "/projects", id: "/projects", en: "/en/projects" },
  {
    path: "/en/projects/zenith",
    id: "/projects/zenith",
    en: "/en/projects/zenith",
  },
];

const absolute = (path: string) =>
  path === "/" ? new RegExp(`^${BASE_URL}/?$`) : `${BASE_URL}${path}`;

for (const { path, id, en } of pages) {
  test(`${path} punya judul, deskripsi, dan alamat resmi`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(/.+ \| .+/);
    const head = page.locator("head");
    const link = (selector: string) => head.locator(`link${selector}`);

    await expect(head.locator("meta[name=description]")).toHaveAttribute(
      "content",
      /.{10,}/,
    );
    await expect(head.locator("meta[property='og:title']")).toHaveCount(1);
    await expect(
      head.locator("meta[property='og:image']").first(),
    ).toHaveAttribute("content", new RegExp(`^${BASE_URL}/`));
    await expect(link("[rel=canonical]")).toHaveAttribute(
      "href",
      absolute(path),
    );
    await expect(link("[hreflang=id]")).toHaveAttribute("href", absolute(id));
    await expect(link("[hreflang=en]")).toHaveAttribute("href", absolute(en));
  });
}

test("sitemap berisi semua halaman publik", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of [
    "/en",
    "/projects",
    "/projects/zenith",
    "/en/projects/zenith",
  ]) {
    expect(sitemap).toContain(`<loc>${BASE_URL}${path}</loc>`);
  }
  expect(sitemap).not.toContain("dashboard");
});

test("robots.txt menutup dashboard", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /dashboard");
  expect(robots).toContain(`Sitemap: ${BASE_URL}/sitemap.xml`);
});
