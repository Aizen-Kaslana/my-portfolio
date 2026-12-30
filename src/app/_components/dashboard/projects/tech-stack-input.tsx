"use client";

import { Plus, X } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TechStackInputProps = {
  names: string[];
  onChange: (names: string[]) => void;
};

export function TechStackInput({ names, onChange }: TechStackInputProps) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const name = draft.trim();
    if (name && !names.includes(name)) onChange([...names, name]);
    setDraft("");
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    add();
  };

  return (
    <Field id="tech-stack" label="Teknologi">
      {names.length > 0 && (
        <ul className="flex max-h-40 flex-wrap gap-2 overflow-y-auto">
          {names.map((name) => (
            <li key={name} className="flex">
              <Badge
                variant="secondary"
                className="max-w-full shrink gap-0 py-0 pr-0 whitespace-normal"
              >
                {name}
                <button
                  type="button"
                  aria-label={`Hapus ${name}`}
                  className="hover:text-destructive flex size-8 cursor-pointer items-center justify-center"
                  onClick={() => onChange(names.filter((n) => n !== name))}
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <Input
          id="tech-stack"
          value={draft}
          placeholder="Tambah teknologi"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          // Teks yang belum ditambahkan tidak hilang saat langsung menekan Simpan.
          onBlur={add}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Tambah teknologi"
          onClick={add}
        >
          <Plus aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </Field>
  );
}
