import { type MetadataRoute } from "next";

import { env } from "@/env";
import { languagePaths } from "@/lib/seo";
import { publicApi } from "@/trpc/public";

/** Dibuat saat diminta agar build tidak memerlukan database. */
export const dynamic = "force-dynamic";

const absolute = (path: string) => new URL(path, env.NEXT_PUBLIC_APP_URL).href;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await publicApi.projects();
  const pages = [
    { path: "/" },
    { path: "/projects" },
    ...projects.map(({ slug, updatedAt }) => ({
      path: `/projects/${slug}`,
      lastModified: updatedAt,
    })),
  ];

  return pages.flatMap(({ path, ...page }) => {
    const { id, en } = languagePaths(path);
    const languages = { id: absolute(id), en: absolute(en) };
    return Object.values(languages).map((url) => ({
      url,
      ...page,
      alternates: { languages },
    }));
  });
}
