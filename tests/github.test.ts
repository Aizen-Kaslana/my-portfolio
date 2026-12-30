import { beforeEach, expect, setSystemTime, test } from "bun:test";

import { ADMIN, callAs, mockFetch, resetDatabase } from "./helpers";

const admin = callAs(ADMIN);
const visitor = callAs(null);
const HOUR = 60 * 60 * 1000;

const repo = (name: string, day: number, isFork = false) => ({
  name,
  url: `https://github.com/a/${name}`,
  isFork,
  pushedAt: `2026-12-${String(day).padStart(2, "0")}T00:00:00Z`,
  primaryLanguage: { name: "TypeScript" },
  languages: {
    edges: ["TypeScript", "PHP", "Rust", "Go", "CSS", "HTML", "Vue"].map(
      (language, index) => ({ size: 100 - index, node: { name: language } }),
    ),
  },
});

const answer = (contributions: number) =>
  Response.json({
    data: {
      user: {
        contributionsCollection: {
          contributionCalendar: { totalContributions: contributions },
        },
        repositories: {
          nodes: [1, 2, 3, 4, 5].map((n) => repo(`repo-${n}`, n, n === 5)),
          pageInfo: { hasNextPage: false, endCursor: null },
        },
      },
    },
  });

const settings = { username: "tes", includeForks: true, excludedRepos: [] };
let time = Date.parse("2026-12-30T00:00:00Z");
const wait = (ms: number) => setSystemTime(new Date((time += ms)));

beforeEach(async () => {
  await resetDatabase();
  wait(10 * HOUR);
  mockFetch(() => answer(100));
  await admin.github.updateSettings(settings);
});

test("5 bahasa teratas, sisanya digabung, jumlahnya 100 (FR-05 sampai FR-07)", async () => {
  const summary = await visitor.github.summary();
  expect(summary?.publicRepos).toBe(5);
  expect(summary?.contributions).toBe(100);
  expect(summary?.languages).toHaveLength(6);
  expect(summary?.languages.at(-1)?.name).toBeNull();
  expect(summary?.languages.reduce((sum, l) => sum + l.percent, 0)).toBe(100);
  expect(summary?.recentRepos.map(({ name }) => name)).toEqual([
    "repo-5",
    "repo-4",
    "repo-3",
    "repo-2",
  ]);
});

test("fork dan repo yang dikecualikan tidak dihitung (FR-09)", async () => {
  await admin.github.updateSettings({
    ...settings,
    includeForks: false,
    excludedRepos: ["repo-1"],
  });
  const summary = await visitor.github.summary();
  expect(summary?.publicRepos).toBe(3);
});

test("diambil ulang paling cepat sekali per jam (FR-08)", async () => {
  const fetchMock = mockFetch(() => answer(200));
  wait(HOUR - 1000);
  expect((await visitor.github.summary())?.contributions).toBe(100);
  expect(fetchMock).toHaveBeenCalledTimes(0);
  wait(2000);
  expect((await visitor.github.summary())?.contributions).toBe(200);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("saat GitHub mati, data lama tetap tampil dan tidak dibanjiri (FR-08)", async () => {
  const fetchMock = mockFetch(() => new Response("", { status: 500 }));
  wait(2 * HOUR);
  for (let i = 0; i < 5; i++)
    expect((await visitor.github.summary())?.contributions).toBe(100);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect((await admin.github.getSettings()).problem).toContain("bermasalah");

  mockFetch(() => answer(300));
  wait(61_000);
  expect((await visitor.github.summary())?.contributions).toBe(300);
});
