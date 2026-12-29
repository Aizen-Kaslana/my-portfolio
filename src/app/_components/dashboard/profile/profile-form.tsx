"use client";

import { type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";
import { type Profile } from "@/lib/types";
import { ContactPanel } from "./contact-panel";
import { CvPanel } from "./cv-panel";
import { PersonalPanel } from "./personal-panel";
import { PhotoPanel } from "./photo-panel";

export function ProfileForm({ profile }: { profile: Profile }) {
  const submit = (event: FormEvent) => {
    event.preventDefault();
    showPreviewNotice();
  };

  return (
    <form
      onSubmit={submit}
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,704fr)_minmax(0,392fr)]"
    >
      <div className="space-y-4">
        <PersonalPanel profile={profile} />
        <ContactPanel profile={profile} />
      </div>
      <div className="space-y-6">
        <PhotoPanel photoUrl={profile.photoUrl} />
        <CvPanel cvIdUrl={profile.cvIdUrl} cvEnUrl={profile.cvEnUrl} />
      </div>
      <Button type="submit" className="justify-self-end lg:col-start-1">
        Simpan perubahan
      </Button>
    </form>
  );
}
