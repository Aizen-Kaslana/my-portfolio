import Image from "next/image";

import { cn } from "@/lib/utils";

type ProjectCoverProps = {
  src: string | null;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Sampul project. Kotak polos kalau gambarnya belum diunggah. */
export function ProjectCover({
  src,
  sizes,
  priority,
  className,
}: ProjectCoverProps) {
  return (
    <div className={cn("bg-mist-1 relative overflow-hidden", className)}>
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      )}
    </div>
  );
}
