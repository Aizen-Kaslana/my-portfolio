/**
 * Env divalidasi saat build dan dev. Lewati dengan `SKIP_ENV_VALIDATION`.
 */
import "./src/env.js";

import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import("next").NextConfig} */
const config = {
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
