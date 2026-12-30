import { Pencil, Plus, Trash2, X } from "lucide-react";

import {
  DragHandle,
  SortableList,
  useSortableItem,
} from "@/components/sortable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Skill, type SkillGroup } from "@/lib/types";

type SkillGroupSectionProps = {
  group: SkillGroup;
  onEditGroup: () => void;
  onAddSkill: () => void;
  onDeleteGroup: () => void;
  onDeleteSkill: (skill: Skill) => void;
  onReorderSkills: (ids: string[]) => void;
};

export function SkillGroupSection({
  group,
  onEditGroup,
  onAddSkill,
  onDeleteGroup,
  onDeleteSkill,
  onReorderSkills,
}: SkillGroupSectionProps) {
  const { rowProps, handleProps } = useSortableItem(group.id);

  return (
    <li {...rowProps} className="bg-surface">
      <div className="bg-surface-tint flex min-h-13 flex-wrap items-center gap-x-1.5 px-4 py-1 md:px-6">
        <DragHandle label={group.nameId} className="-ml-1.5" {...handleProps} />
        <h3 className="text-subheading text-primary-hover font-semibold">
          {group.nameId}
        </h3>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Ubah nama grup ${group.nameId}`}
          onClick={onEditGroup}
        >
          <Pencil aria-hidden="true" className="text-primary size-4.5" />
        </Button>
        {!group.nameEn && <Badge variant="outline">EN belum diisi</Badge>}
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
      {group.skills.length === 0 && (
        <p className="text-muted-foreground px-4 py-4 md:pr-6 md:pl-14">
          Belum ada keahlian.
        </p>
      )}
      <SortableList
        ids={group.skills.map(({ id }) => id)}
        layout="grid"
        onReorder={onReorderSkills}
      >
        <ul className="flex flex-wrap gap-3 px-4 py-4 empty:hidden md:pr-6 md:pl-14">
          {group.skills.map((skill) => (
            <SkillTag
              key={skill.id}
              skill={skill}
              onDelete={() => onDeleteSkill(skill)}
            />
          ))}
        </ul>
      </SortableList>
    </li>
  );
}

function SkillTag({ skill, onDelete }: { skill: Skill; onDelete: () => void }) {
  const { rowProps, handleProps } = useSortableItem(skill.id);

  return (
    <li {...rowProps} className="flex">
      <Badge
        variant="secondary"
        className="max-w-full shrink gap-0 py-0 pr-0 pl-1 whitespace-normal"
      >
        <DragHandle
          label={skill.name}
          className="h-10"
          iconClassName="size-4"
          {...handleProps}
        />
        {skill.name}
        <button
          type="button"
          aria-label={`Hapus ${skill.name}`}
          className="hover:text-destructive flex h-10 w-9 cursor-pointer items-center justify-center"
          onClick={onDelete}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </Badge>
    </li>
  );
}
