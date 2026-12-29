import { GripVertical, Plus, Trash2, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Skill, type SkillGroup } from "@/lib/types";

type SkillGroupSectionProps = {
  group: SkillGroup;
  onAddSkill: () => void;
  onDeleteGroup: () => void;
  onDeleteSkill: (skill: Skill) => void;
};

export function SkillGroupSection({
  group,
  onAddSkill,
  onDeleteGroup,
  onDeleteSkill,
}: SkillGroupSectionProps) {
  return (
    <section>
      <div className="bg-surface-tint flex min-h-13 flex-wrap items-center gap-x-3 px-4 py-1 md:px-6">
        <GripVertical
          aria-hidden="true"
          className="text-muted-foreground size-5 shrink-0"
        />
        <h3 className="text-subheading text-primary-hover mr-auto font-semibold">
          {group.nameId}
        </h3>
        <div className="ml-auto flex items-center gap-1 md:gap-3">
          <Button variant="link" onClick={onAddSkill}>
            <Plus aria-hidden="true" className="size-5" />
            Tambah keahlian
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Hapus grup ${group.nameId}`}
            onClick={onDeleteGroup}
          >
            <Trash2 aria-hidden="true" className="text-destructive size-4.5" />
          </Button>
        </div>
      </div>
      <ul className="flex flex-wrap gap-3 px-4 py-4 md:pr-6 md:pl-14">
        {group.skills.length === 0 && (
          <li className="text-muted-foreground">Belum ada keahlian.</li>
        )}
        {group.skills.map((skill) => (
          <li key={skill.id} className="flex">
            <Badge variant="secondary" className="gap-2 py-0 pr-0 pl-3">
              <GripVertical
                aria-hidden="true"
                className="text-muted-foreground size-4!"
              />
              {skill.name}
              <button
                type="button"
                aria-label={`Hapus ${skill.name}`}
                className="hover:text-destructive flex h-10 w-9 cursor-pointer items-center justify-center"
                onClick={() => onDeleteSkill(skill)}
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
