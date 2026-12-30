import {
  fromEndValue,
  toEndValue,
} from "@/app/_components/dashboard/month-select";
import { type Project } from "@/lib/types";
import { type RouterInputs } from "@/trpc/react";

/** Isian form. Teks kosong tetap berupa string, supaya cocok dengan input. */
export type ProjectFormValues = {
  title: string;
  summaryId: string;
  summaryEn: string;
  roleId: string;
  roleEn: string;
  contentId: string;
  contentEn: string;
  coverUrl: string | null;
  techStack: string[];
  repoUrl: string;
  demoUrl: string;
  startDate: string;
  endDate: string;
  status: Project["status"];
};

export type ProjectPanelProps = {
  values: ProjectFormValues;
  onChange: (change: Partial<ProjectFormValues>) => void;
};

export const toFormValues = (project?: Project): ProjectFormValues => ({
  title: project?.title ?? "",
  summaryId: project?.summaryId ?? "",
  summaryEn: project?.summaryEn ?? "",
  roleId: project?.roleId ?? "",
  roleEn: project?.roleEn ?? "",
  contentId: project?.contentId ?? "",
  contentEn: project?.contentEn ?? "",
  coverUrl: project?.coverUrl ?? null,
  techStack: project?.techStack ?? [],
  repoUrl: project?.repoUrl ?? "",
  demoUrl: project?.demoUrl ?? "",
  startDate: project?.startDate ?? "",
  endDate: toEndValue(project?.startDate ?? null, project?.endDate ?? null),
  status: project?.status ?? "draft",
});

export const toProjectInput = (
  values: ProjectFormValues,
): RouterInputs["project"]["create"] => ({
  ...values,
  startDate: values.startDate || null,
  endDate: fromEndValue(values.endDate),
});
