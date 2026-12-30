import { startNavigation } from "@/lib/activity";
import { listenToBack } from "@/lib/back-guard";

// Dijalankan sebelum Next.js, supaya tombol Kembali bisa ditahan sebelum Next.js pindah halaman.
listenToBack();

/** Kait resmi Next.js, dipanggil setiap kali mulai pindah halaman. */
export const onRouterTransitionStart = (url: string) => startNavigation(url);
