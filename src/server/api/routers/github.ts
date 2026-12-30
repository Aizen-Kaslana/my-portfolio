import { TRPCError } from "@trpc/server";

import { summarizeGithub } from "@/lib/github-stats";
import { type GithubSettings } from "@/lib/types";
import { githubSettingsInput } from "@/lib/validation";
import {
  adminMutation,
  adminProcedure,
  createTRPCRouter,
  publicProcedure,
} from "@/server/api/trpc";
import { type db as database } from "@/server/db";
import { githubCache, githubSettings, SINGLE_ROW_ID } from "@/server/db/schema";
import { env } from "@/env";
import { fetchGithubData, GithubError } from "@/server/github";

type Database = typeof database;

const ONE_HOUR = 60 * 60 * 1000;
const RETRY_DELAY = 60 * 1000;

/** Kegagalan terakhir. Selama semenit GitHub tidak dihubungi lagi, supaya pengunjung tidak menghabiskan kuotanya. */
let lastFailure: { username: string; at: number; problem: string } | null =
  null;

const emptySettings: GithubSettings = {
  username: "",
  includeForks: true,
  excludedRepos: [],
};

const readSettings = async (db: Database): Promise<GithubSettings> =>
  (await db.query.githubSettings.findFirst({ columns: { id: false } })) ??
  emptySettings;

const refreshCache = async (db: Database, username: string) => {
  const payload = await fetchGithubData(username);
  const values = { payload, fetchedAt: new Date() };
  await db
    .insert(githubCache)
    .values({ id: SINGLE_ROW_ID, ...values })
    .onConflictDoUpdate({ target: githubCache.id, set: values });
  lastFailure = null;
  return values;
};

const getMessage = (error: unknown) =>
  error instanceof GithubError
    ? error.message
    : "GitHub tidak bisa dihubungi. Coba lagi nanti.";

/** Data yang lebih tua dari satu jam diambil ulang. Kalau gagal, data terakhir tetap dipakai (FR-08). */
const readCache = async (db: Database) => {
  const [settings, cached] = await Promise.all([
    readSettings(db),
    db.query.githubCache.findFirst(),
  ]);
  const { username } = settings;
  const isFresh =
    cached?.payload.username === username &&
    Date.now() - cached.fetchedAt.getTime() < ONE_HOUR;
  if (isFresh || !username) return { settings, cache: cached, problem: null };
  if (
    lastFailure?.username === username &&
    Date.now() - lastFailure.at < RETRY_DELAY
  )
    return { settings, cache: cached, problem: lastFailure.problem };
  try {
    return {
      settings,
      cache: await refreshCache(db, username),
      problem: null,
    };
  } catch (error) {
    const problem = getMessage(error);
    lastFailure = { username, at: Date.now(), problem };
    console.error("Data GitHub gagal diperbarui:", problem);
    return { settings, cache: cached, problem };
  }
};

const toTRPCError = (error: unknown) =>
  new TRPCError({
    code: error instanceof GithubError ? "BAD_REQUEST" : "BAD_GATEWAY",
    message: getMessage(error),
  });

export const githubRouter = createTRPCRouter({
  /** `null` kalau belum pernah ada data, supaya panelnya tidak ditampilkan (FR-02). */
  summary: publicProcedure.query(async ({ ctx }) => {
    const { settings, cache } = await readCache(ctx.db);
    return cache
      ? summarizeGithub(cache.payload, settings, cache.fetchedAt)
      : null;
  }),

  getSettings: adminProcedure.query(async ({ ctx }) => {
    // Alasan gagal hanya dikirim ke admin.
    const { settings, cache, problem } = await readCache(ctx.db);
    return {
      ...settings,
      repos: cache?.payload.repos.map((repo) => repo.name) ?? [],
      fetchedAt: cache?.fetchedAt ?? null,
      problem,
    };
  }),

  updateSettings: adminMutation
    .input(githubSettingsInput)
    .mutation(async ({ ctx, input }) => {
      const current = await readSettings(ctx.db);
      // Nama pengguna baru diperiksa ke GitHub sebelum disimpan.
      if (current.username !== input.username && env.GITHUB_READ_TOKEN) {
        try {
          await refreshCache(ctx.db, input.username);
        } catch (error) {
          throw toTRPCError(error);
        }
      }
      await ctx.db
        .insert(githubSettings)
        .values({ id: SINGLE_ROW_ID, ...input })
        .onConflictDoUpdate({ target: githubSettings.id, set: input });
    }),

  refresh: adminMutation.mutation(async ({ ctx }) => {
    const { username } = await readSettings(ctx.db);
    try {
      await refreshCache(ctx.db, username);
    } catch (error) {
      throw toTRPCError(error);
    }
  }),
});
