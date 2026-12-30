"use client";

import { BookMarked } from "lucide-react";
import { useState } from "react";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ExcludedReposPanelProps = {
  excluded: string[];
  availableRepos: string[];
  onChange: (excluded: string[]) => void;
};

export function ExcludedReposPanel({
  excluded,
  availableRepos,
  onChange,
}: ExcludedReposPanelProps) {
  const [selected, setSelected] = useState("");
  const [removing, setRemoving] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const options = availableRepos.filter((repo) => !excluded.includes(repo));

  const add = () => {
    if (!selected) return;
    onChange([...excluded, selected]);
    setSelected("");
  };

  return (
    <Panel title="Repo yang dikecualikan">
      <PanelBody>
        <p className="text-muted-foreground">
          Repo ini tidak masuk jumlah repo, bahasa, dan daftar repo terbaru.
          Angka kontribusi tidak berubah.
        </p>
        <div className="mt-4 flex gap-3">
          <Select
            value={selected}
            onValueChange={setSelected}
            disabled={options.length === 0}
          >
            <SelectTrigger
              aria-label="Repo yang akan dikecualikan"
              className="min-w-0 flex-1"
            >
              <SelectValue
                placeholder={
                  availableRepos.length === 0
                    ? "Data repo belum ada"
                    : "Pilih repo"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {options.map((repo) => (
                <SelectItem key={repo} value={repo}>
                  {repo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" disabled={!selected} onClick={add}>
            Tambah
          </Button>
        </div>
        {excluded.length > 0 && (
          <ul className="scroll-list mt-4 divide-y border-t">
            {excluded.map((repo) => (
              <li key={repo} className="flex min-h-16 items-center gap-3">
                <BookMarked
                  aria-hidden="true"
                  className="text-muted-foreground size-5 shrink-0"
                />
                <span className="min-w-0 flex-1 truncate font-semibold">
                  {repo}
                </span>
                <Button
                  variant="link-destructive"
                  aria-label={`Hapus ${repo} dari daftar`}
                  onClick={() => {
                    setRemoving(repo);
                    setConfirmOpen(true);
                  }}
                >
                  Hapus
                </Button>
              </li>
            ))}
          </ul>
        )}
      </PanelBody>
      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus dari daftar?"
        description={`Repo “${removing}” akan kembali masuk jumlah repo, bahasa, dan daftar repo terbaru.`}
        onConfirm={() => onChange(excluded.filter((repo) => repo !== removing))}
      />
    </Panel>
  );
}
