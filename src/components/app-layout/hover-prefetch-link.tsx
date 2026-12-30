"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/** Link yang memuat halaman tujuan saat disorot. */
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
