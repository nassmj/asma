"use client";

/* ============================================================================
 *  HAND-DRAWN DOODLE LIBRARY
 *  Every illustration is line-art SVG with a deep-purple ink stroke
 *  (currentColor) and warm/lavender accent fills. Wrap with className
 *  "sketchy" (filter defined by <DoodleDefs/>) for the wobbly hand-drawn feel.
 * ==========================================================================*/

const ACCENT = "#E8743B";
const ACCENT_SOFT = "#F4A472";
const LAV = "#C7B4EA";

type SvgProps = {
  className?: string;
  sketch?: boolean;
};

function Svg({
  children,
  className = "",
  sketch = true,
  viewBox = "0 0 100 100",
}: SvgProps & { children: React.ReactNode; viewBox?: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className={sketch ? "sketchy" : undefined}>{children}</g>
    </svg>
  );
}

/* Defines the wobble filter — render ONCE near the root. */
export function DoodleDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <filter id="doodle-sketch" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.016"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/* ---- Celebration ---------------------------------------------------------*/

export function CakeDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      {/* candles + flames */}
      <path d="M38 16v12M50 12v16M62 16v12" />
      <path d="M38 14c-3-3 0-6 0-8 2 2 4 4 0 8ZM50 10c-3-3 0-6 0-8 2 2 4 4 0 8ZM62 14c-3-3 0-6 0-8 2 2 4 4 0 8Z" fill={ACCENT} stroke={ACCENT} />
      {/* top tier */}
      <path d="M26 40c0-7 10-12 24-12s24 5 24 12v8c0 5-11 9-24 9s-24-4-24-9z" fill={LAV} fillOpacity={0.5} />
      {/* drips */}
      <path d="M26 44c4 4 8 0 12 4s8 0 12 4 8-0 12-4 8 0 12-4" />
      {/* bottom tier */}
      <path d="M20 58c0-6 13-10 30-10s30 4 30 10v14c0 6-13 10-30 10s-30-4-30-10z" fill={ACCENT} fillOpacity={0.25} />
      <path d="M20 62c5 5 10 0 15 5s10 0 15 5 10 0 15-5 10 0 15-5" />
      {/* plate */}
      <path d="M12 84c0 4 17 7 38 7s38-3 38-7" />
    </Svg>
  );
}

export function BalloonDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M50 12c14 0 22 11 22 24 0 16-13 26-22 28-9-2-22-12-22-28 0-13 8-24 22-24Z" fill={ACCENT} fillOpacity={0.22} />
      <path d="M46 60c2 4 6 4 8 0" />
      <path d="M50 64c-3 6 4 9 0 16s2 8-2 12" />
      <path d="M40 30c2-6 7-9 12-9" opacity={0.7} />
    </Svg>
  );
}

export function GiftDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <rect x="22" y="42" width="56" height="40" rx="4" fill={LAV} fillOpacity={0.4} />
      <path d="M18 34h64v10H18z" fill={ACCENT} fillOpacity={0.3} />
      <path d="M50 34v48" />
      <path d="M50 34c-6-4-18-14-12-20 6-5 12 12 12 20ZM50 34c6-4 18-14 12-20-6-5-12 12-12 20Z" fill={ACCENT} fillOpacity={0.25} />
    </Svg>
  );
}

export function SparkleDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M50 14c3 22 14 33 36 36-22 3-33 14-36 36-3-22-14-33-36-36 22-3 33-14 36-36Z" fill={ACCENT} fillOpacity={0.18} />
    </Svg>
  );
}

export function StarDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M50 16l9 22 24 2-18 15 6 23-21-13-21 13 6-23-18-15 24-2z" fill={ACCENT} fillOpacity={0.2} />
    </Svg>
  );
}

export function HeartDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M50 82C24 64 16 48 16 36c0-11 8-18 18-18 7 0 13 4 16 10 3-6 9-10 16-10 10 0 18 7 18 18 0 12-8 28-34 46Z" fill={ACCENT} fillOpacity={0.22} />
    </Svg>
  );
}

export function ConfettiDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M16 26l8 4M28 16l2 9M40 24c3-4 7-4 9 0" />
      <rect x="64" y="18" width="9" height="9" rx="2" transform="rotate(20 68 22)" fill={ACCENT} fillOpacity={0.5} />
      <path d="M78 40l8-3M70 54c3-4 8-3 9 1M20 56l7 5" />
      <circle cx="46" cy="70" r="4" fill={LAV} fillOpacity={0.6} />
      <path d="M82 66l3 8M30 78c4-2 8 1 8 5" />
    </Svg>
  );
}

/* ---- Music ---------------------------------------------------------------*/

