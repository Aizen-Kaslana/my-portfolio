import { cn } from "@/lib/utils";

type WaveProps = { className?: string };

/** Tiga lapis gelombang di bagian bawah hero. */
export function HeroWaves({ className }: WaveProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 224"
      preserveAspectRatio="none"
      className={cn("w-full", className)}
    >
      <path
        className="fill-mist-1"
        d="M0,50C38,67 77,89 115,100C157,112 198,119 240,117C288,115 337,85 385,88C438,91 492,130 545,135C600,140 655,129 710,117C752,108 793,72 835,70C893,67 952,106 1010,103C1090,99 1170,62 1250,47C1270,43 1290,50 1310,45C1353,34 1397,15 1440,0V224H0Z"
      />
      <path
        className="fill-mist-2"
        d="M0,125C40,116 80,98 120,99C170,101 220,123 270,134C313,144 357,158 400,163C427,166 453,161 480,156C538,144 597,116 655,111C693,108 730,125 768,132C802,138 836,149 870,150C900,150 930,143 960,135C1022,119 1083,87 1145,80C1197,74 1248,102 1300,96C1347,90 1393,61 1440,44V224H0Z"
      />
      <path
        className="fill-mist-3"
        d="M0,125C40,134 80,144 120,153C167,163 213,182 260,183C325,184 390,157 455,158C535,159 615,193 695,191C778,188 862,148 945,143C1013,139 1082,166 1150,164C1199,163 1247,146 1296,133C1334,123 1372,105 1410,94C1420,91 1430,93 1440,93V224H0Z"
      />
    </svg>
  );
}

/** Satu lapis gelombang di bawah footer. */
export function FooterWave({ className }: WaveProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      className={cn("h-11 w-full", className)}
    >
      <path
        className="fill-mist-2"
        d="M0,11C83,17 167,28 250,30C320,32 390,22 460,22C538,23 617,34 695,33C782,32 868,19 955,17C1020,16 1085,26 1150,24C1237,21 1323,7 1410,0C1420,-1 1430,0 1440,0V44H0Z"
      />
    </svg>
  );
}
