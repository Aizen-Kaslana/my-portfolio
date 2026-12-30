/** Konfigurasi utama tRPC: context, middleware, dan prosedur. */

import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

import { auth } from "@/server/better-auth";
import { isAdminEmail } from "@/server/better-auth/admin";
import { clearContentCache } from "@/server/cache";
import { db } from "@/server/db";

/** Membuat context untuk setiap permintaan. */
export const createTRPCContext = ({ headers }: { headers: Headers }) => ({
  db,
  headers,
  /** Membaca sesi hanya saat dibutuhkan. */
  getSession: () => auth.api.getSession({ headers }),
});

/** Inisialisasi tRPC beserta format galatnya. */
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
    // Menyembunyikan rincian galat server dari browser.
    const message =
      error.code === "INTERNAL_SERVER_ERROR"
        ? "Terjadi kesalahan di server. Coba lagi."
        : shape.message;
    return { ...shape, message, data: { ...shape.data, zodError: null } };
  },
});

/** Membuat pemanggil tRPC untuk server. */
export const createCallerFactory = t.createCallerFactory;

/** Membuat router tRPC. */
export const createTRPCRouter = t.router;

/** Prosedur yang dapat diakses tanpa login. */
export const publicProcedure = t.procedure;

/** Prosedur khusus admin, diperiksa pada setiap permintaan. */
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

/** Prosedur tulis yang membersihkan cache setelah berhasil. */
export const adminMutation = adminProcedure.use(async ({ next }) => {
  const result = await next();
  if (result.ok) clearContentCache();
  return result;
});