export function MusicNoteDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M40 70V28l28-8v34" />
      <ellipse cx="32" cy="70" rx="10" ry="8" fill={ACCENT} fillOpacity={0.3} />
      <ellipse cx="60" cy="62" rx="10" ry="8" fill={ACCENT} fillOpacity={0.3} />
    </Svg>
  );
}

export function VinylDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="50" cy="50" r="36" fill={LAV} fillOpacity={0.25} />
      <circle cx="50" cy="50" r="27" opacity={0.5} />
      <circle cx="50" cy="50" r="11" fill={ACCENT} fillOpacity={0.45} />
      <circle cx="50" cy="50" r="3" fill="currentColor" />
      <path d="M30 30c-6 5-9 12-9 20" opacity={0.6} />
    </Svg>
  );
}

export function CassetteDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <rect x="14" y="26" width="72" height="48" rx="8" fill={LAV} fillOpacity={0.25} />
      <rect x="26" y="40" width="48" height="16" rx="4" fill={ACCENT} fillOpacity={0.3} />
      <circle cx="38" cy="48" r="5" />
      <circle cx="62" cy="48" r="5" />
      <path d="M30 66h40" opacity={0.6} />
    </Svg>
  );
}

export function HeadphonesDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M22 56V50a28 28 0 0 1 56 0v6" />
      <rect x="16" y="54" width="16" height="26" rx="7" fill={ACCENT} fillOpacity={0.35} />
      <rect x="68" y="54" width="16" height="26" rx="7" fill={ACCENT} fillOpacity={0.35} />
    </Svg>
  );
}

export function GuitarDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M64 22l14-8 4 4-8 14" />
      <path d="M30 88c-12 0-18-12-12-22 4-7 2-12 8-18s14-6 20-2c10 6 6 14 0 22-7 9-4 20-16 20Z" fill={ACCENT} fillOpacity={0.22} />
      <circle cx="40" cy="62" r="7" fill={LAV} fillOpacity={0.5} />
      <path d="M58 30 44 44" />
    </Svg>
  );
}

export function BoomboxDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M30 30l40-8" />
      <rect x="16" y="34" width="68" height="42" rx="8" fill={LAV} fillOpacity={0.25} />
      <circle cx="34" cy="55" r="11" fill={ACCENT} fillOpacity={0.35} />
      <circle cx="66" cy="55" r="11" fill={ACCENT} fillOpacity={0.35} />
      <rect x="46" y="40" width="8" height="6" rx="2" />
    </Svg>
  );
}

/* ---- Book ----------------------------------------------------------------*/

export function BookDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M50 26C40 20 26 20 16 24v48c10-4 24-4 34 2 10-6 24-6 34-2V24c-10-4-24-4-34 2Z" fill={LAV} fillOpacity={0.25} />
      <path d="M50 26v48" />
      <path d="M24 36c6-2 12-2 18 0M24 48c6-2 12-2 18 0M58 36c6-2 12-2 18 0M58 48c6-2 12-2 18 0" opacity={0.55} />
    </Svg>
  );
}

/* ---- Beauty & Art --------------------------------------------------------*/

export function HorseDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M30 84c-4-14-6-24 0-34 4-7 2-14 10-20 6-5 10-2 12-8 1-3 5-2 5 2 0 3-2 5-2 8 6 2 11 7 12 16 1 8-2 12-8 16" fill={ACCENT} fillOpacity={0.18} />
      <path d="M55 16c4-3 7-2 9 2-3 1-5 2-7 5" fill={LAV} fillOpacity={0.5} />
      <circle cx="50" cy="34" r="2" fill="currentColor" />
      <path d="M40 30c-5 2-9 6-10 12" opacity={0.6} />
    </Svg>
  );
}

export function SunDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="50" cy="50" r="20" fill={ACCENT} fillOpacity={0.3} />
      <path d="M50 14v10M50 76v10M14 50h10M76 50h10M25 25l7 7M68 68l7 7M75 25l-7 7M32 68l-7 7" />
    </Svg>
  );
}

export function SunsetDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="50" cy="56" r="18" fill={ACCENT} fillOpacity={0.35} />
      <path d="M30 40l-6-6M50 32V24M70 40l6-6" opacity={0.7} />
      <path d="M14 64h22M40 64h8M52 64h10M66 64h20" />
      <path d="M14 74h16M36 74h14M56 74h12M72 74h14" opacity={0.6} />
    </Svg>
  );
}

export function WaveDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="68" cy="30" r="11" fill={ACCENT} fillOpacity={0.3} />
      <path d="M14 56c8-8 16-8 24 0M14 70c8-8 16-8 24 0M44 56c8-8 16-8 24 0M44 70c8-8 16-8 24 0" stroke={LAV} />
      <path d="M14 84h72" />
    </Svg>
  );
}

