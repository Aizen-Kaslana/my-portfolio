import { toast } from "sonner";

import { applyOptimistic, showError, sortByIds } from "@/lib/optimistic";
import { api, type RouterOutputs } from "@/trpc/react";

/** Data kelompok skill beserta semua perubahannya. */
export const useSkillActions = (initial: RouterOutputs["skill"]["list"]) => {
  const query = api.useUtils().skill.list;
  const { data: groups } = api.skill.list.useQuery(undefined, {
    initialData: initial,
  });

  // Penambahan menunggu server, karena id-nya dibuat di sana.
  const refresh = (message: string) => ({
    onSuccess: () => {
      toast.success(message);
      return query.invalidate();
    },
    onError: showError,
  });
  const createGroup = api.skill.createGroup.useMutation(
    refresh("Grup ditambahkan."),
  );
  const updateGroup = api.skill.updateGroup.useMutation(
    refresh("Nama grup diperbarui."),
  );
  const createSkill = api.skill.createSkill.useMutation(
    refresh("Keahlian ditambahkan."),
  );

  const removeGroup = api.skill.deleteGroup.useMutation();
  const sortGroups = api.skill.reorderGroups.useMutation();
  const removeSkill = api.skill.deleteSkill.useMutation();
  const sortSkills = api.skill.reorderSkills.useMutation();

  return {
    groups,
    saveGroup: (id: string | null, data: { nameId: string; nameEn: string }) =>
      id ? updateGroup.mutate({ id, data }) : createGroup.mutate(data),
    addSkill: (groupId: string, name: string) =>
      createSkill.mutate({ groupId, name }),
    deleteGroup: (id: string) =>
      void applyOptimistic(
        query,
        groups.filter((group) => group.id !== id),
        () => removeGroup.mutateAsync({ id }),
        "Grup dihapus.",
      ),
    reorderGroups: (ids: string[]) =>
      void applyOptimistic(
        query,
        sortByIds(groups, ids),
        () => sortGroups.mutateAsync({ ids }),
        "Urutan grup disimpan.",
      ),
    deleteSkill: (id: string) =>
      void applyOptimistic(
        query,
        groups.map((group) => ({
          ...group,
          skills: group.skills.filter((skill) => skill.id !== id),
        })),
        () => removeSkill.mutateAsync({ id }),
        "Keahlian dihapus.",
      ),
    reorderSkills: (groupId: string, ids: string[]) =>
      void applyOptimistic(
        query,
        groups.map((group) =>
          group.id === groupId
            ? { ...group, skills: sortByIds(group.skills, ids) }
            : group,
        ),
        () => sortSkills.mutateAsync({ ids }),
        "Urutan keahlian disimpan.",
      ),
  };
};
