"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./language-switch";
import { navItems } from "./nav-items";

export function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("openMenu")}
          className="lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="p-6">
        <SheetTitle className="text-subheading">{t("menu")}</SheetTitle>
        <SheetDescription className="sr-only">{t("label")}</SheetDescription>
        <nav aria-label={t("label")} className="flex flex-col">
          {navItems.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              className="text-body hover:text-primary flex min-h-12 items-center border-b font-semibold"
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <LanguageSwitch />
      </SheetContent>
    </Sheet>
  );
}
