"use client";

import { GripVertical, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { SortableList } from "@/components/sortable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUnsavedGuard } from "@/hooks/use-unsaved-guard";
import { applyOptimistic, sortByIds } from "@/lib/optimistic";
import { type Experience, type ExperienceType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { api, type RouterOutputs } from "@/trpc/react";
import { ExperienceCard } from "./experience-card";
import { ExperienceForm } from "./experience-form";
import { experienceTypes } from "./experience-types";

/** `null` berarti form tertutup, `"new"` berarti menambah. */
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

  // Di layar kecil form ada di bawah daftar, jadi halaman digulir ke form.
  useEffect(() => {
    if (editing && window.matchMedia("(width < 64rem)").matches)
      formRef.current?.scrollIntoView();
  }, [editing]);

  const openForm = (next: Editing) => {
    setIsDirty(false);
    setEditing(next);
  };

  const changeType = (next: string) =>
    guard(() => {
      setType(next as ExperienceType);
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
        <Tabs value={type} onValueChange={changeType} className="mt-5 gap-5">
          <TabsList
            variant="line"
            className="w-full justify-start gap-0 border-b p-0"
          >
            {experienceTypes.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="h-full flex-none px-3 sm:px-5"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {experienceTypes.map(({ value }) => {
            const list = items.filter((item) => item.type === value);
            return (
              <TabsContent key={value} value={value}>
                {list.length === 0 ? (
                  <EmptyState title="Belum ada pengalaman" />
                ) : (
                  <SortableList
                    ids={list.map(({ id }) => id)}
                    onReorder={saveOrder}
                  >
                    <ul className="scroll-list space-y-4">
                      {list.map((item) => (
                        <ExperienceCard
                          key={item.id}
                          item={item}
                          active={item.id === selected?.id}
                          onEdit={() => guard(() => openForm(item))}
                        />
                      ))}
                    </ul>
                  </SortableList>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
        <p className="text-small text-muted-foreground mt-5 flex items-center gap-3">
          <GripVertical aria-hidden="true" className="size-5 shrink-0" />
          Seret pengalaman untuk mengatur urutan di beranda.
        </p>
      </div>

      {/* Lebarnya nol selama form tertutup, supaya daftar penuh ke kanan. */}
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
