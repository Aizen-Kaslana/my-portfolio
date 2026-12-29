import Link from "next/link";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export type Crumb = { label: string; href: string };

type DashboardBreadcrumbProps = { parents?: Crumb[]; current: string };

const root: Crumb = { label: "Aizen Kaslana", href: "/dashboard" };

export function DashboardBreadcrumb({
  parents = [],
  current,
}: DashboardBreadcrumbProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {[root, ...parents].map(({ label, href }) => (
          <Fragment key={href}>
            <BreadcrumbItem>
              <BreadcrumbLink
                asChild
                className="inline-flex min-h-11 items-center"
              >
                <Link href={href}>{label}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{current}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
