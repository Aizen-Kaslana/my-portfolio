/** Memvalidasi environment variable. */
import "./src/env.js";

import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Header keamanan untuk semua halaman. */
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
  // Menempatkan metadata di `<head>` untuk semua pengunjung.
  htmlLimitedBots: /.*/,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  experimental: {
    // Menyimpan halaman dashboard di browser selama 30 detik.
    staleTimes: { dynamic: 30 },
  },
  images: {
    // Mengizinkan gambar dari jsDelivr.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net", pathname: "/gh/**" },
    ],
  },
};

export default withNextIntl(config);
