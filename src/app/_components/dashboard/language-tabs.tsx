"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Language } from "@/lib/types";

type LanguageTabsProps = {
  value: Language;
  onChange: (language: Language) => void;
};

/** Tab untuk memilih bahasa input. */
export function LanguageTabs({ value, onChange }: LanguageTabsProps) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as Language)}>
      <TabsList aria-label="Bahasa isian">
        {/* Tab ini tidak memiliki panel, sehingga `aria-controls` dikosongkan. */}
        <TabsTrigger value="id" aria-controls={undefined}>
          Indonesia
        </TabsTrigger>
        <TabsTrigger value="en" aria-controls={undefined}>
          Inggris
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
