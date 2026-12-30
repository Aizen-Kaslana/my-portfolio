import { beforeEach, describe, expect, test } from "bun:test";
import { revalidateTag } from "next/cache";

import en from "../messages/en.json";
import id from "../messages/id.json";
import { formatPeriod, formatYears } from "@/lib/format";
import { MAX_FEATURED } from "@/lib/project-rules";
import { ADMIN, callAs, projectData, resetDatabase } from "./helpers";

const admin = callAs(ADMIN);
const visitor = callAs(null);

const createProjects = async (count: number) => {
  for (let i = 1; i <= count; i++)
    await admin.project.create({ ...projectData, title: `Project ${i}` });
  return admin.project.listAll();
};

beforeEach(resetDatabase);

describe("project", () => {
  test("pilihan kelima ditolak (FR-24)", async () => {
    const projects = await createProjects(MAX_FEATURED + 1);
    for (const { id } of projects.slice(0, MAX_FEATURED))
      await admin.project.setFeatured({ id, isFeatured: true });
    const last = { id: projects.at(-1)!.id, isFeatured: true };
    await expect(admin.project.setFeatured(last)).rejects.toThrow("Maksimal 4");

    await admin.project.setFeatured({ ...last, isFeatured: false });
    await admin.project.setFeatured({ id: projects[0]!.id, isFeatured: false });
    await admin.project.setFeatured(last);
    await expect(await visitor.project.featured()).toHaveLength(MAX_FEATURED);
  });

  test("draf tidak pernah terlihat pengunjung", async () => {
    await admin.project.create({ ...projectData, status: "draft" });
    expect(await visitor.project.list()).toEqual([]);
    expect(await visitor.project.featured()).toEqual([]);
    expect(await visitor.project.bySlug({ slug: "uji-coba" })).toBeNull();
  });

  test("HTML disaring sebelum disimpan", async () => {
    await admin.project.create({
      ...projectData,
      contentId: '<p onclick="x">a</p><script>alert(1)</script>',
    });
    const [saved] = await visitor.project.list();
    expect(saved?.contentId).toBe("<p>a</p>");
  });

  test("slug unik, dan tetap setelah terbit", async () => {
    await admin.project.create(projectData);
    await admin.project.create(projectData);
    const [first, second] = await admin.project.listAll();
    expect([first?.slug, second?.slug]).toEqual(["uji-coba", "uji-coba-2"]);
    await admin.project.update({
      id: first!.id,
      data: { ...projectData, title: "Nama Lain" },
    });
    const renamed = await admin.project.byId({ id: first!.id });
    expect([renamed?.title, renamed?.slug]).toEqual(["Nama Lain", "uji-coba"]);
  });

  test("isian yang salah ditolak dengan pesan jelas", async () => {
    const create = (change: object) =>
      admin.project.create({ ...projectData, ...change });
    expect(create({ title: " " })).rejects.toThrow("wajib diisi");
    await expect(create({ contentId: "<p><br></p>" })).rejects.toThrow(
      "wajib diisi sebelum terbit",
    );
    await expect(create({ summaryId: "x".repeat(161) })).rejects.toThrow("160");
    await expect(create({ repoUrl: "http://a.id" })).rejects.toThrow(
      "https://",
    );
    await expect(create({ demoUrl: "javascript:alert(1)" })).rejects.toThrow();
    await expect(
      create({ coverUrl: "https://lain.test/a.jpg" }),
    ).rejects.toThrow();
    await expect(
      create({ startDate: "2026-05", endDate: "2026-04" }),
    ).rejects.toThrow("tidak boleh sebelum");
    await expect(create({ endDate: "2026-04" })).rejects.toThrow(
      "bulan Mulai dulu",
    );
  });

  test("urutan tersimpan", async () => {
    const ids = (await createProjects(3)).map(({ id }) => id).reverse();
    await admin.project.reorder({ ids });
    expect((await visitor.project.list()).map(({ id }) => id)).toEqual(ids);
  });

  test("cache publik dibersihkan setelah perubahan saja (FR-27)", async () => {
    const clear = revalidateTag as unknown as {
      mock: { calls: unknown[] };
      mockClear: () => void;
    };
    clear.mockClear();
    await admin.project.create({ ...projectData, title: "" }).catch(() => 0);
    expect(clear.mock.calls).toHaveLength(0);
    await admin.project.create(projectData);
    expect(clear.mock.calls).toHaveLength(1);
  });
});

test("menghapus kelompok skill ikut menghapus isinya", async () => {
  await admin.skill.createGroup({ nameId: "Grup", nameEn: "" });
  const [group] = await visitor.skill.list();
  await admin.skill.createSkill({ groupId: group!.id, name: "React" });
  expect((await visitor.skill.list())[0]?.skills).toHaveLength(1);
  await admin.skill.deleteGroup({ id: group!.id });
  expect(await visitor.skill.list()).toEqual([]);
});

test("format periode", () => {
  expect(formatPeriod("2026-07", "2026-08")).toBe("Jul – Agu 2026");
  expect(formatPeriod("2025-11", "2026-01", "en")).toBe("Nov 2025 – Jan 2026");
  expect(formatPeriod("2026-07", null)).toBe("Jul 2026 – Sekarang");
  expect(formatPeriod("2026-07", "2026-07")).toBe("Jul 2026");
  expect(formatYears("2025-01", "2025-06")).toBe("2025");
  expect(formatYears("2024-08", null, "en")).toBe("2024 – Present");
});

test("teks Indonesia dan Inggris punya kunci yang sama", () => {
  const keys = (value: object, path = ""): string[] =>
    Object.entries(value).flatMap(([key, item]) =>
      typeof item === "object" && item
        ? keys(item as object, `${path}${key}.`)
        : `${path}${key}`,
    );
  expect(keys(en).sort()).toEqual(keys(id).sort());
});
