import { startNavigation } from "@/lib/activity";
import { listenToBack } from "@/lib/back-guard";

// Dipasang sebelum Next.js agar tombol Kembali dapat ditahan.
listenToBack();

/** Dipanggil Next.js setiap kali navigasi dimulai. */
export const onRouterTransitionStart = (url: string) => startNavigation(url);
