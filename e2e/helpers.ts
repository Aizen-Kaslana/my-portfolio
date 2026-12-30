import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { createHmac } from "node:crypto";

import { BASE_URL, SESSION_TOKEN, testEnv } from "./environment";

/** Lebar layar yang diuji. */
export const widths = [360, 1280];

export const signIn = async (page: Page) => {
  const signature = createHmac("sha256", testEnv.BETTER_AUTH_SECRET)
    .update(SESSION_TOKEN)
    .digest("base64");
  await page.context().addCookies([
    {
      name: "better-auth.session_token",
      value: encodeURIComponent(`${SESSION_TOKEN}.${signature}`),
      url: BASE_URL,
    },
  ]);
};

/** Memeriksa heading, lebar halaman, dan aksesibilitas. */
export const expectTidy = async (page: Page) => {
  await expect(page.locator("h1")).toHaveCount(1);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow, "halaman bergeser ke samping").toBeLessThanOrEqual(0);

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      elements: nodes.map(({ target }) => target.join(" ")),
    })),
  ).toEqual([]);
};

/** Mengumpulkan galat dari konsol browser. */
export const collectErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
};
