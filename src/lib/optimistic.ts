import { toast } from "sonner";

type QueryHandle<T> = {
  cancel: () => Promise<void>;
  getData: () => T | undefined;
  setData: (input: undefined, data: T | undefined) => unknown;
  invalidate: () => Promise<void>;
};

export const showError = (error: unknown) => {
  toast.error(
    error instanceof Error ? error.message : "Terjadi kesalahan. Coba lagi.",
  );
};

/** Layar berubah lebih dulu, lalu dikembalikan kalau server menolak. Pemberitahuan berhasil menunggu server. */
export const applyOptimistic = async <T>(
  query: QueryHandle<T>,
  next: T,
  save: () => Promise<unknown>,
  successMessage: string,
) => {
  await query.cancel();
  const previous = query.getData();
  query.setData(undefined, next);
  try {
    await save();
    toast.success(successMessage);
  } catch (error) {
    query.setData(undefined, previous);
    showError(error);
  }
  await query.invalidate();
};

/** Menyusun ulang item sesuai urutan id. */
export const sortByIds = <T extends { id: string }>(
  items: T[],
  ids: string[],
) => [...items].sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
