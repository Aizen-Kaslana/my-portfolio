"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";
import { isHttpsUrl } from "@/lib/project-rules";
import { type Project } from "@/lib/types";
import { ProjectContentPanel } from "./project-content-panel";
import { ProjectSettingsPanel } from "./project-settings-panel";

/** Form tambah dan ubah project. Belum menyimpan sampai tahap 3. */
export function ProjectForm({ project }: { project?: Project }) {
  const [repoUrl, setRepoUrl] = useState(project?.repoUrl ?? "");
  const [demoUrl, setDemoUrl] = useState(project?.demoUrl ?? "");
  const hasInvalidLink = [repoUrl, demoUrl].some(
    (url) => url !== "" && !isHttpsUrl(url),
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    showPreviewNotice(
      hasInvalidLink ? "Perbaiki link yang salah dulu." : undefined,
    );
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,687fr)_minmax(0,407fr)]">
        <ProjectContentPanel project={project} />
        <ProjectSettingsPanel
          project={project}
          repoUrl={repoUrl}
          demoUrl={demoUrl}
          onRepoUrlChange={setRepoUrl}
          onDemoUrlChange={setDemoUrl}
        />
      </div>
      <div className="mt-7 flex justify-end gap-3 border-t pt-4">
        <Button type="submit" variant="outline">
          Simpan draf
        </Button>
        <Button type="submit">Terbitkan</Button>
      </div>
    </form>
  );
}
