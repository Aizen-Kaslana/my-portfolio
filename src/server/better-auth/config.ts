import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError } from "better-auth/api";

import { env } from "@/env";
import { db } from "@/server/db";
import { isAdminEmail } from "./admin";

export const auth = betterAuth({
  baseURL: env.NEXT_PUBLIC_APP_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: false,
  },
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
  // Membaca sesi dan pengguna dalam satu query.
  advanced: { database: { joins: true } },
  onAPIError: { errorURL: `${env.NEXT_PUBLIC_APP_URL}/login` },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Menolak email yang belum terverifikasi atau bukan admin.
          if (!user.emailVerified || !isAdminEmail(user.email)) {
            throw new APIError("FORBIDDEN", {
              // Diteruskan ke halaman login sebagai `?error=not_admin`.
              code: "not_admin",
              message: "Akun tidak terdaftar",
            });
          }
        },
      },
    },
  },
});
