"use client";

import { Info, Plus } from "lucide-react";
import { useState } from "react";

import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type SkillGroup } from "@/lib/types";
import { NameDialog } from "./name-dialog";
import { SkillGroupSection } from "./skill-group-section";

type Target = { group: SkillGroup; skill?: { id: string; name: string } };

/** Kelompok skill dan isinya. Perubahan hanya di layar sampai tahap 3. */
export function SkillManager({ initial }: { initial: SkillGroup[] }) {
  const [groups, setGroups] = useState(initial);
  const [addingGroup, setAddingGroup] = useState(false);
  const [addingTo, setAddingTo] = useState<SkillGroup | null>(null);
  const [deleting, setDeleting] = useState<Target | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const askDelete = (target: Target) => {
    setDeleting(target);
    setConfirmOpen(true);
  };

  const addGroup = (nameId: string, nameEn: string) =>
    setGroups([
      ...groups,
      {
        id: crypto.randomUUID(),
        nameId,
        nameEn: nameEn || null,
        sortOrder: groups.length + 1,
        skills: [],
      },
    ]);

  const addSkill = (name: string) =>
    setGroups(
      groups.map((group) =>
        group.id === addingTo?.id
          ? {
              ...group,
              skills: [
                ...group.skills,
                {
                  id: crypto.randomUUID(),
                  name,
                  sortOrder: group.skills.length + 1,
                },
              ],
            }
          : group,
      ),
    );

  const confirmDelete = () => {
    if (!deleting) return;
    const { group: target, skill } = deleting;
    setGroups(
      skill
        ? groups.map((group) =>
            group.id === target.id
              ? {
                  ...group,
                  skills: group.skills.filter(({ id }) => id !== skill.id),
                }
              : group,
          )
        : groups.filter(({ id }) => id !== target.id),
    );
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-subheading font-semibold">Daftar grup</h2>
        <Button onClick={() => setAddingGroup(true)}>
          <Plus aria-hidden="true" />
          Tambah grup
        </Button>
      </div>

      <Card className="mt-5 divide-y">
        {groups.length === 0 && <EmptyState title="Belum ada grup" />}
        {groups.map((group) => (
          <SkillGroupSection
            key={group.id}
            group={group}
            onAddSkill={() => setAddingTo(group)}
            onDeleteGroup={() => askDelete({ group })}
            onDeleteSkill={(skill) => askDelete({ group, skill })}
          />
        ))}
      </Card>

      <p className="text-small text-muted-foreground mt-5 flex items-center gap-2">
        <Info aria-hidden="true" className="size-4.5 shrink-0" />
        Seret grup atau tag untuk mengubah urutan tampil di portofolio.
      </p>

      <NameDialog
        open={addingGroup}
        onOpenChange={setAddingGroup}
        title="Tambah grup"
        label="Nama grup"
        withEnglish
        onSubmit={addGroup}
      />
      <NameDialog
        open={addingTo !== null}
        onOpenChange={(open) => !open && setAddingTo(null)}
        title="Tambah keahlian"
        label="Nama keahlian"
        onSubmit={addSkill}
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
