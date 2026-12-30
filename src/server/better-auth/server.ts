import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { auth } from ".";
import { isAdminEmail } from "./admin";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

/** Dipanggil di layout dan setiap halaman dashboard, karena layout tidak dijalankan ulang saat pindah halaman. */
export const requireAdmin = async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!isAdminEmail(session.user.email)) redirect("/login?error=not_admin");
  return session.user;
};
