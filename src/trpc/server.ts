import "server-only";

import { createHydrationHelpers } from "@trpc/react-query/rsc";
import { headers } from "next/headers";
import { cache } from "react";

import { createCaller, type AppRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";
import { getSession } from "@/server/better-auth/server";
import { createQueryClient } from "./query-client";

/** Membuat context tRPC untuk Server Component. */
const createContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set("x-trpc-source", "rsc");

  // Memakai ulang sesi yang sudah dibaca halaman.
  return { ...createTRPCContext({ headers: heads }), getSession };
});

const getQueryClient = cache(createQueryClient);
const caller = createCaller(createContext);

export const { trpc: api } = createHydrationHelpers<AppRouter>(
  caller,
  getQueryClient,
);
