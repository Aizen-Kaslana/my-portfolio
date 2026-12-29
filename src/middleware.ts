import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Lewati rute tanpa versi bahasa dan semua file statis (yang memuat titik).
  matcher: [
    "/((?!(?:api|_next|_vercel|cv|login|dashboard|opengraph-image)(?:/|$)|.*\\..*).*)",
  ],
};
