import { cn } from "@/lib/utils";

type WaveProps = { className?: string };

type WaveLayerProps = {
  className: string;
  height: number;
  startY: number;
  /** Koordinat relatif yang berakhir di tinggi awalnya, jadi bisa disambung berulang tanpa patah. */
  curve: string;
};

/** Lebarnya dua kali layar, berisi gelombang yang sama dua kali, lalu digeser setengahnya. */
function WaveLayer({ className, height, startY, curve }: WaveLayerProps) {
  return (
    <svg
      viewBox={`0 0 2880 ${height}`}
      preserveAspectRatio="none"
      className={cn(
        "animate-wave absolute inset-y-0 left-0 h-full w-[200%] motion-reduce:animate-none",
        className,
      )}
    >
      <path d={`M0,${startY}${curve}${curve}V${height}H0Z`} />
    </svg>
  );
}

/** Tiga lapis gelombang di bagian bawah hero. Lapis depan berjalan lebih cepat. */
export function HeroWaves({ className }: WaveProps) {
  return (
    <div aria-hidden="true" className={cn("overflow-hidden", className)}>
      <WaveLayer
        className="fill-mist-1 [animation-duration:30s]"
        height={224}
        startY={50}
        curve="c38,17 77,39 115,50c42,12 83,19 125,17c48,-2 97,-32 145,-29c53,3 107,42 160,47c55,5 110,-6 165,-18c42,-9 83,-45 125,-47c58,-3 117,36 175,33c80,-4 160,-41 240,-56c20,-4 40,3 60,-2c35,-9 92,-12 130,5"
      />
      <WaveLayer
        className="fill-mist-2 [animation-duration:24s]"
        height={224}
        startY={125}
        curve="c40,-9 80,-27 120,-26c50,2 100,24 150,35c43,10 87,24 130,29c27,3 53,-2 80,-7c58,-12 117,-40 175,-45c38,-3 75,14 113,21c34,6 68,17 102,18c30,0 60,-7 90,-15c62,-16 123,-48 185,-55c52,-6 103,22 155,16c45,-5 100,38 140,29"
      />
      <WaveLayer
        className="fill-mist-3 [animation-duration:18s]"
        height={224}
        startY={125}
        curve="c40,9 80,19 120,28c47,10 93,29 140,30c65,1 130,-26 195,-25c80,1 160,35 240,33c83,-3 167,-43 250,-48c68,-4 137,23 205,21c49,-1 97,-18 146,-31c38,-10 104,-17 144,-8"
      />
    </div>
  );
}

/** Satu lapis gelombang di bawah footer. */
export function FooterWave({ className }: WaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-11 overflow-hidden", className)}
    >
      <WaveLayer
        className="fill-mist-2 [animation-duration:24s]"
        height={44}
        startY={11}
        curve="c83,6 167,17 250,19c70,2 140,-8 210,-8c78,1 157,12 235,11c87,-1 173,-14 260,-16c65,-1 130,9 195,7c80,-2 200,-19 290,-13"
      />
    </div>
  );
}
