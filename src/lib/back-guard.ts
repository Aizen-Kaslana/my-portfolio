type Handler = (event: PopStateEvent) => void;

let handler: Handler | null = null;

/** Hanya satu form yang dijaga pada satu waktu. */
export const setBackHandler = (next: Handler | null) => {
  handler = next;
};

export const listenToBack = () =>
  window.addEventListener("popstate", (event) => handler?.(event));
