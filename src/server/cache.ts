import "server-only";

import { revalidateTag, unstable_cache } from "next/cache";
import SuperJSON from "superjson";

const CONTENT_TAG = "content";
const ONE_HOUR = 60 * 60;

/** Menyimpan data halaman publik di cache selama satu jam. */
export const cacheContent = async <T>(key: string, load: () => Promise<T>) => {
  // Memakai SuperJSON agar tipe tanggal tetap terjaga.
  const read = unstable_cache(
    async () => SuperJSON.stringify(await load()),
    [CONTENT_TAG, key],
    { tags: [CONTENT_TAG], revalidate: ONE_HOUR },
  );
  return SuperJSON.parse<T>(await read());
};

/** Membersihkan cache setelah data berubah. */
export const clearContentCache = () => revalidateTag(CONTENT_TAG);
