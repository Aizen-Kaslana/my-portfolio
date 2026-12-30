import { useLocale } from "next-intl";

import { Logo } from "@/components/logo";
import { SectionHeading } from "@/components/section-heading";
import { TechTagList } from "@/components/tech-tag";
import { localize } from "@/lib/format";
import { type SkillGroup } from "@/lib/types";

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  const locale = useLocale();
  const filledGroups = groups.filter((group) => group.skills.length > 0);
  if (filledGroups.length === 0) return null;

  return (
    <section id="skills" className="relative overflow-hidden py-16">
      <div className="container-page relative">
        <Logo className="text-mist-1 animate-float absolute top-24 -right-6 hidden size-48 [--float-distance:1.5rem] [animation-duration:3s] motion-reduce:animate-none lg:block" />
        <SectionHeading>Skills</SectionHeading>
        <ul className="relative mt-8 border-t">
          {filledGroups.map((group) => (
            <li
              key={group.id}
              className="grid gap-x-6 gap-y-3 border-b py-5 md:grid-cols-[1fr_2fr] md:items-center"
            >
              <h3 className="text-subheading font-semibold">
                {localize(locale, group.nameId, group.nameEn)}
              </h3>
              <TechTagList names={group.skills.map((skill) => skill.name)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
