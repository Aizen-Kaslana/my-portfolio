import { expect, test } from "@playwright/test";

import { collectErrors, expectTidy, signIn, widths } from "./helpers";

const pages = [
  "/dashboard",
  "/dashboard/projects",
  "/dashboard/projects/new",
  "/dashboard/experience",
  "/dashboard/skills",
  "/dashboard/profile",
  "/dashboard/github",
];

test("tanpa login dialihkan ke halaman masuk", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    await expect(page).toHaveURL("/login");
  }
});

for (const width of widths) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    for (const path of pages) {
      test(`${path} rapi`, async ({ page }) => {
        const errors = collectErrors(page);
        await signIn(page);
        await page.goto(path);
        await expectTidy(page);
        expect(errors).toEqual([]);
      });
    }
  });
}

test("project baru tampil di halaman publik, lalu bisa dihapus", async ({
  page,
}) => {
  await signIn(page);
  await page.goto("/dashboard/projects/new");
  await page.getByLabel("Judul project").fill("Uji Browser");
  await page.getByLabel("Ringkasan").fill("Dibuat oleh tes browser");
  await page.getByLabel("Peran").fill("Penguji");
  await page.getByRole("textbox", { name: "Deskripsi project" }).fill("Isi");
  await page.getByRole("button", { name: "Terbitkan" }).click();
  await expect(page).toHaveURL("/dashboard/projects");

  await page.goto("/projects/uji-browser");
  await expect(page.locator("h1")).toHaveText("Uji Browser");

  await page.goto("/dashboard/projects");
  await page.getByRole("button", { name: "Hapus Uji Browser" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Hapus" }).click();
  await expect(page.getByText("Project dihapus.")).toBeVisible();

  const response = await page.goto("/projects/uji-browser");
  expect(response?.status()).toBe(404);
});

test("perubahan yang belum disimpan memunculkan peringatan", async ({
  page,
}) => {
  await signIn(page);
  await page.goto("/dashboard/profile");
  await page.getByLabel("Nama lengkap").fill("Nama lain");
  await page.getByRole("link", { name: "Skills" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL("/dashboard/profile");
});

for (const width of widths) {
  test(`tombol Keluar meminta konfirmasi di ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    // Tiruan agar sesi tes lain tetap berlaku.
    let requests = 0;
    await page.route("**/api/auth/sign-out", (route) => {
      requests += 1;
      return route.fulfill({ json: { success: true } });
    });
    const nativePrompts: string[] = [];
    page.on("dialog", (dialog) => {
      nativePrompts.push(dialog.type());
      void dialog.accept();
    });
    const openDialog = async () => {
      if (width < 768)
        await page.getByRole("button", { name: "Buka menu" }).click();
      await page.getByRole("button", { name: "Keluar" }).click();
    };
    const dialog = page.getByRole("dialog", { name: "Keluar dari dashboard?" });

    await signIn(page);
    await page.goto("/dashboard/projects/new");
    await openDialog();
    await expect(dialog).toContainText("Anda perlu masuk lagi");
    await expect(dialog).not.toContainText("belum disimpan");
    await dialog.getByRole("button", { name: "Batal" }).click();
    await expect(dialog).toBeHidden();
    expect(requests).toBe(0);

    await page.goto("/dashboard/projects/new");
    await page.getByLabel("Judul project").fill("Belum disimpan");
    await openDialog();
    await expect(dialog).toContainText("belum disimpan akan hilang");
    const leaving = page.waitForRequest("**/login");
    await dialog.getByRole("button", { name: "Keluar" }).click();
    await leaving;
    expect(requests).toBe(1);
    expect(nativePrompts).toEqual([]);
  });
}
