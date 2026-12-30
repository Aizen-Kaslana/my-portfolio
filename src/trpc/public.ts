import "server-only";

import { createCaller } from "@/server/api/root";
import { cacheContent } from "@/server/cache";
import { db } from "@/server/db";

/** Tanpa sesi dan tanpa header, supaya halaman publik bisa disimpan sebagai halaman statis. */
const caller = createCaller({
  db,
  getSession: async () => null,
  headers: new Headers(),
});

/** Data halaman publik lewat tRPC, disimpan di cache sampai ada perubahan dari dashboard. */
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
