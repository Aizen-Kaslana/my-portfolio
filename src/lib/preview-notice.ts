import { toast } from "sonner";

/** Tahap 2 hanya tampilan. Diganti mutation tRPC di tahap 3. */
export const showPreviewNotice = (
  message = "Ini masih data contoh, jadi perubahan belum disimpan.",
) => toast.info(message);