export function TennisDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <ellipse cx="42" cy="38" rx="20" ry="24" fill={LAV} fillOpacity={0.25} />
      <path d="M30 22c8 8 16 24 18 32M54 22c-8 8-14 22-16 32M26 34c12-2 24-2 32 2M24 46c12-2 24-2 32 2" opacity={0.55} />
      <path d="M40 60 60 84" />
      <circle cx="74" cy="74" r="8" fill={ACCENT} fillOpacity={0.4} />
      <path d="M68 70c4 3 6 7 6 12" stroke={ACCENT} />
    </Svg>
  );
}

export function MountainDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="70" cy="28" r="8" fill={ACCENT} fillOpacity={0.35} />
      <path d="M12 76l22-34 14 20 10-14 30 28z" fill={LAV} fillOpacity={0.25} />
      <path d="M28 52c4 3 8 3 12 0M58 56c4 3 8 3 12 0" opacity={0.6} />
    </Svg>
  );
}

export function FlowerDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <circle cx="50" cy="40" r="8" fill={ACCENT} fillOpacity={0.4} />
      <path d="M50 32c-6-10 12-10 0 0M58 40c10-6 10 12 0 0M50 48c6 10-12 10 0 0M42 40c-10 6-10-12 0 0" fill={LAV} fillOpacity={0.4} />
      <path d="M50 50v34" />
      <path d="M50 66c8-2 12-8 12-14-8 0-12 6-12 14ZM50 74c-7-2-11-7-11-12 7 0 11 5 11 12Z" fill={LAV} fillOpacity={0.4} />
    </Svg>
  );
}

export function MoonDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M64 22a30 30 0 1 0 14 44 24 24 0 0 1-14-44Z" fill={LAV} fillOpacity={0.3} />
      <path d="M30 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM74 76l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill={ACCENT} fillOpacity={0.5} stroke={ACCENT} />
    </Svg>
  );
}

export function BirdDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M28 56c0-12 9-20 20-20 8 0 13 4 16 9l12-3-7 8c1 12-9 22-21 22-11 0-20-8-20-16Z" fill={ACCENT} fillOpacity={0.2} />
      <path d="M30 58c8-6 16-6 24 0" stroke={LAV} />
      <circle cx="58" cy="48" r="1.6" fill="currentColor" />
      <path d="M76 50l8-1M44 72l-4 8" opacity={0.6} />
    </Svg>
  );
}

export function CloudDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M28 66c-9 0-14-7-12-14 2-6 8-8 13-7 2-9 12-13 20-9 5 2 8 7 8 12 8-2 15 3 15 11 0 5-4 7-9 7Z" fill={LAV} fillOpacity={0.3} />
    </Svg>
  );
}

export function TeacupDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M26 50h44v10c0 12-9 20-22 20s-22-8-22-20z" fill={ACCENT} fillOpacity={0.2} />
      <path d="M70 54c10 0 12 14 0 16" />
      <path d="M40 38c-3-5 3-8 0-13M52 38c-3-5 3-8 0-13" opacity={0.6} stroke={ACCENT} />
      <path d="M20 86h56" />
    </Svg>
  );
}

export function LeafDoodle(p: SvgProps) {
  return (
    <Svg {...p}>
      <path d="M70 24C40 28 26 46 26 72c26 0 44-14 48-44 0 0-2-2-4-4Z" fill={LAV} fillOpacity={0.3} />
      <path d="M30 70C42 54 56 42 70 32" opacity={0.6} />
    </Svg>
  );
}

/* ---- Dispatcher ----------------------------------------------------------*/

const REGISTRY: Record<string, (p: SvgProps) => React.ReactElement> = {
  cake: CakeDoodle,
  balloon: BalloonDoodle,
  gift: GiftDoodle,
  sparkle: SparkleDoodle,
  star: StarDoodle,
  heart: HeartDoodle,
  confetti: ConfettiDoodle,
  music: MusicNoteDoodle,
  vinyl: VinylDoodle,
  cassette: CassetteDoodle,
  headphones: HeadphonesDoodle,
  guitar: GuitarDoodle,
  boombox: BoomboxDoodle,
  book: BookDoodle,
  horse: HorseDoodle,
  sun: SunDoodle,
  sunset: SunsetDoodle,
  wave: WaveDoodle,
  tennis: TennisDoodle,
  mountain: MountainDoodle,
  flower: FlowerDoodle,
  moon: MoonDoodle,
  bird: BirdDoodle,
  cloud: CloudDoodle,
  teacup: TeacupDoodle,
  leaf: LeafDoodle,
};

export function Doodle({
  name,
  className = "",
  sketch = true,
}: {
  name: string;
  className?: string;
  sketch?: boolean;
}) {
  const Cmp = REGISTRY[name] ?? StarDoodle;
  return <Cmp className={className} sketch={sketch} />;
}

export { ACCENT, ACCENT_SOFT, LAV };
