"use client";

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useId, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type SortableListProps = {
  ids: string[];
  /** `grid` untuk isi yang tersusun ke samping lalu turun baris. */
  layout?: "vertical" | "grid";
  onReorder: (ids: string[]) => void;
  children: ReactNode;
};

const instructions = {
  draggable:
    "Tekan spasi untuk mengambil, tombol panah untuk memindahkan, spasi lagi untuk meletakkan, atau Escape untuk batal.",
};

/** Daftar yang urutannya bisa diatur dengan mouse, sentuhan, atau keyboard (FR-25). */
export function SortableList({
  ids,
  layout = "vertical",
  onReorder,
  children,
}: SortableListProps) {
  const contextId = useId();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const position = (id: string | number) => ids.indexOf(String(id)) + 1;
  const announcements: Announcements = {
    onDragStart: ({ active }) =>
      `Diambil dari posisi ${position(active.id)} dari ${ids.length}.`,
    onDragOver: ({ over }) =>
      over ? `Dipindahkan ke posisi ${position(over.id)}.` : undefined,
    onDragEnd: ({ over }) =>
      over ? `Diletakkan di posisi ${position(over.id)}.` : "Batal dipindah.",
    onDragCancel: () => "Batal dipindah.",
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    onReorder(
      arrayMove(
        ids,
        ids.indexOf(String(active.id)),
        ids.indexOf(String(over.id)),
      ),
    );
  };

  return (
    <DndContext
      id={contextId}
      sensors={sensors}
      collisionDetection={closestCenter}
      accessibility={{ announcements, screenReaderInstructions: instructions }}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={ids}
        strategy={
          layout === "grid" ? rectSortingStrategy : verticalListSortingStrategy
        }
      >
        {children}
      </SortableContext>
    </DndContext>
  );
}

/** `rowProps` dipasang di elemen yang bergerak, `handleProps` di `DragHandle`. */
export const useSortableItem = (id: string) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return {
    rowProps: {
      ref: setNodeRef,
      style: {
        transform: CSS.Translate.toString(transform),
        transition,
        ...(isDragging && { position: "relative" as const, zIndex: 10 }),
      },
      "data-dragging": isDragging || undefined,
    },
    handleProps: { ref: setActivatorNodeRef, ...attributes, ...listeners },
  };
};

type DragHandleProps = ReturnType<typeof useSortableItem>["handleProps"] & {
  label: string;
  className?: string;
  iconClassName?: string;
};

export function DragHandle({
  label,
  className,
  iconClassName,
  ...props
}: DragHandleProps) {
  return (
    <button
      type="button"
      aria-label={`Atur urutan ${label}`}
      className={cn(
        "text-muted-foreground hover:text-primary focus-visible:outline-primary flex h-11 w-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-sm focus-visible:outline-2 active:cursor-grabbing",
        className,
      )}
      {...props}
    >
      <GripVertical
        aria-hidden="true"
        className={cn("size-5", iconClassName)}
      />
    </button>
  );
}
