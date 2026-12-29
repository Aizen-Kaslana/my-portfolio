import { BriefcaseBusiness, Folder, Layers, LayoutGrid } from "lucide-react";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "My Project", href: "/dashboard/projects", icon: Folder },
  {
    label: "Experience",
    href: "/dashboard/experience",
    icon: BriefcaseBusiness,
  },
  { label: "Skills", href: "/dashboard/skills", icon: Layers },
  { label: "GitHub", href: "/dashboard/github", icon: null },
] as const;

/** `/dashboard` hanya aktif di halamannya sendiri, menu lain juga di halaman turunannya. */
export const isActivePath = (pathname: string, href: string) =>
  href === "/dashboard"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
