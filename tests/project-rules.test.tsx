import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { ProjectActions } from "@/components/project-actions";
import { localize } from "@/lib/format";
import {
  getLandingProjects,
  isHttpsUrl,
  isMissingEnglish,
  toSlug,
} from "@/lib/project-rules";
import { type Project } from "@/lib/types";

const project = (id: number, change: Partial<Project> = {}) =>
  ({ id: String(id), isFeatured: false, sortOrder: id, ...change }) as Project;

describe("tombol card (FR-11)", () => {
  const repo = "https://github.com/a/b";
  const demo = "https://demo.test";
  test.each([
    [repo, null, ["GitHub"]],
    [repo, demo, ["GitHub", "Demo"]],
    [null, demo, ["Demo"]],
    [null, null, ["Lihat detail"]],
  ])("repo %p, demo %p", (repoUrl, demoUrl, expected) => {
    const html = renderToStaticMarkup(
      <ProjectActions
        repoUrl={repoUrl}
        demoUrl={demoUrl}
        fallback={<a href="/projects/x">Lihat detail</a>}
      />,
    );
    const labels = [...html.matchAll(/<a[^>]*>(.*?)<\/a>/gs)].map((match) =>
      match[1]!.replace(/<[^>]+>/g, "").trim(),
    );
    expect(labels).toEqual(expected);
    // Link keluar terbuka di tab baru (FR-12).
    expect(html.split('target="_blank"').length - 1).toBe(
      [repoUrl, demoUrl].filter(Boolean).length,
    );
  });
});

describe("project di landing (FR-13)", () => {
  const ids = (projects: Project[]) =>
    getLandingProjects(projects).map(({ id }) => id);

  test("tanpa pilihan, tampil 4 teratas", () => {
    expect(ids([1, 2, 3, 4, 5].map((id) => project(id)))).toEqual([..."1234"]);
  });

  test("hanya yang dipilih, paling banyak 4", () => {
    const chosen = { isFeatured: true };
    expect(ids([project(1), project(2, chosen)])).toEqual(["2"]);
    expect(ids([1, 2, 3, 4, 5].map((id) => project(id, chosen)))).toHaveLength(
      4,
    );
  });
});

test("teks Inggris yang kosong memakai teks Indonesia (FR-20)", () => {
  expect(localize("en", "Halo", "Hello")).toBe("Hello");
  expect(localize("en", "Halo", null)).toBe("Halo");
  expect(localize("en", "Halo", "")).toBe("Halo");
  expect(localize("id", "Halo", "Hello")).toBe("Halo");
  const complete = { summaryEn: "a", roleEn: "b", contentEn: "c" };
  expect(isMissingEnglish(project(1, complete))).toBe(false);
  expect(isMissingEnglish(project(1, { ...complete, roleEn: null }))).toBe(
    true,
  );
});

test("slug dan link", () => {
  expect(toSlug("  Café & Kopi: Édisi 2! ")).toBe("cafe-kopi-edisi-2");
  expect(toSlug("日本")).toBe("project");
  expect(isHttpsUrl("https://a.id/x?y=1")).toBe(true);
  for (const url of ["http://a.id", "javascript:alert(1)", "https://", "a.id"])
    expect(isHttpsUrl(url)).toBe(false);
});
