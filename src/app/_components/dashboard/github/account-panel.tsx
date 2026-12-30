"use client";

import { useEffect, useState, type FormEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { type GithubSettings } from "@/lib/types";

type Account = Pick<GithubSettings, "username" | "includeForks">;

type AccountPanelProps = Account & {
  isSaving: boolean;
  onDirtyChange: (isDirty: boolean) => void;
  onSave: (account: Account) => void;
};

export function AccountPanel({
  isSaving,
  onDirtyChange,
  onSave,
  ...saved
}: AccountPanelProps) {
  const [username, setUsername] = useState(saved.username);
  const [includeForks, setIncludeForks] = useState(saved.includeForks);

  const isDirty =
    username !== saved.username || includeForks !== saved.includeForks;
  useEffect(() => onDirtyChange(isDirty), [isDirty, onDirtyChange]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave({ username, includeForks });
  };

  return (
    <Panel
      title="Akun GitHub"
      icon={<BrandIcon name="github" className="text-foreground w-7" />}
    >
      <PanelBody>
        <form onSubmit={submit}>
          <Field id="username" label="Nama pengguna">
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value.trim())}
              autoCapitalize="none"
              spellCheck={false}
            />
          </Field>
          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <Label htmlFor="forks" className="text-base font-semibold">
                Hitung repo hasil fork
              </Label>
              <p id="forks-hint" className="text-muted-foreground mt-1">
                Sertakan fork dalam jumlah repo publik.
              </p>
            </div>
            <Switch
              id="forks"
              checked={includeForks}
              onCheckedChange={setIncludeForks}
              aria-describedby="forks-hint"
            />
          </div>
          <div className="mt-5 flex justify-end border-t pt-5">
            <Button type="submit" disabled={isSaving}>
              Simpan perubahan
            </Button>
          </div>
        </form>
      </PanelBody>
    </Panel>
  );
}
