import { asc, eq, max } from "drizzle-orm";
import { z } from "zod";

import { experienceInput, idInput, reorderInput } from "@/lib/validation";
import { saveOrder } from "@/server/api/reorder";
import {
  adminMutation,
  createTRPCRouter,
  publicProcedure,
} from "@/server/api/trpc";
import { experience } from "@/server/db/schema";

export const experienceRouter = createTRPCRouter({
  list: publicProcedure.query(({ ctx }) =>
    ctx.db.query.experience.findMany({ orderBy: asc(experience.sortOrder) }),
  ),

  create: adminMutation
    .input(experienceInput)
    .mutation(async ({ ctx, input }) => {
      const [last] = await ctx.db
        .select({ order: max(experience.sortOrder) })
        .from(experience);
      await ctx.db
        .insert(experience)
        .values({ ...input, sortOrder: (last?.order ?? 0) + 1 });
    }),

  update: adminMutation
    .input(z.object({ id: z.string(), data: experienceInput }))
    .mutation(({ ctx, input }) =>
      ctx.db
        .update(experience)
        .set({ ...input.data, updatedAt: new Date() })
        .where(eq(experience.id, input.id)),
    ),

  delete: adminMutation
    .input(idInput)
    .mutation(({ ctx, input }) =>
      ctx.db.delete(experience).where(eq(experience.id, input.id)),
    ),

  reorder: adminMutation
    .input(reorderInput)
    .mutation(({ ctx, input }) => saveOrder(ctx.db, experience, input.ids)),
});
