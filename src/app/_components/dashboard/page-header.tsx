import { ArrowUpRight } from "lucide-react";

import {
  DashboardBreadcrumb,
  type Crumb,
} from "@/components/dashboard-breadcrumb";
import { Button } from "@/components/ui/button";

type PageHeaderProps = { title: string; parents?: Crumb[] };

export function PageHeader({ title, parents }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <DashboardBreadcrumb parents={parents} current={title} />
        <Button asChild variant="inverse" className="has-[>svg]:px-4">
          <a href="/" target="_blank">
            Lihat web publik
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
      <h1 className="text-title mt-3 font-bold">{title}</h1>
    </header>
  );
}
