import { expect, test } from "@playwright/test";

import { collectErrors, expectTidy, widths } from "./helpers";

const pages = [
  "/",
  "/en",
  "/projects",
  "/en/projects",
  "/projects/zenith",
  "/en/projects/zenith",
  "/login",
];

for (const width of widths) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    for (const path of pages) {
      test(`${path} rapi`, async ({ page }) => {
        const errors = collectErrors(page);
        await page.goto(path);
        await expectTidy(page);
        expect(errors).toEqual([]);
      });
    }

    test("halaman yang tidak ada", async ({ page }) => {
      const response = await page.goto("/tidak-ada");
      expect(response?.status()).toBe(404);
      await expect(page.locator("h1")).toHaveText("Halaman tidak ditemukan");
      await expectTidy(page);
    });
  });
}

test("ganti bahasa tetap di project yang sama", async ({ page }) => {
  await page.goto("/projects/zenith");
  await page.getByRole("link", { name: "Ganti ke bahasa Inggris" }).click();
  await expect(page).toHaveURL("/en/projects/zenith");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByText("About Zenith")).toBeVisible();
});

test("menu HP menuju bagian yang dipilih", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/projects");
  await page.getByRole("button", { name: "Buka menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Skills" }).click();
  await expect(page).toHaveURL("/#skills");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("keyboard bisa melewati menu", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Langsung ke isi" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
