"use client";

import { ChevronRight, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandIcon } from "@/components/brand-icon";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";
import { cn } from "@/lib/utils";
import { isActivePath, navItems } from "./nav-items";

export type SidebarUser = { name: string; photoUrl: string | null };

type SidebarContentProps = { user: SidebarUser; onNavigate?: () => void };

// Di antara `md` dan `lg` sidebar hanya berisi ikon, tulisannya tetap ada untuk pembaca layar.
const labelClass = "md:sr-only lg:not-sr-only";

export function SidebarContent({ user, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const profileActive = isActivePath(pathname, "/dashboard/profile");

  return (
    <div className="flex h-full flex-col overflow-y-auto p-5 md:px-3 lg:px-5">
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="font-heading text-subheading flex min-h-12 items-center gap-3 px-3 font-semibold md:justify-center md:px-0 lg:justify-start lg:px-3"
      >
        <Logo />
        <span className={labelClass}>Portofolio</span>
      </Link>

      <nav aria-label="Navigasi dashboard" className="mt-7">
        <ul className="space-y-2">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = isActivePath(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  title={label}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "text-muted-foreground hover:bg-background flex min-h-12 items-center gap-3 rounded-md px-4 font-semibold md:justify-center md:px-0 lg:justify-start lg:px-4",
                    active &&
                      "bg-surface-tint text-primary hover:bg-surface-tint",
                  )}
                >
                  {Icon ? (
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                  ) : (
                    <BrandIcon name="github" />
                  )}
                  <span className={labelClass}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-5 border-t pt-5">
        <Link
          href="/dashboard/profile"
          title="Profil"
          aria-current={profileActive ? "page" : undefined}
          onClick={onNavigate}
          className={cn(
            "hover:bg-surface-tint flex items-center gap-2.5 rounded-md p-2 md:justify-center md:p-1 lg:justify-start lg:p-2",
            profileActive ? "bg-surface-tint" : "bg-background",
          )}
        >
          {user.photoUrl && (
            <Image
              src={user.photoUrl}
              alt=""
              width={40}
              height={40}
              className="size-10 shrink-0 rounded-full object-cover"
            />
          )}
          <span className={cn("min-w-0 flex-1", labelClass)}>
            <span className="block truncate font-semibold">{user.name}</span>
            <span className="text-small text-muted-foreground block">
              Admin
            </span>
            <span className="sr-only">, buka profil</span>
          </span>
          <ChevronRight
            aria-hidden="true"
            className="text-primary size-4 md:hidden lg:block"
          />
        </Link>
        <Button
          variant="outline"
          title="Keluar"
          className="w-full md:px-0 lg:px-4"
          onClick={() =>
            showPreviewNotice("Login dan keluar baru aktif di tahap 3.")
          }
        >
          <LogOut aria-hidden="true" />
          <span className={labelClass}>Keluar</span>
        </Button>
      </div>
    </div>
  );
}
