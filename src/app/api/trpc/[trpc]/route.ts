import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { type NextRequest } from "next/server";

import { MAX_BATCH_SIZE } from "@/lib/limits";
import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a HTTP request (e.g. when you make requests from Client Components).
 */
const createContext = async (req: NextRequest) => {
  return createTRPCContext({
    headers: req.headers,
  });
};

const handler = (req: NextRequest) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createContext(req),
    maxBatchSize: MAX_BATCH_SIZE,
    // Yang dikirim ke browser hanya pesan umum, jadi penyebab aslinya dicatat di log server.
    onError: ({ path, error }) => {
      if (error.code !== "INTERNAL_SERVER_ERROR") return;
      console.error(`tRPC gagal di ${path ?? "<tanpa path>"}:`, error.message);
    },
  });

export { handler as GET, handler as POST };
