import { eq } from "drizzle-orm";

import { type db as database } from "@/server/db";
import {
  type experience,
  type project,
  type skill,
  type skillGroup,
} from "@/server/db/schema";

type SortableTable =
  typeof project | typeof experience | typeof skillGroup | typeof skill;

/** Menyimpan urutan baru dalam satu transaksi. Id yang tidak dikenal diabaikan. */
export const saveOrder = (
  db: typeof database,
  table: SortableTable,
  ids: string[],
) =>
  db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx
        .update(table)
        .set({ sortOrder: index + 1 })
        .where(eq(table.id, id));
    }
  });
