import { cn } from "@/lib/utils";

/** Hiasan samar. Gambarnya membesar mengikuti kotaknya, dengan badan planet tepat di tengah. */
export function PlanetDecoration({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-112 0 992 800"
      fill="none"
      strokeWidth="26"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "stroke-mist-1 animate-float pointer-events-none overflow-visible opacity-60 [--float-distance:2rem] motion-reduce:animate-none",
        className,
      )}
    >
      <circle cx="384" cy="420" r="322" />
      <path d="M640 225C800 180 915 170 925 215C940 290 640 470 384 580C180 668 40 700 25 655C15 620 60 570 130 515" />
      <path
        className="fill-mist-1"
        d="M669 38Q675 79 716 85Q675 91 669 132Q663 91 622 85Q663 79 669 38Z"
      />
    </svg>
  );
}
