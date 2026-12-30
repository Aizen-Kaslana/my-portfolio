import { Calendar, Pencil } from "lucide-react";

import { DragHandle, useSortableItem } from "@/components/sortable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatPeriod, formatYears } from "@/lib/format";
import { type Experience } from "@/lib/types";
import { cn } from "@/lib/utils";

type ExperienceCardProps = {
  item: Experience;
  active: boolean;
  onEdit: () => void;
};

export function ExperienceCard({ item, active, onEdit }: ExperienceCardProps) {
  const { rowProps, handleProps } = useSortableItem(item.id);
  const format = item.type === "work" ? formatPeriod : formatYears;

  return (
    <li {...rowProps}>
      <Card
        className={cn(
          "flex-row items-center gap-4 p-4 md:p-6",
          active && "border-primary",
        )}
      >
        <DragHandle label={item.titleId} className="-mx-1.5" {...handleProps} />
        <div className="min-w-0 flex-1">
          {active && (
            <Badge variant="muted" className="text-primary mb-2">
              Sedang diubah
            </Badge>
          )}
          <h3 className="text-subheading font-semibold">{item.titleId}</h3>
          <p className="text-body text-muted-foreground mt-1">
            {item.organization}
          </p>
          {item.descriptionId && (
            <p className="text-muted-foreground mt-1">{item.descriptionId}</p>
          )}
          <p className="text-small text-muted-foreground mt-2 flex items-center gap-2 font-medium">
            <Calendar aria-hidden="true" className="text-primary size-4" />
            {format(item.startDate, item.endDate)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Ubah ${item.titleId}`}
          onClick={onEdit}
        >
          <Pencil aria-hidden="true" className="text-primary size-5" />
        </Button>
      </Card>
    </li>
  );
}
