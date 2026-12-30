import { type Metadata } from "next";
import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { BackgroundSection } from "@/app/_components/landing/background-section";
import { ContactSection } from "@/app/_components/landing/contact-section";
import { ExperienceSection } from "@/app/_components/landing/experience-section";
import { FeaturedProjects } from "@/app/_components/landing/featured-projects";
import { GithubPanel } from "@/app/_components/landing/github-panel";
import { Hero } from "@/app/_components/landing/hero";
import { PlanetDecoration } from "@/app/_components/landing/planet-decoration";
import { SkillsSection } from "@/app/_components/landing/skills-section";
import { localize } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { type ExperienceType } from "@/lib/types";
import { publicApi } from "@/trpc/public";

type HomePageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const profile = await publicApi.profile();
  const headline = localize(locale, profile.headlineId, profile.headlineEn);

  return pageMetadata({
    locale,
    path: "/",
    title: { absolute: [profile.name, headline].filter(Boolean).join(" | ") },
    description: localize(locale, profile.summaryId, profile.summaryEn),
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [profile, github, projects, experiences, skillGroups] =
    await Promise.all([
      publicApi.profile(),
      publicApi.github(),
      publicApi.featuredProjects(),
      publicApi.experiences(),
      publicApi.skillGroups(),
    ]);
  const experiencesOf = (type: ExperienceType) =>
    experiences.filter((item) => item.type === type);

  return (
    <>
      <Hero profile={profile} />
      <div className="relative isolate overflow-x-clip">
        <PlanetDecoration className="absolute inset-y-0 left-1/2 -z-10 hidden h-full w-[max(146%,112rem)] max-w-none -translate-x-1/2 lg:block" />
        {github && <GithubPanel summary={github} />}
        <FeaturedProjects projects={projects} />
        <ExperienceSection items={experiencesOf("work")} />
      </div>
      <BackgroundSection
        education={experiencesOf("education")}
        organizations={experiencesOf("organization")}
      />
      <SkillsSection groups={skillGroups} />
      <ContactSection profile={profile} />
    </>
  );
}
