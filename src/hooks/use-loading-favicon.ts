import { useEffect } from "react";

const FRAMES = 12;
const FRAME_DURATION = 80;

/** Warna diambil dari token, karena gambar di tab tidak bisa membaca CSS halaman. */
const createFrames = () => {
  const styles = getComputedStyle(document.documentElement);
  const track = styles.getPropertyValue("--mist-3").trim();
  const arc = styles.getPropertyValue("--primary").trim();

  return Array.from({ length: FRAMES }, (_, index) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke-width="5"><circle cx="16" cy="16" r="12" stroke="${track}"/><path d="M16 4a12 12 0 0 1 12 12" stroke="${arc}" stroke-linecap="round" transform="rotate(${(360 / FRAMES) * index} 16 16)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  });
};

/** Mengganti ikon di tab browser dengan lingkaran berputar selama `isActive`. */
export const useLoadingFavicon = (isActive: boolean) => {
  useEffect(() => {
    if (!isActive) return;
    const frames = createFrames();
    const originals = new Map<HTMLLinkElement, string>();
    // Next.js melepas ikon sebentar saat pindah halaman, jadi ikon sendiri disiapkan.
    const spare = document.createElement("link");
    spare.rel = "icon";
    let frame = 0;

    const draw = () => {
      if (!document.querySelector('link[rel="icon"]')) {
        document.head.append(spare);
      }
      const icons =
        document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');
      icons.forEach((icon) => {
        if (icon !== spare && !originals.has(icon))
          originals.set(icon, icon.href);
        icon.href = frames[frame % FRAMES]!;
      });
      frame++;
    };

    draw();
    const timer = setInterval(draw, FRAME_DURATION);
    return () => {
      clearInterval(timer);
      spare.remove();
      originals.forEach((href, icon) => (icon.href = href));
    };
  }, [isActive]);
};
