type Handler = (event: PopStateEvent) => void;

let handler: Handler | null = null;

/** Mendaftarkan penanganan tombol Kembali. */
export const setBackHandler = (next: Handler | null) => {
  handler = next;
};

export const listenToBack = () =>
  window.addEventListener("popstate", (event) => handler?.(event));
