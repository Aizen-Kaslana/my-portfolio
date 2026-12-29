import { cn } from "@/lib/utils";

/** Hiasan samar di belakang section project. */
export function PlanetDecoration({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 992 800"
      fill="none"
      strokeWidth="34"
      strokeLinecap="round"
      className={cn("stroke-mist-1/60 pointer-events-none", className)}
    >
      <circle cx="384" cy="420" r="322" />
      <path d="M640 225C800 180 915 170 925 215C940 290 640 470 384 580C180 668 40 700 25 655C15 620 60 570 130 515" />
      <path d="M763 40V72" />
    </svg>
  );
}
