import { beforeAll, describe, expect, test } from "bun:test";
import { NextRequest } from "next/server";

import { GET, POST } from "@/app/api/trpc/[trpc]/route";
import { MAX_BATCH_SIZE } from "@/lib/limits";
import { appRouter } from "@/server/api/root";
import { auth } from "@/server/better-auth";
import { isAdminEmail } from "@/server/better-auth/admin";
import { ADMIN, resetDatabase, signIn, STRANGER } from "./helpers";

/** Prosedur baru otomatis dianggap khusus admin, kecuali ditambahkan di sini. */
const PUBLIC = [
  "profile.get",
  "project.featured",
  "project.list",
  "project.bySlug",
  "experience.list",
  "skill.list",
  "github.summary",
];

const procedures = Object.entries(
  appRouter._def.procedures as unknown as Record<
    string,
    { _def: { type: "query" | "mutation" } }
  >,
).map(([path, { _def }]) => ({ path, type: _def.type }));
const restricted = procedures.filter(({ path }) => !PUBLIC.includes(path));

const call = (path: string, type: string, headers = new Headers()) => {
  const url = `http://localhost:3000/api/trpc/${path}`;
  if (type === "query") return GET(new NextRequest(url, { headers }));
  headers.set("content-type", "application/json");
  return POST(new NextRequest(url, { method: "POST", headers, body: "{}" }));
};

beforeAll(resetDatabase);

describe("adminProcedure", () => {
  test("semua prosedur tulis khusus admin", () => {
    const publicMutations = procedures.filter(
      ({ path, type }) => type === "mutation" && PUBLIC.includes(path),
    );
    expect(publicMutations).toEqual([]);
    expect(restricted.length).toBeGreaterThan(15);
  });

  test.each(restricted)("$path menolak tanpa sesi", async ({ path, type }) => {
    expect((await call(path, type)).status).toBe(401);
  });

  test("semua menolak akun di luar daftar admin", async () => {
    for (const { path, type } of restricted) {
      const headers = await signInOnce();
      expect((await call(path, type, headers)).status).toBe(403);
    }
  });

  test("admin bisa membaca, cookie palsu ditolak", async () => {
    const headers = await signIn(ADMIN);
    expect((await call("project.listAll", "query", headers)).status).toBe(200);
    const fake = new Headers({
      cookie: `${headers.get("cookie")!.slice(0, -8)}AAAAAAAA`,
    });
    expect((await call("project.listAll", "query", fake)).status).toBe(401);
  });
});

let stranger: Headers | undefined;
const signInOnce = async () =>
  new Headers((stranger ??= await signIn(STRANGER)));

describe("daftar admin", () => {
  test("huruf besar dan spasi diabaikan", () => {
    expect(isAdminEmail(" ADMIN@contoh.test ")).toBe(true);
    expect(isAdminEmail("kedua@contoh.test")).toBe(true);
    expect(isAdminEmail(STRANGER)).toBe(false);
    expect(isAdminEmail("")).toBe(false);
  });

  test("akun lain dan email yang belum terverifikasi tidak bisa dibuat", async () => {
    const { internalAdapter } = await auth.$context;
    const create = (email: string, emailVerified: boolean) =>
      internalAdapter.createOAuthUser(
        { name: "x", email, emailVerified },
        { providerId: "google", accountId: email },
      );

    await expect(create("baru@contoh.test", true)).rejects.toThrow();
    await expect(create("kedua@contoh.test", false)).rejects.toThrow();
    expect((await create("kedua@contoh.test", true)).user.email).toBe(
      "kedua@contoh.test",
    );
  });

  test("email dan password dimatikan", () => {
    expect(auth.options.emailAndPassword.enabled).toBe(false);
  });
});

test("batch yang terlalu besar ditolak", async () => {
  const batch = (size: number) => {
    const paths = Array.from({ length: size }, () => "skill.list").join(",");
    return call(`${paths}?batch=1&input={}`, "query");
  };
  expect((await batch(MAX_BATCH_SIZE)).status).toBe(200);
  expect((await batch(MAX_BATCH_SIZE + 1)).status).toBe(400);
});
