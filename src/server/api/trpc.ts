/**
 * YOU PROBABLY DON'T NEED TO EDIT THIS FILE, UNLESS:
 * 1. You want to modify request context (see Part 1).
 * 2. You want to create a new middleware or type of procedure (see Part 3).
 *
 * TL;DR - This is where all the tRPC server stuff is created and plugged in. The pieces you will
 * need to use are documented accordingly near the end.
 */

import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

import { auth } from "@/server/better-auth";
import { isAdminEmail } from "@/server/better-auth/admin";
import { clearContentCache } from "@/server/cache";
import { db } from "@/server/db";

/**
 * 1. CONTEXT
 *
 * This section defines the "contexts" that are available in the backend API.
 *
 * These allow you to access things when processing a request, like the database, the session, etc.
 *
 * This helper generates the "internals" for a tRPC context. The API handler and RSC clients each
 * wrap this and provides the required context.
 *
 * @see https://trpc.io/docs/server/context
 */
export const createTRPCContext = ({ headers }: { headers: Headers }) => ({
  db,
  headers,
  /** Baru dibaca saat dibutuhkan, jadi data publik tidak menunggu pemeriksaan sesi. */
  getSession: () => auth.api.getSession({ headers }),
});

/**
 * 2. INITIALIZATION
 *
 * This is where the tRPC API is initialized, connecting the context and transformer. We also parse
 * ZodErrors so that you get typesafety on the frontend if your procedure fails due to validation
 * errors on the backend.
 */
const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    const { cause } = error;
    if (cause instanceof ZodError) {
      const message = cause.issues[0]?.message ?? "Isian tidak valid.";
      return {
        ...shape,
        message,
        data: { ...shape.data, zodError: cause.flatten() },
      };
    }
    // Galat tak terduga bisa memuat isi query, jadi rinciannya hanya dicatat di server.
    const message =
      error.code === "INTERNAL_SERVER_ERROR"
        ? "Terjadi kesalahan di server. Coba lagi."
        : shape.message;
    return { ...shape, message, data: { ...shape.data, zodError: null } };
  },
});

/**
 * Create a server-side caller.
 *
 * @see https://trpc.io/docs/server/server-side-calls
 */
export const createCallerFactory = t.createCallerFactory;

/**
 * 3. ROUTER & PROCEDURE (THE IMPORTANT BIT)
 *
 * These are the pieces you use to build your tRPC API. You should import these a lot in the
 * "/src/server/api/routers" directory.
 */

/**
 * This is how you create new routers and sub-routers in your tRPC API.
 *
 * @see https://trpc.io/docs/router
 */
export const createTRPCRouter = t.router;

/** Prosedur publik. Dipakai untuk membaca isi yang memang boleh dilihat siapa saja. */
export const publicProcedure = t.procedure;

/** Memeriksa sesi dan email admin pada setiap permintaan (PRD bagian 10). */
export const adminProcedure = t.procedure.use(async ({ ctx, next }) => {
  const user = (await ctx.getSession())?.user;
  if (!user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Sesi sudah berakhir. Masuk lagi untuk melanjutkan.",
    });
  }
  if (!isAdminEmail(user.email)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Akun ini tidak terdaftar sebagai admin.",
    });
  }
  return next();
});

/** Untuk semua prosedur tulis: setelah berhasil, cache halaman publik dibersihkan. */
export const adminMutation = adminProcedure.use(async ({ next }) => {
  const result = await next();
  if (result.ok) clearContentCache();
  return result;
});
