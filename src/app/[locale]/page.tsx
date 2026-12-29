import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { BackgroundSection } from "@/app/_components/landing/background-section";
import { ContactSection } from "@/app/_components/landing/contact-section";
import { ExperienceSection } from "@/app/_components/landing/experience-section";
import { FeaturedProjects } from "@/app/_components/landing/featured-projects";
import { GithubPanel } from "@/app/_components/landing/github-panel";
import { Hero } from "@/app/_components/landing/hero";
import { SkillsSection } from "@/app/_components/landing/skills-section";
import { getLandingProjects } from "@/lib/project-rules";
import {
  experiences,
  githubSummary,
  profile,
  projects,
  skillGroups,
} from "@/lib/sample-data";
import { type ExperienceType } from "@/lib/types";

const experiencesOf = (type: ExperienceType) =>
  experiences.filter((item) => item.type === type);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero profile={profile} />
      <GithubPanel summary={githubSummary} />
      <FeaturedProjects projects={getLandingProjects(projects)} />
      <ExperienceSection items={experiencesOf("work")} />
      <BackgroundSection
        education={experiencesOf("education")}
        organizations={experiencesOf("organization")}
      />
      <SkillsSection groups={skillGroups} />
      <ContactSection profile={profile} />
    </>
  );
}
