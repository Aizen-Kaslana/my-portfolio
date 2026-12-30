import { experienceRouter } from "@/server/api/routers/experience";
import { githubRouter } from "@/server/api/routers/github";
import { profileRouter } from "@/server/api/routers/profile";
import { projectRouter } from "@/server/api/routers/project";
import { skillRouter } from "@/server/api/routers/skill";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

/** Router utama. Router baru di `routers/` didaftarkan di sini. */
export const appRouter = createTRPCRouter({
  profile: profileRouter,
  project: projectRouter,
  experience: experienceRouter,
  skill: skillRouter,
  github: githubRouter,
});

export type AppRouter = typeof appRouter;

/** Memanggil tRPC langsung dari server. */
export const createCaller = createCallerFactory(appRouter);
