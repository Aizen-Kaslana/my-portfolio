import { type ReactNode } from "react";

import { SiteFooter } from "@/components/user-layout/site-footer";
import { SiteHeader } from "@/components/user-layout/site-header";

type UserLayoutProps = {
  name: string;
  children: ReactNode;
};

export function UserLayout({ name, children }: UserLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader name={name} />
      <main className="flex-1">{children}</main>
      <SiteFooter name={name} />
    </div>
  );
}
