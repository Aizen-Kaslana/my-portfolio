"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandIcon } from "@/components/brand-icon";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { trackTask } from "@/lib/activity";
import { authClient } from "@/lib/auth-client";
import { showError } from "@/lib/optimistic";
import { cn } from "@/lib/utils";
import { HoverPrefetchLink } from "./hover-prefetch-link";
import { isActivePath, navItems } from "./nav-items";
import { ProfileMenu, type SidebarUser } from "./profile-menu";

type SidebarContentProps = { user: SidebarUser; onNavigate?: () => void };

// Di antara `md` dan `lg` sidebar hanya berisi ikon, tulisannya tetap ada untuk pembaca layar.
const labelClass = "md:sr-only lg:not-sr-only";

export function SidebarContent({ user, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();

  const signOut = async () => {
    const { error } = await trackTask("Keluar…", () => authClient.signOut());
    if (error) showError(new Error("Gagal keluar. Coba lagi."));
    // Muat ulang penuh, supaya data dashboard di browser ikut dibersihkan.
    else window.location.assign("/login");
  };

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
                <HoverPrefetchLink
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
                </HoverPrefetchLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-5 border-t pt-5">
        <ProfileMenu
          user={user}
          active={isActivePath(pathname, "/dashboard/profile")}
          labelClass={labelClass}
          onNavigate={onNavigate}
        />
        <Button
          variant="outline"
          title="Keluar"
          className="w-full md:px-0 lg:px-4"
          onClick={() => void signOut()}
        >
          <LogOut aria-hidden="true" />
          <span className={labelClass}>Keluar</span>
        </Button>
      </div>
    </div>
  );
}
