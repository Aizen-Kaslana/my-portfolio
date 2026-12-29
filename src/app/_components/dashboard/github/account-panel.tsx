"use client";

import { type FormEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { showPreviewNotice } from "@/lib/preview-notice";
import { type GithubSettings } from "@/lib/types";

type AccountPanelProps = Pick<GithubSettings, "username" | "includeForks">;

export function AccountPanel({ username, includeForks }: AccountPanelProps) {
  const submit = (event: FormEvent) => {
    event.preventDefault();
    showPreviewNotice();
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
              defaultValue={username}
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
              defaultChecked={includeForks}
              aria-describedby="forks-hint"
            />
          </div>
          <div className="mt-5 flex justify-end border-t pt-5">
            <Button type="submit">Simpan perubahan</Button>
          </div>
        </form>
      </PanelBody>
    </Panel>
  );
}
