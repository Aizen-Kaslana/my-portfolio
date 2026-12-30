import { useSyncExternalStore } from "react";

type Activity = {
  /** Status perpindahan halaman. */
  isNavigating: boolean;
  /** Daftar proses yang berjalan di luar tRPC. */
  tasks: string[];
};

const NAVIGATION_TIMEOUT = 15_000;
const idle: Activity = { isNavigating: false, tasks: [] };

let activity = idle;
let navigationTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

const update = (next: Partial<Activity>) => {
  activity = { ...activity, ...next };
  listeners.forEach((listener) => listener());
};

export const finishNavigation = () => {
  clearTimeout(navigationTimer);
  if (activity.isNavigating) update({ isNavigating: false });
};

/** Menandai awal perpindahan halaman. */
export const startNavigation = (url: string) => {
  const { pathname } = new URL(url, window.location.href);
  if (pathname === window.location.pathname) return finishNavigation();
  clearTimeout(navigationTimer);
  // Batas waktu jika perpindahan halaman batal.
  navigationTimer = setTimeout(finishNavigation, NAVIGATION_TIMEOUT);
  update({ isNavigating: true });
};

/** Menampilkan pop-up sampai `task` selesai. */
export const trackTask = async <T>(label: string, task: () => Promise<T>) => {
  update({ tasks: [...activity.tasks, label] });
  try {
    return await task();
  } finally {
    const index = activity.tasks.indexOf(label);
    update({ tasks: activity.tasks.filter((_, i) => i !== index) });
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useActivity = () =>
  useSyncExternalStore(
    subscribe,
    () => activity,
    () => idle,
  );
