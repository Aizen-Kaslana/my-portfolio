import { type ReactNode } from "react";

import { MobileSidebar } from "@/components/app-layout/mobile-sidebar";
import { PageContent } from "@/components/app-layout/page-content";
import { type SidebarUser } from "@/components/app-layout/profile-menu";
import { SidebarContent } from "@/components/app-layout/sidebar-content";

type AppLayoutProps = { user: SidebarUser; children: ReactNode };

export function AppLayout({ user, children }: AppLayoutProps) {
  return (
    <div className="min-h-svh md:flex">
      <aside className="bg-surface sticky top-0 hidden h-svh shrink-0 border-r md:block md:w-18 lg:w-64">
        <SidebarContent user={user} />
      </aside>
      <MobileSidebar user={user} />
      <main className="min-w-0 flex-1 px-4 pt-4 pb-10 md:px-6 lg:px-8">
        <PageContent>{children}</PageContent>
      </main>
    </div>
  );
}
