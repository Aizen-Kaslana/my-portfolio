import { asc, eq, max } from "drizzle-orm";
import { z } from "zod";

import {
  idInput,
  reorderInput,
  skillGroupInput,
  skillInput,
} from "@/lib/validation";
import { saveOrder } from "@/server/api/reorder";
import {
  adminMutation,
  createTRPCRouter,
  publicProcedure,
} from "@/server/api/trpc";
import { skill, skillGroup } from "@/server/db/schema";

export const skillRouter = createTRPCRouter({
  list: publicProcedure.query(({ ctx }) =>
    ctx.db.query.skillGroup.findMany({
      orderBy: asc(skillGroup.sortOrder),
      with: { skills: { orderBy: asc(skill.sortOrder) } },
    }),
  ),

  createGroup: adminMutation
    .input(skillGroupInput)
    .mutation(async ({ ctx, input }) => {
      const [last] = await ctx.db
        .select({ order: max(skillGroup.sortOrder) })
        .from(skillGroup);
      await ctx.db
        .insert(skillGroup)
        .values({ ...input, sortOrder: (last?.order ?? 0) + 1 });
    }),

  updateGroup: adminMutation
    .input(z.object({ id: z.string(), data: skillGroupInput }))
    .mutation(({ ctx, input }) =>
      ctx.db
        .update(skillGroup)
        .set({ ...input.data, updatedAt: new Date() })
        .where(eq(skillGroup.id, input.id)),
    ),

  // Isi grup dihapus lebih dulu, karena SQLite tidak selalu menjalankan `on delete cascade`.
  deleteGroup: adminMutation.input(idInput).mutation(({ ctx, input }) =>
    ctx.db.transaction(async (tx) => {
      await tx.delete(skill).where(eq(skill.groupId, input.id));
      await tx.delete(skillGroup).where(eq(skillGroup.id, input.id));
    }),
  ),

  reorderGroups: adminMutation
    .input(reorderInput)
    .mutation(({ ctx, input }) => saveOrder(ctx.db, skillGroup, input.ids)),

  createSkill: adminMutation
    .input(skillInput)
    .mutation(async ({ ctx, input }) => {
      const [last] = await ctx.db
        .select({ order: max(skill.sortOrder) })
        .from(skill)
        .where(eq(skill.groupId, input.groupId));
      await ctx.db
        .insert(skill)
        .values({ ...input, sortOrder: (last?.order ?? 0) + 1 });
    }),

  deleteSkill: adminMutation
    .input(idInput)
    .mutation(({ ctx, input }) =>
      ctx.db.delete(skill).where(eq(skill.id, input.id)),
    ),

  reorderSkills: adminMutation
    .input(reorderInput)
    .mutation(({ ctx, input }) => saveOrder(ctx.db, skill, input.ids)),
});
