"use client";

import { Info, Plus } from "lucide-react";
import { useState } from "react";

import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { SortableList } from "@/components/sortable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Skill, type SkillGroup } from "@/lib/types";
import { type RouterOutputs } from "@/trpc/react";
import { NameDialog } from "./name-dialog";
import { SkillGroupSection } from "./skill-group-section";
import { useSkillActions } from "./use-skill-actions";

type DeleteTarget = { group: SkillGroup; skill?: Skill };

type SkillManagerProps = { initial: RouterOutputs["skill"]["list"] };

/** Halaman pengelolaan grup dan keahlian. */
export function SkillManager({ initial }: SkillManagerProps) {
  const { groups, ...actions } = useSkillActions(initial);
  /** Status dialog: tertutup, tambah grup (`"new"`), atau ubah grup. */
  const [editingGroup, setEditingGroup] = useState<SkillGroup | "new" | null>(
    null,
  );
  const [addingTo, setAddingTo] = useState<SkillGroup | null>(null);
  const [deleting, setDeleting] = useState<DeleteTarget | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const selected = editingGroup === "new" ? null : editingGroup;

  const askDelete = (target: DeleteTarget) => {
    setDeleting(target);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    if (deleting.skill) actions.deleteSkill(deleting.skill.id);
    else actions.deleteGroup(deleting.group.id);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-subheading font-semibold">Daftar grup</h2>
        <Button onClick={() => setEditingGroup("new")}>
          <Plus aria-hidden="true" />
          Tambah grup
        </Button>
      </div>

      <Card className="mt-5">
        {groups.length === 0 && <EmptyState title="Belum ada grup" />}
        <SortableList
          ids={groups.map(({ id }) => id)}
          onReorder={actions.reorderGroups}
        >
          <ul className="scroll-list divide-y">
            {groups.map((group) => (
              <SkillGroupSection
                key={group.id}
                group={group}
                onEditGroup={() => setEditingGroup(group)}
                onAddSkill={() => setAddingTo(group)}
                onDeleteGroup={() => askDelete({ group })}
                onDeleteSkill={(skill) => askDelete({ group, skill })}
                onReorderSkills={(ids) => actions.reorderSkills(group.id, ids)}
              />
            ))}
          </ul>
        </SortableList>
      </Card>

      <p className="text-small text-muted-foreground mt-5 flex items-center gap-2">
        <Info aria-hidden="true" className="size-4.5 shrink-0" />
        Seret grup atau tag untuk mengubah urutan tampil di portofolio.
      </p>

      <NameDialog
        key={selected?.id ?? "new"}
        open={editingGroup !== null}
        onOpenChange={(open) => !open && setEditingGroup(null)}
        title={selected ? "Ubah grup" : "Tambah grup"}
        label="Nama grup"
        withEnglish
        initial={
          selected
            ? { name: selected.nameId, nameEn: selected.nameEn ?? "" }
            : undefined
        }
        onSubmit={(nameId, nameEn) =>
          actions.saveGroup(selected?.id ?? null, { nameId, nameEn })
        }
      />
      <NameDialog
        open={addingTo !== null}
        onOpenChange={(open) => !open && setAddingTo(null)}
        title="Tambah keahlian"
        label="Nama keahlian"
        onSubmit={(name) => addingTo && actions.addSkill(addingTo.id, name)}
      />
      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={deleting?.skill ? "Hapus keahlian?" : "Hapus grup?"}
        description={
          deleting?.skill
            ? `“${deleting.skill.name}” akan dihapus dari grup ${deleting.group.nameId}.`
            : `Grup “${deleting?.group.nameId}” dan semua keahlian di dalamnya akan dihapus.`
        }
        onConfirm={confirmDelete}
      />
    </>
  );
}
