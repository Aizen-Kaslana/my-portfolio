"use client";

import { GripVertical, Plus } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Experience, type ExperienceType } from "@/lib/types";
import { ExperienceCard } from "./experience-card";
import { ExperienceForm } from "./experience-form";
import { experienceTypes } from "./experience-types";

/** `null` berarti form tertutup, `"new"` berarti menambah. */
type Editing = Experience | "new" | null;

export function ExperienceManager({ initial }: { initial: Experience[] }) {
  const [items, setItems] = useState(initial);
  const [type, setType] = useState<ExperienceType>("work");
  const [editing, setEditing] = useState<Editing>(
    initial.find((item) => item.type === "work") ?? null,
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const selected = editing === "new" ? null : editing;

  const changeType = (next: string) => {
    setType(next as ExperienceType);
    setEditing(null);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,652fr)_minmax(0,444fr)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-subheading font-semibold">Daftar pengalaman</h2>
          <Button onClick={() => setEditing("new")}>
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
                  <ul className="space-y-4">
                    {list.map((item) => (
                      <li key={item.id}>
                        <ExperienceCard
                          item={item}
                          active={item.id === selected?.id}
                          onEdit={() => setEditing(item)}
                        />
                      </li>
                    ))}
                  </ul>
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

      {editing && (
        <ExperienceForm
          key={selected?.id ?? "new"}
          item={selected}
          defaultType={type}
          onClose={() => setEditing(null)}
          onDelete={() => setConfirmOpen(true)}
        />
      )}

      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus pengalaman?"
        description={`“${selected?.titleId}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
        onConfirm={() => {
          setItems(items.filter((item) => item.id !== selected?.id));
          setEditing(null);
        }}
      />
    </div>
  );
}
