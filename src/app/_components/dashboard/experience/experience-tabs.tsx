import { EmptyState } from "@/components/empty-state";
import { SortableList } from "@/components/sortable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Experience, type ExperienceType } from "@/lib/types";
import { ExperienceCard } from "./experience-card";
import { experienceTypes } from "./experience-types";

type ExperienceTabsProps = {
  items: Experience[];
  type: ExperienceType;
  /** Id pengalaman yang sedang diubah. */
  activeId?: string;
  onTypeChange: (type: ExperienceType) => void;
  onReorder: (ids: string[]) => void;
  onEdit: (item: Experience) => void;
};

/** Daftar pengalaman per kategori. */
export function ExperienceTabs({
  items,
  type,
  activeId,
  onTypeChange,
  onReorder,
  onEdit,
}: ExperienceTabsProps) {
  return (
    <Tabs
      value={type}
      onValueChange={(next) => onTypeChange(next as ExperienceType)}
      className="mt-5 gap-5"
    >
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
                onReorder={onReorder}
              >
                <ul className="scroll-list space-y-4">
                  {list.map((item) => (
                    <ExperienceCard
                      key={item.id}
                      item={item}
                      active={item.id === activeId}
                      onEdit={() => onEdit(item)}
                    />
                  ))}
                </ul>
              </SortableList>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
