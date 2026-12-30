"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { type SidebarUser } from "./profile-menu";
import { SidebarContent } from "./sidebar-content";

/** Bilah atas di bawah `md`, sidebar menjadi menu geser dari kiri. */
export function MobileSidebar({ user }: { user: SidebarUser }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-surface flex h-16 items-center gap-2 border-b px-4 md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Buka menu">
            <Menu aria-hidden="true" className="size-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 gap-0">
          <SheetTitle className="sr-only">Menu dashboard</SheetTitle>
          <SheetDescription className="sr-only">
            Navigasi halaman dashboard
          </SheetDescription>
          <SidebarContent user={user} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link
        href="/dashboard"
        className="font-heading text-subheading flex min-h-11 items-center gap-2 font-semibold"
      >
        <Logo className="size-7" />
        Portofolio
      </Link>
    </div>
  );
}
