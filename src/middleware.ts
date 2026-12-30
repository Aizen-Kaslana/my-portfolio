import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Mengecualikan rute tanpa versi bahasa dan file statis.
  matcher: [
    "/((?!(?:api|_next|_vercel|cv|login|dashboard|opengraph-image)(?:/|$)|.*\\..*).*)",
  ],
};
