"use client";

import { useEffect, useState, type ReactNode } from "react";

import { useActivity } from "@/lib/activity";
import { PageSkeleton } from "./page-skeleton";

const SKELETON_DELAY = 150;

/**
 * Isi halaman, diganti kerangka kalau perpindahannya tidak langsung selesai.
 * Sengaja tidak memakai `loading.tsx`: di Next.js 15.5 perpindahan ke form project kadang macet karenanya.
 */
export function PageContent({ children }: { children: ReactNode }) {
  const { isNavigating } = useActivity();
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!isNavigating) return;
    const timer = setTimeout(() => setIsSlow(true), SKELETON_DELAY);
    return () => {
      clearTimeout(timer);
      setIsSlow(false);
    };
  }, [isNavigating]);

  const showSkeleton = isNavigating && isSlow;

  return (
    <>
      {showSkeleton && <PageSkeleton />}
      <div className={showSkeleton ? "hidden" : undefined}>{children}</div>
    </>
  );
}
