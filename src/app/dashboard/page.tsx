import { BriefcaseBusiness, Layers } from "lucide-react";

import { ContentSummary } from "@/app/_components/dashboard/overview/content-summary";
import { GithubOverview } from "@/app/_components/dashboard/overview/github-overview";
import { MissingEnglish } from "@/app/_components/dashboard/overview/missing-english";
import { ProjectStats } from "@/app/_components/dashboard/overview/project-stats";
import { RecentProjects } from "@/app/_components/dashboard/overview/recent-projects";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { formatPeriod } from "@/lib/format";
import { isMissingEnglish } from "@/lib/project-rules";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

const RECENT_LIMIT = 3;

export default async function DashboardPage() {
  await requireAdmin();
  const [
    projects,
    skillGroups,
    experiences,
    { username, problem },
    githubSummary,
  ] = await Promise.all([
    api.project.listAll(),
    api.skill.list(),
    api.experience.list(),
    api.github.getSettings(),
    api.github.summary(),
  ]);
  const publishedCount = projects.filter(
    (project) => project.status === "published",
  ).length;
  const recent = [...projects]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, RECENT_LIMIT);
  const skillCount = skillGroups.flatMap((group) => group.skills).length;
  const work = experiences.find((item) => item.type === "work");

  return (
    <>
      <PageHeader title="Dashboard" />
      <div className="space-y-4">
        <GithubOverview
          username={username}
          problem={problem}
          summary={githubSummary}
        />
        <ProjectStats
          published={publishedCount}
          draft={projects.length - publishedCount}
        />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,668fr)_minmax(0,428fr)] lg:gap-6">
          <RecentProjects projects={recent} />
          <MissingEnglish projects={projects.filter(isMissingEnglish)} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          <ContentSummary
            title="Skills"
            href="/dashboard/skills"
            icon={Layers}
            headline={`${skillCount} keahlian · ${skillGroups.length} grup`}
            detail={skillGroups.map((group) => group.nameId).join(" · ")}
          />
          <ContentSummary
            title="Experience"
            href="/dashboard/experience"
            icon={BriefcaseBusiness}
            headline={work?.titleId ?? "Belum ada pengalaman"}
            detail={
              work
                ? `${work.organization} · ${formatPeriod(work.startDate, work.endDate)}`
                : "Tambahkan pengalaman pertama."
            }
          />
        </div>
      </div>
    </>
  );
}
