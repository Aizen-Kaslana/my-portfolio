import { profileInput } from "@/lib/validation";
import {
  adminMutation,
  createTRPCRouter,
  publicProcedure,
} from "@/server/api/trpc";
import { profile, SINGLE_ROW_ID } from "@/server/db/schema";

export const profileRouter = createTRPCRouter({
  get: publicProcedure.query(async ({ ctx }) => {
    const row = await ctx.db.query.profile.findFirst();
    if (!row) throw new Error("Profil kosong. Jalankan `bun run db:seed`.");
    return row;
  }),

  update: adminMutation.input(profileInput).mutation(({ ctx, input }) =>
    ctx.db
      .insert(profile)
      .values({ id: SINGLE_ROW_ID, ...input })
      .onConflictDoUpdate({ target: profile.id, set: input }),
  ),
});
