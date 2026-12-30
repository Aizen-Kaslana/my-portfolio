/**
 * Env divalidasi saat build dan dev. Lewati dengan `SKIP_ENV_VALIDATION`.
 */
import "./src/env.js";

import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Halaman tidak bisa ditempel di situs lain, dan jenis file tidak ditebak browser. */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import("next").NextConfig} */
const config = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  experimental: {
    // Halaman dashboard yang baru dibuka tampil lagi tanpa menunggu server. Dibuang setelah ada perubahan data.
    staleTimes: { dynamic: 30 },
  },
  images: {
    // Gambar yang diunggah disajikan lewat jsDelivr.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net", pathname: "/gh/**" },
    ],
  },
};

export default withNextIntl(config);
