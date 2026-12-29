import { CircleCheck, FileText, Plus } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ProjectStatsProps = { published: number; draft: number };

export function ProjectStats({ published, draft }: ProjectStatsProps) {
  const stats = [
    {
      label: "Project terbit",
      value: published,
      icon: CircleCheck,
      color: "text-success",
    },
    {
      label: "Project draf",
      value: draft,
      icon: FileText,
      color: "text-muted-foreground",
    },
  ];

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-subheading font-semibold">Ringkasan project</h2>
        <Button asChild>
          <Link href="/dashboard/projects/new">
            <Plus aria-hidden="true" />
            Tambah project
          </Link>
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 lg:gap-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card
            key={label}
            className="flex-row items-center justify-between p-4 md:px-7 md:py-5"
          >
            <div>
              <p className="md:text-body text-muted-foreground font-medium">
                {label}
              </p>
              <p className="font-heading text-stat mt-1 font-bold">{value}</p>
            </div>
            <span className="bg-surface-tint hidden size-13 items-center justify-center rounded-full sm:flex">
              <Icon aria-hidden="true" className={`size-7 ${color}`} />
            </span>
          </Card>
        ))}
      </div>
    </section>
  );
}
