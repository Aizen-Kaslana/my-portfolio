import "server-only";

import { revalidateTag, unstable_cache } from "next/cache";
import SuperJSON from "superjson";

const CONTENT_TAG = "content";
const ONE_HOUR = 60 * 60;

/** Menyimpan hasil baca halaman publik sampai isi berubah, paling lama satu jam. */
export const cacheContent = async <T>(key: string, load: () => Promise<T>) => {
  // Cache Next.js hanya menyimpan JSON, jadi tanggal dijaga dengan SuperJSON.
  const read = unstable_cache(
    async () => SuperJSON.stringify(await load()),
    [CONTENT_TAG, key],
    { tags: [CONTENT_TAG], revalidate: ONE_HOUR },
  );
  return SuperJSON.parse<T>(await read());
};

/** Dipanggil setelah setiap perubahan, supaya langsung terlihat di halaman publik (FR-27). */
export const clearContentCache = () => revalidateTag(CONTENT_TAG);
