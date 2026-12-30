"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useUnsavedGuard } from "@/hooks/use-unsaved-guard";
import { showError } from "@/lib/optimistic";
import { type Profile } from "@/lib/types";
import { api } from "@/trpc/react";
import { ContactPanel } from "./contact-panel";
import { CvPanel } from "./cv-panel";
import { PersonalPanel } from "./personal-panel";
import { PhotoPanel } from "./photo-panel";
import { toProfileValues, type ProfileFormValues } from "./profile-form-values";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [saved, setSaved] = useState(() => toProfileValues(profile));
  const [values, setValues] = useState(saved);
  const update = api.profile.update.useMutation({
    onSuccess: (_, input) => {
      setSaved(input as ProfileFormValues);
      toast.success("Profil disimpan.");
    },
    onError: showError,
  });
  const { dialog } = useUnsavedGuard(
    JSON.stringify(values) !== JSON.stringify(saved),
  );

  const panelProps = {
    values,
    onChange: (change: Partial<ProfileFormValues>) =>
      setValues((current) => ({ ...current, ...change })),
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    update.mutate(values);
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,704fr)_minmax(0,392fr)]"
    >
      <div className="space-y-4">
        <PersonalPanel {...panelProps} />
        <ContactPanel {...panelProps} />
      </div>
      <div className="space-y-6">
        <PhotoPanel {...panelProps} />
        <CvPanel {...panelProps} />
      </div>
      <Button
        type="submit"
        disabled={update.isPending}
        className="justify-self-end lg:col-start-1"
      >
        Simpan perubahan
      </Button>
      {dialog}
    </form>
  );
}
