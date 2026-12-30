import { TRPCError } from "@trpc/server";
import { and, asc, count, eq, like, max, ne, or } from "drizzle-orm";
import { z } from "zod";

import { getLandingProjects, MAX_FEATURED, toSlug } from "@/lib/project-rules";
import { isEmptyHtml, sanitizeContent } from "@/lib/sanitize";
import { idInput, projectInput, reorderInput } from "@/lib/validation";
import { saveOrder } from "@/server/api/reorder";
import {
  adminMutation,
  adminProcedure,
  createTRPCRouter,
  publicProcedure,
} from "@/server/api/trpc";
import { type db as database } from "@/server/db";
import { project } from "@/server/db/schema";

type Database = typeof database;

const findPublished = (db: Database) =>
  db.query.project.findMany({
    where: eq(project.status, "published"),
    orderBy: asc(project.sortOrder),
  });

const notFound = () =>
  new TRPCError({ code: "NOT_FOUND", message: "Project tidak ditemukan." });

/** Menyaring HTML, lalu memastikan project terbit punya isi Indonesia yang lengkap (FR-19). */
const prepare = (input: z.output<typeof projectInput>) => {
  const contentId = sanitizeContent(input.contentId);
  const contentEn = sanitizeContent(input.contentEn ?? "");
  const values = {
    ...input,
    contentId: isEmptyHtml(contentId) ? "" : contentId,
    contentEn: isEmptyHtml(contentEn) ? null : contentEn,
  };
  const required = {
    Ringkasan: values.summaryId,
    Peran: values.roleId,
    "Deskripsi project": values.contentId,
  };
  const missing = Object.entries(required).find(([, value]) => !value)?.[0];
  if (values.status === "published" && missing) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `${missing} bahasa Indonesia wajib diisi sebelum terbit.`,
    });
  }
  return values;
};

/** `zenith`, lalu `zenith-2` kalau sudah dipakai project lain. */
const createSlug = async (db: Database, title: string, ownId = "") => {
  const base = toSlug(title);
  const rows = await db
    .select({ slug: project.slug })
    .from(project)
    .where(
      and(
        or(eq(project.slug, base), like(project.slug, `${base}-%`)),
        ne(project.id, ownId),
      ),
    );
  const used = new Set(rows.map(({ slug }) => slug));
  let slug = base;
  for (let number = 2; used.has(slug); number++) slug = `${base}-${number}`;
  return slug;
};

export const projectRouter = createTRPCRouter({
  featured: publicProcedure.query(async ({ ctx }) =>
    getLandingProjects(await findPublished(ctx.db)),
  ),

  list: publicProcedure.query(({ ctx }) => findPublished(ctx.db)),

  bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(
    async ({ ctx, input }) =>
      (await ctx.db.query.project.findFirst({
        where: and(
          eq(project.slug, input.slug),
          eq(project.status, "published"),
        ),
      })) ?? null,
  ),

  listAll: adminProcedure.query(({ ctx }) =>
    ctx.db.query.project.findMany({ orderBy: asc(project.sortOrder) }),
  ),

  byId: adminProcedure.input(idInput).query(
    async ({ ctx, input }) =>
      (await ctx.db.query.project.findFirst({
        where: eq(project.id, input.id),
      })) ?? null,
  ),

  create: adminMutation.input(projectInput).mutation(async ({ ctx, input }) => {
    const values = prepare(input);
    const [[last], slug] = await Promise.all([
      ctx.db.select({ order: max(project.sortOrder) }).from(project),
      createSlug(ctx.db, values.title),
    ]);
    await ctx.db.insert(project).values({
      ...values,
      slug,
      sortOrder: (last?.order ?? 0) + 1,
    });
  }),

  update: adminMutation
    .input(z.object({ id: z.string(), data: projectInput }))
    .mutation(async ({ ctx, input }) => {
      const values = prepare(input.data);
      const [current, newSlug] = await Promise.all([
        ctx.db.query.project.findFirst({ where: eq(project.id, input.id) }),
        createSlug(ctx.db, values.title, input.id),
      ]);
      if (!current) throw notFound();
      // Alamat project yang sudah terbit tidak berubah, supaya link yang dibagikan tetap jalan.
      const slug = current.status === "published" ? current.slug : newSlug;
      await ctx.db
        .update(project)
        .set({ ...values, slug, updatedAt: new Date() })
        .where(eq(project.id, input.id));
    }),

  delete: adminMutation
    .input(idInput)
    .mutation(({ ctx, input }) =>
      ctx.db.delete(project).where(eq(project.id, input.id)),
    ),

  setFeatured: adminMutation
    .input(idInput.extend({ isFeatured: z.boolean() }))
    .mutation(({ ctx, input }) =>
      ctx.db.transaction(async (tx) => {
        const [others] = await tx
          .select({ total: count() })
          .from(project)
          .where(and(eq(project.isFeatured, true), ne(project.id, input.id)));
        if (input.isFeatured && (others?.total ?? 0) >= MAX_FEATURED) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `Maksimal ${MAX_FEATURED} project di landing. Matikan salah satu dulu.`,
          });
        }
        await tx
          .update(project)
          .set({ isFeatured: input.isFeatured })
          .where(eq(project.id, input.id));
      }),
    ),

  reorder: adminMutation
    .input(reorderInput)
    .mutation(({ ctx, input }) => saveOrder(ctx.db, project, input.ids)),
});
