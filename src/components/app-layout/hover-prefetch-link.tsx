"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/** Isi halaman mulai diambil saat link disorot, jadi sudah lebih siap ketika diklik. */
export function HoverPrefetchLink(props: ComponentProps<typeof Link>) {
  const [isHovered, setIsHovered] = useState(false);
  const prefetch = () => setIsHovered(true);

  return (
    <Link
      {...props}
      prefetch={isHovered ? true : undefined}
      onMouseEnter={prefetch}
      onFocus={prefetch}
      onTouchStart={prefetch}
    />
  );
}
