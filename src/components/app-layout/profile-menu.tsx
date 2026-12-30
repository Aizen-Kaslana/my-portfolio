"use client";

import { ChevronsUpDown, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export type SidebarUser = {
  name: string;
  email: string;
  photoUrl: string | null;
};

type ProfileMenuProps = {
  user: SidebarUser;
  active: boolean;
  /** Kelas untuk teks yang disembunyikan saat sidebar hanya berisi ikon. */
  labelClass: string;
  onNavigate?: () => void;
};

/** Kartu profil di sidebar. Kalau diklik, menunya muncul di atas kartu. */
export function ProfileMenu({
  user,
  active,
  labelClass,
  onNavigate,
}: ProfileMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        title="Menu profil"
        className={cn(
          "hover:bg-surface-tint data-[state=open]:bg-surface-tint focus-visible:outline-primary flex w-full cursor-pointer items-center gap-2.5 rounded-md p-2 text-left focus-visible:outline-2 md:justify-center md:p-1 lg:justify-start lg:p-2",
          active ? "bg-surface-tint" : "bg-background",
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
          <span className="text-small text-muted-foreground block">Admin</span>
          <span className="sr-only">, buka menu profil</span>
        </span>
        <ChevronsUpDown
          aria-hidden="true"
          className="text-primary size-4 shrink-0 md:hidden lg:block"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        sideOffset={8}
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
      >
        <DropdownMenuLabel className="text-small text-muted-foreground truncate font-normal">
          {user.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="min-h-11 cursor-pointer text-base">
          <Link href="/dashboard/profile" onClick={onNavigate}>
            <Settings aria-hidden="true" className="size-5" />
            Pengaturan profil
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
