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
  // Sesi dan penggunanya dibaca dengan satu query.
  advanced: { database: { joins: true } },
  onAPIError: { errorURL: `${env.NEXT_PUBLIC_APP_URL}/login` },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Email yang belum dibuktikan Google sebagai milik akunnya ikut ditolak.
          if (!user.emailVerified || !isAdminEmail(user.email)) {
            throw new APIError("FORBIDDEN", {
              // Menjadi `?error=not_admin` di halaman login.
              code: "not_admin",
              message: "Akun tidak terdaftar",
            });
          }
        },
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
