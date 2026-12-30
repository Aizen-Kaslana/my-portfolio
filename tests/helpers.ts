import { mock } from "bun:test";
import {
  generateSQLiteDrizzleJson,
  generateSQLiteMigration,
} from "drizzle-kit/api";
import { createHmac } from "node:crypto";

import { createCaller } from "@/server/api/root";
import { client, db } from "@/server/db";
import * as schema from "@/server/db/schema";

export const ADMIN = "admin@contoh.test";
export const STRANGER = "orang@contoh.test";

/** Membuat ulang semua tabel di database tes yang kosong. */
export const resetDatabase = async () => {
  const { rows } = await client.execute(
    "select name from sqlite_master where type = 'table' and name not like 'sqlite_%'",
  );
  await client.execute("pragma foreign_keys = off");
  for (const { name } of rows) {
    await client.execute(`drop table \`${String(name)}\``);
  }
  const statements = await generateSQLiteMigration(
    await generateSQLiteDrizzleJson({}),
    await generateSQLiteDrizzleJson(schema),
  );
  for (const statement of statements) await client.execute(statement);
};

/** Header dengan cookie sesi yang sah untuk `email`. */
export const signIn = async (email: string) => {
  const id = crypto.randomUUID();
  const token = crypto.randomUUID();
  await db.insert(schema.user).values({ id, email, name: email });
  await db.insert(schema.session).values({
    userId: id,
    token,
    expiresAt: new Date(Date.now() + 60_000),
  });
  const signature = createHmac("sha256", process.env.BETTER_AUTH_SECRET!)
    .update(token)
    .digest("base64");
  return new Headers({
    cookie: `better-auth.session_token=${encodeURIComponent(`${token}.${signature}`)}`,
  });
};

type Context = Exclude<Parameters<typeof createCaller>[0], () => unknown>;
type Session = Awaited<ReturnType<Context["getSession"]>>;

/** Pemanggil tRPC dengan sesi `email`, atau tanpa sesi. */
export const callAs = (email: string | null) =>
  createCaller({
    db,
    headers: new Headers(),
    getSession: async () => (email ? { user: { email } } : null) as Session,
  });

export const mockFetch = (
  handler: (url: string, init?: RequestInit) => Response | Promise<Response>,
) => {
  const fetchMock = mock(
    async (input: string | URL | Request, init?: RequestInit) =>
      handler(input instanceof Request ? input.url : String(input), init),
  );
  globalThis.fetch = Object.assign(fetchMock, { preconnect: () => undefined });
  return fetchMock;
};

/** Isian project yang lengkap dan siap terbit. */
export const projectData = {
  title: "Uji Coba",
  summaryId: "Ringkasan",
  summaryEn: "",
  roleId: "Peran",
  roleEn: null,
  contentId: "<p>Isi</p>",
  contentEn: "",
  coverUrl: null,
  techStack: ["React"],
  repoUrl: "",
  demoUrl: "",
  startDate: null,
  endDate: null,
  status: "published" as const,
};
