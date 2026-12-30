import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { auth } from ".";
import { isAdminEmail } from "./admin";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

/** Memastikan pengguna adalah admin. Wajib dipanggil di setiap halaman dashboard. */
export const requireAdmin = async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!isAdminEmail(session.user.email)) redirect("/login?error=not_admin");
  return session.user;
};
