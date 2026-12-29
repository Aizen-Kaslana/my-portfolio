"use client";

import { useState } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type Language, type Profile } from "@/lib/types";

export function PersonalPanel({ profile }: { profile: Profile }) {
  const [language, setLanguage] = useState<Language>("id");
  const [texts, setTexts] = useState({
    id: { headline: profile.headlineId, summary: profile.summaryId },
    en: {
      headline: profile.headlineEn ?? "",
      summary: profile.summaryEn ?? "",
    },
  });
  const updateText = (change: Partial<(typeof texts)["id"]>) =>
    setTexts({ ...texts, [language]: { ...texts[language], ...change } });

  return (
    <Panel title="Data pribadi">
      <PanelBody className="space-y-5">
        <Field id="name" label="Nama lengkap">
          <Input id="name" autoComplete="name" defaultValue={profile.name} />
        </Field>
        <LanguageTabs value={language} onChange={setLanguage} />
        <Field id="headline" label="Profesi">
          <Input
            id="headline"
            value={texts[language].headline}
            onChange={(event) => updateText({ headline: event.target.value })}
          />
        </Field>
        <Field id="summary" label="Ringkasan">
          <Textarea
            id="summary"
            value={texts[language].summary}
            onChange={(event) => updateText({ summary: event.target.value })}
          />
        </Field>
      </PanelBody>
    </Panel>
  );
}
