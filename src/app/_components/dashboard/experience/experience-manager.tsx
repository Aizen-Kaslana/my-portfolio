"use client";

import { GripVertical, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { useUnsavedGuard } from "@/hooks/use-unsaved-guard";
import { applyOptimistic, sortByIds } from "@/lib/optimistic";
import { type Experience, type ExperienceType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { api, type RouterOutputs } from "@/trpc/react";
import { ExperienceForm } from "./experience-form";
import { ExperienceTabs } from "./experience-tabs";

/** Status form: tertutup (`null`), tambah (`"new"`), atau ubah. */
type Editing = Experience | "new" | null;

type ExperienceManagerProps = { initial: RouterOutputs["experience"]["list"] };

export function ExperienceManager({ initial }: ExperienceManagerProps) {
  const query = api.useUtils().experience.list;
  const { data: items } = api.experience.list.useQuery(undefined, {
    initialData: initial,
  });
  const reorder = api.experience.reorder.useMutation();
  const remove = api.experience.delete.useMutation();

  const [type, setType] = useState<ExperienceType>("work");
  const [editing, setEditing] = useState<Editing>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { guard, dialog } = useUnsavedGuard(isDirty);
  const selected = editing === "new" ? null : editing;
  const formRef = useRef<HTMLDivElement>(null);

  // Menggulir ke form pada layar kecil.
  useEffect(() => {
    if (editing && window.matchMedia("(width < 64rem)").matches)
      formRef.current?.scrollIntoView();
  }, [editing]);

  const openForm = (next: Editing) => {
    setIsDirty(false);
    setEditing(next);
  };

  const changeType = (next: ExperienceType) =>
    guard(() => {
      setType(next);
      openForm(null);
    });

  const saveOrder = (ids: string[]) => {
    const others = items.filter(({ id }) => !ids.includes(id));
    const sorted = sortByIds(
      items.filter(({ id }) => ids.includes(id)),
      ids,
    );
    void applyOptimistic(
      query,
      [...sorted, ...others],
      () => reorder.mutateAsync({ ids }),
      "Urutan pengalaman disimpan.",
    );
  };

  const confirmDelete = () => {
    if (!selected) return;
    openForm(null);
    void applyOptimistic(
      query,
      items.filter((item) => item.id !== selected.id),
      () => remove.mutateAsync({ id: selected.id }),
      "Pengalaman dihapus.",
    );
  };

  const handleSaved = (savedType: ExperienceType) => {
    toast.success(
      selected ? "Perubahan pengalaman disimpan." : "Pengalaman ditambahkan.",
    );
    void query.invalidate();
    setType(savedType);
    openForm(null);
  };

  return (
    <div className="@container items-start lg:flex">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-subheading font-semibold">Daftar pengalaman</h2>
          <Button onClick={() => guard(() => openForm("new"))}>
            <Plus aria-hidden="true" />
            Tambah pengalaman
          </Button>
        </div>
        <ExperienceTabs
          items={items}
          type={type}
          activeId={selected?.id}
          onTypeChange={changeType}
          onReorder={saveOrder}
          onEdit={(item) => guard(() => openForm(item))}
        />
        <p className="text-small text-muted-foreground mt-5 flex items-center gap-3">
          <GripVertical aria-hidden="true" className="size-5 shrink-0" />
          Seret pengalaman untuk mengatur urutan di beranda.
        </p>
      </div>

      {/* Kolom form, tersembunyi saat form tertutup. */}
      <div
        ref={formRef}
        className={cn(
          "scroll-mt-4 transition-[width] duration-300 ease-out motion-reduce:transition-none lg:shrink-0 lg:overflow-x-clip",
          editing ? "lg:w-[41.5cqw]" : "lg:w-0",
        )}
      >
        {editing && (
          <div className="pt-6 lg:w-[41.5cqw] lg:pt-0 lg:pl-6">
            <ExperienceForm
              key={selected?.id ?? "new"}
              item={selected}
              defaultType={type}
              onDirtyChange={setIsDirty}
              onSaved={handleSaved}
              onClose={() => guard(() => openForm(null))}
              onDelete={() => setConfirmOpen(true)}
            />
          </div>
        )}
      </div>

      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus pengalaman?"
        description={`“${selected?.titleId}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
        onConfirm={confirmDelete}
      />
      {dialog}
    </div>
  );
}
