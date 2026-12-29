import "server-only";

import { env } from "@/env";

const adminEmails = new Set(
  (env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

/** Daftar kosong berarti tidak ada yang boleh masuk. */
export const isAdminEmail = (email: string) =>
  adminEmails.has(email.trim().toLowerCase());
