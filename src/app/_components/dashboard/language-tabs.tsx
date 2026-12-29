"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Language } from "@/lib/types";

type LanguageTabsProps = {
  value: Language;
  onChange: (language: Language) => void;
};

/** Pilihan bahasa isian. Kolom Inggris boleh menyusul (FR-19). */
export function LanguageTabs({ value, onChange }: LanguageTabsProps) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as Language)}>
      <TabsList aria-label="Bahasa isian">
        <TabsTrigger value="id">Indonesia</TabsTrigger>
        <TabsTrigger value="en">Inggris</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
