import "server-only";

import { createCaller } from "@/server/api/root";
import { cacheContent } from "@/server/cache";
import { db } from "@/server/db";

/** Pemanggil tRPC tanpa sesi untuk halaman publik. */
const caller = createCaller({
  db,
  getSession: async () => null,
  headers: new Headers(),
});

/** Data halaman publik yang disimpan di cache. */
export const publicApi = {
  profile: () => cacheContent("profile", () => caller.profile.get()),
  featuredProjects: () =>
    cacheContent("featured", () => caller.project.featured()),
  projects: () => cacheContent("projects", () => caller.project.list()),
  projectBySlug: (slug: string) =>
    cacheContent(`project:${slug}`, () => caller.project.bySlug({ slug })),
  experiences: () =>
    cacheContent("experiences", () => caller.experience.list()),
  skillGroups: () => cacheContent("skills", () => caller.skill.list()),
  github: () => cacheContent("github", () => caller.github.summary()),
};
