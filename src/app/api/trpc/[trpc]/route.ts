import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { type NextRequest } from "next/server";

import { MAX_BATCH_SIZE } from "@/lib/limits";
import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

/** Membuat context tRPC untuk permintaan HTTP. */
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
    // Mencatat penyebab galat di log server.
    onError: ({ path, error }) => {
      if (error.code !== "INTERNAL_SERVER_ERROR") return;
      console.error(`tRPC gagal di ${path ?? "<tanpa path>"}:`, error.message);
    },
  });

export { handler as GET, handler as POST };
